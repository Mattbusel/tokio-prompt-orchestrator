//! ## LLM retry budgets for parallel AI agents
//!
//! Cap retry spending during provider outages. Stress-test a shared dollar limit in Rust, deduplicate repeated prompts and route OpenAI-compatible requests through the gateway.
//!
//! [Run the retry_storm example](https://github.com/Mattbusel/tokio-prompt-orchestrator#readme) from a checkout. Arguments are the cap in cents, estimated retry cost in cents and concurrent workers (1 to 128). This exercises RetrySpend in one process. It sends no provider requests. Use a shared coordinator for limits across replicas.
//!
//! Put a queue, deduplication and a circuit breaker between your app and an LLM
//! provider, so repeated prompts cost one call and an outage fails fast instead
//! of piling up.
//!
//! ![demo](https://gitlab.com/mattbusel/tokio-prompt-orchestrator/-/raw/main/assets/demo.gif)
//!
//! ## Quick start
//!
//! ```toml
//! [dependencies]
//! tokio-prompt-orchestrator = "3"
//! tokio = { version = "1", features = ["rt-multi-thread", "macros"] }
//! ```
//!
//! Send one prompt through the pipeline with the offline [`EchoWorker`] (no API
//! key), read the answer, and check the dead-letter queue for anything dropped:
//!
//! ```
//! use std::{collections::HashMap, sync::Arc};
//! use tokio_prompt_orchestrator::{spawn_pipeline, EchoWorker, ModelWorker, PromptRequest, SessionId};
//!
//! #[tokio::main]
//! async fn main() -> Result<(), Box<dyn std::error::Error>> {
//!     // Swap EchoWorker for AnthropicWorker, OpenAiWorker, LlamaCppWorker or VllmWorker.
//!     let worker: Arc<dyn ModelWorker> = Arc::new(EchoWorker::new());
//!     let handles = spawn_pipeline(worker);
//!     let mut output = handles.take_output_rx().await.ok_or("output already taken")?;
//!
//!     handles.input_tx.send(PromptRequest {
//!         session: SessionId::new("demo"),
//!         request_id: "req-1".into(),
//!         input: "Hello, pipeline!".into(),
//!         meta: HashMap::new(),
//!         deadline: None,
//!     }).await?;
//!
//!     let answer = output.recv().await.ok_or("pipeline closed")?;
//!     assert!(answer.text.contains("Hello, pipeline!"));
//!     println!("{}", answer.text);
//!
//!     for dropped in handles.dlq.drain() {
//!         println!("dropped {}: {}", dropped.request_id, dropped.reason);
//!     }
//!     Ok(())
//! }
//! ```
//!
//! For a fuller example with deduplication and a simulated provider outage, run
//! `cargo run --example llm_pipeline` in the repository.
//!
//! ## Main types
//!
//! - [`spawn_pipeline`] and [`spawn_pipeline_with_config`] start the five stages and return [`PipelineHandles`].
//! - [`PromptRequest`] goes in through [`PipelineHandles::input_tx`]; [`PostOutput`] comes out of [`PipelineHandles::take_output_rx`].
//! - [`ModelWorker`] is the trait for a backend: [`AnthropicWorker`], [`OpenAiWorker`], [`LlamaCppWorker`], [`VllmWorker`], [`EchoWorker`].
//! - [`enhanced::Deduplicator`] and [`enhanced::CircuitBreaker`] are the resilience building blocks to wrap around a worker.
//! - [`Dedup`] is a standalone single-flight primitive for any key and value, LLM or not.
//! - Without the pipeline: `integrations::ResilienceLayer` (feature `tower`) puts dedup and a
//!   circuit breaker in any tower stack, and `integrations::ResilienceMiddleware` (feature
//!   `reqwest-middleware`) does the same for a `reqwest_middleware::ClientWithMiddleware`.
//!   These, [`Dedup`] and [`enhanced::CircuitBreaker`] also ship on their own as the
//!   [`llm-resilience`](https://docs.rs/llm-resilience) crate (12 crates in its
//!   dependency tree), for projects that want only them.
//! - [`DeadLetterQueue`] holds every request that was dropped, with the reason.
//! - [`PipelineConfig`] loads the same pipeline from TOML.
//!
//! ## How it works
//!
//! ![Animated diagram: requests pass through five bounded stages; stage 3 wraps the model call in a deadline check, a circuit breaker and a timeout; dropped requests go to a dead-letter queue](https://gitlab.com/mattbusel/tokio-prompt-orchestrator/-/raw/main/assets/how-it-works.svg)
//!
//! ```text
//! PromptRequest -(512)-> Retrieve -(512)-> Assemble -(512)-> Inference -(1024)-> Post -(512)-> Stream -(256)-> output
//! ```
//!
//! Each stage runs as its own Tokio task, joined by bounded channels. When a
//! downstream channel is full, [`send_with_shed`] drops the item into the
//! [`DeadLetterQueue`] instead of blocking the stage above it. Stage 3 checks the
//! request deadline, calls the worker through a shared circuit breaker and
//! enforces a timeout.
//!
//! ## Binaries and features
//!
//! The `orchestrator` binary (prebuilt on the
//! [releases page](https://gitlab.com/mattbusel/tokio-prompt-orchestrator/-/releases),
//! or `cargo binstall tokio-prompt-orchestrator`) serves the pipeline over a
//! terminal prompt and an HTTP API: `orchestrator --provider echo` runs with no key.
//! No features are on by default. `web-api` adds the REST, SSE and WebSocket
//! server, `full` adds metrics, Redis caching and rate limiting, `tui` a terminal
//! dashboard, `mcp` an MCP server, and `self-improving` a self-tuning control loop.
//!
//! ## Modules
//!
//! | Module | Description |
//! |--------|-------------|
//! | [`stages`] | Five pipeline stage implementations and channel wiring |
//! | [`worker`] | [`ModelWorker`] trait and the provider implementations |
//! | [`single_flight`] | [`Dedup`]: generic single-flight request coalescing for any key and value |
//! | [`enhanced`] | Resilience primitives: circuit breaker, dedup, semantic dedup (SimHash), retry, cache, rate limiter, smart batching |
//! | [`config`] | TOML-deserialisable [`PipelineConfig`] with hot-reload support |
//! | [`metrics`] | Prometheus metrics initialisation and helper functions |
//! | [`routing`] | [`ModelRouter`] for complexity-scored routing; [`ArbitrageEngine`] for SLA-aware provider selection; [`PoolSizer`] for worker scaling |
//! | [`security`] | [`PromptGuard`]: prompt injection and jailbreak detection (no external I/O) |
//! | [`session`] | Multi-turn conversation context: injects history per session |
//! | [`cascade`] | Multi-turn cascading inference: tool call loops with pluggable executors |
//! | [`multi_pipeline`] | Named pipeline fleet with prompt classification and per-class routing |
//! | [`ab_test`] | Prompt A/B testing: consistent hashing assignment, Welch's t-test, Cohen's d |
//! | [`coordination`] | Agent fleet management and task claiming |
//! | [`adaptive_pool`] | Kalman-filter worker pool controller: predicts queue depth and recommends scale events |
//! | `web_api` | REST/SSE/WebSocket server (feature: `web-api`) |
//! | `distributed` | Redis dedup and NATS coordination (feature: `distributed`) |
//! | `tui` | Ratatui terminal dashboard (feature: `tui`) |
//! | `self_tune`, `self_modify`, `intelligence`, `evolution`, `self_improve` | Self-improving control loop (features of the same names) |
//!
//! [`PipelineConfig`]: config::PipelineConfig
//! [`ModelRouter`]: routing::router::ModelRouter
//! [`ArbitrageEngine`]: routing::ArbitrageEngine
//! [`PoolSizer`]: routing::PoolSizer
//! [`PromptGuard`]: security::PromptGuard

#![cfg_attr(docsrs, feature(doc_cfg))]

use std::collections::HashMap;
use thiserror::Error;

pub mod ab_test;
pub mod adaptive_pool;
pub mod adaptive_timeout;
pub mod burn;
pub mod cost_estimator;
pub mod admission_control;
pub mod circuit_breaker;
pub mod cache;
pub mod chat;
pub mod model_routes;
pub mod cascade;
pub mod compression;
pub mod config;
pub mod conversation;
pub mod conversation_state;
pub mod eval_harness;
pub mod coordination;
pub mod failover;
pub mod provider_health;
pub mod rate_limiter;
pub mod semantic_cache;
pub mod smart_router;
pub mod spend_router;
#[cfg(feature = "distributed")]
pub mod distributed;
pub mod enhanced;
pub mod multi_pipeline;
pub mod templates;
pub mod load_balancer;
pub mod template;
pub mod metrics;
pub mod plugin;
pub mod request_dedup;
pub mod routing;
pub mod scheduler;
pub mod security;
pub mod session;
pub mod session_mgr;
pub mod job_scheduler;
pub mod context_mgr;
pub mod stream_agg;
pub mod stages;
pub mod token_budget;
pub mod worker;
pub mod integrations;
pub mod single_flight;
pub use single_flight::{Dedup, DedupStats};
pub mod embedding;
pub use embedding::Embedder;
pub mod retrieval;
pub use retrieval::{Passage, Retriever};

#[cfg(feature = "metrics-server")]
pub mod metrics_server;

#[cfg(feature = "web-api")]
pub mod web_api;

#[cfg(feature = "self-tune")]
pub mod self_tune;

#[cfg(feature = "self-modify")]
pub mod self_modify;

#[cfg(feature = "intelligence")]
pub mod intelligence;

#[cfg(feature = "evolution")]
pub mod evolution;

#[cfg(all(
    feature = "self-tune",
    feature = "self-modify",
    feature = "intelligence"
))]
pub mod self_improve;

#[cfg(all(feature = "self-tune", feature = "self-modify"))]
pub mod self_improve_loop;

#[cfg(feature = "tui")]
pub mod tui;

pub mod audit;
pub mod feedback_loop;
pub mod conversation_graph;
pub mod pipeline;
pub mod cost_optimizer;
pub mod prompt_optimizer;
pub mod trace_export;
pub mod trace_ui;
pub mod webhooks;
pub mod priority_queue;
pub mod hot_config;
pub mod observability;
pub mod retry_policy;
pub mod worker_pool;
pub mod model_selector;
pub mod intent_classifier;
pub mod response_validator;
pub mod prompt_versioning;
pub mod multi_modal;
pub mod persona_manager;
pub mod chain_of_thought;
pub mod streaming_processor;
pub mod model_fallback;
pub mod provider_manager;
pub mod context_compression;
pub mod prompt_router;
pub mod tool_call_parser;
pub mod session_manager;
pub mod output_cache;
pub mod pipeline_builder;
pub mod prompt_safety;
pub mod experiment_runner;
pub mod prompt_template;
pub mod response_classifier;
pub mod conversation_analyzer;
pub mod retry_budget;
pub mod model_registry;
pub mod prompt_validator;
pub mod cache_warmer;
pub mod token_counter;
pub mod ab_testing;

// Re-exports
pub use cache::{CacheConfig, CacheEntry, CacheStats, PromptCache};
pub use rate_limiter::{RateLimitError, RateLimiterConfig, RateLimiterRegistry, ModelRateLimiter};
pub use ab_test::{AbTestConfig, AbTestResult, AbTestRunner, SuccessMetric, Variant};
pub use conversation::{
    ConversationConfig, ConversationManager, PromptFormat, Role, Turn,
};
pub use stages::{
    spawn_pipeline, spawn_pipeline_with, spawn_pipeline_with_config, spawn_pipeline_with_retry, LogSink, OutputSink, PipelineHandles, PipelineOptions, SinkError,
};
pub use templates::{
    AbExperiment, ExperimentReport, ExperimentVariant, PromptTemplate, TemplateError,
    TemplateRegistry,
};
pub use chat::{ChatRequest, ChatResponse, ChatUsage};
pub use model_routes::{ModelRoute, ModelRoutes, ModelRoutesConfig, RouteProvider};
pub use worker::{
    stream_worker, AnthropicWorker, EchoWorker, LlamaCppWorker, LoadBalancedWorker, ModelWorker,
    OpenAiWorker, VllmWorker,
};
pub use failover::FailoverChain;
pub use provider_health::{ProviderHealth, ProviderHealthMonitor};
pub use smart_router::{ModelPricing, RoutingDecision, RoutingRequirements, SmartRouter};
pub use load_balancer::{
    BalancerConfig, EndpointStats, LoadBalancer, LoadBalancerStats, ModelEndpoint,
};
pub use template::{TemplateContext, TemplateLibrary, TemplateValue};
pub use pipeline::{
    AppendStage, LanguageDetectStage, Pipeline, PipelineBuilder, PipelineError, PipelineResult,
    PipelineStats, PrependStage, RegexReplaceStage, TrimStage, TruncateStage,
};
pub use pipeline::PipelineStage as PromptPipelineStage;
pub use audit::{AuditEntry, AuditFilter, AuditLog, AuditQueryResponse, AuditStats, AuditStatsResponse};

/// Orchestrator-specific errors.
///
/// All variants are non-panicking. Callers should match on the variant to
/// decide whether to retry, shed, or propagate the error.
#[derive(Error, Debug)]
#[non_exhaustive]
pub enum OrchestratorError {
    /// A pipeline channel was closed before the request could be delivered.
    ///
    /// This typically means a pipeline stage task has exited. The pipeline
    /// should be restarted. This error is not retryable within the same pipeline instance.
    #[error("channel closed unexpectedly")]
    ChannelClosed,

    /// An inference worker returned an error.
    ///
    /// The inner string contains the provider error message. May be retryable
    /// depending on the underlying cause (transient network vs. invalid request).
    #[error("inference failed: {0}")]
    Inference(String),

    /// Pipeline or worker configuration is invalid.
    ///
    /// Returned during startup validation. Not retryable without a config change.
    #[error("configuration error: {0}")]
    ConfigError(String),

    /// Provider returned HTTP 429 — callers should back off for `retry_after`.
    #[error("rate limited by provider (retry after {retry_after_secs}s)")]
    RateLimited {
        /// Seconds to wait before retrying, parsed from `Retry-After` header.
        retry_after_secs: u64,
    },

    /// Spending cap reached — no further inference allowed this session.
    #[error("budget exceeded: spent ${spent:.4} of ${limit:.4} limit")]
    BudgetExceeded {
        /// Amount spent so far in USD.
        spent: f64,
        /// Configured spending limit in USD.
        limit: f64,
    },

    /// Provider rejected the request due to an authentication failure.
    ///
    /// Returned when the provider returns HTTP 401 or 403.
    /// Not retryable without a credential rotation.
    #[error("authentication failed: {0}")]
    AuthFailed(String),

    /// The inference call exceeded the configured timeout and was cancelled.
    ///
    /// The `timeout_secs` field reflects the timeout that was breached.
    /// Retryable with a longer timeout or by shedding the request.
    #[error("inference timed out after {timeout_secs}s")]
    InferenceTimeout {
        /// Configured timeout that was exceeded.
        timeout_secs: u64,
    },

    /// A catch-all error variant for errors that do not fit the other categories.
    #[error("{0}")]
    Other(String),

    /// The provider answered with a client error (a 4xx other than 401,
    /// 403, 408, 409 and 429): a bad parameter, an unknown model, a
    /// malformed tool definition. Returned by
    /// [`ModelWorker::chat`] implementations. The
    /// provider is healthy, so the pipeline does not count this against the
    /// circuit breaker, and the same request would fail the same way, so it
    /// is not retried.
    #[error("upstream rejected the request (HTTP {status}): {message}")]
    UpstreamRejected {
        /// HTTP status the provider returned.
        status: u16,
        /// The provider's error message.
        message: String,
    },
}

impl OrchestratorError {
    /// Return a stable lowercase string identifying the error variant,
    /// suitable for use as a metric label or structured log field.
    ///
    /// # Panics
    ///
    /// This function does not panic.
    pub fn error_kind(&self) -> &'static str {
        match self {
            Self::ChannelClosed         => "channel_closed",
            Self::Inference(_)          => "inference",
            Self::ConfigError(_)        => "config_error",
            Self::RateLimited { .. }    => "rate_limited",
            Self::BudgetExceeded { .. } => "budget_exceeded",
            Self::AuthFailed(_)         => "auth_failed",
            Self::InferenceTimeout { .. } => "inference_timeout",
            Self::Other(_)              => "other",
            Self::UpstreamRejected { .. } => "upstream_rejected",
        }
    }

    /// Return `true` if retrying the request may succeed.
    ///
    /// Transient errors (`RateLimited`, `InferenceTimeout`, `Inference`) are
    /// retryable. Permanent errors (`ConfigError`, `AuthFailed`,
    /// `BudgetExceeded`, `ChannelClosed`) are not.
    ///
    /// # Panics
    ///
    /// This function does not panic.
    ///
    /// # Examples
    ///
    /// ```
    /// use tokio_prompt_orchestrator::OrchestratorError;
    ///
    /// assert!(OrchestratorError::RateLimited { retry_after_secs: 5 }.is_retryable());
    /// assert!(!OrchestratorError::AuthFailed("bad key".into()).is_retryable());
    /// ```
    pub fn is_retryable(&self) -> bool {
        matches!(
            self,
            Self::RateLimited { .. } | Self::InferenceTimeout { .. } | Self::Inference(_)
        )
    }
}

/// Unique session identifier for request tracking and affinity
#[derive(Debug, Clone, PartialEq, Eq, Hash, serde::Serialize, serde::Deserialize)]
pub struct SessionId(pub String);

impl SessionId {
    /// Create a new `SessionId` from any string-like value.
    ///
    /// # Panics
    ///
    /// This function does not panic.
    pub fn new(id: impl Into<String>) -> Self {
        Self(id.into())
    }

    /// Borrow the inner string slice.
    ///
    /// # Panics
    ///
    /// This function does not panic.
    pub fn as_str(&self) -> &str {
        &self.0
    }
}

impl std::fmt::Display for SessionId {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.write_str(&self.0)
    }
}

/// Metadata key that controls how the pipeline builds the model prompt.
///
/// When `meta[META_PROMPT_MODE] == "raw"` the RAG and assemble stages pass
/// `input` to the model unchanged instead of wrapping it in the placeholder
/// context template. The OpenAI-compatible endpoint sets this so a client's
/// messages reach the provider as written.
pub const META_PROMPT_MODE: &str = "prompt_mode";

/// Initial prompt request from client
#[derive(Debug, Clone)]
pub struct PromptRequest {
    /// Session this request belongs to.  Used for affinity sharding and
    /// deduplication key generation.
    pub session: SessionId,
    /// Unique ID for distributed trace correlation across all pipeline stages.
    pub request_id: String,
    /// The raw prompt text to send to the inference backend.
    pub input: String,
    /// Arbitrary key-value metadata forwarded unchanged through the pipeline.
    pub meta: HashMap<String, String>,
    /// Optional absolute deadline for this request.  When `Some`, the inference
    /// stage drops the request and increments `requests_expired_total` if the
    /// deadline has already passed at dequeue time.
    pub deadline: Option<std::time::Instant>,
}

impl PromptRequest {
    /// `true` when the request asks for its `input` to be sent to the model
    /// verbatim (see [`META_PROMPT_MODE`]).
    ///
    /// # Panics
    ///
    /// This function does not panic.
    pub fn is_raw_prompt(&self) -> bool {
        self.meta.get(META_PROMPT_MODE).map(String::as_str) == Some("raw")
    }

    /// Builder-style helper that sets an absolute deadline `duration` from now.
    ///
    /// This is an infallible convenience wrapper around `try_with_deadline`.
    /// It accepts any positive `Duration`; for validated input (e.g. user-supplied
    /// values) prefer `try_with_deadline` which rejects zero or excessively large
    /// timeouts at the call site.
    ///
    /// # Example
    ///
    /// ```
    /// use std::collections::HashMap;
    /// use std::time::Duration;
    /// use tokio_prompt_orchestrator::{PromptRequest, SessionId};
    ///
    /// let req = PromptRequest {
    ///     session: SessionId::new("s1"),
    ///     request_id: "r1".to_string(),
    ///     input: "hello".to_string(),
    ///     meta: HashMap::new(),
    ///     deadline: None,
    /// }
    /// .with_deadline(Duration::from_secs(5));
    ///
    /// assert!(req.deadline.is_some());
    /// ```
    ///
    /// # Panics
    ///
    /// This function does not panic.
    #[must_use]
    pub fn with_deadline(mut self, duration: std::time::Duration) -> Self {
        self.deadline = Some(std::time::Instant::now() + duration);
        self
    }

    /// Validated builder that sets an absolute deadline `timeout_seconds` from now.
    ///
    /// Accepts a timeout expressed as a whole number of seconds and validates it
    /// before storing the deadline.
    ///
    /// # Errors
    ///
    /// Returns `Err(OrchestratorError::ConfigError(_))` when:
    /// - `timeout_seconds` is `0` — a zero-second deadline expires immediately.
    /// - `timeout_seconds` exceeds `3600` — unreasonably large timeouts are
    ///   rejected to prevent accidental resource leaks.
    ///
    /// # Example
    ///
    /// ```
    /// use std::collections::HashMap;
    /// use tokio_prompt_orchestrator::{PromptRequest, SessionId};
    ///
    /// let req = PromptRequest {
    ///     session: SessionId::new("s1"),
    ///     request_id: "r1".to_string(),
    ///     input: "hello".to_string(),
    ///     meta: HashMap::new(),
    ///     deadline: None,
    /// }
    /// .try_with_deadline(30)
    /// .expect("30s is a valid timeout");
    ///
    /// assert!(req.deadline.is_some());
    /// ```
    ///
    /// # Panics
    ///
    /// This function does not panic.
    pub fn try_with_deadline(
        mut self,
        timeout_seconds: u64,
    ) -> Result<Self, OrchestratorError> {
        if timeout_seconds == 0 {
            return Err(OrchestratorError::ConfigError(
                "timeout_seconds must be > 0".into(),
            ));
        }
        if timeout_seconds > 3600 {
            return Err(OrchestratorError::ConfigError(
                "timeout_seconds must be \u{2264} 3600".into(),
            ));
        }
        self.deadline = Some(
            std::time::Instant::now()
                + std::time::Duration::from_secs(timeout_seconds),
        );
        Ok(self)
    }
}

/// Output from the RAG (retrieval-augmented generation) stage.
///
/// Carries the retrieved context string alongside the original request so the
/// assembly stage can compose the final prompt without re-reading the original.
#[derive(Debug, Clone)]
pub struct RagOutput {
    /// Session this output belongs to.
    pub session: SessionId,
    /// Retrieved context text (documents, embeddings, etc.) for the prompt.
    pub context: String,
    /// The original request, forwarded intact for use in the assembly stage.
    pub original: PromptRequest,
    /// Deadline propagated from the originating [`PromptRequest`], if any.
    pub deadline: Option<std::time::Instant>,
}

/// Output from the prompt assembly stage.
///
/// The assembled `prompt` string is the final, context-injected input that will
/// be sent to the inference worker.
#[derive(Debug, Clone)]
pub struct AssembleOutput {
    /// Session this output belongs to.
    pub session: SessionId,
    /// Unique request identifier for distributed trace correlation.
    pub request_id: String,
    /// The fully assembled prompt string ready for inference.
    pub prompt: String,
    /// Deadline propagated from the originating [`PromptRequest`], if any.
    pub deadline: Option<std::time::Instant>,
}

/// Output from the inference stage.
///
/// Contains the raw token list as returned by the model worker before
/// post-processing joins them into a coherent response string.
#[derive(Debug, Clone)]
pub struct InferenceOutput {
    /// Session this output belongs to.
    pub session: SessionId,
    /// Unique request identifier for distributed trace correlation.
    pub request_id: String,
    /// Raw token list from the model worker.
    pub tokens: Vec<String>,
}

/// Output from the post-processing stage.
///
/// Tokens have been joined, filtered, and formatted into the final
/// response string delivered to the stream stage.
#[derive(Debug, Clone)]
pub struct PostOutput {
    /// Session this output belongs to.
    pub session: SessionId,
    /// Unique request identifier for distributed trace correlation.
    pub request_id: String,
    /// Final response text after post-processing.
    pub text: String,
}

/// FNV-1a hash — deterministic across process restarts unlike `DefaultHasher`.
fn fnv1a_hash(s: &str) -> u64 {
    const PRIME: u64 = 1_099_511_628_211;
    const BASIS: u64 = 14_695_981_039_346_656_037;
    s.bytes()
        .fold(BASIS, |acc, b| acc.wrapping_mul(PRIME) ^ b as u64)
}

/// Session affinity sharding helper.
///
/// Uses FNV-1a for stable hashing across process restarts so that the same
/// session always routes to the same shard after a restart.
///
/// # Panics
///
/// This function does not panic.
pub fn shard_session(session: &SessionId, shards: usize) -> usize {
    if shards == 0 {
        return 0;
    }
    (fnv1a_hash(&session.0) as usize) % shards
}

/// A request that was dropped (shed) by the pipeline due to backpressure or
/// failure.  Stored in the [`DeadLetterQueue`] for inspection and replay.
#[derive(Debug, Clone)]
pub struct DroppedRequest {
    /// The original request ID for trace correlation.
    pub request_id: String,
    /// The session this request belonged to.
    pub session_id: String,
    /// Human-readable reason the request was dropped.
    pub reason: String,
    /// Wall-clock time at which the request was dropped.
    pub dropped_at: std::time::SystemTime,
}

/// In-memory dead-letter queue for shed pipeline requests.
///
/// Stores up to `capacity` most-recent dropped requests in a ring buffer.
/// When full, the oldest entry is evicted to make room for the newest.
///
/// Thread-safe via an internal `Mutex`.  Clone is cheap — all clones share
/// the same underlying ring.
#[derive(Clone)]
pub struct DeadLetterQueue {
    inner: std::sync::Arc<std::sync::Mutex<std::collections::VecDeque<DroppedRequest>>>,
    capacity: usize,
    /// Every pushed entry is also broadcast here so a caller waiting on a
    /// specific request (for example an HTTP handler) learns it was dropped
    /// without polling the queue. Sending with no subscribers is a no-op.
    events: tokio::sync::broadcast::Sender<DroppedRequest>,
}

impl DeadLetterQueue {
    /// Create a new `DeadLetterQueue` with the given ring-buffer capacity.
    ///
    /// # Panics
    ///
    /// This function does not panic.
    pub fn new(capacity: usize) -> Self {
        Self {
            inner: std::sync::Arc::new(std::sync::Mutex::new(
                std::collections::VecDeque::with_capacity(capacity.min(1024)),
            )),
            capacity,
            events: tokio::sync::broadcast::channel(1024).0,
        }
    }

    /// Subscribe to entries as they are pushed.
    ///
    /// Each subscriber receives every [`DroppedRequest`] pushed after it
    /// subscribed. A subscriber that falls more than 1024 entries behind gets
    /// `RecvError::Lagged` and skips ahead; the ring buffer itself is unaffected.
    ///
    /// # Panics
    ///
    /// This function does not panic.
    pub fn subscribe(&self) -> tokio::sync::broadcast::Receiver<DroppedRequest> {
        self.events.subscribe()
    }

    /// Push a dropped request into the queue.  Evicts the oldest entry if full.
    ///
    /// # Panics
    ///
    /// This function does not panic. If the internal mutex is poisoned it is
    /// recovered automatically and a warning is logged.
    pub fn push(&self, req: DroppedRequest) {
        // NOTE: std::sync::Mutex is safe here because the critical section is
        // extremely short (a deque push plus an optional pop_front) and there
        // is no `.await` inside the guard.  Using a sync lock avoids the
        // overhead of a tokio::sync::Mutex while keeping the operation
        // compatible with both sync and async callers.
        let mut guard = self.inner.lock().unwrap_or_else(|p| {
            tracing::warn!("DeadLetterQueue: recovering from poisoned mutex");
            crate::metrics::inc_dlq_lock_poisoned();
            p.into_inner()
        });
        if guard.len() >= self.capacity {
            guard.pop_front();
        }
        if self.events.receiver_count() > 0 {
            let _ = self.events.send(req.clone());
        }
        guard.push_back(req);
    }

    /// Drain all queued entries and return them, clearing the queue.
    ///
    /// # Panics
    ///
    /// This function does not panic. If the internal mutex is poisoned it is
    /// recovered automatically and a warning is logged.
    pub fn drain(&self) -> Vec<DroppedRequest> {
        // NOTE: std::sync::Mutex is safe here because the critical section is
        // a single drain-and-collect with no `.await` inside the guard.  The
        // lock is always released before any async work can be scheduled.
        let mut guard = self.inner.lock().unwrap_or_else(|p| {
            tracing::warn!("DeadLetterQueue: recovering from poisoned mutex");
            crate::metrics::inc_dlq_lock_poisoned();
            p.into_inner()
        });
        guard.drain(..).collect()
    }

    /// Copy the queued entries, oldest first, without removing them.
    ///
    /// Unlike draining and pushing back, this leaves the queue untouched and
    /// sends nothing to [`subscribe`](Self::subscribe)rs.
    ///
    /// # Panics
    ///
    /// This function does not panic. If the internal mutex is poisoned it is
    /// recovered automatically and a warning is logged.
    pub fn snapshot(&self) -> Vec<DroppedRequest> {
        self.inner
            .lock()
            .unwrap_or_else(|p| {
                tracing::warn!("DeadLetterQueue: recovering from poisoned mutex");
                crate::metrics::inc_dlq_lock_poisoned();
                p.into_inner()
            })
            .iter()
            .cloned()
            .collect()
    }

    /// Return the number of entries currently in the queue.
    ///
    /// # Panics
    ///
    /// This function does not panic. If the internal mutex is poisoned it is
    /// recovered automatically and a warning is logged.
    pub fn len(&self) -> usize {
        self.inner
            .lock()
            .unwrap_or_else(|p| {
                tracing::warn!("DeadLetterQueue: recovering from poisoned mutex");
                crate::metrics::inc_dlq_lock_poisoned();
                p.into_inner()
            })
            .len()
    }

    /// Return `true` if the queue contains no entries.
    ///
    /// # Panics
    ///
    /// This function does not panic. If the internal mutex is poisoned it is
    /// recovered automatically and a warning is logged.
    pub fn is_empty(&self) -> bool {
        self.len() == 0
    }

    /// Return the maximum number of entries this queue can hold before evicting.
    ///
    /// # Panics
    ///
    /// This function does not panic.
    pub fn capacity(&self) -> usize {
        self.capacity
    }

    /// Return a snapshot of all queued entries without removing them.
    ///
    /// Unlike [`drain`](Self::drain), this does not clear the queue. The
    /// snapshot is a clone taken under the lock; the queue continues to
    /// operate normally while the returned `Vec` is used.
    ///
    /// # Panics
    ///
    /// This function does not panic. If the internal mutex is poisoned it is
    /// recovered automatically and a warning is logged.
    pub fn peek(&self) -> Vec<DroppedRequest> {
        self.inner
            .lock()
            .unwrap_or_else(|p| {
                tracing::warn!("DeadLetterQueue: recovering from poisoned mutex");
                crate::metrics::inc_dlq_lock_poisoned();
                p.into_inner()
            })
            .iter()
            .cloned()
            .collect()
    }
}

/// Type alias for the optional OpenTelemetry tracing layer.
///
/// Exported so binary crates can declare `Option<OtelLayer>` without spelling
/// out the full generic type. Requires the `otel` feature.
#[cfg(feature = "otel")]
#[cfg_attr(docsrs, doc(cfg(feature = "otel")))]
pub type OtelLayer = tracing_opentelemetry::OpenTelemetryLayer<
    tracing_subscriber::Registry,
    opentelemetry_sdk::trace::Tracer,
>;

/// Initialise tracing with env-filter support. Call once at binary startup.
///
/// # Panics
///
/// This function does not panic.
///
/// ## Log format
///
/// If `RUST_LOG_FORMAT=json` is set the subscriber emits newline-delimited
/// JSON suitable for log aggregation pipelines.  Otherwise the human-readable
/// `fmt` pretty format is used for local development.
///
/// ## OpenTelemetry OTLP export (feature `otel`)
///
/// Built with the `otel` feature: if the environment variable `OTEL_EXPORTER_OTLP_ENDPOINT` (or the legacy
/// `JAEGER_ENDPOINT`) is set to a valid OTLP collector URL (e.g.
/// `http://localhost:4318`), spans are exported via OTLP HTTP to that endpoint
/// using a batch exporter on the Tokio runtime.
///
/// If neither variable is set (the common case in local development), the OTel
/// layer is **silently omitted** — no error is printed and the binary starts
/// normally.  All other tracing output (stdout / log files) is unaffected.
///
/// A startup `info!` log is emitted either way so operators can confirm the
/// observability configuration at a glance:
///
/// - `"OpenTelemetry OTLP export enabled, sending to <endpoint>"`
/// - `"OpenTelemetry OTLP disabled (set OTEL_EXPORTER_OTLP_ENDPOINT to enable)"`
///
/// Built without `otel`, an endpoint in the environment is reported with a
/// warning (so a missing feature is never silent) and logging works as usual.
///
/// ## Calling requirement
///
/// This function **must** be called after the Tokio runtime has started because
/// the OTLP batch exporter uses `rt-tokio` internally.
pub fn init_tracing() {
    use tracing_subscriber::{fmt, layer::SubscriberExt, EnvFilter, Layer, Registry};

    let env_filter = EnvFilter::try_from_default_env().unwrap_or_else(|_| EnvFilter::new("info"));

    let use_json = std::env::var("RUST_LOG_FORMAT")
        .map(|v| v.to_lowercase() == "json")
        .unwrap_or(false);

    // Build the OTel layer if an endpoint is configured, boxing it so the
    // concrete type does not propagate into the subscriber stack.
    #[cfg(feature = "otel")]
    let otel_layer: Option<Box<dyn Layer<Registry> + Send + Sync>> =
        try_build_otel_layer().map(|l| l.boxed());
    #[cfg(not(feature = "otel"))]
    let otel_layer: Option<Box<dyn Layer<Registry> + Send + Sync>> = None;

    if use_json {
        let subscriber = Registry::default()
            .with(otel_layer)
            .with(env_filter)
            .with(fmt::layer().json().with_target(false));
        let _ = tracing::subscriber::set_global_default(subscriber);
    } else {
        let subscriber = Registry::default()
            .with(otel_layer)
            .with(env_filter)
            .with(fmt::layer().with_target(false));
        let _ = tracing::subscriber::set_global_default(subscriber);
    }

    #[cfg(not(feature = "otel"))]
    if let Some(ep) = otel_endpoint_from_env() {
        tracing::warn!(
            endpoint = ep.as_str(),
            "OTEL_EXPORTER_OTLP_ENDPOINT is set but this build has no `otel` feature; spans are not exported"
        );
    }
}

/// The OTLP endpoint from `OTEL_EXPORTER_OTLP_ENDPOINT`, or the legacy
/// `JAEGER_ENDPOINT`. Empty values count as unset.
fn otel_endpoint_from_env() -> Option<String> {
    std::env::var("OTEL_EXPORTER_OTLP_ENDPOINT")
        .or_else(|_| std::env::var("JAEGER_ENDPOINT"))
        .ok()
        .filter(|ep| !ep.trim().is_empty())
}

/// Attempt to build an OpenTelemetry tracing layer, returning `None` on error.
///
/// Reads `JAEGER_ENDPOINT` (e.g. `http://localhost:4318`) or
/// `OTEL_EXPORTER_OTLP_ENDPOINT`.  When neither is set, or when the exporter
/// fails to build, this function returns `None` so startup is never blocked
/// by observability infrastructure.
///
/// **NOTE**: This function must be called **after** the Tokio runtime has been
/// started because the batch exporter uses `rt-tokio`.
///
/// # Panics
///
/// This function never panics.
#[cfg(feature = "otel")]
#[cfg_attr(docsrs, doc(cfg(feature = "otel")))]
pub fn try_build_otel_layer() -> Option<
    tracing_opentelemetry::OpenTelemetryLayer<
        tracing_subscriber::Registry,
        opentelemetry_sdk::trace::Tracer,
    >,
> {
    use opentelemetry::global;
    use opentelemetry_otlp::WithExportConfig;

    let endpoint = match otel_endpoint_from_env() {
        Some(ep) => {
            tracing::info!(
                endpoint = ep.as_str(),
                "OpenTelemetry OTLP export enabled, sending to {ep}"
            );
            ep
        }
        None => {
            tracing::info!(
                "OpenTelemetry OTLP disabled (set OTEL_EXPORTER_OTLP_ENDPOINT to enable)"
            );
            return None;
        }
    };

    let exporter = match opentelemetry_otlp::SpanExporter::builder()
        .with_http()
        .with_endpoint(endpoint)
        .build()
    {
        Ok(e) => e,
        Err(e) => {
            tracing::warn!("OTel exporter build failed: {e}");
            return None;
        }
    };

    let provider = opentelemetry_sdk::trace::TracerProvider::builder()
        .with_batch_exporter(exporter, opentelemetry_sdk::runtime::Tokio)
        .with_resource(opentelemetry_sdk::Resource::new(vec![
            opentelemetry::KeyValue::new("service.name", "tokio-prompt-orchestrator"),
        ]))
        .build();

    use opentelemetry::trace::TracerProvider as _;
    let tracer = provider.tracer("tokio-prompt-orchestrator");
    global::set_tracer_provider(provider);
    Some(tracing_opentelemetry::layer().with_tracer(tracer))
}

/// Outcome of a [`send_with_shed`] call.
///
/// Distinguishes between successful delivery and a graceful shed so callers
/// can log/metric them differently.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum SendOutcome {
    /// The item was successfully placed in the channel.
    Queued,
    /// The channel was full; the item was dropped to shed load.
    Shed,
}

/// Pipeline stage identifier for metrics and logging.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum PipelineStage {
    /// Retrieval-augmented generation — fetches context before assembly.
    Rag,
    /// Prompt assembly — combines context and user input into a full prompt.
    Assemble,
    /// Inference — sends the assembled prompt to the model backend.
    Inference,
    /// Post-processing — formats and filters the raw model response.
    Post,
    /// Streaming output — delivers the processed response downstream.
    Stream,
}

impl PipelineStage {
    /// Return the canonical lowercase ASCII name used in metrics labels.
    ///
    /// # Panics
    ///
    /// This function does not panic.
    pub fn as_str(&self) -> &'static str {
        match self {
            Self::Rag => "rag",
            Self::Assemble => "assemble",
            Self::Inference => "inference",
            Self::Post => "post",
            Self::Stream => "stream",
        }
    }

    /// Return a slice of all pipeline stage variants in pipeline order.
    ///
    /// Useful for iterating over all stages when initialising per-stage metrics
    /// or building dashboards.
    ///
    /// # Examples
    ///
    /// ```
    /// use tokio_prompt_orchestrator::PipelineStage;
    ///
    /// let labels: Vec<&str> = PipelineStage::all().iter().map(|s| s.as_str()).collect();
    /// assert_eq!(labels, ["rag", "assemble", "inference", "post", "stream"]);
    /// ```
    ///
    /// # Panics
    ///
    /// This function does not panic.
    pub fn all() -> &'static [PipelineStage] {
        &[
            PipelineStage::Rag,
            PipelineStage::Assemble,
            PipelineStage::Inference,
            PipelineStage::Post,
            PipelineStage::Stream,
        ]
    }
}

impl std::fmt::Display for PipelineStage {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.write_str(self.as_str())
    }
}

/// Send with graceful shedding on backpressure.
///
/// # Returns
/// - `Ok(SendOutcome::Queued)` — item was accepted by the channel.
/// - `Ok(SendOutcome::Shed)` — channel was full; item was dropped gracefully.
/// - `Err(OrchestratorError::ChannelClosed)` — the receiver has been dropped.
///
/// # Panics
///
/// This function never panics.
pub async fn send_with_shed<T>(
    tx: &tokio::sync::mpsc::Sender<T>,
    item: T,
    stage: PipelineStage,
) -> Result<SendOutcome, OrchestratorError> {
    match tx.try_send(item) {
        Ok(_) => Ok(SendOutcome::Queued),
        Err(tokio::sync::mpsc::error::TrySendError::Full(_)) => {
            tracing::warn!(stage = %stage, "queue full, shedding request");
            Ok(SendOutcome::Shed)
        }
        Err(tokio::sync::mpsc::error::TrySendError::Closed(_)) => {
            Err(OrchestratorError::ChannelClosed)
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn test_send_with_shed_returns_shed_outcome_when_channel_full() {
        // Channel of capacity 1 — fill it, then send again to trigger shed
        let (tx, _rx) = tokio::sync::mpsc::channel::<u32>(1);
        // Fill the channel
        let first = send_with_shed(&tx, 1u32, PipelineStage::Rag).await.unwrap();
        assert_eq!(first, SendOutcome::Queued, "first send should be Queued");
        // Channel is now full — next send must be Shed
        let second = send_with_shed(&tx, 2u32, PipelineStage::Rag).await.unwrap();
        assert_eq!(
            second,
            SendOutcome::Shed,
            "second send on full channel should be Shed"
        );
    }

    #[tokio::test]
    async fn test_send_with_shed_returns_queued_when_space_available() {
        let (tx, _rx) = tokio::sync::mpsc::channel::<u32>(10);
        let outcome = send_with_shed(&tx, 42u32, PipelineStage::Rag)
            .await
            .unwrap();
        assert_eq!(outcome, SendOutcome::Queued, "send into channel with space must return Queued");
    }

    #[tokio::test]
    async fn test_send_with_shed_returns_error_when_channel_closed() {
        let (tx, rx) = tokio::sync::mpsc::channel::<u32>(10);
        drop(rx);
        let result = send_with_shed(&tx, 1u32, PipelineStage::Rag).await;
        assert!(matches!(result, Err(OrchestratorError::ChannelClosed)), "send after receiver drop must return ChannelClosed error");
    }

    #[test]
    fn test_shard_session_deterministic() {
        let s = SessionId::new("test-session-123");
        assert_eq!(shard_session(&s, 4), shard_session(&s, 4), "shard_session must be deterministic for the same session and shard count");
    }

    #[test]
    fn test_shard_session_distribution() {
        let sessions: Vec<_> = (0..100).map(|i| SessionId::new(format!("s-{i}"))).collect();
        let counts: Vec<_> = (0..4usize)
            .map(|sh| {
                sessions
                    .iter()
                    .filter(|s| shard_session(s, 4) == sh)
                    .count()
            })
            .collect();
        assert!(counts.iter().all(|&c| c > 0), "each of the 4 shards must receive at least one session from the 100-session sample");
    }

    /// Verify that tracing events can be captured and that when RUST_LOG_FORMAT=json
    /// is set, the output is valid newline-delimited JSON with expected fields.
    #[test]
    fn test_json_log_output_is_valid_json() {
        use std::sync::{Arc, Mutex};
        use tracing_subscriber::{fmt, layer::SubscriberExt, EnvFilter};

        // Shared buffer to capture log output.
        let buf: Arc<Mutex<Vec<u8>>> = Arc::new(Mutex::new(Vec::new()));
        let buf_clone = buf.clone();

        // Build an isolated JSON subscriber for this test.
        let writer = tracing_subscriber::fmt::writer::BoxMakeWriter::new(move || {
            struct BufWriter(Arc<Mutex<Vec<u8>>>);
            impl std::io::Write for BufWriter {
                fn write(&mut self, b: &[u8]) -> std::io::Result<usize> {
                    self.0
                        .lock()
                        .unwrap_or_else(|p| p.into_inner())
                        .extend_from_slice(b);
                    Ok(b.len())
                }
                fn flush(&mut self) -> std::io::Result<()> {
                    Ok(())
                }
            }
            BufWriter(buf_clone.clone())
        });

        let subscriber = tracing_subscriber::Registry::default()
            .with(EnvFilter::new("info"))
            .with(fmt::layer().json().with_writer(writer).with_target(false));

        // Use a local dispatcher so this test doesn't interfere with globals.
        tracing::subscriber::with_default(subscriber, || {
            tracing::info!(
                stage = "rag",
                session_id = "s1",
                request_id = "r1",
                "test event"
            );
        });

        let captured = buf.lock().unwrap_or_else(|p| p.into_inner()).clone();
        assert!(!captured.is_empty(), "captured log must be non-empty");

        let text = std::str::from_utf8(&captured).expect("log output must be valid UTF-8");
        // Each line must be valid JSON.
        for line in text.lines().filter(|l| !l.is_empty()) {
            let v: serde_json::Value =
                serde_json::from_str(line).expect("each log line must be valid JSON");
            // Verify expected fields are present.
            assert!(v.get("fields").is_some(), "JSON log must have 'fields' key");
        }
    }

    /// Verify that trace IDs remain consistent across a pipeline processing a
    /// single request (OTel context propagation).  Without a live collector the
    /// test only checks that the tracing infrastructure works without panicking;
    /// the trace_id field is non-zero within a span.
    #[cfg(feature = "otel")]
    #[test]
    fn test_trace_id_is_non_zero_within_span() {
        use opentelemetry::trace::{SpanContext, TraceContextExt};
        use tracing_opentelemetry::OpenTelemetrySpanExt;
        use tracing_subscriber::layer::SubscriberExt;

        // Set up a minimal OTel provider with default config (no exporter).
        let provider = opentelemetry_sdk::trace::TracerProvider::builder().build();
        use opentelemetry::trace::TracerProvider as _;
        let tracer = provider.tracer("test");

        let subscriber = tracing_subscriber::Registry::default()
            .with(tracing_opentelemetry::layer().with_tracer(tracer));

        tracing::subscriber::with_default(subscriber, || {
            let span = tracing::info_span!("test.root");
            let _guard = span.enter();
            let ctx = tracing::Span::current().context();
            let span_ref = ctx.span();
            let span_ctx: &SpanContext = span_ref.span_context();
            // trace_id must be non-zero when within a valid span.
            assert!(
                span_ctx.is_valid(),
                "span context must be valid inside an instrumented span"
            );
            assert_ne!(
                span_ctx.trace_id(),
                opentelemetry::trace::TraceId::INVALID,
                "trace_id must be non-zero"
            );
        });
    }

    #[test]
    fn test_prompt_request_with_deadline_sets_future_instant() {
        use std::time::Duration;

        let req = PromptRequest {
            session: SessionId::new("s1"),
            request_id: "r1".to_string(),
            input: "hello".to_string(),
            meta: HashMap::new(),
            deadline: None,
        }
        .with_deadline(Duration::from_secs(10));

        let deadline = req
            .deadline
            .expect("deadline must be Some after with_deadline");
        assert!(
            deadline > std::time::Instant::now(),
            "deadline must be in the future"
        );
    }

    #[test]
    fn test_prompt_request_default_deadline_is_none() {
        let req = PromptRequest {
            session: SessionId::new("s2"),
            request_id: "r2".to_string(),
            input: "world".to_string(),
            meta: HashMap::new(),
            deadline: None,
        };
        assert!(req.deadline.is_none(), "default deadline must be None");
    }
}
