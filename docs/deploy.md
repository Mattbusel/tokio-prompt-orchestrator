# Deploying tokio-prompt-orchestrator

The proxy is one container (`ghcr.io/mattbusel/tokio-prompt-orchestrator`, distroless, about 6-9 MB of RAM at idle) with no database. Anywhere that runs a container can host it. The Railway template is tested end to end (deploy from scratch, auth, upstream call); the Hostinger file runs the same image with the same flags.

Whatever you choose, set `ORCHESTRATOR_API_KEY` before you give the proxy a provider key. A public port without it is an open relay for your OpenAI or Anthropic bill.

## One click

| Host | Link | What you get |
|---|---|---|
| Railway | [Deploy on Railway](https://railway.com/deploy/J14n7g?referralCode=ZV6vT7) | HTTPS domain, generated `ORCHESTRATOR_API_KEY`, `/health` checks, restart on failure. You enter your provider key during deploy. |
| Hostinger VPS (Docker Manager) | [Deploy on Hostinger](https://www.hostinger.com/docker-hosting?compose_url=https%3A%2F%2Fraw.githubusercontent.com%2FMattbusel%2Ftokio-prompt-orchestrator%2Fmain%2Fdeploy%2Fhosted%2Fdocker-compose.yml&REFERRALCODE=JKCMATTBU28V) | A VPS with [`deploy/hosted/docker-compose.yml`](../deploy/hosted/docker-compose.yml) loaded in Docker Manager. Starts in `echo` mode; set `PROVIDER`, the provider key and `ORCHESTRATOR_API_KEY` in its environment editor. |

Disclosure: both links carry Tensorust's referral code. If you sign up through them, Railway or Hostinger pays Tensorust a referral commission (Railway: a share of what you spend; Hostinger: a share of your first purchase). You pay nothing extra: Railway adds signup credits and Hostinger a first-purchase discount for referred users. The proxy is MIT-licensed and works the same on any host.

## Railway template settings

| Variable | Default | What it does |
|---|---|---|
| `PROVIDER` | `openai` | `openai`, `anthropic`, `llama` or `echo` |
| `MODEL` | `gpt-4o-mini` | Model used when a request names none |
| `OPENAI_API_KEY` | you enter it | OpenAI key, or the key for `ORCHESTRATOR_UPSTREAM_URL` |
| `ANTHROPIC_API_KEY` | empty | Needed when `PROVIDER=anthropic` |
| `ORCHESTRATOR_UPSTREAM_URL` | empty | Any OpenAI-compatible base URL (OpenRouter, Groq, Together, DeepInfra, vLLM) |
| `ORCHESTRATOR_API_KEY` | generated | Bearer token clients must send |
| `ORCHESTRATOR_DEDUP_SECS` | `300` | How long an identical completion is reused; `0` shares in-flight calls only |

The start command is `/usr/local/bin/orchestrator --host 0.0.0.0 --port 8080 --max-spend 25`. Change the dollar cap, or add `--retries`, `--timeout`, `--concurrency` or `--models`, under Settings > Deploy > Start Command. The image has no shell, so the start command does not expand `$VARIABLES`.

## Any Docker host

```bash
docker run -d --name orchestrator -p 8080:8080 \
  -e ORCHESTRATOR_API_KEY=change-me \
  -e OPENAI_API_KEY=sk-... \
  ghcr.io/mattbusel/tokio-prompt-orchestrator:3.0 \
  --provider openai --model gpt-4o-mini --max-spend 25
```

Or with Compose, using the image-only file that the one-click hosts use (Coolify, Dokploy and Portainer accept it as is):

```bash
curl -O https://raw.githubusercontent.com/Mattbusel/tokio-prompt-orchestrator/main/deploy/hosted/docker-compose.yml
PROVIDER=openai OPENAI_API_KEY=sk-... ORCHESTRATOR_API_KEY=change-me docker compose up -d
```

The repository's root `docker-compose.yml` builds from source and adds Prometheus, Grafana and Jaeger; use it for local development.

## Connecting clients

```bash
# OpenAI SDKs and tools
export OPENAI_BASE_URL=https://<your-host>/v1
export OPENAI_API_KEY=<ORCHESTRATOR_API_KEY>

# Claude Code and the Anthropic SDKs (proxy started with PROVIDER=anthropic)
export ANTHROPIC_BASE_URL=https://<your-host>
export ANTHROPIC_AUTH_TOKEN=<ORCHESTRATOR_API_KEY>
```

Check it is up: `curl https://<your-host>/health`.
