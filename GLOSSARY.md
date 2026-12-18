# Glossary

**Software Factory**: The set of agents that turn an Issue into a merge-ready Pull Request, with the Owner involved only at the start (approving work) and the end (merging).
_Avoid_: pipeline, bot, CI (CI is one part of the factory, not the whole thing)

**Owner**: The one human who decides what gets built and who merges Pull Requests. The Owner is the only one who can start the Build Agent.
_Avoid_: admin, maintainer, user

**Build Agent**: The agent (Claude) that takes an Issue the Owner has approved and opens a Pull Request that implements it.
_Avoid_: coding agent, dev bot

**Review Agent**: The agent (Codex) that reviews every Pull Request and leaves comments. It never approves or merges.
_Avoid_: reviewer bot, QA agent

**Fix Round**: One pass in which the Build Agent responds to the Review Agent's comments on a Pull Request. A Pull Request gets at most two; after that it waits for the Owner.
_Avoid_: iteration, retry

**Change Request**: A "Request changes" review from the Owner on a Build Agent Pull Request. The Build Agent applies it as instructions. Not counted as a Fix Round and not capped.
_Avoid_: Owner feedback round

**Skeleton**: The minimal site and factory wiring built by hand before the factory runs. Everything after the Skeleton is built through Issues.
_Avoid_: MVP, boilerplate
