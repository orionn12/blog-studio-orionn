---
title: "Codex・Claude Code・Geminiの完了通知をAndroidにまとめる方法"
published: 2026-11-30
draft: false
description: "Antigravityで使うCodex・Claude Code・Geminiの終了通知をntfyでAndroidにまとめる設定記録。スマホ側の手順、通知の仕組み、テスト結果を紹介します。"
image: "/images/agent-completion-ntfy/hero.webp"
tags: ["Codex", "Claude Code", "Gemini", "Antigravity", "ntfy", "Android"]
category: programming
lang: "ja"
---

![Codex・Claude Code・GeminiからAndroidへ通知を送るイメージ](/images/agent-completion-ntfy/hero.webp)

AIに作業を頼んだあと、終わったかどうかを何度も画面で確認していませんか。

Codex、Claude Code、Geminiを使い分けるようになると、確認する場所も増えます。今回は、WindowsとAntigravityの環境で、それぞれの終了通知をAndroidの同じアプリへ集める設定をしました。

使ったのは、通知サービスの **ntfy** です。この記事では、導入のきっかけ、スマホ側の手順、PC側で設定した仕組みを紹介します。

*アイキャッチはAI生成のイメージです。実際のアプリ画面ではありません。*

## 欲しかったのはエージェントが終わったときの通知

今回ほしかったのは、「AIの応答が終わったらスマホで気づける」というシンプルな機能でした。

CodexだけでなくClaude Codeも使うので、通知先はひとつにまとめたい。さらに、Antigravity内蔵のGeminiも同じ場所に届けば、ツールごとに確認しに行く手間を減らせます。

通知のたびに「今回は通知して」と指示するのではなく、終了イベントをきっかけに自動で送る構成を目指しました。

## ChatGPTアプリの通知をオンにするだけではつながらなかった

最初に試したのは、AndroidにChatGPTアプリを入れて通知を許可する方法です。

ただ、今回必要だったのは、Antigravity内で使っているCodexやClaude Codeから通知を送る仕組みでした。ChatGPTアプリ側で通知を許可しても、それだけではこれらの終了イベントをスマホへ転送する設定にはなりません。

そこで、各エージェントの終了イベントから外部へメッセージを送り、スマホは共通の通知アプリで受け取る形にしました。

## ntfyで通知先をひとつにする

ntfyでは、通知を送る先を「トピック」として用意します。スマホでそのトピックを購読し、PCから同じ宛先へメッセージを送る仕組みです。[ntfy公式の送信ガイド](https://docs.ntfy.sh/publish/)

今回の構成は次のとおりです。

![エージェントの終了イベントを共通スクリプトからntfyへ送り、Androidで受け取る流れ](/images/agent-completion-ntfy/flow.svg)

PC側では終了イベントを拾う部分だけをそれぞれのツールに設定し、送信処理は共通にしています。通知タイトルにエージェント名を入れれば、同じ受信先でも誰の作業が終わったか見分けられます。

## Android側で設定すること

### ntfyをインストールする

Google Playで **ntfy** を検索してインストールし、初回起動時に通知を許可します。Androidアプリの配布先は、[ntfy公式のスマホ向けガイド](https://docs.ntfy.sh/subscribe/phone/)からも確認できます。

### 通知を受け取るトピックを登録する

アプリの「＋」からトピックを追加します。サーバーは `https://ntfy.sh` を使い、トピック名には自分で作った長いランダムな英数字を設定します。

無料の公開トピックは、名前を知っている人が通知を読み書きできる仕組みです。トピック名は公開せず、人名やプロジェクト名だけの推測しやすいものも避けます。この記事では実際の名前を伏せ、コード例では `YOUR_RANDOM_TOPIC` と表記しています。[トピック名の選び方](https://docs.ntfy.sh/publish/#picking-a-topic)

### テスト通知を確認する

登録したトピックを開き、右上のメニューから **Send test notification** を実行します。まずはスマホ側で通知が表示されるかを確認します。[公式のテスト手順](https://docs.ntfy.sh/subscribe/phone/#test-a-subscription)

次にPCからも送信します。WindowsのPowerShellなら、次の例で送れます。`YOUR_RANDOM_TOPIC` は、自分がスマホで登録した名前に置き換えてください。

```powershell
$topic = 'YOUR_RANDOM_TOPIC'
$body = @{
    topic = $topic
    title = 'Agent notification test'
    message = 'PCからの通知テストです。'
} | ConvertTo-Json -Compress

Invoke-RestMethod -Method Post -Uri 'https://ntfy.sh' `
    -ContentType 'application/json; charset=utf-8' `
    -Body ([System.Text.Encoding]::UTF8.GetBytes($body))
```

送信方法は[ntfy公式のHTTP送信仕様](https://docs.ntfy.sh/publish/)に沿っています。PCから送ったテスト通知は、今回のAndroid端末で受信を確認できました。

## PC側ではそれぞれの終了イベントにつなぐ

スマホの設定が終わったら、PC側で「いつ送信するか」を設定します。今回使った入口は次の3つです。

| 対象 | 設定する場所 | 通知のきっかけ |
| --- | --- | --- |
| Codex | `~/.codex/config.toml` の `notify` | `agent-turn-complete` |
| Claude Code | `~/.claude/settings.json` の `hooks.Stop` | メインエージェントの応答終了 |
| Antigravity内蔵Gemini | `~/.gemini/config/hooks.json` の `Stop` | 実行ループの終了 |

Codexの `notify` は、応答終了時に外部プログラムを呼び出す設定です。Claude Codeでは `Stop` フックから通知用コマンドを実行します。[Codexの通知設定](https://learn.chatgpt.com/docs/config-file/config-advanced#notifications)・[Claude CodeのStopフック](https://code.claude.com/docs/en/hooks#stop)

Antigravityにも `Stop` フックがあります。今回のスクリプトでは、通常の終了理由で、かつバックグラウンド作業が残っていない場合に送るようにしました。ここで扱っているのはAntigravity内蔵のGeminiで、Gemini CLIの設定とは別です。[Antigravityのフック仕様](https://antigravity.google/docs/hooks?tab=ide)

既存の設定をバックアップしたうえで通知用の設定を追加し、共通のPythonスクリプトからntfyへ送信する構成にしています。PC側のコードと各設定ファイルの詳しい書き方は、技術記事として切り出せる内容です。

## 通知に載せる情報は少なくする

今回の通知には、エージェント名と作業フォルダー名、応答が終了したことだけを載せるようにしました。

会話本文や生成したコードは送信しません。スマホで「確認するタイミング」がわかれば目的を果たせるので、詳しい結果はPC側で見る設計です。

作業フォルダー名にも顧客名などが含まれる場合は、送らない設定にするほうが適しています。

## テスト送信と自動通知は分けて確認する

現時点では、**PCからAndroidへのテスト通知の受信**と、**3つの設定済みコマンドからのテスト送信成功**を確認しています。

一方で、実際のエージェントの作業終了をきっかけに、3種類すべての自動通知が届くところまでは未確認です。設定反映のために各ツールを再起動し、短い依頼をひとつずつ実行して確かめる段階です。

また、この通知が知らせるのは応答や処理の終了です。テストがすべて通ったか、依頼を完全に達成したかは、通知を受け取ってから結果を確認します。

## 通知が届かなかったときに確認すること

- **PCからのテストも届かない**：スマホと送信スクリプトのトピック名、Androidの通知許可、ネット接続を確認します。

- **テストは届くが作業終了時には届かない**：ツールを再起動し、終了フックの読み込みと通知スクリプトの実行ログを確認します。

- **画面を消していると遅れる**：ntfyの即時配信設定やAndroidのバックグラウンド制限を確認します。ntfyには、端末のスリープ中も受信するための即時配信機能があります。[公式の即時配信ガイド](https://docs.ntfy.sh/subscribe/phone/#instant-delivery)

## 終了を確認しに行く手間を減らしたい

今回、ntfyでスマホへの受信経路を作り、Codex・Claude Code・Antigravity内蔵Geminiの終了イベントを同じ通知先につなぐ設定ができました。

次は実際の作業終了からの自動通知を確認し、普段の作業で使っていきます。通知の仕組みが安定すれば、長めの処理を任せたあとも、画面を何度も見に戻る必要が減りそうです。
