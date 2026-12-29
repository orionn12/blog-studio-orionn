---
title: "トマトは投げて、レジは運ぶ。料理ゲームがひとまず遊べるようになりました"
published: 2026-12-30
draft: false
description: "制作中の料理ゲームで、注文を聞いてからお会計まで、ひと通りお店を回せるようになりました。トマトをまな板に投げたり、営業中にレジを引っ越したり。ふたりで遊んでいる様子を動く画像で紹介します。"
image: "/images/cooking-game-first-service/cover.jpg?v=r59b"
shareCover: true
tags: ["ゲーム開発", "個人開発", "Godot", "協力プレイ"]
category: programming
lang: "ja"
---

今作っている料理ゲーム、ようやくお店をひと通り回せるようになりました！

**注文を聞いて、料理を作って、お客さんに出して、お会計。** 返ってきた食器を洗ったら、また次の注文へ。

今のところ、メニューはサラダとお水のふたつだけです。

まずは、ふたりでサラダを作っているところを見てください。右のシェフが木箱から取り出すトマトに注目です。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/images/cooking-game-first-service/throw-and-chop-still.webp?v=r59b" />
  <img src="/images/cooking-game-first-service/throw-and-chop.gif?v=r59b" width="960" height="540" alt="右のシェフがトマトを投げ、左のシェフがまな板で切ってレタスの上に盛り付ける" loading="eager" decoding="async" style="display:block;width:100%;height:auto;border-radius:12px" />
</picture>

まな板に直接投げちゃいます。

左のシェフは、トマトが届くころにまな板の前にいれば、あとは切って盛り付けるだけ。取りに行く手間がちょっと省けます。もちろん、狙いを外すと床に落ちるので、今度は拾いに行く手間が増えます（笑）。

## 食材をつかむ、投げる、台ごと持ち上げる

今はひとりでも、同じ画面で最大4人でも遊べるようにしています。ここではXboxコントローラーのボタンで紹介します。

### Aでつかむ。長押しで切る

木箱の前で **A** を押すと、レタスをひとつ手に取ります。まな板の前でもう一度押すと、今度は置きます。そのまま押し続けると包丁を使い始めます。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/images/cooking-game-first-service/lettuce-still.webp?v=r59b" />
  <img src="/images/cooking-game-first-service/lettuce.webp?v=r59b" width="880" height="496" alt="木箱からレタスをつかみ、まな板で切って、真ん中の白いお皿に盛り付ける" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:12px" />
</picture>

ゲージが100％になったら、いったんボタンを離して、もう一度 **A** で回収。お皿の前で **A** を押すと盛り付けられます。切っている途中で手を離しても、続きから再開できます。

### 右スティックで狙って、Xで投げる

最初のトマトはこの操作です。右スティックを倒した方向に **X** でまっすぐ投げると、途中に空いている作業台やまな板があれば、そこに載ります。

便利なんですが、お客さんにサラダを投げて渡すことはできません。最後はちゃんとカウンターまで持っていきます。

### Yで持ち上げる。レジも動きます

「注文を聞くたびに、ここからレジまで往復するの、ちょっと遠いなあ」

そんなときは、営業中でもレジのほうを持ってきちゃいます。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/images/cooking-game-first-service/move-register-still.webp?v=r59b" />
  <img src="/images/cooking-game-first-service/move-register.webp?v=r59b" width="880" height="496" alt="カウンターのレジを両手で持ち上げ、注文を待つお客さんの隣まで運んで置き直す" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:12px" />
</picture>

手を空けて **Y** を押すと、目の前の設備を持ち上げます。置きたい場所でもう一度 **Y**。レジはカウンターの中で移動できて、厨房では食材を載せたまま作業台ごと運べます。

大きな台をひとりで運ぶときは、歩くのもゆっくり。相方がそばで **Y** を押して手伝ってくれると、ふたりで速く運べます。

## ご注文は、聞いてみるまで分かりません

カウンターにお客さんが来ても、最初の吹き出しは「？」です。ベルの前で **Aを長押し** すると、何を頼みたいのかが絵で分かります。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/images/cooking-game-first-service/orders-still.webp?v=r59b" />
  <img src="/images/cooking-game-first-service/orders.webp?v=r59b" width="816" height="460" alt="ふたりで注文を聞くと疑問符がお水とサラダの絵に変わる。それぞれの注文口へ運んでお渡し" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:12px" />
</picture>

今回は左がお水、右がサラダ。お水は空のカップを取って、ウォーターサーバーの前で **Aを長押し** してくみます。サラダはレタスとトマトをそれぞれ切って、同じお皿に盛れば完成です。

注文を聞いた人と、できあがった料理を渡す人は別でも大丈夫。注文の絵が出ているところまで持っていって、**A** でお渡しします。

## 片方がレジに立っている間、もう片方は洗い物

お客さんは料理を受け取ると、画面の外の席で食事をします。食べ終わったら、お皿とカップをそれぞれの返却口に戻して、レジに並びます。

このあたりから、サラダとお水しか出していないのに、だんだん忙しくなってきます。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/images/cooking-game-first-service/cashier-still.webp?v=r59b" />
  <img src="/images/cooking-game-first-service/cashier.webp?v=r59b" width="896" height="504" alt="返却口に食器が戻る。左でカップを洗う間に右で会計が進み、金貨が左上の所持金に飛んでいく" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:12px" />
</picture>

左は返ってきたカップをシンクで洗っています。右はレジで **Aを長押し** してお会計。100％になると、金貨が画面左上の所持金に飛んでいきます。

**営業中はリアルタイムで時間が進みます。** レジに人が並んでいても、次のお客さんは注文に来ます。カップは最初に4個。洗い物を後回しにしていると、お水を頼まれたのに、くむカップがない……なんてことも起きます。

## 稼いだお金で、厨房用品を買ってみる

たまに裏口から入ってきて、厨房を歩き回る人がいます。お客さんと同じような見た目ですが、この人は業者さんです。

手を空けて話しかけると、今回売ってくれる品物と値段が出ます。買うときは **○**、見送るときは **×** を選んで、**A** で決定します。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/images/cooking-game-first-service/delivery-still.webp?v=r59b" />
  <img src="/images/cooking-game-first-service/delivery.webp?v=r59b" width="820" height="460" alt="業者から24Gでトマトの木箱を購入。裏口に届いた赤いリボンの箱を開けると、トマトの木箱が増える" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:12px" />
</picture>

今回は **24Gでトマトの木箱** を買いました。しばらくすると裏口の近くに赤いリボンの箱が届くので、**A** で開けて、**Y** で好きな場所へ運びます。何を買おうか迷っている間も、お店の営業は続いています。

木箱をもうひとつ買って、まな板のすぐ横に置けば、トマトを投げてもらう必要もなくなりますね。

……でも、せっかく投げられるようにしたので、もう少しこのまま遊んでみます。

## キーボードでも遊べます

| 操作 | Xbox | キーボード（1人目） |
| --- | --- | --- |
| 移動 | 左スティック | W・A・S・D |
| ダッシュ | B | 左Shift |
| つかむ・置く・渡す | A | E または Space |
| 注文・調理・洗浄・会計 | A 長押し | E または Space 長押し |
| 狙う・投げる | 右スティック＋X | I・J・K・L で狙って F |
| 設備を運ぶ・手伝う | Y | Q |
| レシピを見る | LB・RB | Z・C |
| 操作説明・一時停止 | スタート | F1 または Esc |

まだ開発中で、今回は手元で遊べるようになった段階です。お店の見た目や操作方法は今後変わるかもしれません。キッチン用品やキャラ、帽子もこれから増やしていく予定です。

※ 動く画像は、手元が見やすいようにカメラを寄せて撮影しました。注文から提供までの調理や、食事と配達の待ち時間は一部省いています。
