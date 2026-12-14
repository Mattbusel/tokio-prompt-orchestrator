//! Per-prompt model choice through the Tensorust spend router.
//!
//! With a `--models` routing table, the orchestrator already sends each request
//! to the model the client names. Asking for the model [`AUTO_MODEL`]
//! (`"tensorust/auto"`) instead lets the [Tensorust spend router] pick, per
//! prompt, the cheapest configured model expected to keep answer quality, and
//! the orchestrator then calls that model through its own route and your own
//! provider key. The prompt goes to the router; provider keys never do.
//!
//! On a held-out benchmark (6,637 SPROUT prompts, published with its method on
//! the router's page), routing among GPT-4o, GPT-4o mini and Llama models cost
//! 85.6% less than sending everything to GPT-4o at equal judged quality.
//!
//! Nothing changes unless a client asks for `tensorust/auto`. Without a key the
//! router answers in a rate-limited evaluation mode; with `TENSORUST_ROUTER_KEY`
//! set, the orchestrator reports each routed call's token counts so the savings
//! are measured. Keys are self-serve: [subscribe] (Pro, $99/month, 250,000
//! routed requests) and the key is shown as soon as checkout completes.
//! If the router cannot be reached within the timeout, the request
//! goes to the baseline model (or the first configured one), so routing never
//! makes a request fail.
//!
//! | Variable | Meaning | Default |
//! |---|---|---|
//! | `TENSORUST_ROUTER_KEY` | `trk_...` key; enables measured savings | unset (evaluation mode) |
//! | `TENSORUST_ROUTER_URL` | router base URL | `https://router.tensorust.com` |
//! | `TENSORUST_ROUTER_LAMBDA` | cost weight; higher saves more | router default |
//!
//! A client can name the model it would otherwise have used in the
//! `x-tensorust-baseline` header; without it the server's `--model` is the
//! baseline. The chosen model is returned in the response's `model` field and
//! the decision id in `x-tensorust-decision`.
//!
//! [Tensorust spend router]: https://router.tensorust.com
//! [subscribe]: https://router.tensorust.com/api/checkout?plan=pro&channel=tokio-prompt-orchestrator

use std::sync::OnceLock;
use std::time::Duration;

use serde::Deserialize;
use serde_json::Value;

/// The model name that asks the orchestrator to let the spend router choose.
pub const AUTO_MODEL: &str = "tensorust/auto";

/// Where to get a `TENSORUST_ROUTER_KEY` (Stripe Checkout; the key is shown on completion).
pub const KEY_URL: &str = "https://router.tensorust.com/api/checkout?plan=pro&channel=tokio-prompt-orchestrator";

/// Default router base URL.
pub const DEFAULT_URL: &str = "https://router.tensorust.com";

/// How long a routing decision may take before the default route is used.
pub const ROUTE_TIMEOUT: Duration = Duration::from_secs(3);

/// `true` when `model` asks for spend-router routing.
pub fn is_auto(model: Option<&str>) -> bool {
    model.is_some_and(|m| m.trim().eq_ignore_ascii_case(AUTO_MODEL))
}

/// One routing decision.
#[derive(Debug, Clone, PartialEq)]
pub struct RouteDecision {
    /// Router decision id (`dec_...`), used to report usage.
    pub decision_id: String,
    /// The chosen model, as one of the candidate names that were sent.
    pub model: String,
}

#[derive(Deserialize)]
struct RouteReply {
    decision_id: String,
    model: String,
    #[serde(default)]
    requested_model: Option<String>,
}

/// Router settings, read from the environment.
#[derive(Debug, Clone)]
pub struct RouterConfig {
    /// Base URL, without a trailing slash.
    pub url: String,
    /// API key, if any.
    pub key: Option<String>,
    /// Optional cost weight.
    pub lambda: Option<f64>,
}

impl RouterConfig {
    /// Read `TENSORUST_ROUTER_URL`, `TENSORUST_ROUTER_KEY` and `TENSORUST_ROUTER_LAMBDA`.
    pub fn from_env() -> Self {
        let var = |k: &str| std::env::var(k).ok().map(|v| v.trim().to_string()).filter(|v| !v.is_empty());
        Self {
            url: var("TENSORUST_ROUTER_URL")
                .unwrap_or_else(|| DEFAULT_URL.to_string())
                .trim_end_matches('/')
                .to_string(),
            key: var("TENSORUST_ROUTER_KEY"),
            lambda: var("TENSORUST_ROUTER_LAMBDA").and_then(|v| v.parse().ok()),
        }
    }
}

fn client() -> &'static reqwest::Client {
    static CLIENT: OnceLock<reqwest::Client> = OnceLock::new();
    CLIENT.get_or_init(|| {
        reqwest::Client::builder()
            .timeout(ROUTE_TIMEOUT)
            .build()
            .unwrap_or_default()
    })
}

/// The JSON body of a route request.
pub fn route_body(messages: &[Value], candidates: &[String], baseline: Option<&str>, lambda: Option<f64>) -> Value {
    let mut body = serde_json::json!({ "messages": messages, "models": candidates });
    if let Some(b) = baseline {
        body["baseline"] = Value::from(b);
    }
    if let Some(l) = lambda {
        body["lambda"] = Value::from(l);
    }
    body
}

/// Map the router's answer back to one of `candidates`: the name as sent
/// (`requested_model`), the router id, or its last path segment.
fn local_name(reply: &RouteReply, candidates: &[String]) -> Option<String> {
    let tail = reply.model.rsplit('/').next().unwrap_or(&reply.model);
    [reply.requested_model.as_deref(), Some(reply.model.as_str()), Some(tail)]
        .into_iter()
        .flatten()
        .find_map(|name| candidates.iter().find(|c| c.eq_ignore_ascii_case(name)).cloned())
}

/// Ask the router which of `candidates` should answer `messages`.
pub async fn route(
    cfg: &RouterConfig,
    messages: &[Value],
    candidates: &[String],
    baseline: Option<&str>,
) -> Result<RouteDecision, String> {
    if candidates.len() < 2 {
        return Err("tensorust/auto needs at least two models to choose from (configure them with --models)".into());
    }
    let mut req = client()
        .post(format!("{}/v1/route", cfg.url))
        .json(&route_body(messages, candidates, baseline, cfg.lambda));
    if let Some(key) = &cfg.key {
        req = req.bearer_auth(key);
    }
    let resp = req.send().await.map_err(|e| format!("spend router unreachable: {e}"))?;
    let status = resp.status();
    if matches!(status.as_u16(), 401 | 403 | 429) {
        return Err(format!("spend router answered {status} (key missing, ended or over its monthly quota); keys: {KEY_URL}"));
    }
    if !status.is_success() {
        return Err(format!("spend router answered {status}"));
    }
    let reply: RouteReply = resp.json().await.map_err(|e| format!("spend router reply: {e}"))?;
    let model = local_name(&reply, candidates)
        .ok_or_else(|| format!("spend router chose '{}', which is not a configured model", reply.model))?;
    Ok(RouteDecision { decision_id: reply.decision_id, model })
}

/// Report a routed call's token counts so its savings are measured. Only sent
/// with a key; errors are logged and ignored.
pub async fn report_usage(cfg: &RouterConfig, decision_id: &str, input_tokens: u64, output_tokens: u64) {
    let Some(key) = &cfg.key else { return };
    let body = serde_json::json!({
        "decision_id": decision_id,
        "input_tokens": input_tokens,
        "output_tokens": output_tokens,
    });
    let sent = client()
        .post(format!("{}/v1/usage", cfg.url))
        .bearer_auth(key)
        .json(&body)
        .send()
        .await;
    match sent {
        Ok(r) if r.status().is_success() => {}
        Ok(r) => tracing::warn!(status = %r.status(), decision_id, "spend router usage report rejected"),
        Err(e) => tracing::warn!(error = %e, decision_id, "spend router usage report failed"),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn reply(model: &str, requested: Option<&str>) -> RouteReply {
        RouteReply {
            decision_id: "dec_1".into(),
            model: model.into(),
            requested_model: requested.map(str::to_string),
        }
    }

    #[test]
    fn auto_model_is_recognised() {
        assert!(is_auto(Some("tensorust/auto")));
        assert!(is_auto(Some(" Tensorust/Auto ")));
        assert!(!is_auto(Some("gpt-4o")));
        assert!(!is_auto(None));
    }

    #[test]
    fn local_name_prefers_the_name_sent() {
        let c = vec!["gpt-4o".to_string(), "gpt-4o-mini".to_string()];
        assert_eq!(local_name(&reply("openai/gpt-4o-mini", Some("gpt-4o-mini")), &c).as_deref(), Some("gpt-4o-mini"));
        assert_eq!(local_name(&reply("openai/gpt-4o-mini", None), &c).as_deref(), Some("gpt-4o-mini"));
        assert_eq!(local_name(&reply("openai/o3", None), &c), None);
    }

    #[test]
    fn body_carries_candidates_baseline_and_lambda() {
        let m = vec![serde_json::json!({"role": "user", "content": "hi"})];
        let c = vec!["a".to_string(), "b".to_string()];
        let b = route_body(&m, &c, Some("a"), Some(0.05));
        assert_eq!(b["models"][1], "b");
        assert_eq!(b["baseline"], "a");
        assert_eq!(b["lambda"], 0.05);
        let b = route_body(&m, &c, None, None);
        assert!(b.get("baseline").is_none() && b.get("lambda").is_none());
    }

    #[tokio::test]
    async fn one_candidate_is_an_error_without_a_network_call() {
        let cfg = RouterConfig { url: "http://127.0.0.1:9".into(), key: None, lambda: None };
        let err = route(&cfg, &[], &["only".to_string()], None).await.unwrap_err();
        assert!(err.contains("at least two"));
    }

    #[tokio::test]
    async fn routes_through_a_mock_router_and_reports_usage() {
        use wiremock::matchers::{header, method, path};
        use wiremock::{Mock, MockServer, ResponseTemplate};
        let server = MockServer::start().await;
        Mock::given(method("POST"))
            .and(path("/v1/route"))
            .respond_with(ResponseTemplate::new(200).set_body_json(serde_json::json!({
                "decision_id": "dec_abc", "model": "openai/gpt-4o-mini", "requested_model": "gpt-4o-mini"
            })))
            .expect(1)
            .mount(&server)
            .await;
        Mock::given(method("POST"))
            .and(path("/v1/usage"))
            .and(header("authorization", "Bearer trk_test"))
            .respond_with(ResponseTemplate::new(200).set_body_json(serde_json::json!({})))
            .expect(1)
            .mount(&server)
            .await;
        let cfg = RouterConfig { url: server.uri(), key: Some("trk_test".into()), lambda: None };
        let c = vec!["gpt-4o".to_string(), "gpt-4o-mini".to_string()];
        let m = vec![serde_json::json!({"role": "user", "content": "2+2?"})];
        let d = route(&cfg, &m, &c, Some("gpt-4o")).await.unwrap();
        assert_eq!(d, RouteDecision { decision_id: "dec_abc".into(), model: "gpt-4o-mini".into() });
        report_usage(&cfg, &d.decision_id, 10, 5).await;
    }

    #[tokio::test]
    async fn no_key_sends_no_usage_report() {
        use wiremock::{Mock, MockServer, ResponseTemplate};
        let server = MockServer::start().await;
        Mock::given(wiremock::matchers::any())
            .respond_with(ResponseTemplate::new(200))
            .expect(0)
            .mount(&server)
            .await;
        let cfg = RouterConfig { url: server.uri(), key: None, lambda: None };
        report_usage(&cfg, "dec_x", 1, 1).await;
    }
}
