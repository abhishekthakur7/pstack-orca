<div align="center">

# <img src="assets/hero.svg" width="480" alt="pstack for Orca" />

[Lauren Tan](https://github.com/poteto) の [pstack](https://github.com/cursor/plugins/tree/main/pstack) を Orca 向けに移植 · [English](../README.md)

[![パッケージのライセンス: MIT](https://img.shields.io/badge/license-MIT-1a1b1e.svg?labelColor=141517)](../LICENSE)

[スキル](#スキル) · [Bot テンプレート](#bot-テンプレート) · [オートメーション](#オートメーション)

</div>

<a name="install"></a>
<a name="クイックスタート"></a>

## インストール

このリポジトリは安全対策を加えたフォークです。確認済みのコピーが動くように、必ずローカルのクローンからインストールしてください。リポジトリ名や Orca カタログからはインストールしないでください。上流のコマンド（`npx skills add posaune0423/pstack-orca`、`/plugin marketplace add posaune0423/pstack-orca`、`orca plugin install posaune0423.pstack-orca`）は上流の作者のコピーを取得します。Orca カタログからインストールしたプラグインは自動で更新されます。

最初にフォークを一度クローンします。以下のコマンドはクローンが `$HOME/Developer/pstack-orca` にある前提です。別の場所に置いた場合はパスを読み替えてください。

```sh
git clone https://github.com/abhishekthakur7/pstack-orca.git "$HOME/Developer/pstack-orca"
```

### プロジェクトでスキルを共有する

クローンしたフォルダで実行します。Claude Code、Codex と `.agents/skills/` に対応する他のホスト向けに、すべてのスキルをプロジェクトのスキルフォルダへリンクします。`--dry-run` を付けると事前に確認できます。

```sh
cd "$HOME/Developer/pstack-orca"
deno run -A scripts/pstack.ts install --target all --project "$HOME/path/to/project"
```

### オプションのプラグイン

**Claude Code** はフォルダからスキルとサブエージェントを読み込みます。

```sh
claude --plugin-dir "$HOME/Developer/pstack-orca"
```

**Orca プラグイン**では、サイドバーのパネルからスキルをインストールできます。Linux の外部ターミナルでは `orca` を `orca-ide` に置き換えます。

```sh
orca plugin install "$HOME/Developer/pstack-orca"
```

権限を確認し、承認する場合は表示された `--approve` 付きのコマンドを実行します。スキルを使うにはサイドバーで **Install skills** を選びます。ref の有無にかかわらず、リポジトリ名ではインストールしないでください。ref がない場合、Orca は最新のバージョンタグを選ぶため、このフォークの安全対策済みのコードではなく上流のリリースが入ります。

<a name="使い方"></a>

## スキル

Codex は `$poteto-mode`、Claude Code は `/poteto-mode`、マーケットプレイス経由なら `/pstack-orca:poteto-mode` で起動します。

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

<a name="bot"></a>

## Bot テンプレート

クローンから bot を作成すると、`bots/` にある確認済みのファイルが使われます。以下のコマンドはクローンしたフォルダで実行します。1 つ目のコマンドは Orca に bot の作成カードを表示します（Orca の bot チャットから実行します）。2 つ目はテンプレートが新しい bot のフォルダに書き込む内容を事前確認します。3 つ目が実際に書き込みます。カードから作った bot にはすでに `SOUL.md` があるため、3 つ目のコマンドには `--replace-soul` が必要です。元のファイルは先に bot フォルダの `.pstack-orca/` に保存されます。1 つ目のコマンドも `--apply` を外すと事前確認だけを行います。

```sh
deno run -A scripts/pstack.ts offer-bot --template <template> --agent claude --apply
deno run -A scripts/pstack.ts install-bot --template <template> --bot-home "/absolute/path/to/bot"
deno run -A scripts/pstack.ts install-bot --template <template> --bot-home "/absolute/path/to/bot" --replace-soul --apply
```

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
