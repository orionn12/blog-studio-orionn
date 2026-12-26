---
title: "料理ゲームの開発をUnityからGodotへ。決め手は1回約12秒の差でした"
published: 2026-12-27
draft: false
description: "ふたりで遊べる料理ゲームをUnityとGodotで動かしてみました。シェフの横顔も厨房もほぼ同じ。修正後の画面を見るまでの時間と、逆にUnityが速かった作業を、実際の画像と動画で比べます。"
image: "/images/cooking-game-unity-to-godot/cover.png"
shareCover: true
tags: ["ゲーム開発", "個人開発", "Unity", "Godot", "AI"]
category: programming
lang: "ja"
---

この前、[ふたりのシェフがベリータルトを作る動画](/posts/cooking-game-chefs/)を載せました。あの料理ゲームの開発に使うゲームエンジンを、Unityから **Godot**（ゴドー）に切り替えることにしました。

両方で動かした画面を見比べて、私が最初に気になったのは「女の子が横を向いたとき、耳のあたりの髪をもう少し作り込めそうだな」ということでした。

エンジンの違いよりも、そっちのほうが気になったんですよね。

![耳の上の髪を調整したあとの女性シェフ。左がUnity、右がGodot。同じ角度で横顔を撮影](/images/cooking-game-unity-to-godot/profile.png)

## 横顔を何度も見直す私には、1回の待ち時間が大きい

上の画像は、気になった髪を直したあとの横顔です。左がUnity、右がGodot。R53は両方に使ったキャラのバージョンです。

耳の上の隙間を埋めたら、今度は耳の中に金髪が突き抜けてしまいました。そこで髪を耳の裏に回して、真横から見て、斜め後ろからも見て、歩きながら振り向かせて……。

私はこういう作業を、コードを書いたりテストしたりしてくれるAIエージェントのCodexと一緒に進めています。直してもらったら実際の画面を見て、気になるところをまた伝える。この繰り返しがとにかく多いんです。

そこで、同じパソコンでゲーム内の時刻を決める数字を1か所だけ変えて、**変更後の厨房が表示されるまで**を測ってみました。

| やってみたこと | Unity | Godot |
| :--- | ---: | ---: |
| 修正して厨房を表示 | 14.64秒 | **2.38秒** |
| 5秒の動きをGIFにする | **5.13秒** | 5.89秒 |

画面が出るまでの差は、1回約12秒。仮に同じ確認を10回したら、待ち時間はUnityで約2分26秒、Godotで約24秒です。短い修正を何度も頼む私には、この約2分の差が大きいです。

一方で、ブログで使うGIF（動く画像）を作るときはUnityが少し速かったです。私が毎日何度もやるのは、撮影よりも「ちょっと直して、もう一度見せて」のほう。ここが決め手でした。

<details>
<summary>どうやって測った？</summary>

同じWindows 11のPCで、Unity 6.3 LTSとGodot 4.8を使用。初回の準備は済ませ、編集画面を閉じた状態から、それぞれ3回測った真ん中の値です。

画面確認は、時刻の変更から最初の厨房画像（1280×720）が保存されるまで。Unityはコマンドからエディターを起動して再生し、Godotはプロジェクトを直接起動しました。髪の3Dモデルを作る時間や、AIが考える時間は含みません。

GIFはゲームの起動から撮影、変換の完了まで。どちらも960×540、毎秒15コマ、同じ変換設定です。編集画面を開いたまま作業するときの待ち時間や、プレイ中の動きの滑らかさは今回の計測対象外です。

</details>

## Unityで助かったこと、Godotが私に合ったこと

見た目に差が出るなら、Unityでそのまま作るつもりでした。特に気になっていたのが、ふたりの目と髪、それから木の厨房に差し込む光です。

こちらも左がUnity、右がGodotです。画像を開いて拡大すると、床の木目まで見比べられます。

![正面を向いたふたりのシェフ。左がUnity、右がGodot。青い瞳、金髪の光沢、白いコックコートを比較](/images/cooking-game-unity-to-godot/chefs.webp)

![木の床とカウンターのある厨房を同じ位置から撮影。左がUnity、右がGodot](/images/cooking-game-unity-to-godot/kitchen.webp)

### Unityで助かったのは、キャラを動かす準備

シェフはBlenderという3D制作ソフトで作りました。Unityでは、取り込んだモデルのどの骨が腕で、どれが脚かを[画面で確認しながら設定できます](https://docs.unity3d.com/ja/6000.0/Manual/FBXImporter-Rig.html)。このゲームでも、Unityで読み込んだ骨や表情のデータをGodot側に引き継いでいます。

既製のキャラや動き、制作を助けるツールを[Unity Asset Store](https://docs.unity3d.com/ja/6000.0/Manual/AssetStore.html)で探せるのも便利です。私の場合、シェフも店内も自作で、ストアの素材は使っていません。木の棚や調理台もUnityで組んだ形を持っていけたので、大事にしていた見た目を残せました。

### Godotで気に入ったのは、直してすぐ試せること

Godotには、ゲーム画面の構成を[テキストで保存できる仕組み](https://docs.godotengine.org/en/stable/engine_details/file_formats/tscn.html)があります。AIがコードと一緒に画面の設定を読んで、どこを変えたかも追えます。

たとえばサラダを作るとき、完成したお皿をいったん作業台に置いただけで、お客さんに渡したことになったら困りますよね。

そこで「台に置いても提供数はゼロ」「もう一度持ってカウンターで渡したら1皿」というところまで、[編集画面を開かずにコマンドで](https://docs.godotengine.org/ja/stable/tutorials/editor/command_line_tutorial.html)確かめられるようにしています。

[Unityでもコマンドから操作できます](https://docs.unity3d.com/ja/6000.0/Manual/CommandLineArguments.html)。両方を試してみて、コードを直し、動きを確かめ、私が見る画面を出すところまで、今の作り方に合ったのがGodotでした。

## Godotで、まずはサラダを1皿

ここまでが今の試作です。ふたりでレタスとトマトを切って、盛り付けて、いったん右の台に置いてから、お客さんのところまで運びます。動作確認用に同じ操作を再生して撮った、約11秒の動画です。

<video controls playsinline preload="metadata" width="1280" height="720" aria-label="Godot版の厨房で、ふたりのシェフがサラダを作り、作業台に置いてからお客さんに渡す様子" poster="/images/cooking-game-unity-to-godot/salad.webp" style="display:block;width:100%;height:auto;aspect-ratio:16/9;margin:1.25rem auto;border-radius:12px;">
  <source src="/videos/cooking-game-unity-to-godot/salad.mp4" type="video/mp4" />
  <a href="/videos/cooking-game-unity-to-godot/salad.mp4">プレイ動画を開く</a>
</video>

会計や皿洗い、営業中の調理台の移動はこれからです。Unity版はお手本として残して、ひとつずつ遊び比べながら移していきます。

同じように迷っている方は、お気に入りの場面をひとつだけ両方で動かしてみて、普段いちばんよくやる作業の時間を測ってみると、選びやすくなるかもしれません。

前回の動画でやった、焼きかけのタルトをオーブンごと運ぶあの動き。今度はGodotの厨房でもやってみたいです。
