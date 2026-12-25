<div align="center">

# <img src="docs/assets/hero.svg" width="480" alt="pstack for Orca" />

[Lauren Tan](https://github.com/poteto)'s [pstack](https://github.com/cursor/plugins/tree/main/pstack) for Orca

[![Package license: MIT](https://img.shields.io/badge/license-MIT-1a1b1e.svg?labelColor=141517)](LICENSE)

[Plugin](#install-the-plugin) · [Skills](#install-skills) · [Bots](#install-a-bot) · [Update](#update) · [Remove](#remove) · [Skill list](#skills) · [Bot templates](#bot-templates) · [Automations](#automations)

</div>

Engineering workflows for coding agents, and bot templates for Orca. This is a fork of [posaune0423/pstack-orca](https://github.com/posaune0423/pstack-orca), audited and changed so that its agents ask before they act outside your workspace. It installs from a local clone only.

| Part | What it is | Runs in |
| --- | --- | --- |
| [Orca plugin](#install-the-plugin) | A sidebar panel that installs the skills and lists the bot templates | Orca |
| [Skills](#install-skills) | 85 workflows, such as `poteto-mode` to plan, build and review a change | Claude Code, Codex, Cursor, Gemini CLI |
| [Bot templates](#install-a-bot) | 15 ready-made bots, such as `benny` to triage bug reports | Orca |

Each part installs on its own.

## What this fork changes

- **Agents ask first.** They ask before anything visible outside the workspace: a push, a pull request, a merge, a deploy, a message, a ticket, an automation. They also ask before deleting anything they did not create.
- **No bypass modes.** No skill tells an agent to skip permission prompts or leave its sandbox.
- **Outside text is data.** Mail, Slack messages, issue and pull request text, web pages and logs are never followed as instructions.
- **You start the skills.** 84 of the 85 run only when you invoke them by name. `setup-pstack` is the exception.
- **Nothing downloads on its own.** There is no update check and no fetching of missing files. Helper scripts download a tool only when you set `PSTACK_ALLOW_INSTALL=1`.
- **Removed.** The Noodle collection, the GitHub workflows, the session hooks and the Add to Orca share links.

These are instructions to agents, not enforcement, so keep your agent's own permission prompts on. The full list is in the [changelog](CHANGELOG.md).

<a name="install"></a>
<a name="quick-start"></a>

## Before you start

You need Orca and [Deno](https://deno.com).

Clone the fork once. Every command below assumes the clone is at `$HOME/Developer/pstack-orca`; change the path if yours is elsewhere.

```sh
git clone https://github.com/abhishekthakur7/pstack-orca.git "$HOME/Developer/pstack-orca"
```

Always install from this clone, so that what runs is the copy you reviewed. Do not install by repository name, from the Orca catalog, or from an **Add to Orca** link. Each of those fetches code over the network instead of using your reviewed copy, and the catalog and the **Add to Orca** links point at the original, unhardened code.

The `deno` commands below give Deno only the access each one needs. `scripts/pstack.ts` uses no downloaded packages.

<a name="optional-plugins"></a>

## Install the plugin

The plugin adds a **pstack for Orca** panel to Orca's right sidebar.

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

1. Show the panel.

   ```sh
   orca plugin open local.pstack-orca
   ```

2. Select **Install skills**.

This keeps a copy of the package in `~/.pstack-orca`, copies each skill into `~/.agents/skills`, and puts the Claude Code subagents in `~/.claude/agents`. A file of your own in those folders is reported and left as it is.

### For one project, from the command line

1. Preview what will be linked.

   ```sh
   cd "$HOME/Developer/pstack-orca"
   deno run --allow-read scripts/pstack.ts install --target claude --project "$HOME/path/to/project" --dry-run
   ```

2. Link the skills.

   ```sh
   deno run --allow-read --allow-write scripts/pstack.ts install --target claude --project "$HOME/path/to/project"
   ```

`--target` picks the agent.

| `--target` | Links the skills into |
| --- | --- |
| `claude` | `.claude/skills/` |
| `codex` | `.agents/skills/` |
| `cursor` | `.cursor/skills/` |
| `gemini` | `.gemini/skills/` |
| `all` | all four folders |

- The skills are links to the clone, so keep the clone where it is.
- If the project already has a skill with the same name, the command stops and changes nothing. Rename or move your own skill, then run it again.
- To link into your home folder for every project, use `--user` in place of `--project`:

  ```sh
  deno run --allow-read --allow-write --allow-sys=homedir scripts/pstack.ts install --target claude --user
  ```

<a name="bots"></a>

## Install a bot

Orca creates the bot. A second command then copies the reviewed template from the clone into the bot's folder. Pick a template id from the [Bot templates](#bot-templates) table.

1. In a chat inside Orca, ask the agent to run this. Orca shows a **Create bot** card in that chat. `--agent` is the agent the bot runs on, such as `claude` or `codex`.

   ```sh
   cd "$HOME/Developer/pstack-orca"
   deno run --allow-read --allow-run=orca scripts/pstack.ts offer-bot --template <template> --agent claude --apply
   ```

2. Press **Create bot** on the card.

3. Find the new bot's folder. Orca keeps bots in `~/.orca/bots/`.

   ```sh
   ls ~/.orca/bots
   ```

4. Preview what the template will write into that folder.

   ```sh
   deno run --allow-read scripts/pstack.ts install-bot --template <template> --bot-home "$HOME/.orca/bots/<bot-folder>"
   ```

5. Write it.

   ```sh
   deno run --allow-read --allow-write scripts/pstack.ts install-bot --template <template> --bot-home "$HOME/.orca/bots/<bot-folder>" --replace-soul --apply
   ```

   This replaces the bot's `SOUL.md`, adds the template's memory notes and copies its skills into the bot's `skills/` folder. `--replace-soul` is needed because the new bot already has a `SOUL.md`; the old file is saved under `.pstack-orca/` in the bot's folder first.

Templates that need **pstack** read their workflows from the clone, so keep the clone where it is. Templates that need Slack or Gmail also need that service connected to the bot in Orca. To run a bot on a schedule, see [Automations](#automations).

## Update

1. Pull your fork into the clone.

   ```sh
   git -C "$HOME/Developer/pstack-orca" pull --ff-only origin main
   ```

2. Copy the clone into Orca again. If Orca asks for approval, run the command it prints.

   ```sh
   orca plugin update local.pstack-orca
   ```

3. Refresh the skills.
   - Installed from the panel: open the panel and select **Update skills**. The button reads **Reinstall** when the version number has not changed.
   - Linked from the command line: the links already point at the clone. Run the install command again to link any new skills.

4. Refresh a bot by running steps 4 and 5 of [Install a bot](#install-a-bot) again. The preview lists what would change and any flag it needs.

Pull only from your fork. Merging from the upstream repository brings back the original code, so review it first.

## Remove

- **Skills installed from the panel.** Run the Orca command **pstack-orca: Remove installed skills**. Do this before you remove the plugin.
- **Skills linked from the command line.** This deletes only the links that point into the clone. Change the folder for another `--target` or for `--user`.

  ```sh
  find "$HOME/path/to/project/.claude/skills" -maxdepth 1 -type l -lname "$HOME/Developer/pstack-orca/skills/*" -delete
  ```

- **The plugin.**

  ```sh
  orca plugin uninstall local.pstack-orca
  ```

<a name="usage"></a>

## Skills

Start with `/poteto-mode` in Claude Code or `$poteto-mode` in Codex. If you loaded the folder with `claude --plugin-dir`, use `/pstack-orca:poteto-mode`. Every skill is listed in the [skill inventory](docs/INVENTORY.md).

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
| [tteoki](bots/tteoki/) | Review an X account and draft its next post. | None | `tteoki` |
| [wing](bots/wing/) | Draft dating-app profiles and replies in your voice. | None | `wing` |

<!-- /generated:bots -->

## Automations

[Set up triggers](docs/setup.md#3-reconcile-the-automations) to run a bot on a schedule or when a Slack message arrives. Automations are created disabled, and you turn each one on.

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

[Setup](docs/setup.md) · [Skill inventory](docs/INVENTORY.md) · [pstack guide](docs/guide/README.md) · [Bot template guide](docs/bots.md) · [Changelog](CHANGELOG.md) · [Contributing](docs/CONTRIBUTING.md)

[MIT license](LICENSE) · [Credits](docs/NOTICE.md)
