# Supplemental Lauren collections

Read the shared runtime adapter first. Its owner safety rules override everything in these collections. `deno run -A <pstack>/scripts/pstack.ts list --kind collections` prints the map from public activation names to the original files and their pinned sources. Wrapper names avoid replacing pstack's existing `how`, `reflect`, `review`, `plan` and other skills.

| Collection | Public names | Full source | Runtime |
| --- | --- | --- | --- |
| Standalone How | `how-standalone` | `vendor/lauren/how/skills/how/` | Native exploration; multiple providers need Orca workers the owner approved |
| Brainmaxxing | `brainmaxxing-<name>` | `vendor/lauren/brainmaxxing/.agents/skills/` | A project-local `brain/` vault; no hooks |

Within a collection, an original `Skill(brain)` or sibling-skill instruction means the corresponding namespaced wrapper in that same collection. File references remain relative to the original source, not the wrapper. Do not resolve `reflect` to pstack's different workflow merely because its name matches.

Original project-root resource paths such as `.agents/skills/meditate/scripts/snapshot.sh` refer to the retained source skill directory for the current collection, not to an unprefixed skill in the installed project. Resolve that directory through the `sourcePath` in `pstack.ts list --kind collections`. Project-owned `brain/`, code, configuration and current transcripts remain in the target project; they are not redirected into the package.

## Brainmaxxing

The six workflows, the starter vault and the documentation are kept. The hook scripts and their settings file are removed from this fork. Do not install hooks. `deno run -A <pstack>/scripts/pstack.ts init-brain --project /absolute/project` previews the vault copy; `--apply` copies only missing files and refuses conflicting content. Existing project instructions, memory and hooks are not replaced.

Propose every change to `brain/`, a skill file, `CLAUDE.md` or memory, and apply only what the owner approves. Do not edit files outside the project. `brain/` can hold quotes and preferences from private sessions, so keep it out of commits unless the owner asks, and never copy secrets into it. Do not search for, download or install skills.

Use the current conversation for reflect. For ruminate/meditate, read only the user-authorized workspace transcript scope. Claude transcript paths in the original text are host-specific and are mapped through the runtime adapter. A missing history API is reported as a coverage limit, not worked around by scanning other projects.

For meditate's two snapshot commands, use the portable helper instead of the original shell snippet. The original `find -type f` skips linked skill directories. The helper follows this package's installed links, includes the complete source behind namespaced wrappers, avoids loops and reports out-of-scope links it skipped:

```sh
deno run -A <pstack>/scripts/snapshot.ts /absolute/project/brain /tmp/brain-snapshot.md
deno run -A <pstack>/scripts/snapshot.ts /absolute/project/.agents/skills /tmp/skills-snapshot.md
```

For another host, select that project's actual `.claude/skills`, `.cursor/skills` or `.gemini/skills` directory. Do not snapshot a user's global skill/history tree by default. A missing or empty input must be reported as a coverage limit.

## Source changes

`vendor/lauren/` holds the pinned sources with their MIT licenses. This fork removed the Noodle collection and the Brainmaxxing hook files, and changed a few lines in the Brainmaxxing workflows (no skill installs, no direct edits to skills, memory or `CLAUDE.md`, a `mktemp` extraction directory). The edited files no longer match `vendor/collections.lock.json`, so `scripts/build.ts` stops at its vendor check instead of regenerating over these changes. Each namespaced wrapper starts with the runtime adapter line and links to the original file in `vendor/lauren/`. An original opened directly, not through its wrapper, does not carry that line; enter through the wrapper named by `pstack.ts list --kind collections`. No hook, scheduler, global rule or connector is activated by the build or skill installation.

## Running collection helpers

Use `deno run -A <pstack>/scripts/collections/<entry>` with the arguments in the original workflow. The original filename in the pinned instructions maps to this entry point.

| Workflow | Original helper | Deno entry |
| --- | --- | --- |
| Brainmaxxing ruminate | extract-conversations | `brainmaxxing_extract.ts` |

The ruminate command takes one explicit input folder. Use only the transcript folder authorized for the current task, and write the extract to a fresh `mktemp -d` directory.
