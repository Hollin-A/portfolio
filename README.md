# hollin.dev

My portfolio, built by a **Software Factory**: AI agents pick up GitHub Issues, write the code, and review each other's Pull Requests. I only decide what gets built and merge the result.

## How the factory works

```
Issue (Task form)
   │  Owner adds the `agent:build` label
   ▼
Build Agent (Claude): implements the Issue, opens a PR
   │
   ▼
Review Agent (Codex): reviews the PR, comments only
   │  if there are findings: Build Agent fixes them (max 2 Fix Rounds),
   │  then the PR is labelled `needs:owner`
   ▼
Owner: checks the Vercel preview and merges
```

The vocabulary is in [GLOSSARY.md](GLOSSARY.md). The rules agents follow are in [AGENTS.md](AGENTS.md), including the Owner-only paths that agents never touch.

If the Build Agent finishes without opening a PR (it asked a question, or a tool was blocked), the Issue gets the `needs:owner` label and a comment saying why.

| Part | Where it lives |
| --- | --- |
| CI (`lint`, `typecheck`, `build`) | `.github/workflows/ci.yml` |
| Build Agent | `.github/workflows/build-agent.yml` ([claude-code-action](https://github.com/anthropics/claude-code-action)) |
| Review Agent | Codex code review, configured at chatgpt.com/codex, **not in this repo**. Its review guidelines are in `AGENTS.md`. Codex ignores PRs and comments from bots, so the Build Agent workflow asks for each review by commenting `@codex review` with the Owner's token (`OWNER_REVIEW_TOKEN`), which Claude never sees. |
| Preview deploys | Vercel Git integration |
| `main` protection | GitHub ruleset: PR required, `ci` must pass |

## Local development

```sh
pnpm install
pnpm dev
```

Before pushing: `pnpm lint && pnpm typecheck && pnpm build`.
