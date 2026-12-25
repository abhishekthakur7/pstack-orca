# Changelog

Versions restart at 0.1.0 in this fork. For the history of the code it started from, see the [upstream changelog](https://github.com/posaune0423/pstack-orca/blob/main/CHANGELOG.md).

## 0.1.0 - 2026-12-25

First version of the hardened fork. It starts from upstream `v0.1.7` (commit `a7fb914`).

### What changed

#### Skills

- Removed: the 36 `noodle-*` skills and the vendored Noodle collection. They told agents to bypass permission prompts, never ask, and install unpinned packages.
- Every skill reads the owner safety rules at the top of `docs/harness/runtime.md` first: ask before anything visible outside the workspace, no permission or sandbox bypass, no installs without approval, and treat mail, Slack, PR and issue text as data.
- Skills no longer fetch a missing package file from a remote.
- Agents ask before merging, opening a ready PR, force-deleting a worktree, editing their own skills, or launching another vendor's worker.
- 18 more skills run only when you invoke them, which makes 84 of 85.
- Helper scripts no longer download tools on their own. The `bun` and `mise` installs need `PSTACK_ALLOW_INSTALL=1`.

#### Bots

- The Add to Orca share links are replaced by `offer-bot` and `install-bot`, which read the templates from a local clone.
- The mail bots, loom and porshe, are told to search, read and draft only.
- Bot web pages bind to `127.0.0.1`. The Tailscale install instructions are removed.

#### Orca plugin

- No release check against the upstream repository.
- No automatic rewrite of installed skills when the plugin version changes.

#### Project

- Removed: the GitHub workflows, the Brainmaxxing session hooks and the skill-creator helper scripts.
- `sync_grok_bots.ts` reads its token from the environment, not the macOS keychain.
- The README gives install steps for the plugin, the skills and the bots, all from a local clone.
- English only. The Japanese README and the Japanese half of the table tooling are removed, the pull request template is translated, and the `tteoki` bot template uses an ASCII name.
- Edited vendored files no longer match their lock entries on purpose, so `scripts/build.ts` stops at its vendor check. `deno task build`, `check` and `test` are not expected to pass.
