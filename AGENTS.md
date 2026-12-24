# pstack-orca development

## Hardened fork

This checkout is a hardened install copy of pstack-orca. Read the owner safety rules at the top of [docs/harness/runtime.md](docs/harness/runtime.md) first; they apply to work in this repository too.

- Do not run `scripts/sync_upstream.ts` or `scripts/sync_grok_bots.ts`. They pull unreviewed upstream content into `vendor/`.
- Do not run `deno task build`. The generated files under `skills/`, `bots/`, `agents/` and `docs/` were edited by hand, and a rebuild would regenerate the original text. `scripts/build.ts` stops at its vendor check because a few vendored files were edited too.
- The GitHub workflows, the Noodle collection, the Brainmaxxing hooks and the skill-creator helper scripts were removed, so `deno task check` and `deno task test` no longer pass as upstream wrote them.
- Make changes directly in the installed files. The sections below describe the upstream workflow and are kept for reference.

## What to edit

- Edit the sources in the [build map](docs/CONTRIBUTING.md#what-the-build-does) for generated files under `skills/`, `agents/`, `bots/`, and `docs/guide/`. Register hand-written exceptions in `HAND_WRITTEN` in [scripts/build.ts](scripts/build.ts) and include the runtime adapter line in hand-written skills. [Review upstream changes before updating the pins](docs/CONTRIBUTING.md#taking-in-upstream).
- Edit `scripts/host-terms.json` or `scripts/lauren-bots.json` for host wording and bots. Preserve upstream engineering rules, check mappings against actual tool schemas, and describe bots by their Orca tasks. Report only observed model availability, installs, and live tests.
- Use `scripts/sync_upstream.ts` for Git sources and `scripts/sync_grok_bots.ts` for published recipes. Keep originals, locks, and provenance in `vendor/`. Preserve licensing and attribution.
- Edit package metadata in `.claude-plugin/plugin.json`. Put docs in `docs/` and match the Japanese README's sections to the English README. Edit [scripts/readme_tables.ts](scripts/readme_tables.ts) or its inputs for tables inside `generated` markers.

## Regenerate and verify

```sh
deno task fmt
deno task build
deno task lint
deno task check
deno task test
```

Use temporary project and bot folders for install tests. Orca manages its [bot-home instructions](docs/harness/orca-bot-layout.md#files-orca-owns-and-rewrites). Leave global skills, real bots, schedules, and paid sessions alone. Get separate authorization to read chats, send messages, start workers, or enable schedules.
