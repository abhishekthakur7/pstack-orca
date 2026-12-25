<div align="center">

# <img src="docs/assets/hero.svg" width="480" alt="pstack for Orca" />

[Lauren Tan](https://github.com/poteto)'s [pstack](https://github.com/cursor/plugins/tree/main/pstack) for Orca · [日本語](docs/README.ja.md)

[![Package license: MIT](https://img.shields.io/badge/license-MIT-1a1b1e.svg?labelColor=141517)](LICENSE)

[Install the plugin](#install-the-plugin) · [Install skills](#install-skills) · [Install a bot](#install-a-bot) · [Skills](#skills) · [Bot templates](#bot-templates) · [Automations](#automations)

</div>

This is a hardened fork of [posaune0423/pstack-orca](https://github.com/posaune0423/pstack-orca). It gives you an Orca plugin, 85 agent skills and 15 bot templates.

<a name="install"></a>
<a name="quick-start"></a>

## Before you start

You need Orca and [Deno](https://deno.com). Deno runs the `scripts/pstack.ts` commands below.

Clone the fork once. Every command below assumes the clone is at `$HOME/Developer/pstack-orca`; change the path if yours is elsewhere.

```sh
git clone https://github.com/abhishekthakur7/pstack-orca.git "$HOME/Developer/pstack-orca"
```

Always install from this clone, so that what runs is the copy you reviewed. Do not install by repository name, from the Orca catalog, or from an **Add to Orca** link. Each of those fetches code over the network instead of using your reviewed copy, and the catalog and the **Add to Orca** links point at the original, unhardened code.

<a name="optional-plugins"></a>

## Install the plugin

The plugin adds a **pstack for Orca** panel to the Orca sidebar.

1. Install it from the clone.

   ```sh
   orca plugin install "$HOME/Developer/pstack-orca"
   ```

2. Orca stops, lists the access the plugin asks for, and prints the same command ending in `--approve <fingerprint>`. Read the list. If you agree, run the printed command.

3. Check that it is there.

   ```sh
   orca plugin list
   ```

   The list shows `local.pstack-orca`.

On Linux outside Orca, use `orca-ide` in place of `orca`.

**Claude Code (optional).** To load the skills and subagents into one Claude Code session without copying anything:

```sh
claude --plugin-dir "$HOME/Developer/pstack-orca"
```

<a name="shared-project-skills"></a>

## Install skills

Pick one of the two ways.

### For every project, from the Orca panel

1. Open the **pstack for Orca** panel in the Orca sidebar.
2. Select **Install skills**.

This keeps a copy of the package in `~/.pstack-orca`, copies each skill into `~/.agents/skills`, and puts the Claude Code subagents in `~/.claude/agents`. To remove them, run the Orca command **pstack-orca: Remove installed skills**.

### For one project, from the command line

1. Preview what will be linked.

   ```sh
   cd "$HOME/Developer/pstack-orca"
   deno run -A scripts/pstack.ts install --target claude --project "$HOME/path/to/project" --dry-run
   ```

2. Run the same command without `--dry-run`.

   ```sh
   deno run -A scripts/pstack.ts install --target claude --project "$HOME/path/to/project"
   ```

`--target` picks the agent.

| `--target` | Links the skills into |
| --- | --- |
| `claude` | `.claude/skills/` |
| `codex` | `.agents/skills/` |
| `cursor` | `.cursor/skills/` |
| `gemini` | `.gemini/skills/` |
| `all` | all four folders |

The skills are links to the clone, so keep the clone where it is. If the project already has a skill with the same name, the command stops and changes nothing. To link into your home folder for every project, replace `--project <path>` with `--user`.

<a name="bots"></a>

## Install a bot

Orca creates the bot. A second command then copies the reviewed template from the clone into the bot's folder. Pick a template id from the [Bot templates](#bot-templates) table.

1. In a chat inside Orca, ask the agent to run this. Orca shows a **Create bot** card in that chat. `--agent` is the agent the bot runs on, such as `claude` or `codex`.

   ```sh
   cd "$HOME/Developer/pstack-orca"
   deno run -A scripts/pstack.ts offer-bot --template <template> --agent claude --apply
   ```

2. Press **Create bot** on the card.

3. Find the new bot's folder. Orca keeps bots in `~/.orca/bots/`.

   ```sh
   ls ~/.orca/bots
   ```

4. Preview what the template will write into that folder.

   ```sh
   deno run -A scripts/pstack.ts install-bot --template <template> --bot-home "$HOME/.orca/bots/<bot-folder>"
   ```

5. Write it.

   ```sh
   deno run -A scripts/pstack.ts install-bot --template <template> --bot-home "$HOME/.orca/bots/<bot-folder>" --replace-soul --apply
   ```

   `--replace-soul` is needed because the new bot already has a `SOUL.md`. The old file is saved under `.pstack-orca/` in the bot's folder first.

Templates that need **pstack** read their workflows from the clone, so keep the clone where it is. Templates that need Slack or Gmail also need that service connected to the bot in Orca. To run a bot on a schedule, see [Automations](#automations).

<a name="usage"></a>

## Skills

Start with `$poteto-mode` in Codex or `/poteto-mode` in Claude Code. If you loaded it with `claude --plugin-dir`, use `/pstack-orca:poteto-mode`.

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

## Bot templates

Use the id in the last column as `<template>` in [Install a bot](#install-a-bot).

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
