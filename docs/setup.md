# Set up pstack-orca

Show the owner the [bot table](../README.md#bots) with each bot’s purpose and requirements. Ask which bots they want, whether they also want pstack skills, and which coding agent they use. Use choices they already gave you. Run the commands for them and resolve relative links against this guide's path in the local checkout.

## 1. Install the selected skills and bots

- **Skills.** Follow the [shared project install](../README.md#shared-project-skills) from this checkout. Confirm the skills appear in the owner's host. For named Claude Code subagents, load the folder as described under [optional plugins](../README.md#optional-plugins). Do not install from the upstream repository or the Orca catalog.
- For skills alone, setup is complete. If the owner wants custom models, make sure `setup-pstack` is installed and invoke it in the host.

For the selected bots:

1. Run `orca bot list --environment local --json`. Match each requested bot to a local entry by name and keep its ID. If the owner renamed a copy or a name is ambiguous, ask which entry to use. If listing fails, report the error and retry once Orca is available.
2. For each missing bot, follow [Bot templates](../README.md#bots) to create it from this checkout with `scripts/pstack.ts offer-bot` and `install-bot`. Do not use an Add to Orca share link: it imports a remote copy, not the reviewed files in `bots/`. Skip this step when all selected bots are present.
3. While bots are waiting for the owner to accept their Create bot card, recheck the list when the owner replies. As each bot appears, run `install-bot` on its folder as [Bot templates](../README.md#bots) describes and continue setup with its installed ID. From its own chat, read its Soul and first-use skill. Dr. EggBot, Samwise, Tinkabot and Benny reference pstack. Read their shared workflows from this checkout.

## 2. Set the inputs for this bot

| Bot | Configuration |
| --- | --- |
| Loom | Check Gmail access with `orca bot connectors --json`. Offer a missing Google connection with `orca bot connectors --offer google` and let the owner authorize it. Follow the [Loom webhook setup](../bots/loom/skills/loom-webhook-ui/SKILL.md) for the owner’s webhook and server-side sender key. Keep the inbox wake paused until both are ready. |
| Porshe | Check or offer the Google connection as for Loom. Confirm the Gmail account and timezone for the weekday inbox scan. |
| Benny | Use steps 1, 3 and 4 of [Benny on Orca](benny-orca.md#set-it-up) to choose a repository and tracker, connect the source Slack channel and write the project configuration. Reconcile the two automations below. |
| Dr. EggBot | Agree on which bots, automations and transcripts its healthchecks may inspect. Confirm the timezone before scheduling either check. |
| Samwise | Follow [Samwise’s first-use skill](../skills/samwise-getting-started/SKILL.md). A weekly PR scan is optional and needs a repository and an agreed time. |
| Engineering Lead | Follow the [onboarding skill](../skills/engineering-lead-onboard/SKILL.md) for repositories, tracker, review rules, identity, digest destination and working hours. Agree on a cadence before configuring the weekday check. |
| Stank | Confirm the owner’s timezone for the evening reminder. |
| Other bots | Use the inputs requested by the installed Soul for the task. These templates have no predefined automations. |

## 3. Reconcile the automations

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

1. Run `orca automations list --json` and look for these names on the **copied bot**. Inspect each match with `orca automations show <id> --json`. Reuse its ID. For an imported schedule, set the owner’s IANA timezone with `orca automations edit <id> --timezone '<zone>' --disabled`. For imported Benny events, run `orca automations edit <id> --on 'slack.message in=<channel-id>' --results-to 'thread' --disabled` with the approved channel ID. Leave existing owner-managed automations as configured unless the owner requested changes.
2. If an entry is missing, read its recipe from this checkout at `bots/<template>/template.json`. In its `automations` array, find the matching name and read the `prompt` file next to the template. Show the owner the prompt text and use it for the new automation once they agree. Do not fetch a recipe or prompt from GitHub.
3. Register only the missing entry with `orca automations create --bot '<copied bot name>' --name '<recipe name>' --prompt '<prompt text>' --trigger '<recipe cron>' --timezone '<owner’s IANA zone>' --disabled --json`. In Bash, zsh, or fish, write each apostrophe inside a single-quoted value as `'\''`. In fish, double literal backslashes first. For events, use `--on '<recipe event>'` instead of the schedule and timezone options. Check that the event source is connected with `orca automations trigger-options --bot '<copied bot name>' --json`. For Benny’s Slack rules, use `--on 'slack.message in=<approved channel ID>' --results-to 'thread'`. After an interrupted registration, list the copied bot’s automations again before retrying.
4. Keep imported automations paused until the owner asks to enable a specific one. Then run `orca automations edit <id> --enabled`. Verify each ID, trigger, destination, enabled state and timezone with `orca automations show <id> --json`. For command details, use `orca skills get orca-cli --reference automations`.

## 4. Report back

Verify the selected IDs in `orca bot list --environment local --json` and their automations in `orca automations list --environment local --json`. Report the skills installed and one line per requested bot with its copy status, connections, paused or enabled automations, and any step that still needs the owner.
