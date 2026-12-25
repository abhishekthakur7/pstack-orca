import {
  basename,
  decode,
  dirname,
  encode,
  entries,
  type Files,
  FLAG,
  join,
  loadSources,
  metadata,
  pathOrder,
  recipes,
  relative,
  ROOT,
  SOURCE,
  splitFront,
  type Template,
} from "./package.ts";
const groups = [
  {
    "key": "pstack",
    "label": { "en": "pstack workflows" },
    "description": {
      "en": "Plan a change, compare implementations, or review a PR.",
    },
    "examples": ["poteto-mode", "arena"],
  },
  {
    "key": "principle",
    "label": { "en": "pstack principles" },
    "description": {
      "en": "Choose a design or decide what evidence a change needs.",
    },
    "examples": ["principle-prove-it-works"],
  },
  {
    "key": "benny",
    "label": { "en": "Benny's workflows" },
    "description": {
      "en": "Triage and reproduce bug reports.",
    },
    "examples": ["benny-triage-issue-reports"],
  },
  {
    "key": "how",
    "label": { "en": "How, standalone" },
    "description": {
      "en": "Trace how a part of a codebase works.",
    },
    "examples": ["how-standalone"],
  },
  {
    "key": "brainmaxxing",
    "label": { "en": "Brainmaxxing" },
    "description": {
      "en": "Turn project sessions into reusable notes.",
    },
    "examples": ["brainmaxxing-reflect"],
  },
  {
    "key": "noodle",
    "label": { "en": "Noodle" },
    "description": {
      "en": "Plan and review work with Noodle's workflows.",
    },
    "examples": ["noodle-plan"],
  },
  {
    "key": "bot",
    "label": { "en": "Bot template skills" },
    "description": {
      "en": "Run the individual skills bundled with bot templates.",
    },
    "examples": ["samwise-garden"],
  },
  {
    "key": "orca",
    "label": { "en": "Orca skills" },
    "description": {
      "en": "Work with Orca-specific tools.",
    },
    "examples": [],
  },
] as const;
const locales = {
  skills: ["Category", "Skills", "What you can do", "Try"],
  bots: ["Bot template", "What it does", "Needs", "Install"],
  automations: ["Automation", "Bot template", "Trigger"],
  localTime: "(local time)",
  ownerChoice: "Owner's choice of Slack channel",
  total: "Total",
  none: "None",
  copy: "Add to Orca",
  pending: "Link coming",
} as const;
function tables(
  outputs: Files,
  collections: Record<string, string>,
  document: string,
) {
  const t = locales,
    upstream = new Set(entries(join(SOURCE, "skills"))),
    r = recipes();
  const paths = Object.keys(outputs).sort(pathOrder);
  const bots = paths.filter((p) => /^bots\/[^/]+\/template\.json$/.test(p)).map(
    (p) => ({
      id: basename(dirname(p)),
      ...JSON.parse(decode(outputs[p])) as Template,
    }),
  );
  for (const id of Object.keys(r.shareLinks)) {
    if (!outputs[`bots/${id}/template.json`]) {
      throw Error("Share link has no matching bot template: " + id);
    }
  }
  const wrapped = new Set(
      r.bots.flatMap((b) => (b.upstreamSkills ?? []).map((s) => s.name)),
    ),
    botSkills = new Set(bots.flatMap((b) => b.skills));
  const group = (n: string) =>
    upstream.has(n)
      ? n.startsWith("principle-") ? "principle" : "pstack"
      : wrapped.has(n)
      ? "benny"
      : botSkills.has(n)
      ? "bot"
      : collections[n] ?? "orca";
  const skills = paths.filter((p) => /^skills\/[^/]+\/SKILL\.md$/.test(p)).map(
    (p) => {
      const n = basename(dirname(p)), text = decode(outputs[p]);
      return {
        n,
        g: group(n),
        desc: metadata(text, "description", ""),
        flag: splitFront(text)[0]?.includes(FLAG),
      };
    },
  );
  const link = (path: string) =>
    relative(dirname(document), path) + (path.endsWith("/") ? "/" : "");
  const table = (header: readonly string[], rows: (string | number)[][]) =>
    [header, header.map(() => "---"), ...rows].map((row) =>
      "| " + row.map((c) =>
        String(c).replaceAll("\n", " ").replaceAll("|", "\\|")
      ).join(" | ") + " |"
    ).join("\n") + "\n";
  const src = loadSources(),
    dir = (s: string) => "[`" + s + "/`](" + link(s + "/") + ")";
  return {
    skills: () =>
      table(t.skills, [
        ...groups.flatMap(({ key, label, description, examples }) => {
          const members = skills.filter((s) => s.g === key);
          if (!members.length) return [];
          const names: readonly string[] = examples.length
            ? examples
            : [members[0].n];
          const links = names.map((name) => {
            if (!members.some((s) => s.n === name)) {
              throw Error("Missing example in " + key + ": " + name);
            }
            return "[`" + name + "`](" + link("skills/" + name + "/SKILL.md") +
              ")";
          });
          return [[
            label.en,
            members.length,
            description.en,
            links.join(", "),
          ]];
        }),
        ["**" + t.total + "**", "**" + skills.length + "**", "", ""],
      ]),
    bots: () =>
      table(
        t.bots,
        bots.map((b) => {
          const summary = r.summaries[b.id]?.en;
          if (!summary) {
            throw Error("Missing bot summary: " + b.id);
          }
          const needs = new Set(
            (b.source.plugins ?? []).map((plugin) => plugin.name),
          );
          if (b.includePstack) needs.add("pstack");
          if (b.id === "benny") needs.add("Slack");
          const share = r.shareLinks[b.id];
          return [
            "[" + b.name + "](" + link("bots/" + b.id + "/") + ")",
            summary,
            [...needs].join(", ") || t.none,
            share ? "[" + t.copy + "](" + share + ")" : t.pending,
          ];
        }),
      ),
    automations: () =>
      table(
        t.automations,
        bots.flatMap((b) =>
          b.automations.map((a) => [
            a.name,
            b.name,
            a.trigger
              ? `\`${a.trigger}\` ${t.localTime}`
              : a.on
              ? `\`${a.on}\``
              : t.ownerChoice,
          ])
        ),
      ),
    upstream: () =>
      table(
        [
          "Source",
          "Repository",
          "Pinned commit",
          "Files",
          "License",
          "Kept in",
        ],
        src.map((
          { name, entry: e, folder },
        ) => [
          e.version ? "pstack " + e.version : name,
          "[" + new URL(e.repository).pathname.replace(/^\/+|\/+$/g, "") +
          "](" + e.repository + ")" +
          (e.subdirectory ? ", " + "`" + e.subdirectory + "/`" : ""),
          "[`" + e.commit.slice(0, 7) + "`](" + e.repository + "/commit/" +
          e.commit + ")",
          e.files.length,
          e.license,
          dir(folder),
        ]),
      ),
    "all-skills": () =>
      table(
        ["Skill", "Group", "Started by", "What it is for"],
        [
          ...skills.map((s) => ({ ...s, path: "skills/" + s.n + "/SKILL.md" })),
          ...paths.filter((p) =>
            /^bots\/[^/]+\/skills\/[^/]+\/SKILL\.md$/.test(p)
          ).map((path) => {
            const [, bot, , name] = path.split("/"),
              text = decode(outputs[path]);
            return {
              n: bot + "/" + name,
              path,
              g: "bot",
              flag: splitFront(text)[0]?.includes(FLAG),
              desc: metadata(text, "description", ""),
            };
          }),
        ].map((s) => {
          const g = groups.find((g) => s.g === g.key);
          if (!g) throw Error("Unknown group " + s.g);
          return [
            "[`" + s.n + "`](" + link(s.path) + ")",
            g.label.en,
            s.flag ? "`/name`" : "on its own",
            s.desc.trim().replace(/\s+/g, " "),
          ];
        }),
      ),
  };
}
export function documents(outputs: Files, collections: Record<string, string>) {
  const result: Files = {};
  const sections: Record<string, string[]> = {
    "README.md": ["skills", "bots", "automations"],
    "docs/INVENTORY.md": ["all-skills"],
    "docs/setup.md": ["automations"],
    "docs/CONTRIBUTING.md": ["upstream"],
  };
  for (const [doc, required] of Object.entries(sections)) {
    const seen: string[] = [];
    const made = tables(
      outputs,
      collections,
      doc,
    );
    const next = Deno.readTextFileSync(join(ROOT, doc)).replace(
      /(<!-- generated:([a-z-]+) -->\n)[\s\S]*?(<!-- \/generated:\2 -->)/g,
      (_, head, key: string, tail) => {
        seen.push(key);
        return head + "\n" + made[key as keyof typeof made]?.() + "\n" + tail;
      },
    );
    if (seen.sort().join() !== required.sort().join()) {
      throw Error(
        doc + " must hold one marked table each for " + required.join(", "),
      );
    }
    result[doc] = encode(next);
  }
  return result;
}
