window.BENCHMARK_DATA = {
  "lastUpdate": 1797611439287,
  "repoUrl": "https://github.com/Mattbusel/tokio-prompt-orchestrator",
  "entries": {
    "Pipeline Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4fd847ad65434a19e8fb9cc365fce974b60fa8c",
          "message": "CI: do not cache the bench job's target dir (#10)\n\nA restored partial criterion/ directory made the bench job fail on main\n(Criterion looked for a missing base/sample.json and produced no results).",
          "timestamp": "2026-09-25T16:29:03-04:00",
          "tree_id": "659fd44a38f9bf4b177dd3071cb365267fe39327",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/f4fd847ad65434a19e8fb9cc365fce974b60fa8c"
        },
        "date": 1790368372037,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11148551,
            "range": "± 146498",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51051750,
            "range": "± 190150",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51152847,
            "range": "± 120339",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51063591,
            "range": "± 187687",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 25214,
            "range": "± 817",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 25186,
            "range": "± 499",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 25064,
            "range": "± 877",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9a33e1183362b32f21f7bd174b1b468163812a5",
          "message": "Site, README and visuals from a real llm_pipeline run; fix the web-api binary exiting at startup (#11)\n\n- orchestrator built with web-api (the release binaries) exited right after its\n  banner: the REPL found the output channel taken and ended the program. Split\n  pipeline output by request id so the REPL and HTTP API both work.\n- Banner and --help list the real HTTP routes and the stdio mcp binary; banner\n  box aligns; clear message when the port is in use.\n- New README: banner and terminal captures from real runs, theme-aware\n  architecture diagram, corrected endpoints, config and deployment notes,\n  long reference sections collapsed.\n- Project site in site/ with a replay of the recorded run; the Pages workflow\n  publishes it with rustdoc under /api/ and keeps /dev/bench/.\n- Social preview card at .github/social-preview.png.",
          "timestamp": "2026-09-25T18:49:39-04:00",
          "tree_id": "cfaa38d494552227fd6bd45d860cf9cdcafab5f3",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/d9a33e1183362b32f21f7bd174b1b468163812a5"
        },
        "date": 1790376863501,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11148255,
            "range": "± 142435",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51054346,
            "range": "± 161310",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51073036,
            "range": "± 149945",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51085970,
            "range": "± 118227",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 25137,
            "range": "± 490",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 25116,
            "range": "± 552",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 24889,
            "range": "± 535",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 122,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7f0e2b9b0487e94f829e7c4451e246cda242702b",
          "message": "Release 1.4.1: release binaries keep serving after the banner (#12)",
          "timestamp": "2026-09-25T18:55:44-04:00",
          "tree_id": "6ea7a8360959daad2e960cb0ebcb4707f85b2ab0",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/7f0e2b9b0487e94f829e7c4451e246cda242702b"
        },
        "date": 1790377207987,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11192709,
            "range": "± 95609",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51184673,
            "range": "± 137140",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51049809,
            "range": "± 157798",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51116805,
            "range": "± 154809",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 32972,
            "range": "± 513",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 33203,
            "range": "± 450",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 32830,
            "range": "± 331",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 156,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fbe8cedd3840cb602edc7ad7ccd1d9f7065df455",
          "message": "1.4.2: one-line installs, demo GIF, README that starts with what it does, friendlier CLI errors (#13)",
          "timestamp": "2026-09-25T19:53:44-04:00",
          "tree_id": "67cebe34bf39b99374423676b68642ef0d792ee2",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/fbe8cedd3840cb602edc7ad7ccd1d9f7065df455"
        },
        "date": 1790380789456,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11092404,
            "range": "± 127611",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51158484,
            "range": "± 203991",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51082850,
            "range": "± 141051",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51033299,
            "range": "± 124956",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 31809,
            "range": "± 2978",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 31193,
            "range": "± 3165",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 30462,
            "range": "± 2829",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 210,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fbe8cedd3840cb602edc7ad7ccd1d9f7065df455",
          "message": "1.4.2: one-line installs, demo GIF, README that starts with what it does, friendlier CLI errors (#13)",
          "timestamp": "2026-09-25T19:53:44-04:00",
          "tree_id": "67cebe34bf39b99374423676b68642ef0d792ee2",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/fbe8cedd3840cb602edc7ad7ccd1d9f7065df455"
        },
        "date": 1790383710078,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11160876,
            "range": "± 193893",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51188919,
            "range": "± 160289",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51101403,
            "range": "± 171713",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51142408,
            "range": "± 216830",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 39679,
            "range": "± 1640",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 39516,
            "range": "± 1398",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 39654,
            "range": "± 1283",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 158,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe14c9cc219f331bc83240978263e1a525b5473a",
          "message": "CI: benchmark alerts comment instead of failing main (runner noise) (#15)",
          "timestamp": "2026-09-25T21:01:17-04:00",
          "tree_id": "b9c230d623881507d3790043966a799ef04c8e54",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/fe14c9cc219f331bc83240978263e1a525b5473a"
        },
        "date": 1790384753063,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11180484,
            "range": "± 105619",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51091150,
            "range": "± 166115",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51123392,
            "range": "± 157580",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51162128,
            "range": "± 177224",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 32062,
            "range": "± 448",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 31887,
            "range": "± 575",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 32018,
            "range": "± 408",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 162,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "11069edbdabf896e96697e9e5d06bbcc71d574e4",
          "message": "1.6.0: retries that actually happen, a bounded dedup cache, exact OpenAI token counts\n\n- backon: transient model errors (429, 5xx, network) are retried with jittered exponential\n  backoff, honouring Retry-After up to the cap; auth, config and budget errors never retry, and\n  all tries of one request count once for the circuit breaker. Before this, the [resilience]\n  retry_attempts / retry_base_ms / retry_max_ms settings were read and ignored. New CLI flag\n  --retries N (ORCHESTRATOR_RETRIES), spawn_pipeline_with_retry, InferenceRetry, and the\n  orchestrator_inference_retries_total metric. Retries stay off by default in the CLI.\n- moka: the deduplicator was an unbounded map swept once a minute, so a flood of distinct\n  prompts could grow memory without limit. Now at most 100,000 keys, expired entries never\n  served, no sweeper task, two race bugs fixed; dedup keys move from 64-bit FNV to 128-bit\n  SHA-256 so different prompts cannot collide.\n- tiktoken-rs: exact OpenAI token counts for the proxy's usage, the spend cap and\n  CostEstimator (new tiktoken feature, on with web-api); other models keep the estimate.\n- prometheus 0.14 without protobuf, which clears RUSTSEC-2024-0437; std LazyLock replaces\n  lazy_static.\n\nBehaviour changes are in the CHANGELOG: config files that set retry_attempts now really retry,\ndedup key format changed, retry_inference no longer retries AuthFailed/ConfigError/Other.\nTests: 1386 lib tests pass (2356 with full, tui, mcp, self-improving, schema, dashboard,\nzipkin, datadog), 132 doc tests, all previously compiling integration suites pass.",
          "timestamp": "2026-10-03T00:07:49-04:00",
          "tree_id": "9a58c807f888f90dee9e997140f056d7c2c5087e",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/11069edbdabf896e96697e9e5d06bbcc71d574e4"
        },
        "date": 1791000726446,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11188778,
            "range": "± 107058",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51249266,
            "range": "± 129239",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51131763,
            "range": "± 133449",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51111903,
            "range": "± 139931",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 32915,
            "range": "± 373",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 32771,
            "range": "± 808",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 32881,
            "range": "± 328",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 176,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "a55ef733fd391c78f238346f8a5bc396291c09e9",
          "message": "2.0.0: Anthropic endpoint, semantic dedup, answers from your documents, and it plugs into async-openai, genai, rig and tower\n\nNew\n- POST /v1/messages: the Anthropic Messages API (text, system prompt, streaming with the full event sequence, x-api-key auth) with the same dedup, circuit breaker and spend cap as the OpenAI endpoint. Verified with the official anthropic Python SDK (messages.create and messages.stream) against the real binary.\n- Semantic dedup with real embeddings: Embedder trait, FastEmbedder (fastembed, local BGE-small, no API key), OpenAiEmbedder, GenaiEmbedder. Deduplicator::with_embedder / check_and_register_semantic, ServerConfig::embedder, orchestrator --semantic-dedup. Measured on BGE-small: \"Convert 10 miles to kilometers\" vs \"Convert 10 kilometers to miles\" scores 0.99, above every real paraphrase, so a hit must also pass same_specifics (same numbers, shared words in the same order). On the test pairs at 0.93: 4 of 5 paraphrases reuse the answer, 0 of 5 different questions do.\n- Retrieval: Retriever trait, TantivyRetriever (tantivy BM25 with English stemming over a folder of Markdown/text), spawn_pipeline_with + PipelineOptions, orchestrator --docs <folder>. Retrieval errors and timeouts send the prompt without context, never drop it. Release binaries include it.\n- Integrations, each a cargo feature and a ModelWorker: AsyncOpenAiWorker, GenaiWorker, RigWorker, and tower ServiceWorker / WorkerService. Tested end to end against a mock OpenAI server (reply, stream, 401 not retried, 429 backs off).\n- web_api::serve_pipeline, DeadLetterQueue::snapshot.\n\nFixed\n- Prompts reach the model as written. The Retrieve stage wrapped every prompt from the CLI, REST, WebSocket and MCP paths in invented \"CONTEXT: Retrieved documents for ... User Query: ... Assistant:\" text and slept 5 ms per request.\n- ServerConfig::default bound 0.0.0.0 with debug endpoints on and no key: now 127.0.0.1, debug off.\n- Partial ServerConfig JSON/TOML failed to load; the DLQ debug endpoint and MCP dump_dlq drained and re-pushed the queue; semantic dedup returned an empty answer on a hit and its store grew without limit; stage spans were held across .await.\n- cargo-binstall pointed at GitHub-style URLs that redirect to a sign-in page on GitLab; verified against the 1.5.0 release for Linux and Windows.\n- Four web examples and seven test suites no longer compiled; CI only ran --lib. CI now runs every test target, example and doctest. Eighteen self_modify tests that run cargo on the repository are #[ignore].\n\nChanged (breaking)\n- Default build 219 -> 167 crates: OpenTelemetry behind `otel` (no gRPC stack), notify behind `hot-reload`, clap behind `cli`.\n- OrchestratorError is #[non_exhaustive]; axum 0.8, tower 0.5, tower-http 0.6.\n- Minimum Rust 1.88 (1.85 no longer built with current dependencies). Feature minimums: tantivy 1.90, rig 1.95, fastembed 1.88.\n\nTests: 3069 passed, 0 failed (lib, integration, examples; 21 ignored on purpose) and 135 doctests with full tui mcp self-improving distributed schema tower async-openai genai tantivy; rig end to end on Rust 1.98.1; fastembed real-model tests passed. cargo clippy --all-targets: 0 errors.",
          "timestamp": "2026-10-04T00:00:39-04:00",
          "tree_id": "eabfdd657566d09f4bfb2f54f85ffe68a7b55f38",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/a55ef733fd391c78f238346f8a5bc396291c09e9"
        },
        "date": 1791086690762,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11168784,
            "range": "± 127303",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51148801,
            "range": "± 146558",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51199168,
            "range": "± 187180",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51279807,
            "range": "± 286564",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 37903,
            "range": "± 1198",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 37558,
            "range": "± 1165",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 37854,
            "range": "± 1915",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 148,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "d86c02869f805eb38cc014629835f6dff120aea2",
          "message": "CI: build test binaries without debug info so the full-feature test job fits on the runner\n\nThe 2.0.0 test job linked ~60 test binaries with every feature and the\nrunner's linker died with SIGBUS (disk full). No test had run; the suite\npasses locally (3069 tests, 0 failed).",
          "timestamp": "2026-10-04T00:06:59-04:00",
          "tree_id": "51e79886a2f984e27effdabd397bec32ec6ee15e",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/d86c02869f805eb38cc014629835f6dff120aea2"
        },
        "date": 1791087062621,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11195074,
            "range": "± 140333",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51286058,
            "range": "± 143581",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51154352,
            "range": "± 154791",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51198914,
            "range": "± 162308",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 32122,
            "range": "± 655",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 31924,
            "range": "± 530",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 31811,
            "range": "± 397",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 171,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "af07270f1a0eefd03c2794d53de00cef7cb6461f",
          "message": "2.0.1: cargo binstall works on Linux and Windows\n\n- coordinator and validate need the cli feature (with replay), so binstall\n  and a plain cargo install get exactly the orchestrator binary the release\n  ships. binstall refused 2.0.0 because those two were missing from the\n  archive.\n- Windows binstall uses a .zip with the Linux archive's layout; the\n  single-file .exe format mapped every declared binary to one path.\n- Verified with cargo binstall --dry-run against the real release assets\n  for x86_64-unknown-linux-gnu and x86_64-pc-windows-msvc.",
          "timestamp": "2026-10-04T00:20:05-04:00",
          "tree_id": "bd4aabe8e2639aea914ee7c22b2178fd673e19fc",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/af07270f1a0eefd03c2794d53de00cef7cb6461f"
        },
        "date": 1791087800745,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11186379,
            "range": "± 97228",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51037037,
            "range": "± 141503",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51076290,
            "range": "± 13878",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51082536,
            "range": "± 128945",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 23237,
            "range": "± 3551",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 22789,
            "range": "± 1144",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 22632,
            "range": "± 577",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 186,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "b769281e1c305c8a8495409b6eddae863fa3a588",
          "message": "README: Simplified Chinese, Japanese and Korean translations",
          "timestamp": "2026-10-09T17:05:21-04:00",
          "tree_id": "e5eff9e254c505ea4d225840a5dcc6f2713584f4",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/b769281e1c305c8a8495409b6eddae863fa3a588"
        },
        "date": 1791580224734,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11131084,
            "range": "± 139641",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51212403,
            "range": "± 171691",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51106976,
            "range": "± 169067",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51078101,
            "range": "± 242821",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 38070,
            "range": "± 1126",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 37514,
            "range": "± 1385",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 37656,
            "range": "± 1282",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 165,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "66a3fcafb5b6335b53ca1fbd0ef2ddcd7d07408b",
          "message": "Site: Simplified Chinese, Japanese and Korean pages",
          "timestamp": "2026-10-09T18:11:06-04:00",
          "tree_id": "c0c6a629efb01cfb9ec36cfa5f065c7eab9cc4e5",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/66a3fcafb5b6335b53ca1fbd0ef2ddcd7d07408b"
        },
        "date": 1791584182359,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11138858,
            "range": "± 150057",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51155367,
            "range": "± 127744",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51127486,
            "range": "± 179256",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51211211,
            "range": "± 353327",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 37493,
            "range": "± 1346",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 37758,
            "range": "± 1704",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 37051,
            "range": "± 1644",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "289e711bd7248e0dac3fedb56685ee76c298d24f",
          "message": "Point site links at tensorust.com",
          "timestamp": "2026-10-15T03:47:28-04:00",
          "tree_id": "31fe52a16544ed79c329673759556e53f378ba69",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/289e711bd7248e0dac3fedb56685ee76c298d24f"
        },
        "date": 1792050679918,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11131311,
            "range": "± 135980",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51072822,
            "range": "± 291482",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51113088,
            "range": "± 145543",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51117370,
            "range": "± 128286",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 25408,
            "range": "± 519",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 25308,
            "range": "± 422",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 25193,
            "range": "± 1227",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 113,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "b77693a2a16de89539887d70cd8f37c7744449c8",
          "message": "2.0.2: rustls security update, CI green on Rust 1.99, GitHub as repository\n\n- Cargo.lock: rustls 0.23.45 -> 0.23.46 (RUSTSEC-2026-0346, -0347, -0348, -0349).\n- Clean clippy and rustdoc on Rust 1.99 with -D warnings: is_multiple_of,\n  fetch_update kept behind allow(deprecated) for the 1.88 MSRV, redundant\n  intra-doc links, feature-gated dead code in the orchestrator binary.\n- Cargo.toml: repository points at GitHub; cargo binstall URLs name the GitLab\n  releases directly.\n- README: CI and MSRV badges, GitHub/GitLab line. New V2 social preview image.",
          "timestamp": "2026-10-17T18:01:14-04:00",
          "tree_id": "03b80bbc5aacbc1314883fd7b6b709ea56ac6d04",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/b77693a2a16de89539887d70cd8f37c7744449c8"
        },
        "date": 1792274678455,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11071293,
            "range": "± 133245",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51001280,
            "range": "± 257246",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51192177,
            "range": "± 126837",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51095478,
            "range": "± 140047",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 24755,
            "range": "± 411",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 24981,
            "range": "± 393",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 24871,
            "range": "± 391",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 130,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "557a239f5a7b16ac9224a3aa7d53e2c4209be884",
          "message": "Deploy site: build rustdoc on stable without --cfg docsrs (doc_cfg is nightly-only)",
          "timestamp": "2026-10-17T18:41:41-04:00",
          "tree_id": "a161ae2346cc98ce84e701b065a0e434440e3ff0",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/557a239f5a7b16ac9224a3aa7d53e2c4209be884"
        },
        "date": 1792277140162,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11147894,
            "range": "± 160446",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51172313,
            "range": "± 149334",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51141288,
            "range": "± 171647",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51164269,
            "range": "± 303160",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 37739,
            "range": "± 2635",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 37529,
            "range": "± 1513",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 37635,
            "range": "± 1726",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 168,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "1f251b83aa9b6e675eea7ab51ecf03511f52f2cf",
          "message": "Concurrent upstream workers, x-should-retry on breaker rejects, --timeout flag\n\n- The orchestrator server ran one inference task, so different prompts sent\n  at once queued behind each other (20 prompts x 1.5 s = 30 s). The inference\n  stage is now a pool: PipelineOptions::concurrency, default 16, and\n  --concurrency <N>. Identical in-flight requests still share one call.\n- The per-call timeout ran outside the circuit breaker, so a hung provider\n  never counted as a failure. It now runs inside: timeouts open the breaker.\n  PipelineOptions::inference_timeout and --timeout <seconds> (default 30 s,\n  60 s for anthropic).\n- 503 circuit_open responses carry x-should-retry: false and a Retry-After\n  from the breaker's next probe time (CircuitBreaker::retry_after_sync), so\n  OpenAI/Anthropic SDKs stop retrying refused requests.\n- stages.inference.timeout_ms keeps sub-second values.\n- Version 2.0.3, CHANGELOG, README server flags, REFERENCE and GUIDE.",
          "timestamp": "2026-10-17T19:57:12-04:00",
          "tree_id": "9b2514961fc1564fbf52576f51c333be4904a39d",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/1f251b83aa9b6e675eea7ab51ecf03511f52f2cf"
        },
        "date": 1792281645761,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11100092,
            "range": "± 107350",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51238833,
            "range": "± 134162",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51342816,
            "range": "± 106036",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51212623,
            "range": "± 161376",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 24768,
            "range": "± 3265",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 24560,
            "range": "± 554",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 24827,
            "range": "± 448",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "91df9016f3f4f80c3ad2536df0efb3d75a9e6a0f",
          "message": "rig feature: accept rig-core 0.43 and 0.44\n\nA project already on rig-core 0.44 got a second rig-core 0.43 from the\nrig feature, and its models did not fit RigWorker::new. The requirement is\nnow >=0.43, <0.45; the lockfile resolves 0.44. integrations_tests passes\non 0.44 (cargo +1.99.0 test --features rig --test integrations_tests).",
          "timestamp": "2026-10-18T11:56:04-04:00",
          "tree_id": "24da8b43db6c9f443a8e7afd47d65666af163a87",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/91df9016f3f4f80c3ad2536df0efb3d75a9e6a0f"
        },
        "date": 1792339200512,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11163742,
            "range": "± 144088",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51095464,
            "range": "± 209418",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51304642,
            "range": "± 329178",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51370958,
            "range": "± 132160",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 38531,
            "range": "± 5867",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 36989,
            "range": "± 1557",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 38473,
            "range": "± 4160",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 147,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "538c1dc10183bab87552f56fd7a7c4c0d10c600b",
          "message": "2.0.4: rig feature accepts rig-core 0.43 and 0.44",
          "timestamp": "2026-10-19T11:55:38-04:00",
          "tree_id": "516be84b646b05636b6a73d491124de4c8aafe0f",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/538c1dc10183bab87552f56fd7a7c4c0d10c600b"
        },
        "date": 1792425574080,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11158293,
            "range": "± 144614",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51096532,
            "range": "± 136789",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51290899,
            "range": "± 198255",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51292717,
            "range": "± 105451",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 33618,
            "range": "± 1370",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 35627,
            "range": "± 2045",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 34865,
            "range": "± 1131",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 204,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "a10658196dc3991718582fb1b5151e1cc039b78a",
          "message": "README: lead with the outcome, why it beats the alternatives, and a fix-it guarantee",
          "timestamp": "2026-10-21T19:10:04-04:00",
          "tree_id": "b72f8fde8856d996f08eb210db9fa2f9318663c5",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/a10658196dc3991718582fb1b5151e1cc039b78a"
        },
        "date": 1792624755560,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11107440,
            "range": "± 126059",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51348246,
            "range": "± 201782",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51544419,
            "range": "± 390964",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51335563,
            "range": "± 95692",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 27678,
            "range": "± 670",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 27692,
            "range": "± 826",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 28158,
            "range": "± 787",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 146,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matt Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matt Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "ebc4f8a458c5dfd0306bf516abf49924673cbbd0",
          "message": "README: link the shipped game, live tools and measured write-ups",
          "timestamp": "2026-10-23T03:36:37-04:00",
          "tree_id": "50d3fcd387d1272da3bf1ee8b3c829dafc1cc365",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/ebc4f8a458c5dfd0306bf516abf49924673cbbd0"
        },
        "date": 1792741229419,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11159556,
            "range": "± 164104",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51115379,
            "range": "± 202840",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51180914,
            "range": "± 287785",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51213829,
            "range": "± 134098",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 37157,
            "range": "± 1455",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 37529,
            "range": "± 1307",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 37881,
            "range": "± 1711",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 169,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "60fcccb922906667fc37501a2ad7c184ecb7c42e",
          "message": "Add FUNDING.yml (GitHub Sponsors + tensorust.com)",
          "timestamp": "2026-10-30T05:41:40-04:00",
          "tree_id": "cd095f89ab6d92b61f64f4513c0614b3a4a5955b",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/60fcccb922906667fc37501a2ad7c184ecb7c42e"
        },
        "date": 1793353538079,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11172859,
            "range": "± 141717",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51321069,
            "range": "± 198357",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51579948,
            "range": "± 355965",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51385361,
            "range": "± 119804",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 31639,
            "range": "± 4421",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 32504,
            "range": "± 4965",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 31975,
            "range": "± 4267",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 280,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "2dc197e3f1bc33f147695e3ac0d1e722ba6aa4f1",
          "message": "Add funding.json manifest (fundingjson.org v1.1.0)",
          "timestamp": "2026-11-03T17:02:11-05:00",
          "tree_id": "04126b572499f768dd882e907aa35debc4c4baac",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/2dc197e3f1bc33f147695e3ac0d1e722ba6aa4f1"
        },
        "date": 1793743566822,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11093510,
            "range": "± 121664",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51189160,
            "range": "± 206125",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51253349,
            "range": "± 290780",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51276446,
            "range": "± 90177",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 28437,
            "range": "± 749",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 28200,
            "range": "± 672",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 28245,
            "range": "± 800",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 171,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "1bc59fc70e8e6516d3c56df34bcb09aa0214f220",
          "message": "README: simpler wording",
          "timestamp": "2026-11-07T22:27:06-05:00",
          "tree_id": "6a26a37a840e9a6a0b6e4b5d85c66b71c8a5a1e0",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/1bc59fc70e8e6516d3c56df34bcb09aa0214f220"
        },
        "date": 1794108640544,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11109102,
            "range": "± 109102",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51195242,
            "range": "± 116633",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51303486,
            "range": "± 147425",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51022000,
            "range": "± 169561",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 22522,
            "range": "± 1196",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 22490,
            "range": "± 1053",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 22648,
            "range": "± 602",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 162,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "59d253920c1578d9367ba44262442659eda8c34f",
          "message": "README: bare bones",
          "timestamp": "2026-11-07T22:41:35-05:00",
          "tree_id": "8328f72c7522132cff60940884732fa089ff7ef6",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/59d253920c1578d9367ba44262442659eda8c34f"
        },
        "date": 1794109512497,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11163383,
            "range": "± 125887",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51195962,
            "range": "± 111161",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51315027,
            "range": "± 159294",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51014062,
            "range": "± 100785",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 21592,
            "range": "± 472",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 21309,
            "range": "± 1559",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 21435,
            "range": "± 468",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 113,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "a829def3979439abbff95a4fb50631ec0926cbd9",
          "message": "2.0.5: Docker image, Helm chart, upstream URL, benchmark vs LiteLLM\n\n- Dockerfile rebuilt: it copied a binary that does not exist (orchestrator-demo),\n  pinned Rust 1.79 under an MSRV of 1.88 and exposed the wrong port. Now a\n  distroless, non-root image (16 MB compressed) serving the OpenAI-compatible\n  API on 8080; defaults to --provider echo.\n- .github/workflows/docker.yml: linux/amd64 + linux/arm64 on native runners,\n  pushed to ghcr.io/mattbusel/tokio-prompt-orchestrator on each tag; the Helm\n  chart is pushed to oci://ghcr.io/mattbusel/charts.\n- charts/tokio-prompt-orchestrator: Secret for provider keys and the bearer key,\n  /health probes, read-only root filesystem, optional Ingress (asked for in an\n  issue in March).\n- ORCHESTRATOR_UPSTREAM_URL points --provider openai at any OpenAI-compatible\n  server (OpenRouter, Groq, vLLM). Deliberately not OPENAI_BASE_URL, which\n  clients in the same shell set to the proxy itself.\n- bench/vs-litellm: reproducible benchmark on a shared 50 ms mock upstream,\n  4 CPUs. 55 MB vs 347 MB idle, +0.5 ms vs +7.8 ms added latency, 1,217 vs\n  162 req/s (376 with 4 LiteLLM workers), 50 vs 2,000 upstream calls for\n  2,000 requests over 50 prompts. The write-up lists what LiteLLM does that\n  this does not.\n- docker-compose.yml / prometheus.yml: right port, no curl healthcheck on a\n  distroless image, no missing alerts mount, scrape the orchestrator's /metrics.",
          "timestamp": "2026-11-14T16:38:48-05:00",
          "tree_id": "1fb01eb36fb049d7693d18a1f43846a187c3d5bc",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/a829def3979439abbff95a4fb50631ec0926cbd9"
        },
        "date": 1794692549906,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11087822,
            "range": "± 106975",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51226986,
            "range": "± 112649",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51345439,
            "range": "± 140055",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51282842,
            "range": "± 192818",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 21925,
            "range": "± 369",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 21904,
            "range": "± 481",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 22082,
            "range": "± 444",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 136,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "3caaab5627456d16b0bbc867d2e6bfd6e659f450",
          "message": "Release workflow: build with the cli feature\n\nreplay, coordinator and validate have required the cli feature since 2.0.1,\nso every tagged release build since then stopped at 'target replay requires\nthe features: cli' and no GitHub release was published after v1.4.2.",
          "timestamp": "2026-11-14T16:44:15-05:00",
          "tree_id": "c513d190771609bd3ce93cab809ddfe79a1f7767",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/3caaab5627456d16b0bbc867d2e6bfd6e659f450"
        },
        "date": 1794692888147,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11156366,
            "range": "± 120293",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51213741,
            "range": "± 75328",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51198950,
            "range": "± 149698",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51274618,
            "range": "± 95609",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 27327,
            "range": "± 578",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 27506,
            "range": "± 672",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 27229,
            "range": "± 748",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 161,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "f23456a632061418f4788ba1c5c5b0f5b58912b4",
          "message": "2.0.6: crates.io release of the 2.0.5 tag (2.0.5 was already taken on crates.io)",
          "timestamp": "2026-11-14T16:51:52-05:00",
          "tree_id": "2308237446255ba7bf2f965d065f7e13bf7ee0d0",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/f23456a632061418f4788ba1c5c5b0f5b58912b4"
        },
        "date": 1794693328258,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11273144,
            "range": "± 132101",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51226183,
            "range": "± 89335",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51331836,
            "range": "± 132097",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51056001,
            "range": "± 322636",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 21559,
            "range": "± 4359",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 21534,
            "range": "± 792",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 21451,
            "range": "± 639",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 121,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "6222d71a0330ca00a4b7b1f32cd7ce24b391a92a",
          "message": "rig 0.46 OrchestratedTransport + stop truncating answers\n\nAdd integrations::OrchestratedTransport (feature `rig`), a rig-core 0.46\nTransport that wraps any rig model's transport with the orchestrator's\ndeduplication, circuit breaker and retry. The rig request is forwarded\nexactly as rig encoded it, so messages, tools, temperature and max_tokens\nreach the provider; RigWorker drops all of that. Identical unary requests\nin flight share one upstream call (SHA-256 of method, URI, credential\nheaders and body); streams are never deduplicated. Only retryable errors\n(transport, 5xx, 429, truncated) are retried and counted by the breaker.\nCovered by mock-transport and wiremock tests, a doctest and\nexamples/rig_transport.rs. rig-core range moves to >=0.46, <0.47.\n\nFix silent truncation: OpenAiWorker sent max_tokens 256 and LlamaCppWorker\nn_predict 256 on every request. Both now omit the field unless\nwith_max_tokens is called (setter signatures unchanged).\n\nAdd with_key, from_env (new is now its alias) and with_http_client on the\nOpenAI and Anthropic workers, and with_http_client on LlamaCppWorker, so\nkeys from a vault need no std::env::set_var and callers can share a\nreqwest::Client.\n\nCI: msrv job (Rust 1.88, cargo check --lib), rig integration tests in the\ntest job, stale MSRV audit comment fixed. Version 2.1.0 (crates.io has\n2.0.6), CHANGELOG and Helm chart updated.",
          "timestamp": "2026-11-14T18:11:37-05:00",
          "tree_id": "2a5f3c5f66ff191f8de1053bdf43e8257e1e1f9e",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/6222d71a0330ca00a4b7b1f32cd7ce24b391a92a"
        },
        "date": 1794698143326,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11217322,
            "range": "± 119779",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51252763,
            "range": "± 186832",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51398996,
            "range": "± 150240",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51191792,
            "range": "± 115122",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 28231,
            "range": "± 649",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 27819,
            "range": "± 752",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 27703,
            "range": "± 1027",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 156,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "b6bcd121507e9bb79223db14232c6e6258ea58d5",
          "message": "Review fixes for the Nov 14 release\n\nFollow-up to the previous commit: the changes an independent review asked for\n(see CHANGELOG), shipped as a patch release.",
          "timestamp": "2026-11-14T19:13:49-05:00",
          "tree_id": "fb07ce3184c1aa08c5d3f00da96738c067082af2",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/b6bcd121507e9bb79223db14232c6e6258ea58d5"
        },
        "date": 1794701870231,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11238607,
            "range": "± 116888",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51232111,
            "range": "± 111416",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51230304,
            "range": "± 155282",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51360318,
            "range": "± 104179",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 28441,
            "range": "± 961",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 28888,
            "range": "± 1263",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 28358,
            "range": "± 823",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 151,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "859bf014c6d9d439bc9b5424de3ce86e870c7fcd",
          "message": "2.2.0: honour each OpenAI request, route by model name\n\nThe OpenAI-compatible endpoint used one model and one set of settings per\nprocess. It now carries every request's settings to the provider and can\nroute by model name.\n\n- Per-request parameters: messages as written (tool calls and tool results\n  included), model, temperature, top_p, max_tokens, max_completion_tokens,\n  stop, seed, response_format, tools, tool_choice, parallel_tool_calls.\n  Tool calls come back as tool_calls (also when streaming); the provider's\n  usage is reported. Nothing is capped by the orchestrator.\n- ChatRequest / ChatResponse and ModelWorker::chat (default impl keeps\n  existing workers compiling). OpenAI, Anthropic (Messages API translation\n  incl. tools) and llama.cpp (/v1/chat/completions) implement it; the\n  pipeline's inference stage calls it inside the same breaker, timeout and\n  retries.\n- Model routing: static [[models]] table (names or globs) to openai-compatible\n  base URL + key env var, anthropic, llama_cpp or echo; one pipeline and\n  breaker per route. --models <file> on the CLI, accepted by the pipeline\n  TOML loader, ServerConfig::model_routes in Rust. --provider/--model stays\n  the default route; with default_route = false unknown models get a 400\n  model_not_found listing configured models. GET /v1/models lists routes.\n- Dedup key is a canonical SHA-256 over route, model, messages, tools,\n  tool_choice, sampling params and response_format. temperature > 0 without\n  a seed is shared in flight only, never cached. Semantic dedup is scoped to\n  identical settings.\n- OrchestratorError::UpstreamRejected: provider 4xx returned with its status\n  and message, not retried, not counted against the circuit breaker.\n- Route timeouts: timeout_secs, else --timeout, else 60 s for Anthropic\n  routes (ANTHROPIC_DEFAULT_TIMEOUT_SECS) and 30 s otherwise\n  (ModelRoute::effective_timeout). The HTTP wait covers the slowest route\n  on every retry (ModelRoutesConfig::longest_timeout), so a long\n  timeout_secs is not cut off with a 504.\n- tool_choice and parallel_tool_calls are dropped without tools (also for\n  tools: []), on the endpoint, in to_openai_body and in the Anthropic\n  translation; providers answer 400 for them otherwise.\n- No temperature is sent when the client sends none (was 0.7 on\n  --provider openai); documented in CHANGELOG and DETAILS, as is the\n  ServerConfig::model_routes struct-literal note.\n- Example table uses o1*/o3*/o4* instead of o*.\n- Tests: mock upstream (axum) checks every parameter on the wire, routing,\n  Anthropic tool translation, dedup separation, in-flight-only sampling,\n  unknown model 400, /v1/models, provider 400 handling.\n- Docs: docs/DETAILS.md, docs/REFERENCE.md, CHANGELOG, examples/models.example.toml.",
          "timestamp": "2026-11-14T20:21:40-05:00",
          "tree_id": "e06513cdf65a122a90140753f24b8265e3bdd6fd",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/859bf014c6d9d439bc9b5424de3ce86e870c7fcd"
        },
        "date": 1794706103503,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11272110,
            "range": "± 146629",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51367143,
            "range": "± 135496",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51391518,
            "range": "± 334834",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51270475,
            "range": "± 91496",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 16089,
            "range": "± 277",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 15691,
            "range": "± 526",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 15714,
            "range": "± 308",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 207,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "1b0d45a068062148216e2ad7b74c2e592eec00b1",
          "message": "2.3.0: Dedup<K,V>, tower ResilienceLayer, reqwest-middleware ResilienceMiddleware\n\nUse the single-flight dedup and circuit breaker without the pipeline or proxy:\n- Dedup<K, V>: standalone single-flight primitive for any key and value,\n  cancellation and panic safe, with claim/run/run_with_status and stats.\n- integrations::ResilienceLayer (feature tower): dedup by a key function plus\n  a circuit breaker for any tower Service; breaker-only works with non-Clone\n  responses.\n- integrations::ResilienceMiddleware (new feature reqwest-middleware, 0.4 on\n  reqwest 0.12): identical in-flight requests share one upstream call, per-host\n  circuit breaker, streaming and SkipDedup requests bypass dedup.\nExamples, unit and integration tests, CHANGELOG.",
          "timestamp": "2026-11-15T00:12:23-05:00",
          "tree_id": "6bf4fc2653be467253db623c99b4e266dc80d9bb",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/1b0d45a068062148216e2ad7b74c2e592eec00b1"
        },
        "date": 1794719901841,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11221216,
            "range": "± 116966",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51209412,
            "range": "± 111072",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51230092,
            "range": "± 147600",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51222671,
            "range": "± 139354",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 27875,
            "range": "± 775",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 28155,
            "range": "± 903",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 28087,
            "range": "± 835",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 155,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "418865c85b588896f939df37d18e5e5c7075cb72",
          "message": "2.4.0: Anthropic tool use, /v1/responses, /v1/embeddings with per-input caching\n\nThe proxy speaks more client protocols through the same routing, dedup, circuit breaker and spend cap:\n- POST /v1/messages: tools, tool_choice, tool_use/tool_result translated for any upstream; streamed input_json_delta; POST /v1/messages/count_tokens\n- POST /v1/responses: OpenAI Responses API, JSON and the response.* SSE event sequence\n- POST /v1/embeddings: per-input cache and in-flight sharing, float/base64, own circuit breaker; web_api::EmbeddingsBackend and ServerConfig::embeddings\n- tests/client_protocols_tests.rs against mock OpenAI, Anthropic and embeddings upstreams",
          "timestamp": "2026-11-15T00:40:26-05:00",
          "tree_id": "049fd65efb86b24201109b45e68c763890dcdff0",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/418865c85b588896f939df37d18e5e5c7075cb72"
        },
        "date": 1794724099621,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11210489,
            "range": "± 143554",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51220293,
            "range": "± 126811",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51213234,
            "range": "± 113029",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51217580,
            "range": "± 130979",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 34637,
            "range": "± 4889",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 34614,
            "range": "± 4641",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 33320,
            "range": "± 4455",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 292,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "52ca4fcf10e1502c8eb654f89482c26b7f669e4d",
          "message": "2.4.1: rmcp 0.16 to 3.10 for the mcp server\n\n- mcp feature: rmcp 3.10; get_info uses the ServerConfig builder and reports serverInfo as tokio-prompt-orchestrator with the crate version\n- drops RUSTSEC-2026-0189 (old rmcp) from the tree and from the audit ignores\n- lockfile refresh: quinn-proto 0.11.19, quinn-udp 0.5.16, rustls-webpki 0.103.17, webpki-roots 1.0.12, tokio 1.54.1, so the audit job passes again",
          "timestamp": "2026-11-15T14:20:32-05:00",
          "tree_id": "3cc2ba0d333858604d92b7075fc82a73f9740d14",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/52ca4fcf10e1502c8eb654f89482c26b7f669e4d"
        },
        "date": 1794770675431,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11276065,
            "range": "± 138447",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51118934,
            "range": "± 182513",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51333180,
            "range": "± 216627",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51322425,
            "range": "± 113454",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 27442,
            "range": "± 620",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 27832,
            "range": "± 804",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 27433,
            "range": "± 612",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 175,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "8aefe2c3b97f4a2ccdd4785ab8d1103fd4711778",
          "message": "2.4.2: cargo binstall finds the GitHub release binaries\n\nThe binstall metadata still pointed at GitLab release downloads with old\nasset names, so cargo binstall fell back to a source build. pkg-url and\nbin-dir now match the assets release.yml attaches to each GitHub release\n(orchestrator-v<version>-<target>.tar.gz, .zip on Windows). Verified with\ncargo binstall --dry-run on Linux, Windows and macOS arm64 against v2.4.1.\nNo code changes.",
          "timestamp": "2026-11-15T20:55:35-05:00",
          "tree_id": "f16765c0d21b4540eca5908911b5f83a108b9e4f",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/8aefe2c3b97f4a2ccdd4785ab8d1103fd4711778"
        },
        "date": 1794794352759,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11236973,
            "range": "± 108263",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51185643,
            "range": "± 156021",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51300981,
            "range": "± 167621",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51033465,
            "range": "± 243227",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 22360,
            "range": "± 973",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 22519,
            "range": "± 530",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 22630,
            "range": "± 520",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 126,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "ad5e76dd8504ac1c5dc536e6ceb958569d8c574e",
          "message": "docs: migrating from Helicone AI Gateway\n\nConcept and config mapping, a routes file that keeps Helicone's provider/model names, client changes, Docker Compose, the checks run against the 2.4.2 release binary, and the gaps (per-key budgets, load-balancing strategies, shared caches, provider catalog).",
          "timestamp": "2026-11-16T21:11:05-05:00",
          "tree_id": "ffb97966da833d035f68acb6868c1f0b7143808f",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/ad5e76dd8504ac1c5dc536e6ceb958569d8c574e"
        },
        "date": 1794881692131,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11183575,
            "range": "± 135666",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51208820,
            "range": "± 132007",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51268411,
            "range": "± 309058",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51311565,
            "range": "± 145560",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 17128,
            "range": "± 328",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 18645,
            "range": "± 287",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 17402,
            "range": "± 484",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 207,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "9ad577e6cb5c894184a142fdf04c2fe988aa2007",
          "message": "2.4.3: bounded half-open probes and generation-tagged call permits\n\nHalfOpen admitted every caller while the first probe was pending, and a call\nadmitted while Closed that finished during recovery counted as a probe success\n(closing the breaker early with success_threshold = 1). try_acquire() now\nadmits at most max_probes probes under the transition lock and returns a\nCallPermit tagged with the breaker generation; stale outcomes stay in the window\nbut cannot move a recovering breaker; a dropped probe permit frees its slot.\nis_allowed() respects the probe bound.",
          "timestamp": "2026-11-16T22:22:50-05:00",
          "tree_id": "afcaab921c9b5700272a499eed814fd24586b671",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/9ad577e6cb5c894184a142fdf04c2fe988aa2007"
        },
        "date": 1794885966449,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11186246,
            "range": "± 101005",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51083548,
            "range": "± 116930",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51143285,
            "range": "± 132715",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51207841,
            "range": "± 118667",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 20507,
            "range": "± 924",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 20719,
            "range": "± 1187",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 19708,
            "range": "± 863",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 181,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "60cc55a0e6d5ff2c298090046108773626858c24",
          "message": "2.5.0: llm-resilience crate, one-probe half-open, async-nats 0.50\n\nSplit Dedup, the enhanced CircuitBreaker, ResilienceLayer (tower) and\nResilienceMiddleware (reqwest-middleware) into crates/llm-resilience, a\nworkspace member published on its own as llm-resilience 0.1.0. Its\ndependency tree is 12 crates (tokio sync/time, parking_lot, tracing), 14\nwith tower, against about 200 for this crate with default features, so\nprojects that only want dedup and a breaker can take them without the\npipeline, server and provider clients. Every moved type is re-exported at\nits old path here; existing code compiles unchanged.\n\nFixed: the enhanced CircuitBreaker let every caller through while\nhalf-open although the docs promised one probe. It now admits one probe at\na time (with_max_probes(n) for more), rejects the rest, frees the slot of a\ncancelled probe, and tags calls with the breaker generation so a slow call\nadmitted before the breaker opened cannot close a recovering breaker. The\nstate lock is now a short synchronous lock, so the *_sync accessors no\nlonger misreport under contention.\n\nAdded: BreakerEvent with per-breaker and process-wide event hooks\n(init_metrics registers one, so the Prometheus breaker counters work as\nbefore), Display/Error for CircuitBreakerError, docs/integrating.md.\n\nasync-nats 0.35 -> 0.50 (feature distributed) clears the rustls-webpki\nadvisories; cargo audit in CI now runs with no ignores. Closes #8.\nRemoved the unused tracing-futures dependency. CI checks, lints, documents\nand tests llm-resilience, including on the MSRV.",
          "timestamp": "2026-11-17T21:18:36-05:00",
          "tree_id": "ab44378325684c5b307f550103a38194040bc505",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/60cc55a0e6d5ff2c298090046108773626858c24"
        },
        "date": 1794968864555,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11085124,
            "range": "± 110264",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51201558,
            "range": "± 40810",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51296797,
            "range": "± 180376",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51026941,
            "range": "± 275489",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 22152,
            "range": "± 1213",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 22620,
            "range": "± 493",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 22339,
            "range": "± 505",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 127,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "5cc7ddd14448675e6e8e3fe9352d0555a04c583d",
          "message": "2.5.1: llm-resilience 0.1.1 with try_acquire and CallPermit\n\nCircuitBreaker::try_acquire() hands back a CallPermit for callers that\ndecide which outcomes count: success(), failure(), or drop to record\nnothing. Admission shares the lock with the state transitions, and the\npermit carries its generation, as with call().\n\nCI now fails if llm-resilience with no features grows past tokio,\nparking_lot and tracing.",
          "timestamp": "2026-11-18T09:14:49-05:00",
          "tree_id": "2c499bbf2bda1c956784393b3a5b6e2be3ed4376",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/5cc7ddd14448675e6e8e3fe9352d0555a04c583d"
        },
        "date": 1795011500646,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11157908,
            "range": "± 149693",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51159627,
            "range": "± 198160",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51291429,
            "range": "± 186908",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51318431,
            "range": "± 130632",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 16597,
            "range": "± 491",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 16876,
            "range": "± 438",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 17446,
            "range": "± 463",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 207,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "a0734b3036119cf5501247439fce6725a108e821",
          "message": "README: open with the problem this solves and its receipts; sharpen descriptions",
          "timestamp": "2026-11-19T11:57:34-05:00",
          "tree_id": "ad2bfb0f4ef18e2cc70d77413006b1d8fdd06e28",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/a0734b3036119cf5501247439fce6725a108e821"
        },
        "date": 1795107963939,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11231604,
            "range": "± 114840",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51233994,
            "range": "± 156190",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51220514,
            "range": "± 87715",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51223210,
            "range": "± 113894",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 28856,
            "range": "± 898",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 28493,
            "range": "± 876",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 28894,
            "range": "± 1783",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 146,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "f534bb5e99cecb1d25e77a0b9b9369e76fb0fb6d",
          "message": "3.0.0: you pay for the same prompt twice; retries capped in dollars; burn\n\nThe same sampled prompt is now paid for once. Until 2.5 a request with\ntemperature > 0 and no seed was shared only while an identical one was in\nflight; the next identical request went upstream again. Now any identical\nrequest inside the dedup window gets the cached answer. A client that wants\na fresh sample says so: x-orchestrator-fresh: 1 or Cache-Control: no-cache.\nServerConfig::cache_sampled = false (ORCHESTRATOR_CACHE_SAMPLED=0) restores\nthe old rule.\n\nRetries are capped in dollars, not attempts. Each retry is priced at the\nmodel's list price and paid from llm_resilience::RetrySpend (a floor plus\n10% of real spend per hour) before it is sent; one that does not fit fails\nwith the original error. --retry-budget (default $0.50), priced per route.\n\nThe spend cap reserves each call's worst case (prompt plus max_tokens, or\n4096) before it is sent, so the last call cannot carry spend past the cap.\n\nburn (feature cli) replays request logs and prices in-flight duplicates,\nrepeats within the TTL, retries after a 4xx, agent steps that repeated an\naction and got the same result, and what a dollar retry budget would have\nrefused. burn audit flags retry code with no stop, retries on every\nexception, and catch-all retry loops. Findings on SWE-agent trajectories,\nWildChat and 26 agent frameworks: docs/burn-findings.md.\n\nCostEstimator prices from llm-prices first; an unknown model is never $0.\n\nllm-resilience 0.2.0: RetrySpend, retryable_status, and a 5-minute replay\nwindow for completed inference answers in ResilienceMiddleware (breaking\ndefault; with_replay_window(Duration::ZERO) restores in-flight only).\n\nInferenceRetry is Clone (not Copy/Eq) since it can carry a RetryBudget.",
          "timestamp": "2026-11-19T16:44:11-05:00",
          "tree_id": "a8a2f96419ea6ebccebc9a25d00a5c3c7f696b2c",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/f534bb5e99cecb1d25e77a0b9b9369e76fb0fb6d"
        },
        "date": 1795124866309,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11269568,
            "range": "± 146712",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51253909,
            "range": "± 164896",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51378038,
            "range": "± 325325",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51320044,
            "range": "± 125492",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 17673,
            "range": "± 1004",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 17218,
            "range": "± 729",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 17608,
            "range": "± 254",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 205,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "bd87308a0ac4cf2cbcc69f81f4a68ecda8701c09",
          "message": "llm-resilience 0.2.1: the crates.io description takes the README's side\n\nYou pay for the same prompt twice, and retries capped by count bill a full\ncontext each time. Description only, plus a rustfmt pass on the current\nstable toolchain; no behaviour change.",
          "timestamp": "2026-11-20T18:36:09-05:00",
          "tree_id": "870ebd239bdae5e6e235c75577433e122bf3285f",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/bd87308a0ac4cf2cbcc69f81f4a68ecda8701c09"
        },
        "date": 1795217983408,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11255607,
            "range": "± 143289",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51277298,
            "range": "± 123883",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51205605,
            "range": "± 382607",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51363049,
            "range": "± 114647",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 16828,
            "range": "± 277",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 16461,
            "range": "± 569",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 17132,
            "range": "± 189",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 198,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "75a366de6cb3ca2fe99dde77482624ee2fd28ef2",
          "message": "docs/deploy.md + deploy/hosted/docker-compose.yml: one-click Railway template and image-only Compose\n\nThe root docker-compose.yml builds from source and bind-mounts Prometheus/Grafana\nconfig, so one-click Docker hosts (Hostinger Docker Manager, Coolify, Dokploy,\nPortainer) cannot use it. deploy/hosted/docker-compose.yml runs the published\nghcr.io image only: --provider from PROVIDER (default echo), --max-spend from\nMAX_SPEND_USD (default 25), keys and ORCHESTRATOR_API_KEY from the host's env.\n\ndocs/deploy.md documents the Railway template (tested from scratch: /health,\n401 without the bearer token, generated 32-char ORCHESTRATOR_API_KEY, upstream\ncall reaches OpenAI), the Hostinger Docker Manager link, docker run and Compose,\nand client setup for OpenAI and Anthropic SDKs. The Railway and Hostinger links\ncarry Tensorust referral codes; the page discloses that.",
          "timestamp": "2026-12-07T06:31:06-05:00",
          "tree_id": "e620c85e05b5711368b3475409fce9e35218706a",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/75a366de6cb3ca2fe99dde77482624ee2fd28ef2"
        },
        "date": 1796643344475,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11203588,
            "range": "± 129033",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51337126,
            "range": "± 163944",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51444888,
            "range": "± 266472",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51304071,
            "range": "± 91751",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 33058,
            "range": "± 4515",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 31297,
            "range": "± 4044",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 30943,
            "range": "± 3856",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 293,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matt@busel.dev",
            "name": "Matt Busel"
          },
          "committer": {
            "email": "matt@busel.dev",
            "name": "Matt Busel"
          },
          "distinct": true,
          "id": "7892772975e28ca099f91ce266207204ed0ebd41",
          "message": "clippy --all-targets clean, cargo audit green; CI lints every target\n\nTests, examples and benches had 30 clippy errors under -D warnings; fixed and\nCI now runs cargo clippy --all-targets. Cargo.lock takes cookie 0.18.4,\nserde_json 1.0.157 and url 2.5.9 for four RUSTSEC advisories; the\ncurve25519-dalek advisory (distributed feature only, no fixed async-nats yet)\nis ignored with its reason. cargo build --all-targets, cargo test (1818\npassed) and clippy pass locally.",
          "timestamp": "2026-12-14T08:03:09-05:00",
          "tree_id": "773764c89ae7c19960e256f6e558c98270f3fa87",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/7892772975e28ca099f91ce266207204ed0ebd41"
        },
        "date": 1797253660247,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11226243,
            "range": "± 142198",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51278897,
            "range": "± 186547",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51299218,
            "range": "± 175195",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51314173,
            "range": "± 168408",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 28298,
            "range": "± 3003",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 28627,
            "range": "± 4232",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 28419,
            "range": "± 3937",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 244,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matt@busel.dev",
            "name": "Matt Busel"
          },
          "committer": {
            "email": "matt@busel.dev",
            "name": "Matt Busel"
          },
          "distinct": true,
          "id": "2f202a6f19f2d585357f46018cf118f0c012a179",
          "message": "CHANGELOG: clippy --all-targets and cargo audit fixes",
          "timestamp": "2026-12-14T08:22:16-05:00",
          "tree_id": "f92cb56f4a7fc3e33b2e0e9a7fd9a9a1f3bc1401",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/2f202a6f19f2d585357f46018cf118f0c012a179"
        },
        "date": 1797254931922,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11258901,
            "range": "± 107589",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51237286,
            "range": "± 97862",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51207766,
            "range": "± 152260",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51301995,
            "range": "± 174821",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 22496,
            "range": "± 606",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 22170,
            "range": "± 651",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 21965,
            "range": "± 519",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 133,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matt@busel.dev",
            "name": "Matt Busel"
          },
          "committer": {
            "email": "matt@busel.dev",
            "name": "Matt Busel"
          },
          "distinct": true,
          "id": "4280a5815c5936748e53c86baa44f0016759face",
          "message": "3.1.0: \"model\": \"tensorust/auto\" picks the cheapest configured model per prompt\n\nWith a --models table of two or more concrete models, the Tensorust spend\nrouter chooses per prompt; the orchestrator calls the chosen model through its\nown route and the user's provider key. Opt-in, listed in /v1/models only when\nthere is a choice, fails open to the baseline model within 3 s, reports token\ncounts for measured savings only with TENSORUST_ROUTER_KEY and only for calls\nthat reached the model. Checked live: 'What is 2+2?' routed to gpt-4o-mini;\nrouter unreachable answered 200 from gpt-4o. clippy (default and full,\nall targets) clean; cargo test --features full: all pass.",
          "timestamp": "2026-12-14T08:47:31-05:00",
          "tree_id": "da5ef0398c85d8a0237322d31e45ba4230fbeae6",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/4280a5815c5936748e53c86baa44f0016759face"
        },
        "date": 1797256296004,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11090385,
            "range": "± 113434",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51229838,
            "range": "± 61367",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51304278,
            "range": "± 138350",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51104464,
            "range": "± 180884",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 21362,
            "range": "± 436",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 21685,
            "range": "± 662",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 21809,
            "range": "± 587",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 128,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matt@busel.dev",
            "name": "Matt Busel"
          },
          "committer": {
            "email": "matt@busel.dev",
            "name": "Matt Busel"
          },
          "distinct": true,
          "id": "6bc90a92677bdb7ecc6620ec79d2123735d88c7d",
          "message": "3.1.1: self-serve router keys: --help, spend_router docs and KEY_URL point at checkout; 401/403/429 from the router say where to get a key",
          "timestamp": "2026-12-14T09:11:39-05:00",
          "tree_id": "bfcbb81ad9f5239ac85d66c9856dca3335aa1fc3",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/6bc90a92677bdb7ecc6620ec79d2123735d88c7d"
        },
        "date": 1797257711740,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11232287,
            "range": "± 123841",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51215672,
            "range": "± 66169",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51322956,
            "range": "± 173963",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51202952,
            "range": "± 229129",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 21637,
            "range": "± 618",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 21700,
            "range": "± 499",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 21947,
            "range": "± 4657",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 127,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "d95837188494fbeac148cd4f6bf0f9fd7f5f517f",
          "message": "README: identity pass\n\n- README: lead with the project identity (\"Your agents ask twice. You pay once.\"), proof numbers verified Dec 16 2026 with links, install, already done / where this goes, paid tier line; technical sections kept",
          "timestamp": "2026-12-16T10:44:46-05:00",
          "tree_id": "7d55e1a058b0931a1c049b18be106ed5cfe1eb74",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/d95837188494fbeac148cd4f6bf0f9fd7f5f517f"
        },
        "date": 1797436129612,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11151078,
            "range": "± 115014",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51339114,
            "range": "± 166575",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51429638,
            "range": "± 286393",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51412488,
            "range": "± 150658",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 28696,
            "range": "± 1089",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 28558,
            "range": "± 1536",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 28688,
            "range": "± 694",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 148,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "498e78c580db9e24cb209398c42c8587af0f52d5",
          "message": "[feat] LLM retry budgets for parallel AI agents with a runnable Rust example and updated onboarding",
          "timestamp": "2026-12-18T09:38:46-05:00",
          "tree_id": "6809dace231ce0818e051898c6ed342878941c4d",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/498e78c580db9e24cb209398c42c8587af0f52d5"
        },
        "date": 1797605003316,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11245370,
            "range": "± 133581",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51289156,
            "range": "± 127847",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51301769,
            "range": "± 293867",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51385093,
            "range": "± 123214",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 31919,
            "range": "± 3911",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 30853,
            "range": "± 4333",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 30002,
            "range": "± 3734",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 280,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "46d770d3d35b14597e7d95b4129fe4922ac9b92f",
          "message": "[fix] Report retry worker failures without unwrapping joins",
          "timestamp": "2026-12-18T09:44:52-05:00",
          "tree_id": "7c91751cf68560179704d07bf76a7bb2a28ce8ad",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/46d770d3d35b14597e7d95b4129fe4922ac9b92f"
        },
        "date": 1797605479117,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11237917,
            "range": "± 119279",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51200280,
            "range": "± 120969",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51305827,
            "range": "± 116877",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51064771,
            "range": "± 265462",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 21828,
            "range": "± 656",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 21655,
            "range": "± 2018",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 21868,
            "range": "± 652",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 130,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "377aec4080d1fef1cbef97959807d8bdb3615216",
          "message": "[feat] tokio-prompt-orchestrator 3.1.2 with verified Cargo publishing\n\nReplay HTTP errors and per-request costs with `retry_trace` before changing gateway budgets.",
          "timestamp": "2026-12-18T10:11:04-05:00",
          "tree_id": "a3876e127e4e8954a46e0c4186631381d018007f",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/377aec4080d1fef1cbef97959807d8bdb3615216"
        },
        "date": 1797607256170,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11012816,
            "range": "± 101240",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51196572,
            "range": "± 155029",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51267333,
            "range": "± 106317",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51176687,
            "range": "± 285110",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 21048,
            "range": "± 10542",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 21195,
            "range": "± 4463",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 20243,
            "range": "± 465",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 192,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "50b554627fc566c9e58e491931411649efc23144",
          "message": "[feat] Distribute tested retry_trace builds for Linux and Windows",
          "timestamp": "2026-12-18T10:36:54-05:00",
          "tree_id": "b6f0cd3248711abb673f8024159fd2beef631190",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/50b554627fc566c9e58e491931411649efc23144"
        },
        "date": 1797608588517,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11071955,
            "range": "± 123680",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51238393,
            "range": "± 145302",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51207033,
            "range": "± 132948",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51195288,
            "range": "± 130617",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 29060,
            "range": "± 658",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 28928,
            "range": "± 768",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 28710,
            "range": "± 554",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 163,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "749537b9cc9f142bb5d1d7c75b1b72ccb00df120",
          "message": "[feat] Run LLM Retry Budget Replay in GitHub Actions with a pinned release and test both outcomes",
          "timestamp": "2026-12-18T10:48:26-05:00",
          "tree_id": "bb0b7cf706e2daec863c5e242ae3074e9bc2fd80",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/749537b9cc9f142bb5d1d7c75b1b72ccb00df120"
        },
        "date": 1797609175865,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11186816,
            "range": "± 154022",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51245869,
            "range": "± 163074",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51366508,
            "range": "± 338719",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51426516,
            "range": "± 127336",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 17398,
            "range": "± 256",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 17365,
            "range": "± 286",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 17001,
            "range": "± 220",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 200,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "0acd126cade039d0ec4bafd758ca71f05de837a7",
          "message": "[docs] Add a runnable retry-trace workflow and Windows and Linux installs",
          "timestamp": "2026-12-18T10:51:00-05:00",
          "tree_id": "ab98cb7ed8538fe307ac333b2b2625a87606c75b",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/0acd126cade039d0ec4bafd758ca71f05de837a7"
        },
        "date": 1797609571124,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11170152,
            "range": "± 115572",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51316745,
            "range": "± 232650",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51246196,
            "range": "± 182796",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51372388,
            "range": "± 144302",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 29464,
            "range": "± 784",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 30360,
            "range": "± 973",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 29259,
            "range": "± 675",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 152,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "b33b894dbaced1b35c65a8f1ba871b1671503294",
          "message": "[feat] Add installable Claude Code and Codex workflow for replay an llm outage under a retry cap",
          "timestamp": "2026-12-18T11:04:21-05:00",
          "tree_id": "0dcc38b93d6bc473c0bd7b50b2b11a4eeebd4099",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/b33b894dbaced1b35c65a8f1ba871b1671503294"
        },
        "date": 1797610412968,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11163122,
            "range": "± 114813",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51242727,
            "range": "± 78153",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51348313,
            "range": "± 114904",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51208733,
            "range": "± 289424",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 22590,
            "range": "± 623",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 22272,
            "range": "± 557",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 22560,
            "range": "± 568",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 125,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "committer": {
            "email": "mattbusel@gmail.com",
            "name": "Matthew Charles Vladislav Busel",
            "username": "Mattbusel"
          },
          "distinct": true,
          "id": "cd3863bc7f1f36e74154a36c4da1fd7d603db615",
          "message": "[feat] Add LLM retry budget simulator with local calculation and export",
          "timestamp": "2026-12-18T11:15:48-05:00",
          "tree_id": "54e82d9d402bb4fb83e09ec7e4a669a5abeb9404",
          "url": "https://github.com/Mattbusel/tokio-prompt-orchestrator/commit/cd3863bc7f1f36e74154a36c4da1fd7d603db615"
        },
        "date": 1797611436523,
        "tool": "cargo",
        "benches": [
          {
            "name": "full_pipeline_echo_worker",
            "value": 11274090,
            "range": "± 114725",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/10",
            "value": 51235854,
            "range": "± 179896",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/50",
            "value": 51363837,
            "range": "± 132472",
            "unit": "ns/iter"
          },
          {
            "name": "pipeline_throughput/requests/100",
            "value": 51296763,
            "range": "± 212568",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/512",
            "value": 22264,
            "range": "± 1127",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/1024",
            "value": 22093,
            "range": "± 384",
            "unit": "ns/iter"
          },
          {
            "name": "channel_send/capacity/2048",
            "value": 22271,
            "range": "± 412",
            "unit": "ns/iter"
          },
          {
            "name": "send_with_shed_normal",
            "value": 130,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "shard_session",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "session_id_creation",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}