<div align="center">

# <img src="docs/assets/hero.svg" width="480" alt="pstack for Orca" />

[Lauren Tan](https://github.com/poteto)'s [pstack](https://github.com/cursor/plugins/tree/main/pstack) for Orca · [日本語](docs/README.ja.md)

[![Package license: MIT](https://img.shields.io/badge/license-MIT-1a1b1e.svg?labelColor=141517)](LICENSE)

[Skills](#skills) · [Bot templates](#bot-templates) · [Automations](#automations)

</div>

<a name="install"></a>
<a name="quick-start"></a>

## Installation

This is a hardened fork. Always install it from a local clone, so that what runs is the copy you reviewed. Never install it by repository name or from the Orca catalog. The upstream commands (`npx skills add posaune0423/pstack-orca`, `/plugin marketplace add posaune0423/pstack-orca`, `orca plugin install posaune0423.pstack-orca`) fetch the upstream author's copy instead, and an Orca catalog install updates itself.

Clone the fork once. The commands below assume the clone is at `$HOME/Developer/pstack-orca`; change the path if yours is elsewhere.

```sh
git clone https://github.com/abhishekthakur7/pstack-orca.git "$HOME/Developer/pstack-orca"
```

### Shared project skills

Run from the clone. It links every skill into the project's skill folders for Claude Code, Codex, and other hosts that read `.agents/skills/`. Add `--dry-run` to preview.

```sh
cd "$HOME/Developer/pstack-orca"
deno run -A scripts/pstack.ts install --target all --project "$HOME/path/to/project"
```

### Optional plugins

**Claude Code** loads the skills and subagents from the folder.

```sh
claude --plugin-dir "$HOME/Developer/pstack-orca"
```

**Orca plugin** lets you install skills from a sidebar panel. On Linux outside Orca, use `orca-ide` in place of `orca`.

```sh
orca plugin install "$HOME/Developer/pstack-orca"
```

Review the permissions and run the displayed `--approve` command if you agree. For skills, select **Install skills** in the sidebar panel. Do not install by repository name, with or without a ref. Without one, Orca picks the newest version tag, which is the upstream release and not this fork's hardened code.

<a name="usage"></a>

## Skills

Start with `$poteto-mode` in Codex or `/poteto-mode` in Claude Code. For the marketplace plugin, use `/pstack-orca:poteto-mode`.

<!-- generated:skills -->

| Category | Skills | What you can do | Try |
| --- | --- | --- | --- |
| pstack workflows | 36 | Plan a change, compare implementations, or review a PR. | [`poteto-mode`](skills/poteto-mode/SKILL.md), [`arena`](skills/arena/SKILL.md) |
| pstack principles | 24 | Choose a design or decide what evidence a change needs. | [`principle-prove-it-works`](skills/principle-prove-it-works/SKILL.md) |
| Benny's workflows | 3 | Triage and reproduce bug reports. | [`benny-triage-issue-reports`](skills/benny-triage-issue-reports/SKILL.md) |
| How, standalone | 1 | Trace how a part of a codebase works. | [`how-standalone`](skills/how-standalone/SKILL.md) |
| Brainmaxxing | 6 | Turn project sessions into reusable notes. | [`brainmaxxing-reflect`](skills/brainmaxxing-reflect/SKILL.md) |
| Bot template skills | 15 | Run the individual skills bundled with bot templates. | [`samwise-garden`](skills/samwise-garden/SKILL.md) |
| **Total** | **85** |  |  |

<!-- /generated:skills -->

<a name="bots"></a>

## Bot templates

Create a bot from the clone, so that it gets the reviewed files in `bots/`. Run these from the clone folder. The first command shows a Create bot card in Orca (run it from an Orca bot chat). The second previews what the template would write into the new bot's folder. The third writes it. A bot made from the card already has a `SOUL.md`, so the third command needs `--replace-soul`; it saves the old file under `.pstack-orca/` in the bot's folder first. Leave out `--apply` to preview the first command too.

```sh
deno run -A scripts/pstack.ts offer-bot --template <template> --agent claude --apply
deno run -A scripts/pstack.ts install-bot --template <template> --bot-home "/absolute/path/to/bot"
deno run -A scripts/pstack.ts install-bot --template <template> --bot-home "/absolute/path/to/bot" --replace-soul --apply
```

The upstream **Add to Orca** share links are removed from this fork. A share link imports a remote copy that the upstream author can change at the same URL, not these files.

<!-- generated:bots -->

| Bot template | What it does | Needs | `--template` |
| --- | --- | --- | --- |
| [benny](bots/benny/) | Triage Slack bug reports and open draft pull requests for confirmed bugs. | pstack, Slack | `benny` |
| [bond](bots/bond/) | Complete one confidential task and record where the result went. | None | `bond` |
| [den](bots/den/) | Relay a parent's requests to the family's bots. | None | `den` |
| [dr eggbot](bots/dr-eggbot/) | Design an Orca bot around one job and offer to create it. | pstack | `dr-eggbot` |
| [Engineering Lead](bots/engineering-lead/) | Split development work into tasks and follow up on CI and reviews. | None | `engineering-lead` |
| [foreman](bots/foreman/) | Pick the next steps for a construction business with a backlog. | None | `foreman` |
| [jobs](bots/jobs/) | Suggest product features and identify what to cut. | None | `jobs` |
| [koala](bots/koala/) | Plan how to reach developers for the kody.codes launch. | None | `koala` |
| [loom](bots/loom/) | Read related Gmail threads and draft a reply. | Gmail | `loom` |
| [porshe](bots/porshe/) | Find unpaid invoices and other collectible income in Gmail. | Gmail | `porshe` |
| [samwise](bots/samwise/) | Find recurring code problems and add checks that catch them. | pstack | `samwise` |
| [stank](bots/stank/) | Send a short shower reminder at the chosen time. | None | `stank` |
| [tinkabot](bots/tinkabot/) | Turn an API into an agent plugin and verify it locally. | pstack | `tinkabot` |
| [떡이](bots/tteoki/) | Review an X account and draft its next post. | None | `tteoki` |
| [wing](bots/wing/) | Draft dating-app profiles and replies in your voice. | None | `wing` |

<!-- /generated:bots -->

## Automations

[Set up triggers](docs/setup.md#3-reconcile-the-automations) to run a bot on a schedule or when a Slack message arrives.

<!-- generated:automations -->

| Automation | Bot template | Trigger |
| --- | --- | --- |
| Triage issue reports | benny | Owner's choice of Slack channel |
| Reproduce confirmed bugs | benny | Owner's choice of Slack channel |
| transcript-healthcheck | dr eggbot | `44 8 * * 1-5` (local time) |
| routine-healthcheck | dr eggbot | `49 8 * * 1` (local time) |
| Email inbox wake | loom | `webhook.call` |
| Inbox money scan | porshe | `0 8 * * 1-5` (local time) |
| Shower reminder | stank | `0 20 * * *` (local time) |

<!-- /generated:automations -->

## Documentation

[Setup](docs/setup.md) · [Skill inventory](docs/INVENTORY.md) · [pstack guide](docs/guide/README.md) · [Bot template guide](docs/bots.md) · [Contributing](docs/CONTRIBUTING.md)

[MIT license](LICENSE) · [Credits](docs/NOTICE.md) · [Star history](https://www.star-history.com/?repos=posaune0423%2Fpstack-orca&type=date)
