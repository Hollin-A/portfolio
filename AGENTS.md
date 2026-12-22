# Agent rules

This repo is a public portfolio built by a Software Factory. Read `GLOSSARY.md` for the vocabulary and `DESIGN.md` before touching anything visual.

## Working an Issue

- The Issue's **Done when** section is the spec. Build exactly that: no extra features, no drive-by refactors.
- If the Issue is ambiguous or you would have to guess, stop and ask in an Issue comment instead.
- One Issue, one branch (`agent/issue-<number>`), one Pull Request. The PR body must contain `Closes #<number>`.
- Before opening or updating a PR, run `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm test:e2e`, and make them pass. Use `pnpm format` to fix formatting.
- For visual changes, also run `pnpm screenshots`, look at each PNG in `screenshots/`, and describe what each shows in the PR's Evidence.
- Never push to `main` and never merge. Only the Owner merges.
- If a tool is denied or you are blocked, say so in an Issue comment and stop. Don't work around it.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/), like the rest of `main`:

```text
docs: write the design brief

The restyle and the content rewrite need one reference for type, colour,
spacing and copy. Contrast ratios are computed with the WCAG formula,
not estimated.

Closes #8
```

- **Subject:** `type(scope): summary`. Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`. Scope is optional; use `factory` for the workflows and agent docs. Imperative, lowercase, no full stop, at most 72 characters.
- **Body:** always. Wrapped at 72. Says why the change is needed and anything a reader can't see in the diff. Not a list of files.
- **Footer:** `Closes #<number>` on the commit that completes an Issue. In a Fix Round, name the finding the commit addresses.

## Pull requests

- Write the body with the `pr` skill (`.claude/skills/pr/SKILL.md`): Summary, Evidence, Merge Danger.
- The first line is `Closes #<number>`.
- In Summary, after the visual, add a **Done when** table: each item from the Issue, and how the change meets it.
- Evidence is real output from this run (commands and their results), never expected output.
- The PR title is the commit subject.

## Owner-only paths

The Build Agent never edits these. They change only in an Owner PR: opened from the Owner's account on a branch that does not start with `agent/`. The Owner may write these with Claude Code in their own session; the Owner reviews them before merging.

- `.github/workflows/`: the factory itself (the Claude GitHub App can't write here).
- `.devcontainer/`: runs commands on the Owner's machine (Claude Code blocks writes here).

An Issue that needs one of these paths is not an agent Issue.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, Biome (lint + format), pnpm. Hosted on Vercel.

## Code Review Rules

- Check the change against the linked Issue's **Done when** criteria. Missing or extra scope is the most important finding.
- Build Agent PRs come from `agent/` branches. Flag any change they make to an Owner-only path. Owner PRs (any other branch) may change Owner-only paths; an AI co-author trailer on them is expected.
- Flag accessibility problems (missing alt text, colour contrast, keyboard navigation).
- Flag anything that leaks private information: this repo is public.
- Don't nitpick formatting; Biome handles it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
