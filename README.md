# tokio-prompt-orchestrator | LLM retry budgets for parallel AI agents

Cap retry spending during provider outages. Stress-test a shared dollar limit in Rust, deduplicate repeated prompts and route OpenAI-compatible requests through the gateway.

**Try it locally** with stable Rust and Cargo from [the repository](https://github.com/Mattbusel/tokio-prompt-orchestrator). Run these commands from the repository root.

```sh
cargo run -p llm-resilience --example retry_storm -- 100 25 32
```

**Sample result** — 32 workers requested 25 cents each. The limiter admitted 4 and blocked 28, reserving $1 against $8 requested.

Arguments are the cap in cents, estimated retry cost in cents and concurrent workers (1 to 128). This exercises RetrySpend in one process. It sends no provider requests. Use a shared coordinator for limits across replicas.

**Replay a mix of provider failures** with a 100-cent budget. Each input row contains the HTTP status and projected retry cost in cents. The command below admits the first retry, skips the invalid request and blocks the last retry. It prints one CSV row per decision and sends no network requests.

```sh
printf '429 75\n400 20\n503 50\n' | cargo run --example retry_trace -- 100
```

LiteLLM offers budgets across keys and teams. Embed this limiter when you need to bound retry costs inside a Rust worker before it resends a request.

[Explore managed spend routing](https://router.tensorust.com/?utm_source=tokio-prompt-orchestrator&utm_campaign=retry)

## Library and installation

English | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md)

[![crates.io](https://img.shields.io/crates/v/tokio-prompt-orchestrator.svg)](https://crates.io/crates/tokio-prompt-orchestrator) [![docs.rs](https://img.shields.io/docsrs/tokio-prompt-orchestrator)](https://docs.rs/tokio-prompt-orchestrator) [![MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![CI](https://github.com/Mattbusel/tokio-prompt-orchestrator/actions/workflows/ci.yml/badge.svg)](https://github.com/Mattbusel/tokio-prompt-orchestrator/actions/workflows/ci.yml)

**Agents repeat themselves. *The bill shouldn't.*** A drop-in, OpenAI-compatible proxy built for fleets of agents. It sends a repeated prompt upstream once, caps retries in dollars instead of attempts, and reserves the spend before the call, not after. It ran 24 Claude Code agents on one RTX 4070 at 26% of the expected API use.

| **+0.5 ms** | **2,000 → 50** | **26%** | **61** |
|---|---|---|---|
| [added per request; LiteLLM added 7.8 ms on the same 4 CPUs](https://github.com/Mattbusel/tokio-prompt-orchestrator/blob/main/bench/vs-litellm/README.md) | [requests over 50 distinct prompts became 50 upstream calls](https://github.com/Mattbusel/tokio-prompt-orchestrator/blob/main/bench/vs-litellm/README.md) | [of the expected API use, 24 Claude Code agents on one RTX 4070](https://github.com/Mattbusel/tokio-prompt-orchestrator) | [GitHub stars](https://github.com/Mattbusel/tokio-prompt-orchestrator/stargazers) |

```sh
docker run --rm -p 8080:8080 ghcr.io/mattbusel/tokio-prompt-orchestrator
```

then `export OPENAI_BASE_URL=http://127.0.0.1:8080/v1` · your OpenAI client now goes through it, no code change · Anthropic, OpenAI, OpenRouter, Groq, vLLM, llama.cpp

**Already done.**

- **Fifteen times less overhead than the incumbent.** On the same 4 CPUs and the same mock upstream it added 0.5 ms per request where LiteLLM added 7.8, and ran 1,217 req/s, the upstream's own ceiling, against 162. [Method and caveats.](https://github.com/Mattbusel/tokio-prompt-orchestrator/blob/main/bench/vs-litellm/README.md)
- **24 coding agents on one gaming GPU.** It ran 24 Claude Code agents on a single RTX 4070 and cut API use to 26% of what was expected.
- **It counted what agents pay for twice.** Across 174,815 model calls in 6,669 public SWE-agent runs, 7.2% repeated the previous action and got the identical answer back, burning 10.9% of the tokens. [The findings.](https://github.com/Mattbusel/tokio-prompt-orchestrator/blob/main/docs/burn-findings.md)
- **Retries written in dollars.** A retry count says nothing about money. `--retry-budget` refuses the retry that does not fit, never retries a 4xx, and the spend cap is reserved before the call, because a budget checked afterwards is a receipt.
- **16 MB. Ready in 0.17 seconds.** A 16 MB image against 404 MB, 55 MB of memory at idle against 347 MB, first answer 0.17 s after start.
- **Docker, Helm, Cargo.** One container, one Helm chart, one crate. Point any OpenAI SDK at it and nothing else changes.

**Where this goes.**

- **The front door for every agent fleet.** When one engineer runs dozens of agents, the proxy is where cost, rate and failure get decided. Built so that layer costs half a millisecond.
- **Spend as a control signal.** Dollars, not attempts, decide what retries, what waits and what is refused.
- **Memory before the model.** Every question a fleet has already asked answered without a network round trip.

> **Tensorust Spend Router:** Picks the cheapest model that keeps quality for each prompt, plus a grounding check on every answer. Built to sit behind a gateway like this one. [See the Spend Router](https://router.tensorust.com)

Project site: https://mattbusel.github.io/tokio-prompt-orchestrator/

## How much are you paying twice?

```sh
cargo install --locked tokio-prompt-orchestrator --features cli --bin burn
burn your_request_log.jsonl          # OpenAI-style logs, LiteLLM spend logs, Helicone/Langfuse exports
burn audit path/to/your/agent        # retry code with no stop, no dollar cap, or retries on a 4xx
```

What it found in public data ([method and numbers](docs/burn-findings.md)):

- **SWE-agent trajectories** (nebius/SWE-agent-trajectories, 6,669 runs, 174,815 model calls): 12,533 calls (7.2%) repeated the previous action and got the identical result back, half of them the same rejected edit re-sent after the same syntax error. They used 10.9% of the tokens, because they happen late, in long contexts. 1,176 of the 6,669 runs (18%) did it at least once.
- **WildChat-1M** (2 of 14 shards, 334,731 real gpt-3.5 and gpt-4 calls from one public app): 5,097 exact repeats within 5 minutes of the same answer, 1.5% of spend at the 2023 list prices; 8,380 (2.3%) within an hour.

## Install

```sh
docker run --rm -p 8080:8080 ghcr.io/mattbusel/tokio-prompt-orchestrator
```

Kubernetes:

```sh
helm install llm-proxy oci://ghcr.io/mattbusel/charts/tokio-prompt-orchestrator   --set provider=openai --set secret.openaiApiKey=$OPENAI_API_KEY --set secret.apiKey=$PROXY_KEY
```

Rust:

```sh
cargo install --locked tokio-prompt-orchestrator --features web-api,tantivy
```

## Use

```sh
orchestrator --provider echo
export OPENAI_BASE_URL=http://127.0.0.1:8080/v1
```

Your OpenAI client now goes through it. No code change.

Any OpenAI-compatible upstream (OpenRouter, Groq, vLLM): `ORCHESTRATOR_UPSTREAM_URL=https://openrouter.ai/api/v1 orchestrator --provider openai`

## vs LiteLLM

Same mock upstream, same 4 CPUs ([method and caveats](bench/vs-litellm/README.md)):

| | this | LiteLLM |
|---|---|---|
| Memory | 55 MB | 347 MB |
| Added latency | +0.5 ms | +7.8 ms |
| Throughput, 64 in flight | 1,217 req/s | 162 req/s (376 with 4 workers) |
| 2,000 requests, 50 distinct prompts | 50 upstream calls | 2,000 (50 with cache on) |
| Docker image | 16 MB | 404 MB |

LiteLLM does far more: 100+ providers, per-request model and parameters, tools, virtual keys. This one serves one model and ignores the request's `model`, `temperature` and `max_tokens`.

[Docs](https://docs.rs/tokio-prompt-orchestrator) · [crates.io](https://crates.io/crates/tokio-prompt-orchestrator) · [Site](https://tokio-prompt-orchestrator.vercel.app/) · [Releases](https://gitlab.com/mattbusel/tokio-prompt-orchestrator/-/releases)

More: [docs/DETAILS.md](docs/DETAILS.md)

License: MIT