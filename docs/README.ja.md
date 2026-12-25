<div align="center">

# <img src="assets/hero.svg" width="480" alt="pstack for Orca" />

[Lauren Tan](https://github.com/poteto) の [pstack](https://github.com/cursor/plugins/tree/main/pstack) を Orca 向けに移植 · [English](../README.md)

[![パッケージのライセンス: MIT](https://img.shields.io/badge/license-MIT-1a1b1e.svg?labelColor=141517)](../LICENSE)

[プラグインをインストールする](#プラグインをインストールする) · [スキルをインストールする](#スキルをインストールする) · [bot をインストールする](#bot-をインストールする) · [スキル](#スキル) · [Bot テンプレート](#bot-テンプレート) · [オートメーション](#オートメーション)

</div>

このリポジトリは [posaune0423/pstack-orca](https://github.com/posaune0423/pstack-orca) に安全対策を加えたフォークです。Orca プラグイン、85 個のエージェントスキル、15 個の bot テンプレートが入っています。

<a name="install"></a>
<a name="クイックスタート"></a>

## 始める前に

Orca と [Deno](https://deno.com) が必要です。以下の `scripts/pstack.ts` コマンドは Deno で実行します。

最初にフォークを一度クローンします。以下のコマンドはすべて、クローンが `$HOME/Developer/pstack-orca` にある前提です。別の場所に置いた場合はパスを読み替えてください。

```sh
git clone https://github.com/abhishekthakur7/pstack-orca.git "$HOME/Developer/pstack-orca"
```

確認済みのコピーが動くように、必ずこのクローンからインストールしてください。リポジトリ名、Orca カタログ、**Add to Orca** リンクからはインストールしないでください。どれも確認済みのコピーを使わず、ネットワークから取得したコードをインストールします。カタログと **Add to Orca** リンクは、安全対策前の元のコードを指しています。

<a name="optional-plugins"></a>

## プラグインをインストールする

プラグインは Orca のサイドバーに **pstack for Orca** パネルを追加します。

1. クローンからインストールします。

   ```sh
   orca plugin install "$HOME/Developer/pstack-orca"
   ```

2. Orca はいったん止まり、プラグインが求める権限の一覧と、末尾に `--approve <fingerprint>` が付いた同じコマンドを表示します。一覧を読み、同意する場合は表示されたコマンドを実行します。

3. インストールされたことを確認します。

   ```sh
   orca plugin list
   ```

   一覧に `local.pstack-orca` が表示されます。

Linux の外部ターミナルでは `orca` を `orca-ide` に置き換えます。

**Claude Code（任意）。** 何もコピーせずに、スキルとサブエージェントを 1 つの Claude Code セッションに読み込むには次を実行します。

```sh
claude --plugin-dir "$HOME/Developer/pstack-orca"
```

<a name="shared-project-skills"></a>

## スキルをインストールする

次の 2 つの方法のどちらかを選びます。

### すべてのプロジェクト向け（Orca のパネルから）

1. Orca のサイドバーで **pstack for Orca** パネルを開きます。
2. **Install skills** を選びます。

パッケージのコピーを `~/.pstack-orca` に置き、各スキルを `~/.agents/skills` にコピーし、Claude Code のサブエージェントを `~/.claude/agents` に置きます。削除するには Orca のコマンド **pstack-orca: Remove installed skills** を実行します。

### 1 つのプロジェクト向け（コマンドラインから）

1. リンクされる内容を事前に確認します。

   ```sh
   cd "$HOME/Developer/pstack-orca"
   deno run -A scripts/pstack.ts install --target claude --project "$HOME/path/to/project" --dry-run
   ```

2. 同じコマンドを `--dry-run` なしで実行します。

   ```sh
   deno run -A scripts/pstack.ts install --target claude --project "$HOME/path/to/project"
   ```

`--target` でエージェントを選びます。

| `--target` | スキルのリンク先 |
| --- | --- |
| `claude` | `.claude/skills/` |
| `codex` | `.agents/skills/` |
| `cursor` | `.cursor/skills/` |
| `gemini` | `.gemini/skills/` |
| `all` | 上の 4 つすべて |

スキルはクローンへのリンクなので、クローンの場所は動かさないでください。プロジェクトに同じ名前のスキルがすでにある場合、コマンドは何も変更せずに止まります。すべてのプロジェクト向けにホームフォルダへリンクするには、`--project <path>` を `--user` に置き換えます。

<a name="bot"></a>
<a name="bots"></a>

## bot をインストールする

bot の作成は Orca が行います。その後、2 つ目のコマンドがクローンにある確認済みのテンプレートを bot のフォルダへコピーします。テンプレートの id は [Bot テンプレート](#bot-テンプレート)の表から選びます。

1. Orca 内のチャットで、エージェントに次のコマンドを実行させます。Orca はそのチャットに **Create bot** カードを表示します。`--agent` は bot を動かすエージェントで、`claude` や `codex` を指定します。

   ```sh
   cd "$HOME/Developer/pstack-orca"
   deno run -A scripts/pstack.ts offer-bot --template <template> --agent claude --apply
   ```

2. カードの **Create bot** を押します。

3. 新しい bot のフォルダを確認します。Orca は bot を `~/.orca/bots/` に置きます。

   ```sh
   ls ~/.orca/bots
   ```

4. テンプレートがそのフォルダに書き込む内容を事前に確認します。

   ```sh
   deno run -A scripts/pstack.ts install-bot --template <template> --bot-home "$HOME/.orca/bots/<bot-folder>"
   ```

5. 書き込みます。

   ```sh
   deno run -A scripts/pstack.ts install-bot --template <template> --bot-home "$HOME/.orca/bots/<bot-folder>" --replace-soul --apply
   ```

   新しい bot にはすでに `SOUL.md` があるため、`--replace-soul` が必要です。元のファイルは先に bot フォルダの `.pstack-orca/` に保存されます。

**pstack** が必要なテンプレートはクローンにあるワークフローを読むので、クローンの場所は動かさないでください。Slack や Gmail が必要なテンプレートは、Orca でそのサービスを bot に接続する必要もあります。bot を決まった時刻に動かすには[オートメーション](#オートメーション)を参照してください。

<a name="使い方"></a>

## スキル

Codex は `$poteto-mode`、Claude Code は `/poteto-mode`、`claude --plugin-dir` で読み込んだ場合は `/pstack-orca:poteto-mode` で起動します。

<!-- generated:skills -->

| 分類 | 数 | できること | スキルの例 |
| --- | --- | --- | --- |
| pstack のワークフロー | 36 | 変更を計画し、実装案を比較し、PR をレビューする。 | [`poteto-mode`](../skills/poteto-mode/SKILL.md), [`arena`](../skills/arena/SKILL.md) |
| pstack の開発原則 | 24 | 設計を選んだり、変更の検証に必要な根拠を決めたりする。 | [`principle-prove-it-works`](../skills/principle-prove-it-works/SKILL.md) |
| Benny のワークフロー | 3 | 不具合報告を分類し、再現を試みる。 | [`benny-triage-issue-reports`](../skills/benny-triage-issue-reports/SKILL.md) |
| How 単独版 | 1 | コードをたどり、機能の仕組みを説明する。 | [`how-standalone`](../skills/how-standalone/SKILL.md) |
| Brainmaxxing | 6 | 作業記録を振り返り、次回に使えるノートにまとめる。 | [`brainmaxxing-reflect`](../skills/brainmaxxing-reflect/SKILL.md) |
| bot テンプレートのスキル | 15 | bot テンプレートに付属するスキルを個別に使う。 | [`samwise-garden`](../skills/samwise-garden/SKILL.md) |
| **合計** | **85** |  |  |

<!-- /generated:skills -->

## Bot テンプレート

最後の列の id を、[bot をインストールする](#bot-をインストールする)の `<template>` に使います。

上流の **Add to Orca** 共有リンクはこのフォークから削除しました。共有リンクが取り込むのはこのリポジトリのファイルではなく、上流の作者が同じ URL のまま変更できるリモートのコピーです。

<!-- generated:bots -->

| Bot テンプレート | できること | 必要なもの | `--template` |
| --- | --- | --- | --- |
| [benny](../bots/benny/) | Slack の不具合報告を仕分けし、確認できた不具合の修正をドラフト PR として作成する。 | pstack, Slack | `benny` |
| [bond](../bots/bond/) | 機密性のある仕事を一件こなし、結果の受け渡し先を記録する。 | なし | `bond` |
| [den](../bots/den/) | 保護者の依頼を家族の bot に取り次ぐ。 | なし | `den` |
| [dr eggbot](../bots/dr-eggbot/) | 任せたい仕事を聞き、専用の Orca bot を設計して作成を提案する。 | pstack | `dr-eggbot` |
| [Engineering Lead](../bots/engineering-lead/) | 開発作業を分担し、CI やレビューで止まっているタスクを追う。 | なし | `engineering-lead` |
| [foreman](../bots/foreman/) | 建設業で滞っている業務について、次に何をするか決める。 | なし | `foreman` |
| [jobs](../bots/jobs/) | 製品に加えたい機能と、削ってよい機能を提案する。 | なし | `jobs` |
| [koala](../bots/koala/) | kody.codes の公開に向けて、開発者に届ける方法を考える。 | なし | `koala` |
| [loom](../bots/loom/) | 関連する Gmail スレッドを読み、返信を下書きする。 | Gmail | `loom` |
| [porshe](../bots/porshe/) | Gmail から未払いの請求書や、ほかに回収できる収入を探す。 | Gmail | `porshe` |
| [samwise](../bots/samwise/) | 繰り返すコードの問題を見つけ、再発を検出するチェックを加える。 | pstack | `samwise` |
| [stank](../bots/stank/) | シャワーの時間を知らせる短いメッセージを、指定の時刻に送る。 | なし | `stank` |
| [tinkabot](../bots/tinkabot/) | API をエージェント用プラグインにまとめ、ローカルで動作を確かめる。 | pstack | `tinkabot` |
| [떡이](../bots/tteoki/) | X アカウントの投稿を見直し、次の投稿を下書きする。 | なし | `tteoki` |
| [wing](../bots/wing/) | 本人の口調に合わせて、マッチングアプリの自己紹介や返信を下書きする。 | なし | `wing` |

<!-- /generated:bots -->

## オートメーション

一部の bot は[実行条件を設定](setup.md#3-reconcile-the-automations)すると、指定時刻や Slack への投稿時に動きます。

<!-- generated:automations -->

| オートメーション | Bot テンプレート | トリガー |
| --- | --- | --- |
| Triage issue reports | benny | オーナーが Slack チャンネルを指定 |
| Reproduce confirmed bugs | benny | オーナーが Slack チャンネルを指定 |
| transcript-healthcheck | dr eggbot | `44 8 * * 1-5` （現地時刻） |
| routine-healthcheck | dr eggbot | `49 8 * * 1` （現地時刻） |
| Email inbox wake | loom | `webhook.call` |
| Inbox money scan | porshe | `0 8 * * 1-5` （現地時刻） |
| Shower reminder | stank | `0 20 * * *` （現地時刻） |

<!-- /generated:automations -->

## ドキュメント

[セットアップ](setup.md) · [スキル一覧](INVENTORY.md) · [pstack ガイド](guide/README.md) · [Bot テンプレートガイド](bots.md) · [コントリビューション](CONTRIBUTING.md)

[MIT ライセンス](../LICENSE) · [クレジット](NOTICE.md) · [スター履歴](https://www.star-history.com/?repos=posaune0423%2Fpstack-orca&type=date)
