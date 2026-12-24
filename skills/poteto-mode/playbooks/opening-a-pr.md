### Opening a PR

Invoked only when the user asked for a PR. Otherwise finish with the work committed locally and say so.

Work from a git worktree off trunk, and keep unrelated work out of it. Rebase into small, landable commits. Run `/deslop`, when installed, over the diff before commit.

Title: `type(scope): subject`, naming a real symbol when one carries the change. Body: a one-minute briefing under 40 lines with these `##` headings in order, dropping empty ones: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (only rejected alternatives a reviewer would otherwise ask about), `## Blast Radius`, `## Verification`.

Stack follow-ups by base branch. Open PRs as drafts, through the run's PR tool with `draft: true`. Without one, use `gh pr create --draft`. Mark a PR ready only when the user asks. Opening a PR does not start a babysit.
