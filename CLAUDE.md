@AGENTS.md

## Company skills

Company-wide skills (for example `add-todo` and `demo-video`) live in the knowledge hub, `ApproachableAI/master-knowledge-base`, at `.claude/skills/`. Claude Code loads skills only from repos attached to the session, not from a hand-made clone. In a Claude Code cloud session where the hub is not already attached: call `add_repo` for `ApproachableAI/master-knowledge-base`, run the clone command it returns into `../master-knowledge-base` (or `git -C ../master-knowledge-base pull` if it is already there), then call `register_repo_root` with that path; the hub's skills load on the next turn. Where those tools are not available, clone or pull the hub to `../master-knowledge-base`, list its `.claude/skills/`, and when a task matches one, read its `SKILL.md` and follow it as if it had been invoked, running its scripts by their path in the hub clone. Never copy a hub skill into this repo: one copy, in the hub.
