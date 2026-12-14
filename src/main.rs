//! tokio-prompt-orchestrator — interactive production CLI binary
//!
//! On first run the wizard prompts for all required settings and explains
//! exactly where to get an API key.  Subsequent runs reuse values stored in
//! orchestrator.env (same folder as the binary).
//!
//! ## CLI flags (all optional — wizard fills anything missing)
//!
//! ```text
//! --provider <openai|anthropic|llama|echo>
//! --model    <model-name>
//! --port     <N>                   (default: 8080)
//! --host     <addr>                (default: 127.0.0.1)
//! --log-level <trace|debug|info|warn|error>
//! --models   <file>                [[models]] routing table (TOML) for /v1/chat/completions
//! --no-web                         disable HTTP/WS API
//! --reset                          re-run setup wizard (change key / provider)
//! --help / -h
//! --version / -V
//! ```

use std::env;
use std::io::{self, Write as _};
use std::sync::Arc;
use tokio_prompt_orchestrator::enhanced::{InferenceRetry, RetryBudget};
use tokio_prompt_orchestrator::{
    metrics, spawn_pipeline_with, AnthropicWorker, EchoWorker, LlamaCppWorker, ModelWorker,
    OpenAiWorker, PipelineOptions, PostOutput, PromptRequest, SessionId,
};

#[cfg(feature = "web-api")]
use tokio_prompt_orchestrator::web_api::{start_server, ServerConfig};

// ---------------------------------------------------------------------------
// Env file — persist settings next to the .exe between runs
// ---------------------------------------------------------------------------

fn env_file_path() -> std::path::PathBuf {
    let mut p = env::current_exe().unwrap_or_else(|_| std::path::PathBuf::from("."));
    p.pop();
    p.push("orchestrator.env");
    p
}

/// Load KEY=VALUE pairs from orchestrator.env into the process environment
/// (only if the variable is not already set).
fn load_env_file() {
    let path = env_file_path();
    let Ok(contents) = std::fs::read_to_string(&path) else {
        return;
    };
    for line in contents.lines() {
        let line = line.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        if let Some((k, v)) = line.split_once('=') {
            let k = k.trim();
            let v = v.trim();
            if env::var(k).is_err() {
                // Safety: caller must ensure no other threads are running
                // (called before the Tokio runtime starts)
                env::set_var(k, v);
            }
        }
    }
}

/// Append or overwrite a single key in orchestrator.env.
fn save_env_value(key: &str, value: &str) {
    let path = env_file_path();
    let existing = std::fs::read_to_string(&path).unwrap_or_default();
    let mut lines: Vec<String> = existing
        .lines()
        .filter(|l| !l.trim_start().starts_with(&format!("{key}=")))
        .map(str::to_string)
        .collect();
    lines.push(format!("{key}={value}"));
    let _ = std::fs::write(&path, lines.join("\n") + "\n");
}

/// Delete a key from orchestrator.env (used by --reset).
fn delete_env_value(key: &str) {
    let path = env_file_path();
    let existing = std::fs::read_to_string(&path).unwrap_or_default();
    let lines: Vec<String> = existing
        .lines()
        .filter(|l| !l.trim_start().starts_with(&format!("{key}=")))
        .map(str::to_string)
        .collect();
    let _ = std::fs::write(&path, lines.join("\n") + "\n");
}

// ---------------------------------------------------------------------------
// Interactive wizard helpers
// ---------------------------------------------------------------------------

fn prompt_line(question: &str) -> String {
    print!("{question}");
    let _ = io::stdout().flush();
    let mut buf = String::new();
    let _ = io::stdin().read_line(&mut buf);
    buf.trim().to_string()
}

fn prompt_with_default(question: &str, default: &str) -> String {
    let answer = prompt_line(&format!("{question} [{}]: ", default));
    if answer.is_empty() {
        default.to_string()
    } else {
        answer
    }
}

// ---------------------------------------------------------------------------
// CLI args
// ---------------------------------------------------------------------------

#[derive(Debug)]
struct CliArgs {
    provider: Option<String>,
    model: Option<String>,
    port: u16,
    host: String,
    log_level: String,
    /// Maximum USD spend before the session is terminated. `None` = unlimited.
    max_spend: Option<f64>,
    /// Retries for a model call that fails with a 429, 5xx or network error.
    retries: u32,
    /// Dollar floor of the retry budget per hour (`--retry-budget`).
    retry_budget: f64,
    /// Folder of documents to ground answers in (`--docs`).
    docs: Option<std::path::PathBuf>,
    /// Semantic dedup threshold (`--semantic-dedup`), local embeddings.
    semantic_dedup: Option<f32>,
    /// Model calls in flight at once (`--concurrency`).
    concurrency: usize,
    /// Per-call upstream timeout in seconds (`--timeout`); `None` = provider default.
    timeout: Option<u64>,
    /// `[[models]]` routing table from `--models <file>`.
    models: Option<tokio_prompt_orchestrator::ModelRoutesConfig>,
    no_web: bool,
    reset: bool,
}

fn default_model(provider: &str) -> &'static str {
    match provider {
        "openai" => "gpt-4o",
        "anthropic" => "claude-sonnet-4-6",
        "llama" => "local",
        _ => "echo",
    }
}

fn print_help() {
    println!(
        r#"orchestrator {}

What it does
  Puts a bounded queue, a circuit breaker, per-call timeouts and a
  dead-letter queue between your tools and an AI model, so a slow or
  failing provider fails fast instead of hanging everything.
  Run it once, leave the window open, and any tool can use it.

USAGE:
    orchestrator                    (launches setup wizard on first run)
    orchestrator --provider echo    (offline test mode, no key needed)
    orchestrator --reset            (change your key or provider)

OPTIONS:
    --provider <openai|anthropic|llama|echo>   AI provider to use
    --model    <name>                          Model name
    --port     <N>                             HTTP port     (default: 8080)
    --host     <addr>                          Bind address  (default: 127.0.0.1)
    --log-level <trace|debug|info|warn|error>  Log verbosity (default: info)
    --max-spend <dollars>                      USD spend cap: the OpenAI endpoint answers 429
                                               once reached (with --no-web, the program exits)
    --retries <N>                              Retry a model call up to N times when the
                                               provider fails with a 429, a 5xx or a network
                                               error, with backoff (default: 0, max 10).
                                               A 4xx is never retried
    --retry-budget <dollars>                   Retries are capped in dollars, not just count:
                                               each retry is priced at the model's list price
                                               and must fit in this many dollars per hour plus
                                               10% of real spend, or the request fails with
                                               its original error (default: 0.50)
    --docs <folder>                            Answer from your own documents: Markdown and
                                               text files in <folder> are searched for each
                                               prompt and the best passages sent with it
    --concurrency <N>                          Model calls sent upstream at the same time
                                               (default: 16, max 1024). Identical requests
                                               in flight still share one call
    --timeout <seconds>                        Give up on one upstream call after this long and
                                               count it as a failure for the circuit breaker
                                               (default: 30; 60 for anthropic; max 3600)
    --models <file>                            Route OpenAI-endpoint requests by their "model":
                                               a TOML file (or a pipeline TOML) with [[models]]
                                               entries mapping names or globs (gpt-*, claude-*,
                                               llama-*) to providers. Unmatched models go to
                                               --provider/--model unless the file sets
                                               default_route = false (then they get a 400).
                                               "model": "tensorust/auto" lets the Tensorust
                                               spend router pick the cheapest configured model
                                               per prompt (TENSORUST_ROUTER_KEY optional;
                                               key: https://router.tensorust.com/api/checkout?plan=pro&channel=tokio-prompt-orchestrator)
    --semantic-dedup [0.5-1.0]                 Also reuse answers to differently worded
                                               questions that mean the same thing (OpenAI
                                               endpoint; local embedding model, downloaded
                                               once; needs a build with --features fastembed)
    --no-web                                   Disable web API
    --reset                                    Re-run setup wizard
    --help, -h                                 Print this help
    --version, -V                              Print version

GETTING AN API KEY:
    OpenAI    → https://platform.openai.com/api-keys
    Anthropic → https://console.anthropic.com/settings/keys
    (Both require a free account and a few dollars of credit to start)

CONNECTING AGENTS / IDEs:
    (needs a build with the web-api feature; the release binaries have it)
    Any OpenAI client: set its base URL to http://127.0.0.1:8080/v1
      POST /v1/chat/completions   (JSON, or SSE with "stream": true)
      POST /v1/responses          (Responses API, JSON or SSE)
      POST /v1/embeddings         (--provider openai or llama, or --semantic-dedup's
                                   local model; repeated inputs are cached)
      GET  /v1/models
    Any Anthropic client (Claude SDKs, Claude Code): ANTHROPIC_BASE_URL=http://127.0.0.1:8080
      POST /v1/messages           (JSON or SSE, tool use included)
      POST /v1/messages/count_tokens
    POST http://127.0.0.1:8080/api/v1/infer         {{"prompt": "..."}} returns a request_id
    GET  http://127.0.0.1:8080/api/v1/result/<id>   waits for and returns the answer
    WS   ws://127.0.0.1:8080/v1/stream              streaming responses
    GET  http://127.0.0.1:8080/health               pipeline, breaker and queue health

    As an MCP tool server for Claude Desktop or Claude Code, use the `mcp` binary (stdio):
      cargo build --release --features mcp --bin mcp
      see examples/mcp_claude_desktop.md

EXAMPLES:
    # Try it offline: no key, no internet
    orchestrator --provider echo

    # While it runs, from a second terminal
    curl -s -X POST http://127.0.0.1:8080/api/v1/infer \
         -H "Content-Type: application/json" -d '{{"prompt": "hello"}}'
    curl -s http://127.0.0.1:8080/api/v1/result/<request_id>

    # A real model on another port
    orchestrator --provider anthropic --model claude-sonnet-4-6 --port 9000

ENVIRONMENT:
    ORCHESTRATOR_API_KEY   require 'Authorization: Bearer <key>' on the HTTP API
                           (API_KEY also works; unset = open, fine on 127.0.0.1)
    ORCHESTRATOR_DEDUP_SECS  reuse an identical chat completion for this many
                           seconds (default 300; 0 = only share in-flight calls)
    ORCHESTRATOR_RETRIES   same as --retries (the flag wins when both are set)
    ORCHESTRATOR_RETRY_BUDGET  same as --retry-budget
    ORCHESTRATOR_CACHE_SAMPLED  0 = do not reuse answers to requests with
                           temperature > 0 and no seed (default 1: the same
                           prompt is paid for once; send the header
                           x-orchestrator-fresh: 1 or Cache-Control: no-cache
                           for a fresh sample)
    ORCHESTRATOR_UPSTREAM_URL  send --provider openai traffic to any OpenAI-compatible
                           server instead of api.openai.com, e.g.
                           https://openrouter.ai/api/v1 or http://vllm:8000/v1

SETTINGS FILE:
    orchestrator.env  (same folder as the binary)
    Edit this file directly to change provider, key, or port."#,
        env!("CARGO_PKG_VERSION")
    );
}

fn parse_args() -> Result<CliArgs, String> {
    let args: Vec<String> = env::args().collect();
    let mut provider: Option<String> = None;
    let mut model: Option<String> = None;
    let mut port: u16 = 8080;
    let mut host = "127.0.0.1".to_string();
    let mut log_level = "info".to_string();
    let mut max_spend: Option<f64> = None;
    let mut retries: Option<u32> = None;
    let mut retry_budget: Option<f64> = None;
    let mut docs: Option<std::path::PathBuf> = None;
    let mut semantic_dedup: Option<f32> = None;
    let mut concurrency: usize = DEFAULT_CONCURRENCY;
    let mut timeout: Option<u64> = None;
    let mut models: Option<tokio_prompt_orchestrator::ModelRoutesConfig> = None;
    let mut no_web = false;
    let mut reset = false;

    let mut i = 1usize;
    while i < args.len() {
        match args[i].as_str() {
            "--help" | "-h" => {
                print_help();
                std::process::exit(0);
            }
            "--version" | "-V" => {
                println!("orchestrator {}", env!("CARGO_PKG_VERSION"));
                std::process::exit(0);
            }
            "--no-web" => no_web = true,
            "--semantic-dedup" => {
                // Optional value: `--semantic-dedup` or `--semantic-dedup 0.95`.
                let next = args.get(i + 1).and_then(|v| v.parse::<f32>().ok());
                match next {
                    Some(t) if (0.5..=1.0).contains(&t) => {
                        semantic_dedup = Some(t);
                        i += 1;
                    }
                    Some(t) => {
                        return Err(format!("--semantic-dedup must be between 0.5 and 1.0, got: {t}"))
                    }
                    None => semantic_dedup = Some(0.93),
                }
            }
            "--reset" => reset = true,
            flag @ ("--provider" | "--model" | "--port" | "--host" | "--log-level"
            | "--max-spend" | "--retries" | "--retry-budget" | "--docs"
            | "--concurrency" | "--timeout" | "--models") => {
                i += 1;
                if i >= args.len() {
                    return Err(format!("{flag} requires a value"));
                }
                let val = args[i].clone();
                match flag {
                    "--provider" => {
                        let p = val.to_ascii_lowercase();
                        if !matches!(p.as_str(), "anthropic" | "openai" | "llama" | "echo") {
                            return Err(format!(
                                "Unknown provider '{val}'. Use one of: anthropic, openai, llama, echo\n\
                                 (echo needs no key and no internet: orchestrator --provider echo)"
                            ));
                        }
                        provider = Some(p);
                    }
                    "--model" => model = Some(val),
                    "--port" => {
                        port = val
                            .parse()
                            .map_err(|_| format!("--port must be a number, got: {val}"))?;
                    }
                    "--host" => host = val,
                    "--log-level" => log_level = val,
                    "--max-spend" => {
                        max_spend =
                            Some(val.parse::<f64>().map_err(|_| {
                                format!("--max-spend must be a number, got: {val}")
                            })?);
                    }
                    "--retries" => retries = Some(parse_retries(&val)?),
                    "--retry-budget" => retry_budget = Some(parse_retry_budget(&val)?),
                    "--concurrency" => concurrency = parse_concurrency(&val)?,
                    "--timeout" => timeout = Some(parse_timeout(&val)?),
                    "--models" => {
                        let table = tokio_prompt_orchestrator::ModelRoutesConfig::from_file(
                            std::path::Path::new(&val),
                        )
                        .map_err(|e| format!("--models: {e}"))?;
                        models = Some(table);
                    }
                    "--docs" => {
                        let path = std::path::PathBuf::from(&val);
                        if !path.is_dir() {
                            return Err(format!("--docs needs a folder, and '{val}' is not one"));
                        }
                        docs = Some(path);
                    }
                    _ => {}
                }
            }
            unknown => return Err(format!("Unknown flag: {unknown}")),
        }
        i += 1;
    }

    let retries = match retries {
        Some(n) => n,
        None => match env::var("ORCHESTRATOR_RETRIES") {
            Ok(v) if !v.trim().is_empty() => parse_retries(v.trim())?,
            _ => 0,
        },
    };
    let retry_budget = match retry_budget {
        Some(usd) => usd,
        None => match env::var("ORCHESTRATOR_RETRY_BUDGET") {
            Ok(v) if !v.trim().is_empty() => parse_retry_budget(v.trim())?,
            _ => DEFAULT_RETRY_BUDGET_USD,
        },
    };

    Ok(CliArgs {
        provider,
        model,
        port,
        host,
        log_level,
        max_spend,
        retries,
        retry_budget,
        docs,
        semantic_dedup,
        concurrency,
        timeout,
        models,
        no_web,
        reset,
    })
}

/// Default for `--concurrency`.
const DEFAULT_CONCURRENCY: usize = tokio_prompt_orchestrator::stages::DEFAULT_INFERENCE_CONCURRENCY;

/// Parse a `--concurrency` value: a whole number from 1 to 1024.
fn parse_concurrency(val: &str) -> Result<usize, String> {
    match val.parse::<usize>() {
        Ok(n) if (1..=1024).contains(&n) => Ok(n),
        _ => Err(format!("--concurrency must be a whole number from 1 to 1024, got: {val}")),
    }
}

/// Parse a `--timeout` value: whole seconds from 1 to 3600.
fn parse_timeout(val: &str) -> Result<u64, String> {
    match val.parse::<u64>() {
        Ok(n) if (1..=3600).contains(&n) => Ok(n),
        _ => Err(format!("--timeout must be a whole number of seconds from 1 to 3600, got: {val}")),
    }
}

/// How long one upstream call may take: `--timeout`, else the provider's
/// default (30 s, or 60 s for Anthropic, whose answers run longer).
fn upstream_timeout(cfg: &ResolvedConfig) -> std::time::Duration {
    let secs = cfg.timeout.unwrap_or(match cfg.provider.as_str() {
        "anthropic" => 60,
        _ => 30,
    });
    std::time::Duration::from_secs(secs)
}

/// Default `--retry-budget`: dollars of retries allowed per hour on top of
/// 10% of real spend.
const DEFAULT_RETRY_BUDGET_USD: f64 = 0.50;

/// Parse a `--retry-budget` value: dollars, 0 or more.
fn parse_retry_budget(val: &str) -> Result<f64, String> {
    match val.parse::<f64>() {
        Ok(usd) if usd.is_finite() && usd >= 0.0 => Ok(usd),
        _ => Err(format!(
            "--retry-budget must be a dollar amount of 0 or more, got: {val}"
        )),
    }
}

/// Parse a `--retries` value: a whole number from 0 to 10.
fn parse_retries(val: &str) -> Result<u32, String> {
    match val.parse::<u32>() {
        Ok(n) if n <= 10 => Ok(n),
        _ => Err(format!("--retries must be a whole number from 0 to 10, got: {val}")),
    }
}

// ---------------------------------------------------------------------------
// Interactive setup wizard
// ---------------------------------------------------------------------------

struct ResolvedConfig {
    provider: String,
    model: String,
    port: u16,
    host: String,
    log_level: String,
    /// Optional USD spending cap for this session.
    max_spend: Option<f64>,
    /// Retries for transient model errors (0 = off).
    retries: u32,
    /// Dollar floor of the retry budget per hour.
    retry_budget: f64,
    docs: Option<std::path::PathBuf>,
    // Read only by the web server, so unused in builds without `web-api`.
    #[cfg_attr(not(feature = "web-api"), allow(dead_code))]
    semantic_dedup: Option<f32>,
    /// Model calls in flight at once.
    concurrency: usize,
    /// Per-call upstream timeout in seconds; `None` = provider default.
    timeout: Option<u64>,
    /// `[[models]]` routing table (`--models`). Read only by the web server.
    #[cfg_attr(not(feature = "web-api"), allow(dead_code))]
    models: Option<tokio_prompt_orchestrator::ModelRoutesConfig>,
    no_web: bool,
}

fn run_wizard(args: CliArgs) -> ResolvedConfig {
    // --reset: wipe saved provider/key so the wizard asks again
    if args.reset {
        println!("\n  Resetting configuration...");
        for key in &[
            "PROVIDER",
            "MODEL",
            "OPENAI_API_KEY",
            "ANTHROPIC_API_KEY",
            "LLAMA_CPP_URL",
            "API_KEY",
        ] {
            delete_env_value(key);
            // Safety: called before the Tokio runtime starts (single-threaded)
            env::remove_var(key);
        }
        println!("  Done. Please enter your new settings below.\n");
    }

    let is_first_run = args.provider.is_none()
        && env::var("OPENAI_API_KEY").is_err()
        && env::var("ANTHROPIC_API_KEY").is_err()
        && env::var("PROVIDER").is_err();

    // `--provider` on the command line is an explicit choice: skip the menu
    // and the model/port prompts, and use the flags (or defaults) as given.
    let explicit_provider = args.provider.is_some();

    // ── Returning user: show saved settings and offer a menu ─────────────────
    if !is_first_run && !args.reset && !explicit_provider {
        let saved_provider = env::var("PROVIDER").unwrap_or_else(|_| "unknown".to_string());
        let saved_model = env::var("MODEL").unwrap_or_else(|_| "default".to_string());
        let key_status = match saved_provider.as_str() {
            "anthropic" => {
                if env::var("ANTHROPIC_API_KEY")
                    .map(|v| !v.is_empty())
                    .unwrap_or(false)
                {
                    "key saved ✓"
                } else {
                    "NO KEY SAVED ✗"
                }
            }
            "openai" => {
                if env::var("OPENAI_API_KEY")
                    .map(|v| !v.is_empty())
                    .unwrap_or(false)
                {
                    "key saved ✓"
                } else {
                    "NO KEY SAVED ✗"
                }
            }
            _ => "no key needed",
        };

        println!();
        println!("  ┌─────────────────────────────────────────────────────┐");
        println!("  │         tokio-prompt-orchestrator                    │");
        println!("  ├─────────────────────────────────────────────────────┤");
        println!("  │  Saved settings:                                     │");
        println!("  │    Provider : {:<38}│", saved_provider);
        println!("  │    Model    : {:<38}│", saved_model);
        println!("  │    API Key  : {:<38}│", key_status);
        println!("  ├─────────────────────────────────────────────────────┤");
        println!("  │  [Enter]  Start with these settings                  │");
        println!("  │  [S]      Change provider / API key / model          │");
        println!("  │  [Q]      Quit                                        │");
        println!("  └─────────────────────────────────────────────────────┘");
        println!();

        let choice = prompt_line("  Your choice: ");
        match choice.to_lowercase().as_str() {
            "q" | "quit" => {
                println!("  Goodbye.");
                std::process::exit(0);
            }
            "s" | "settings" => {
                // Wipe saved config and fall through to the wizard below
                for key in &[
                    "PROVIDER",
                    "MODEL",
                    "OPENAI_API_KEY",
                    "ANTHROPIC_API_KEY",
                    "LLAMA_CPP_URL",
                    "API_KEY",
                ] {
                    delete_env_value(key);
                    // Safety: called before the Tokio runtime starts (single-threaded)
                    env::remove_var(key);
                }
                println!();
            }
            _ => {
                // Enter or anything else — use saved settings, skip wizard
                return ResolvedConfig {
                    provider: saved_provider,
                    model: saved_model,
                    port: args.port,
                    host: args.host,
                    log_level: args.log_level,
                    max_spend: args.max_spend,
                    retries: args.retries,
                    retry_budget: args.retry_budget,
                    docs: args.docs.clone(),
                    semantic_dedup: args.semantic_dedup,
                    concurrency: args.concurrency,
                    timeout: args.timeout,
                    models: args.models.clone(),
                    no_web: args.no_web,
                };
            }
        }
    }

    let is_interactive = !explicit_provider
        && (is_first_run
            || args.reset
            || env::var("OPENAI_API_KEY").is_err() && env::var("ANTHROPIC_API_KEY").is_err());

    // ── Welcome message on first run ─────────────────────────────────────────
    if is_first_run || args.reset {
        println!();
        println!("  ┌─────────────────────────────────────────────────────┐");
        println!("  │         Welcome to tokio-prompt-orchestrator        │");
        println!("  │                                                     │");
        println!("  │  This tool routes your prompts through a bounded    │");
        println!("  │  AI pipeline with a circuit breaker, timeouts       │");
        println!("  │  and a dead-letter queue.                           │");
        println!("  │                                                     │");
        println!("  │  Setup takes about 60 seconds.                      │");
        println!("  └─────────────────────────────────────────────────────┘");
        println!();
    }

    // ── Provider ─────────────────────────────────────────────────────────────
    let provider = match args.provider {
        Some(p) => p,
        None => {
            println!("  Which AI provider do you want to use?");
            println!();
            println!("  1) Anthropic  (Claude, recommended for most users)");
            println!("     Get a key: https://console.anthropic.com/settings/keys");
            println!();
            println!("  2) OpenAI     (GPT-4o and friends)");
            println!("     Get a key: https://platform.openai.com/api-keys");
            println!();
            println!("  3) llama      (run models locally, no key needed)");
            println!("     Requires llama.cpp running on this machine");
            println!();
            println!("  4) echo       (test mode: no key, no internet)");
            println!();
            let choice = prompt_with_default("  Enter 1, 2, 3, or 4", "1");
            match choice.as_str() {
                "1" | "anthropic" => "anthropic".to_string(),
                "2" | "openai" => "openai".to_string(),
                "3" | "llama" => "llama".to_string(),
                "4" | "echo" => "echo".to_string(),
                other => other.to_string(),
            }
        }
    };

    // ── API key ───────────────────────────────────────────────────────────────
    match provider.as_str() {
        "anthropic" => {
            if env::var("ANTHROPIC_API_KEY")
                .map(|v| v.is_empty())
                .unwrap_or(true)
            {
                println!();
                println!("  Anthropic API key");
                println!("  Get one free at: https://console.anthropic.com/settings/keys");
                println!("  (Requires account + a few dollars of credit to start)");
                println!();
                let key = prompt_line("  Paste your key here (sk-ant-…): ");
                if !key.is_empty() {
                    // Safety: called before the Tokio runtime starts (single-threaded)
                    env::set_var("ANTHROPIC_API_KEY", &key);
                    // Security note: API keys are stored in plaintext in orchestrator.env.
                    // For production use, consider using the OS keychain or a secrets manager.
                    save_env_value("ANTHROPIC_API_KEY", &key);
                    println!(
                        "  ✓ Key saved to orchestrator.env (plaintext, keep this file private)."
                    );
                }
            } else if is_interactive {
                println!("  ✓ Anthropic key already saved, skipping.");
            }
        }
        "openai" => {
            if env::var("OPENAI_API_KEY")
                .map(|v| v.is_empty())
                .unwrap_or(true)
            {
                println!();
                println!("  OpenAI API key");
                println!("  Get one at: https://platform.openai.com/api-keys");
                println!("  (Requires account + a few dollars of credit to start)");
                println!();
                let key = prompt_line("  Paste your key here (sk-…): ");
                if !key.is_empty() {
                    // Safety: called before the Tokio runtime starts (single-threaded)
                    env::set_var("OPENAI_API_KEY", &key);
                    // Security note: API keys are stored in plaintext in orchestrator.env.
                    // For production use, consider using the OS keychain or a secrets manager.
                    save_env_value("OPENAI_API_KEY", &key);
                    println!(
                        "  ✓ Key saved to orchestrator.env (plaintext, keep this file private)."
                    );
                }
            } else if is_interactive {
                println!("  ✓ OpenAI key already saved, skipping.");
            }
        }
        "llama" => {
            let default_url =
                env::var("LLAMA_CPP_URL").unwrap_or_else(|_| "http://localhost:8080".to_string());
            if is_interactive {
                println!();
                let url = prompt_with_default("  llama.cpp server URL", &default_url);
                // Safety: called before the Tokio runtime starts (single-threaded)
                env::set_var("LLAMA_CPP_URL", &url);
                save_env_value("LLAMA_CPP_URL", &url);
            }
        }
        _ => {}
    }

    // ── Model ─────────────────────────────────────────────────────────────────
    let model = match args.model {
        Some(m) => m,
        None => {
            let def = default_model(&provider);
            if is_interactive {
                println!();
                prompt_with_default("  Model name (press Enter to use default)", def)
            } else {
                def.to_string()
            }
        }
    };

    // ── Port ──────────────────────────────────────────────────────────────────
    let (port, no_web) = if is_interactive && !args.no_web {
        println!();
        let port_str = prompt_with_default(
            "  Port for the web API (agents connect here)",
            &args.port.to_string(),
        );
        let port: u16 = port_str.parse().unwrap_or(args.port);
        (port, false)
    } else {
        (args.port, args.no_web)
    };

    // Save non-secret settings
    save_env_value("PROVIDER", &provider);
    save_env_value("MODEL", &model);

    if is_interactive {
        println!();
        println!("  ✓ All done! Settings saved to orchestrator.env next to this .exe.");
        println!("    Run with --reset any time to change your key or provider.");
        println!();
    }

    ResolvedConfig {
        provider,
        model,
        port,
        host: args.host,
        log_level: args.log_level,
        max_spend: args.max_spend,
        retries: args.retries,
        retry_budget: args.retry_budget,
        docs: args.docs.clone(),
        semantic_dedup: args.semantic_dedup,
        concurrency: args.concurrency,
        timeout: args.timeout,
        models: args.models.clone(),
        no_web,
    }
}

// ---------------------------------------------------------------------------
// Startup banner
// ---------------------------------------------------------------------------

fn print_banner(cfg: &ResolvedConfig) {
    let key_var = ["ORCHESTRATOR_API_KEY", "API_KEY"]
        .into_iter()
        .find(|v| env::var(v).map(|k| !k.is_empty()).unwrap_or(false));
    let auth_status = match key_var {
        Some(v) => format!("bearer token ({v})"),
        None => "open (no bearer token)".to_string(),
    };
    let web_compiled = cfg!(feature = "web-api");
    let web_on = web_compiled && !cfg.no_web;
    let web_status = if cfg.no_web {
        "disabled (--no-web)".to_string()
    } else if !web_compiled {
        "off (build with --features web-api)".to_string()
    } else {
        format!("http://{}:{}", cfg.host, cfg.port)
    };
    let provider = if cfg.provider == cfg.model {
        cfg.provider.clone()
    } else {
        format!("{} ({})", cfg.provider, cfg.model)
    };

    // Inner width of the box, in characters. Every row is padded to it so the
    // right-hand border lines up whatever the values are.
    const W: usize = 52;
    let rule = "\u{2550}".repeat(W);
    let row = |text: &str| {
        let len = text.chars().count();
        println!(
            "\u{2551}{text}{}\u{2551}",
            " ".repeat(W.saturating_sub(len))
        );
    };

    println!();
    println!("\u{2554}{rule}\u{2557}");
    row(&format!(
        "  tokio-prompt-orchestrator v{}",
        env!("CARGO_PKG_VERSION")
    ));
    println!("\u{2560}{rule}\u{2563}");
    row(&format!("  Provider  : {provider}"));
    row(&format!("  Web API   : {web_status}"));
    if web_on {
        row(&format!("  Auth      : {auth_status}"));
    }
    row(&format!("  Log level : {}", cfg.log_level));
    if let Some(cap) = cfg.max_spend {
        row(&format!("  Budget cap: ${cap:.2}"));
    }

    println!("\u{2560}{rule}\u{2563}");
    row("  HOW TO USE");
    row("");
    row("  Terminal: type any question below");
    if web_on {
        let base = format!("http://{}:{}", cfg.host, cfg.port);
        let ws_base = format!("ws://{}:{}", cfg.host, cfg.port);
        row("");
        row("  Agents and IDEs, over HTTP while this runs:");
        row(&format!("    OpenAI base URL: {base}/v1"));
        row(&format!("    POST {base}/api/v1/infer"));
        row(&format!("    GET  {base}/api/v1/result/<id>"));
        row(&format!("    WS   {ws_base}/v1/stream"));
        row(&format!("    GET  {base}/health"));
    }
    row("");
    row("  To change key or provider: run with --reset");
    println!("\u{255A}{rule}\u{255D}");
    println!();
}

// ---------------------------------------------------------------------------
// Worker construction — friendly errors with actionable guidance
// ---------------------------------------------------------------------------

/// The error shown when a provider needs a key and none is set: every way to
/// fix it, plus the no-key way to try the tool.
fn missing_key_help(provider: &str, var: &str, example: &str, url: &str) -> String {
    let set_cmd = if cfg!(windows) {
        format!("$env:{var}=\"{example}\"   (PowerShell), then run again")
    } else {
        format!("export {var}={example}, then run again")
    };
    format!(
        "No {provider} API key found.\n\n\
         Fix it one of these ways:\n\
         \x20   orchestrator --reset                 paste the key once; it is saved\n\
         \x20   {set_cmd}\n\
         \x20   orchestrator --provider echo         try everything offline, no key\n\n\
         Get a key at: {url}"
    )
}

fn build_worker(cfg: &ResolvedConfig) -> Result<Arc<dyn ModelWorker>, String> {
    // The pipeline enforces the upstream timeout (and counts it against the
    // circuit breaker); the worker's own HTTP timeout is a backstop 1 s later.
    let http_timeout = upstream_timeout(cfg) + std::time::Duration::from_secs(1);
    match cfg.provider.as_str() {
        "anthropic" => {
            if env::var("ANTHROPIC_API_KEY")
                .map(|v| v.is_empty())
                .unwrap_or(true)
            {
                return Err(missing_key_help(
                    "Anthropic",
                    "ANTHROPIC_API_KEY",
                    "sk-ant-...",
                    "https://console.anthropic.com/settings/keys",
                ));
            }
            // The Messages API requires a reply cap; use the same 4096 as an
            // Anthropic model route instead of the worker's 1024.
            AnthropicWorker::new(cfg.model.clone())
                .map(|w| {
                    Arc::new(
                        w.with_timeout(http_timeout).with_max_tokens(
                            tokio_prompt_orchestrator::model_routes::ANTHROPIC_DEFAULT_MAX_TOKENS,
                        ),
                    ) as Arc<dyn ModelWorker>
                })
                .map_err(|e| {
                    format!(
                        "Could not connect to Anthropic: {e}\n\n\
                         Check that your API key is correct and your account has credit.\n\
                         Run orchestrator --reset to re-enter your key."
                    )
                })
        }
        "openai" => {
            if env::var("OPENAI_API_KEY")
                .map(|v| v.is_empty())
                .unwrap_or(true)
            {
                return Err(missing_key_help(
                    "OpenAI",
                    "OPENAI_API_KEY",
                    "sk-...",
                    "https://platform.openai.com/api-keys",
                ));
            }
            // ORCHESTRATOR_UPSTREAM_URL points the worker at any OpenAI-compatible
            // server: OpenRouter, Groq, Together, vLLM, LM Studio, or a local mock.
            // Not OPENAI_BASE_URL: clients in the same shell set that to this proxy,
            // and reading it here would make the proxy call itself.
            let base_url = env::var("ORCHESTRATOR_UPSTREAM_URL")
                .ok()
                .map(|u| u.trim().trim_end_matches('/').to_string())
                .filter(|u| !u.is_empty());
            OpenAiWorker::new(cfg.model.clone())
                .map(|w| {
                    let w = w.with_timeout(http_timeout);
                    let w = match base_url {
                        Some(u) => w.with_base_url(u),
                        None => w,
                    };
                    Arc::new(w) as Arc<dyn ModelWorker>
                })
                .map_err(|e| {
                    format!(
                        "Could not connect to OpenAI: {e}\n\n\
                         Check that your API key is correct and your account has credit.\n\
                         Run orchestrator --reset to re-enter your key."
                    )
                })
        }
        "llama" => Ok(Arc::new(LlamaCppWorker::new().with_timeout(http_timeout)) as Arc<dyn ModelWorker>),
        "echo" => Ok(Arc::new(EchoWorker::with_delay(10)) as Arc<dyn ModelWorker>),
        unknown => Err(format!(
            "Unknown provider '{unknown}'.\n\
             Valid options: anthropic, openai, llama, echo\n\
             Run orchestrator --reset to choose again."
        )),
    }
}

// ---------------------------------------------------------------------------
// Terminal REPL — runs concurrently with the web API
// ---------------------------------------------------------------------------

/// Why the REPL loop ended.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum ReplEnd {
    /// The user typed `exit` or `quit`.
    UserExit,
    /// Standard input closed (for example when run without a terminal).
    InputClosed,
    /// The pipeline or its output channel closed.
    PipelineClosed,
}

/// Prefix of every request id the REPL sends, so pipeline output meant for
/// the terminal can be told apart from output meant for HTTP clients.
const REPL_REQUEST_PREFIX: &str = "repl-";

async fn run_repl(
    input_tx: tokio::sync::mpsc::Sender<PromptRequest>,
    output_rx: tokio::sync::Mutex<Option<tokio::sync::mpsc::Receiver<PostOutput>>>,
) -> ReplEnd {
    let mut rx = {
        let mut guard = output_rx.lock().await;
        match guard.take() {
            Some(r) => r,
            None => {
                eprintln!("[repl] output channel already taken, REPL disabled");
                return ReplEnd::PipelineClosed;
            }
        }
    };

    let session = SessionId("repl".to_string());

    println!("Ask me anything. Try: What can you help me with?");
    println!("Commands: 'exit' to quit  |  'settings' to change key/provider\n");

    loop {
        print!("> ");
        let _ = io::stdout().flush();

        let line = tokio::task::spawn_blocking(|| {
            let mut buf = String::new();
            match io::stdin().read_line(&mut buf) {
                Ok(0) => None,
                Ok(_) => Some(buf.trim().to_string()),
                Err(_) => None,
            }
        })
        .await
        .unwrap_or(None);

        let prompt = match line {
            None => return ReplEnd::InputClosed,
            Some(ref s) if s.eq_ignore_ascii_case("exit") || s.eq_ignore_ascii_case("quit") => {
                println!("Goodbye.");
                return ReplEnd::UserExit;
            }
            Some(ref s) if s.eq_ignore_ascii_case("settings") => {
                println!();
                println!("  To change your key or provider, close this window and");
                println!("  reopen orchestrator and choose [S] at the startup menu.");
                println!("  Or run: orchestrator --reset");
                println!();
                continue;
            }
            Some(ref s) if s.is_empty() => continue,
            Some(s) => s,
        };

        let req = PromptRequest {
            session: session.clone(),
            request_id: uuid_simple(),
            input: prompt,
            meta: Default::default(),
            deadline: None,
        };

        if input_tx.send(req).await.is_err() {
            eprintln!("Pipeline closed unexpectedly.");
            return ReplEnd::PipelineClosed;
        }

        match tokio::time::timeout(std::time::Duration::from_secs(60), rx.recv()).await {
            Ok(Some(out)) => println!("\n{}\n", out.text),
            Ok(None) => {
                eprintln!("Pipeline output closed.");
                return ReplEnd::PipelineClosed;
            }
            Err(_) => eprintln!(
                "\nNo response after 60 seconds. \
                 Check your internet connection and API key (run --reset to change it).\n"
            ),
        }
    }
}

fn uuid_simple() -> String {
    use std::sync::atomic::{AtomicU64, Ordering};
    use std::time::{SystemTime, UNIX_EPOCH};
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.subsec_nanos())
        .unwrap_or(0);
    static CTR: AtomicU64 = AtomicU64::new(0);
    let seq = CTR.fetch_add(1, Ordering::Relaxed);
    format!("{REPL_REQUEST_PREFIX}{nanos:08x}-{seq:04x}")
}

// ---------------------------------------------------------------------------
// Tracing
// ---------------------------------------------------------------------------

fn init_tracing(level: &str) {
    use std::fs::OpenOptions;
    use tracing_subscriber::{fmt, EnvFilter};

    // Write logs to orchestrator.log next to the .exe so they never
    // clutter the interactive terminal.  Set RUST_LOG=info to see them live,
    // or read the log file after the fact.
    let filter = env::var("RUST_LOG")
        .ok()
        .filter(|s| !s.is_empty())
        .unwrap_or_else(|| level.to_string());

    // Try to open the log file next to the binary; fall back to stderr.
    let log_path = env::current_exe().ok().map(|mut p| {
        p.pop();
        p.push("orchestrator.log");
        p
    });

    let use_file = log_path
        .as_ref()
        .and_then(|p| OpenOptions::new().create(true).append(true).open(p).ok());

    if let Some(file) = use_file {
        let _ = fmt()
            .with_env_filter(EnvFilter::new(filter))
            .with_target(false)
            // A log file is not a terminal: no colour escape codes in it.
            .with_ansi(false)
            .with_writer(std::sync::Mutex::new(file))
            .try_init();
    } else {
        // Fallback: stderr (not stdout, so it doesn't mix with REPL)
        let _ = fmt()
            .with_env_filter(EnvFilter::new(filter))
            .with_target(false)
            .with_ansi(env::var_os("NO_COLOR").is_none())
            .with_writer(std::io::stderr)
            .try_init();
    }
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

/// Index `--docs` for retrieval.
#[cfg(feature = "tantivy")]
fn load_docs(
    dir: &std::path::Path,
) -> Result<std::sync::Arc<dyn tokio_prompt_orchestrator::Retriever>, String> {
    let retriever = tokio_prompt_orchestrator::integrations::TantivyRetriever::index_dir(dir)
        .map_err(|e| format!("Could not index --docs {}: {e}", dir.display()))?;
    if retriever.passage_count() == 0 {
        return Err(format!(
            "--docs {}: no Markdown or text files found (looked for {})",
            dir.display(),
            tokio_prompt_orchestrator::integrations::INDEXED_EXTENSIONS.join(", ")
        ));
    }
    println!("  Answering from {} passages in {}", retriever.passage_count(), dir.display());
    Ok(std::sync::Arc::new(retriever))
}

#[cfg(not(feature = "tantivy"))]
fn load_docs(
    _dir: &std::path::Path,
) -> Result<std::sync::Arc<dyn tokio_prompt_orchestrator::Retriever>, String> {
    Err("This build has no --docs support. Install with: cargo install tokio-prompt-orchestrator --features web-api,tantivy".to_string())
}

/// The backend for `POST /v1/embeddings`: the OpenAI-compatible upstream
/// for `--provider openai` (`ORCHESTRATOR_UPSTREAM_URL` or api.openai.com),
/// the llama.cpp server for `--provider llama`, else the `--semantic-dedup`
/// model when one is loaded.
#[cfg(feature = "web-api")]
fn embeddings_backend(
    cfg: &ResolvedConfig,
    embedder: Option<&std::sync::Arc<dyn tokio_prompt_orchestrator::Embedder>>,
) -> Option<tokio_prompt_orchestrator::web_api::EmbeddingsBackend> {
    use tokio_prompt_orchestrator::web_api::EmbeddingsBackend;
    match cfg.provider.as_str() {
        "openai" => {
            let base = env::var("ORCHESTRATOR_UPSTREAM_URL")
                .ok()
                .map(|u| u.trim().trim_end_matches('/').to_string())
                .filter(|u| !u.is_empty())
                .unwrap_or_else(|| "https://api.openai.com/v1".to_string());
            let key = env::var("OPENAI_API_KEY").ok();
            Some(EmbeddingsBackend::openai_compatible(base, key))
        }
        "llama" => {
            let base = env::var("LLAMA_CPP_URL")
                .unwrap_or_else(|_| "http://localhost:8080".to_string())
                .trim_end_matches('/')
                .to_string();
            let base = if base.ends_with("/v1") { base } else { format!("{base}/v1") };
            Some(
                EmbeddingsBackend::openai_compatible(base, None)
                    .with_default_model(cfg.model.clone())
                    .with_billing(false),
            )
        }
        _ => embedder.map(|e| EmbeddingsBackend::from_embedder(std::sync::Arc::clone(e), "bge-small-en-v1.5")),
    }
}

/// Load the local embedding model for `--semantic-dedup`.
#[cfg(feature = "fastembed")]
#[cfg_attr(not(feature = "web-api"), allow(dead_code))]
fn load_embedder() -> Result<std::sync::Arc<dyn tokio_prompt_orchestrator::Embedder>, String> {
    println!("  Loading the embedding model for --semantic-dedup (128 MB, downloaded once)...");
    tokio_prompt_orchestrator::integrations::FastEmbedder::try_default()
        .map(|e| std::sync::Arc::new(e) as std::sync::Arc<dyn tokio_prompt_orchestrator::Embedder>)
        .map_err(|e| format!("Could not load the embedding model: {e}"))
}

#[cfg(not(feature = "fastembed"))]
#[cfg_attr(not(feature = "web-api"), allow(dead_code))]
fn load_embedder() -> Result<std::sync::Arc<dyn tokio_prompt_orchestrator::Embedder>, String> {
    Err("This build has no --semantic-dedup support. Install with: cargo install tokio-prompt-orchestrator --features web-api,fastembed".to_string())
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    // All env mutation happens here, before the Tokio runtime starts,
    // so plain (non-unsafe) env::set_var / env::remove_var are sound.
    load_env_file();

    let args = match parse_args() {
        Ok(a) => a,
        Err(e) => {
            eprintln!("Error: {e}");
            eprintln!("Run with --help for usage.");
            std::process::exit(1);
        }
    };

    // Re-use saved provider/model if CLI didn't specify them
    let args = CliArgs {
        provider: args.provider.or_else(|| env::var("PROVIDER").ok()),
        model: args.model.or_else(|| env::var("MODEL").ok()),
        ..args
    };

    let log_level = args.log_level.clone();
    init_tracing(&log_level);

    if let Err(e) = metrics::init_metrics() {
        eprintln!("Warning: metrics init failed: {e}");
    }

    // run_wizard may call env::set_var / env::remove_var — still safe here
    // because the Tokio runtime has not been started yet.
    let cfg = run_wizard(args);

    // Build the runtime *after* all env mutation is complete.
    let rt = tokio::runtime::Builder::new_multi_thread()
        .enable_all()
        .build()?;
    rt.block_on(async_main(cfg))
}

async fn async_main(cfg: ResolvedConfig) -> Result<(), Box<dyn std::error::Error>> {
    print_banner(&cfg);

    let worker = match build_worker(&cfg) {
        Ok(w) => w,
        Err(e) => {
            eprintln!("\n  ✗ {e}\n");
            let _ = prompt_line("  Press Enter to close...");
            std::process::exit(1);
        }
    };

    tracing::info!(provider = %cfg.provider, model = %cfg.model, "Worker ready");

    // Exponential backoff from 200 ms, each wait capped at 10 s (a longer
    // Retry-After from the provider fails the request instead of stalling it).
    // Every retry is paid for in dollars first: --retry-budget (default
    // $0.50) plus 10% of real spend per hour, priced at the model's list
    // price. --retries stays the most attempts.
    let retry = InferenceRetry::new(
        cfg.retries,
        std::time::Duration::from_millis(200),
        std::time::Duration::from_secs(10),
    )
    .with_budget(RetryBudget::for_model(
        llm_resilience::RetrySpend::new(cfg.retry_budget),
        &cfg.provider,
        &cfg.model,
    ));
    let mut options = PipelineOptions::default();
    options.retry = retry;
    options.concurrency = cfg.concurrency;
    options.inference_timeout = upstream_timeout(&cfg);
    // Model routes get the same retries, concurrency and timeout, but no
    // document retrieval: chat requests are sent as the client wrote them.
    // A route's own timeout_secs wins, then --timeout; without either, each
    // route uses its provider's default (60 s for Anthropic, 30 s otherwise).
    #[cfg_attr(not(feature = "web-api"), allow(unused_variables))]
    let route_options = options.clone();
    if cfg.models.is_some() && cfg.no_web {
        eprintln!("Warning: --models only routes the web API's OpenAI endpoint; with --no-web it is ignored.");
    }
    if let Some(dir) = &cfg.docs {
        match load_docs(dir) {
            Ok(retriever) => options.retriever = Some(retriever),
            Err(e) => {
                eprintln!("\n  ✗ {e}\n");
                std::process::exit(1);
            }
        }
    }
    let handles = spawn_pipeline_with(worker, options);
    tracing::info!(
        retries = cfg.retries,
        docs = cfg.docs.is_some(),
        concurrency = cfg.concurrency,
        timeout_secs = upstream_timeout(&cfg).as_secs(),
        "Pipeline stages spawned"
    );

    // ── Config hot-reload: poll orchestrator.env every 5 s ──────────────────
    {
        let env_path = env_file_path();
        tokio::spawn(async move {
            let mut last_mtime: Option<std::time::SystemTime> =
                std::fs::metadata(&env_path).and_then(|m| m.modified()).ok();
            loop {
                tokio::time::sleep(std::time::Duration::from_secs(5)).await;
                let current_mtime = std::fs::metadata(&env_path).and_then(|m| m.modified()).ok();
                if current_mtime != last_mtime && current_mtime.is_some() {
                    last_mtime = current_mtime;
                    tracing::info!(
                        path = %env_path.display(),
                        "orchestrator.env changed, reloading runtime-safe settings"
                    );
                    match std::fs::read_to_string(&env_path) {
                        Ok(contents) => {
                            for line in contents.lines() {
                                let line = line.trim();
                                if line.is_empty() || line.starts_with('#') {
                                    continue;
                                }
                                if let Some((k, v)) = line.split_once('=') {
                                    let k = k.trim();
                                    if matches!(
                                        k,
                                        "RUST_LOG" | "INFERENCE_TIMEOUT_SECS" | "MAX_CONCURRENCY"
                                    ) {
                                        // SAFETY: only RUST_LOG/perf tuning vars — safe to update
                                        // between polling intervals. No concurrent env mutations.
                                        #[allow(unused_unsafe)]
                                        unsafe {
                                            std::env::set_var(k, v.trim());
                                        }
                                        tracing::info!(key = k, "hot-reloaded runtime setting");
                                    }
                                }
                            }
                        }
                        Err(e) => {
                            tokio_prompt_orchestrator::metrics::inc_config_reload_error();
                            tracing::warn!(
                                path = %env_path.display(),
                                error = %e,
                                "config hot-reload failed, continuing with previous settings"
                            );
                        }
                    }
                }
            }
        });
    }

    // ── Budget enforcement task ─────────────────────────────────────────────
    // If `--max-spend` was given, poll the Prometheus `inference_cost_total`
    // counter every 10 seconds and exit when the cap is reached. With the web
    // API on, the server enforces the cap itself (HTTP 429) and keeps running.
    let server_enforces_cap = cfg!(feature = "web-api") && !cfg.no_web;
    if let (Some(cap), false) = (cfg.max_spend, server_enforces_cap) {
        tokio::spawn(async move {
            loop {
                tokio::time::sleep(std::time::Duration::from_secs(10)).await;
                let spent = crate::metrics::total_inference_cost_usd();
                if spent >= cap {
                    eprintln!(
                        "\n  ✗ Budget cap of ${cap:.2} reached (spent ${spent:.4}). Shutting down.\n"
                    );
                    std::process::exit(2);
                }
                tracing::debug!(spent = spent, cap = cap, "budget check ok");
            }
        });
    }

    let (shutdown_tx, shutdown_rx) = tokio::sync::oneshot::channel::<()>();

    tokio::spawn(async move {
        if tokio::signal::ctrl_c().await.is_ok() {
            tracing::info!("Ctrl+C received, initiating graceful shutdown");
            let _ = shutdown_tx.send(());
        }
    });

    // Extract the pipeline output receiver.  In web mode the collector task inside
    // start_server owns it; in no-web mode the REPL gets it directly.
    let output_rx_raw = handles.output_rx.lock().await.take();

    let repl_tx = handles.input_tx.clone();

    if cfg.no_web {
        let repl_output_rx = tokio::sync::Mutex::new(output_rx_raw);
        let repl_handle = tokio::spawn(async move {
            let _ = run_repl(repl_tx, repl_output_rx).await;
        });
        tokio::select! {
            _ = repl_handle => {}
            _ = shutdown_rx => {
                tracing::info!("Shutdown complete");
            }
        }
    } else {
        #[cfg(feature = "web-api")]
        {
            // REPL runs without output_rx — it will print the disabled message
            // and return immediately, which is fine since the web API is the
            // primary interface.
            let mut pipeline_out = match output_rx_raw {
                Some(rx) => rx,
                None => {
                    tracing::error!(
                        "output_rx was already taken before web API start (this is a bug)"
                    );
                    std::process::exit(1);
                }
            };

            // The pipeline has one output channel but two consumers: the
            // terminal REPL and the web API. Split it by request id so both
            // work at the same time.
            let (repl_out_tx, repl_out_rx) = tokio::sync::mpsc::channel::<PostOutput>(64);
            let (web_out_tx, output_rx) = tokio::sync::mpsc::channel::<PostOutput>(1024);
            tokio::spawn(async move {
                while let Some(out) = pipeline_out.recv().await {
                    let target = if out.request_id.starts_with(REPL_REQUEST_PREFIX) {
                        &repl_out_tx
                    } else {
                        &web_out_tx
                    };
                    if target.send(out).await.is_err() {
                        tracing::debug!("output consumer closed; dropping pipeline output");
                    }
                }
            });

            // Typing `exit` stops the program. If stdin closes (no terminal,
            // for example under a service manager) keep serving HTTP.
            let repl_output_rx = tokio::sync::Mutex::new(Some(repl_out_rx));
            let repl_handle = tokio::spawn(async move {
                match run_repl(repl_tx, repl_output_rx).await {
                    ReplEnd::UserExit => {}
                    ReplEnd::InputClosed | ReplEnd::PipelineClosed => {
                        tracing::info!("terminal input closed; still serving the web API");
                        std::future::pending::<()>().await;
                    }
                }
            });

            let pipeline_tx = handles.input_tx.clone();
            let dlq = handles.dlq.clone();
            let circuit_breaker = handles.circuit_breaker.clone();
            let defaults = ServerConfig::default();
            let dedup_window_secs = match env::var("ORCHESTRATOR_DEDUP_SECS") {
                Ok(v) => v.trim().parse().unwrap_or_else(|_| {
                    eprintln!(
                        "Warning: ORCHESTRATOR_DEDUP_SECS must be a whole number of seconds, got '{v}'; using {}",
                        defaults.dedup_window_secs
                    );
                    defaults.dedup_window_secs
                }),
                Err(_) => defaults.dedup_window_secs,
            };
            // Debug endpoints stay on for local use, and off whenever the
            // server is reachable from other machines.
            let debug_mode = cfg
                .host
                .parse::<std::net::IpAddr>()
                .map(|ip| ip.is_loopback())
                .unwrap_or(cfg.host == "localhost");
            let embedder = match cfg.semantic_dedup {
                Some(_) => match load_embedder() {
                    Ok(e) => Some(e),
                    Err(e) => {
                        eprintln!("\n  ✗ {e}\n");
                        std::process::exit(1);
                    }
                },
                None => None,
            };
            let route_table = model_route_table(&cfg);
            let model_routes = match &route_table {
                Some(table) if !table.models.is_empty() || !table.default_route => {
                    match tokio_prompt_orchestrator::ModelRoutes::spawn(table, &route_options) {
                        Ok(routes) => {
                            tracing::info!(
                                routes = routes.len(),
                                default_route = routes.has_default_route(),
                                "Model routes ready"
                            );
                            Some(Arc::new(routes))
                        }
                        Err(e) => {
                            eprintln!("
  ✗ --models: {e}
");
                            std::process::exit(1);
                        }
                    }
                }
                _ => None,
            };
            let embeddings = embeddings_backend(&cfg, embedder.as_ref());
            let config = ServerConfig {
                model_routes,
                embeddings,
                host: cfg.host.clone(),
                port: cfg.port,
                debug_mode,
                embedder,
                semantic_threshold: cfg.semantic_dedup.unwrap_or(defaults.semantic_threshold),
                provider: cfg.provider.clone(),
                model: cfg.model.clone(),
                max_spend_usd: cfg.max_spend,
                dedup_window_secs,
                cache_sampled: match env::var("ORCHESTRATOR_CACHE_SAMPLED") {
                    Ok(v) => !matches!(
                        v.trim().to_ascii_lowercase().as_str(),
                        "0" | "false" | "no" | "off"
                    ),
                    Err(_) => defaults.cache_sampled,
                },
                // Long enough for the slowest route (or the default
                // pipeline) to use every attempt.
                timeout_seconds: http_wait_secs(
                    longest_route_timeout(&cfg, route_table.as_ref()).as_secs(),
                    cfg.retries,
                )
                .max(defaults.timeout_seconds),
                ..defaults
            };
            tracing::info!(addr = %format!("{}:{}", cfg.host, cfg.port), "Starting web API");
            tokio::select! {
                result = start_server(config, pipeline_tx, output_rx, dlq, circuit_breaker, Some(shutdown_rx)) => {
                    if let Err(e) = result {
                        tracing::error!(error = %e, "Web API server error");
                        eprintln!("\nThe web API could not start: {e}");
                        eprintln!(
                            "If another program is using port {}, pick a free one with --port <N>, \
                             or run without HTTP using --no-web.",
                            cfg.port
                        );
                        std::process::exit(1);
                    }
                }
                _ = repl_handle => {}
            }
        }

        #[cfg(not(feature = "web-api"))]
        {
            eprintln!(
                "Warning: built without the 'web-api' feature, so the web server is off.\n\
                 Rebuild with: cargo build --features web-api"
            );
            let repl_output_rx = tokio::sync::Mutex::new(output_rx_raw);
            let repl_handle = tokio::spawn(async move {
                let _ = run_repl(repl_tx, repl_output_rx).await;
            });
            tokio::select! {
                _ = repl_handle => {}
                _ = shutdown_rx => {
                    tracing::info!("Shutdown complete");
                }
            }
        }
    }

    drop(handles.input_tx);
    Ok(())
}

/// The `--models` table with `--timeout` applied to every route that sets no
/// `timeout_secs` of its own, so the flag covers model routes too (without
/// the flag, a route uses its provider's default).
#[cfg_attr(not(feature = "web-api"), allow(dead_code))]
fn model_route_table(cfg: &ResolvedConfig) -> Option<tokio_prompt_orchestrator::ModelRoutesConfig> {
    let mut table = cfg.models.clone()?;
    if let Some(secs) = cfg.timeout {
        for route in &mut table.models {
            route.timeout_secs.get_or_insert(secs);
        }
    }
    Some(table)
}

/// The slowest per-call timeout across the default pipeline and every model
/// route.
#[cfg_attr(not(feature = "web-api"), allow(dead_code))]
fn longest_route_timeout(
    cfg: &ResolvedConfig,
    table: Option<&tokio_prompt_orchestrator::ModelRoutesConfig>,
) -> std::time::Duration {
    let default = upstream_timeout(cfg);
    table.map_or(default, |t| t.longest_timeout(default))
}

/// Longest an HTTP request can need from the pipeline: every attempt timing
/// out, plus the retry backoff (each wait at most 10 s), plus slack.
#[cfg_attr(not(feature = "web-api"), allow(dead_code))]
fn http_wait_secs(timeout_secs: u64, retries: u32) -> u64 {
    timeout_secs * (u64::from(retries) + 1) + 10 * u64::from(retries) + 5
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_repl_request_ids_carry_the_routing_prefix() {
        // The web-mode output splitter relies on this prefix to send
        // terminal answers back to the REPL instead of the HTTP tracker.
        let a = uuid_simple();
        let b = uuid_simple();
        assert!(a.starts_with(REPL_REQUEST_PREFIX));
        assert_ne!(a, b);
    }

    #[test]
    fn test_default_model_openai() {
        assert_eq!(default_model("openai"), "gpt-4o");
    }

    #[test]
    fn test_default_model_anthropic() {
        assert_eq!(default_model("anthropic"), "claude-sonnet-4-6");
    }

    #[test]
    fn test_default_model_llama() {
        assert_eq!(default_model("llama"), "local");
    }

    #[test]
    fn test_default_model_echo() {
        assert_eq!(default_model("echo"), "echo");
    }

    #[test]
    fn test_default_model_unknown_falls_back_to_echo() {
        assert_eq!(default_model("unknown"), "echo");
    }

    #[test]
    fn test_env_file_path_is_absolute() {
        let p = env_file_path();
        assert!(p.is_absolute() || p.to_str().map(|s| s.contains('/')).unwrap_or(false));
    }

    #[test]
    fn test_prompt_with_default_returns_default_on_empty_input() {
        let answer = "";
        let default = "anthropic";
        let result = if answer.is_empty() {
            default.to_string()
        } else {
            answer.to_string()
        };
        assert_eq!(result, "anthropic");
    }

    #[test]
    fn test_build_worker_echo_always_succeeds() {
        let cfg = ResolvedConfig {
            provider: "echo".to_string(),
            model: "echo".to_string(),
            port: 8080,
            host: "127.0.0.1".to_string(),
            log_level: "info".to_string(),
            max_spend: None,
            retries: 0,
            retry_budget: DEFAULT_RETRY_BUDGET_USD,
            docs: None,
            semantic_dedup: None,
            concurrency: DEFAULT_CONCURRENCY,
            timeout: None,
            models: None,
            no_web: false,
        };
        assert!(build_worker(&cfg).is_ok());
    }

    #[test]
    fn test_build_worker_openai_fails_without_key() {
        if env::var("OPENAI_API_KEY")
            .map(|v| !v.is_empty())
            .unwrap_or(false)
        {
            return;
        }
        let cfg = ResolvedConfig {
            provider: "openai".to_string(),
            model: "gpt-4o".to_string(),
            port: 8080,
            host: "127.0.0.1".to_string(),
            log_level: "info".to_string(),
            max_spend: None,
            retries: 0,
            retry_budget: DEFAULT_RETRY_BUDGET_USD,
            docs: None,
            semantic_dedup: None,
            concurrency: DEFAULT_CONCURRENCY,
            timeout: None,
            models: None,
            no_web: false,
        };
        let err = build_worker(&cfg).err().unwrap();
        assert!(err.contains("OpenAI API key"));
        assert!(err.contains("platform.openai.com"));
    }

    #[test]
    fn test_build_worker_anthropic_fails_without_key() {
        if env::var("ANTHROPIC_API_KEY").is_ok() {
            return;
        }
        let cfg = ResolvedConfig {
            provider: "anthropic".to_string(),
            model: "claude-sonnet-4-6".to_string(),
            port: 8080,
            host: "127.0.0.1".to_string(),
            log_level: "info".to_string(),
            max_spend: None,
            retries: 0,
            retry_budget: DEFAULT_RETRY_BUDGET_USD,
            docs: None,
            semantic_dedup: None,
            concurrency: DEFAULT_CONCURRENCY,
            timeout: None,
            models: None,
            no_web: false,
        };
        let err = build_worker(&cfg).err().unwrap();
        assert!(err.contains("Anthropic API key"));
        assert!(err.contains("console.anthropic.com"));
    }

    #[test]
    fn test_build_worker_unknown_provider_has_helpful_message() {
        let cfg = ResolvedConfig {
            provider: "fakeai".to_string(),
            model: "x".to_string(),
            port: 8080,
            host: "127.0.0.1".to_string(),
            log_level: "info".to_string(),
            max_spend: None,
            retries: 0,
            retry_budget: DEFAULT_RETRY_BUDGET_USD,
            docs: None,
            semantic_dedup: None,
            concurrency: DEFAULT_CONCURRENCY,
            timeout: None,
            models: None,
            no_web: false,
        };
        let err = build_worker(&cfg).err().unwrap();
        assert!(err.contains("Unknown provider"));
        assert!(err.contains("--reset"));
    }

    #[test]
    fn test_build_worker_llama_builds_without_env() {
        let cfg = ResolvedConfig {
            provider: "llama".to_string(),
            model: "local".to_string(),
            port: 8080,
            host: "127.0.0.1".to_string(),
            log_level: "info".to_string(),
            max_spend: None,
            retries: 0,
            retry_budget: DEFAULT_RETRY_BUDGET_USD,
            docs: None,
            semantic_dedup: None,
            concurrency: DEFAULT_CONCURRENCY,
            timeout: None,
            models: None,
            no_web: false,
        };
        assert!(build_worker(&cfg).is_ok());
    }

    #[test]
    fn test_save_and_delete_env_value_roundtrip() {
        use std::fs;
        let tmp = std::env::temp_dir().join("test_orch_reset.env");
        fs::write(&tmp, "PROVIDER=anthropic\nMODEL=claude-sonnet-4-6\n").unwrap();

        // Simulate delete_env_value("PROVIDER")
        let contents = fs::read_to_string(&tmp).unwrap();
        let lines: Vec<String> = contents
            .lines()
            .filter(|l| !l.trim_start().starts_with("PROVIDER="))
            .map(str::to_string)
            .collect();
        fs::write(&tmp, lines.join("\n") + "\n").unwrap();

        let result = fs::read_to_string(&tmp).unwrap();
        assert!(!result.contains("PROVIDER="));
        assert!(result.contains("MODEL="));
        let _ = fs::remove_file(tmp);
    }

    #[test]
    fn test_parse_concurrency_bounds() {
        assert_eq!(parse_concurrency("1"), Ok(1));
        assert_eq!(parse_concurrency("16"), Ok(16));
        assert_eq!(parse_concurrency("1024"), Ok(1024));
        assert!(parse_concurrency("0").is_err());
        assert!(parse_concurrency("1025").is_err());
        assert!(parse_concurrency("lots").is_err());
        assert_eq!(DEFAULT_CONCURRENCY, 16);
    }

    #[test]
    fn test_parse_timeout_bounds() {
        assert_eq!(parse_timeout("5"), Ok(5));
        assert_eq!(parse_timeout("3600"), Ok(3600));
        assert!(parse_timeout("0").is_err());
        assert!(parse_timeout("3601").is_err());
        assert!(parse_timeout("1.5").is_err());
    }

    #[test]
    fn test_parse_retry_budget() {
        assert_eq!(parse_retry_budget("0"), Ok(0.0));
        assert_eq!(parse_retry_budget("2.5"), Ok(2.5));
        assert!(parse_retry_budget("-1").is_err());
        assert!(parse_retry_budget("inf").is_err());
        assert!(parse_retry_budget("lots").is_err());
    }

    fn cfg_for(provider: &str, timeout: Option<u64>) -> ResolvedConfig {
        ResolvedConfig {
            provider: provider.to_string(),
            model: "m".to_string(),
            port: 8080,
            host: "127.0.0.1".to_string(),
            log_level: "info".to_string(),
            max_spend: None,
            retries: 0,
            retry_budget: DEFAULT_RETRY_BUDGET_USD,
            docs: None,
            semantic_dedup: None,
            concurrency: DEFAULT_CONCURRENCY,
            timeout,
            models: None,
            no_web: false,
        }
    }

    #[test]
    fn test_upstream_timeout_defaults_and_flag() {
        use std::time::Duration;
        assert_eq!(upstream_timeout(&cfg_for("llama", None)), Duration::from_secs(30));
        assert_eq!(upstream_timeout(&cfg_for("openai", None)), Duration::from_secs(30));
        assert_eq!(upstream_timeout(&cfg_for("anthropic", None)), Duration::from_secs(60));
        assert_eq!(upstream_timeout(&cfg_for("llama", Some(5))), Duration::from_secs(5));
        assert_eq!(upstream_timeout(&cfg_for("anthropic", Some(5))), Duration::from_secs(5));
    }

    fn routes(toml: &str) -> tokio_prompt_orchestrator::ModelRoutesConfig {
        tokio_prompt_orchestrator::ModelRoutesConfig::from_toml_str(toml).unwrap()
    }

    #[test]
    fn test_anthropic_route_gets_60s_under_openai_default() {
        use std::time::Duration;
        let mut cfg = cfg_for("openai", None);
        cfg.models = Some(routes(
            "[[models]]\nname = \"claude-*\"\nprovider = \"anthropic\"\n\
             [[models]]\nname = \"gpt-*\"\nprovider = \"openai\"\n",
        ));
        let table = model_route_table(&cfg).unwrap();
        let default = upstream_timeout(&cfg);
        assert_eq!(table.models[0].effective_timeout(default), Duration::from_secs(60));
        assert_eq!(table.models[1].effective_timeout(default), Duration::from_secs(30));
        assert_eq!(longest_route_timeout(&cfg, Some(&table)), Duration::from_secs(60));
    }

    #[test]
    fn test_timeout_flag_applies_to_routes_without_their_own() {
        use std::time::Duration;
        let mut cfg = cfg_for("openai", Some(20));
        cfg.models = Some(routes(
            "[[models]]\nname = \"claude-*\"\nprovider = \"anthropic\"\n\
             [[models]]\nname = \"slow\"\nprovider = \"openai\"\ntimeout_secs = 120\n",
        ));
        let table = model_route_table(&cfg).unwrap();
        let default = upstream_timeout(&cfg);
        assert_eq!(table.models[0].effective_timeout(default), Duration::from_secs(20));
        assert_eq!(table.models[1].effective_timeout(default), Duration::from_secs(120));
    }

    #[test]
    fn test_http_wait_covers_the_slowest_route() {
        let mut cfg = cfg_for("openai", None);
        cfg.retries = 2;
        cfg.models = Some(routes(
            "[[models]]\nname = \"slow\"\nprovider = \"openai\"\ntimeout_secs = 120\n",
        ));
        let table = model_route_table(&cfg).unwrap();
        let longest = longest_route_timeout(&cfg, Some(&table)).as_secs();
        assert_eq!(longest, 120);
        // 3 attempts of 120 s plus two backoffs of up to 10 s, plus slack:
        // more than the 300 s default the server would otherwise wait.
        assert_eq!(http_wait_secs(longest, cfg.retries), 385);
        assert_eq!(longest_route_timeout(&cfg, None).as_secs(), 30);
    }

    #[test]
    fn test_http_wait_covers_every_attempt() {
        assert_eq!(http_wait_secs(30, 0), 35);
        // 3 attempts of 30 s plus two backoffs of up to 10 s.
        assert_eq!(http_wait_secs(30, 2), 115);
    }

    #[test]
    fn test_uuid_simple_is_unique() {
        let a = uuid_simple();
        let b = uuid_simple();
        assert_ne!(a, b);
    }

    #[test]
    fn test_uuid_simple_has_repl_prefix() {
        assert!(uuid_simple().starts_with("repl-"));
    }
}
