# Attribution and provenance

The upstream pstack code, agent definitions, workflows, principles and Benny automation sources were authored by **Lauren Tan (poteto)** and are distributed under her MIT license. See [LICENSE](../LICENSE).

- Source, version and pinned commit: the [upstream table](CONTRIBUTING.md#upstream), which the build writes from the lock files.
- Snapshot: `vendor/pstack/`; every included file is verified against its upstream Git blob SHA in `vendor/upstream.lock.json`.
- The upstream image `assets/logo.png` is kept in the snapshot for provenance. The Orca panel uses an icon derived from this repository's [illustration](assets/hero.svg).

Orca adaptations, packaging and build/install tools are by Asuma Yamada, under MIT.

The additional pinned How and Brainmaxxing collections come from Lauren Tan's public repositories under their included licenses. Their source files and links are kept in `vendor/lauren/` and listed in `vendor/collections.lock.json`. This fork removed the Noodle collection and the Brainmaxxing hook files, and changed a few lines in the Brainmaxxing workflows and in Benny's fix-verification reference; those edited files no longer match their locks. Namespaced wrappers load the originals without overwriting pstack's same-name workflows.

The [bot recipe lock](../vendor/grok-bots.lock.json) records the publisher returned by the source service for each archived recipe. The recipes preserve credits in the published profiles, including Matt Whitney for Foreman's construction workflow. The source payloads declare no license. Benny includes Lauren Tan's MIT-licensed pstack workflows.

The Deno helpers under `scripts/collections/` adapt the ruminate script from the pinned collections. Its source is retained in [the Brainmaxxing collection](../vendor/lauren/brainmaxxing/).
