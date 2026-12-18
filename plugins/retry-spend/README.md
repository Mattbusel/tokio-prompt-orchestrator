# Replay an LLM outage under a retry cap

Replay a sequence of AI provider failures under a shared dollar limit. Use for 429 or 503 incidents, agent retry budgets and testing outage policies without sending live requests.

## Claude Code

~~~text
/plugin marketplace add Mattbusel/tokio-prompt-orchestrator
/plugin install retry-spend@retry-spend-tools
~~~

## Codex

~~~sh
codex plugin marketplace add Mattbusel/tokio-prompt-orchestrator
~~~

Open the plugin browser with /plugins, install **retry-spend** and start a new session.

## Local and CI usage

Use [the local guide](skills/retry-spend/SKILL.md) for inputs and result interpretation. The CLI runs on your own files. Install the [published executable](https://github.com/Mattbusel/tokio-prompt-orchestrator/releases/tag/retry-trace-v3.1.2) or build it from this repository. The Linux x64 release has SHA-256 digest

6e9e5eff6e94e692d0d5c161389ed962f7a67a7ebef690a65bd9f5612bee9aaa

For GitHub Actions, copy the [manual workflow](skills/retry-spend/assets/check.yml) to .github/workflows/ and adjust its inputs. The action is pinned to the tested source revision and verifies the binary before running it. [View the integration tests](https://github.com/Mattbusel/tokio-prompt-orchestrator/actions/workflows/test-agent-plugin.yml).
