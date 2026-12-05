# CDG Watch 日次ダイジェスト 2026-12-06

collect.jsで新規5件収集。`summary: null` の5件すべてを処理(要約2件・重複削除2件・取得不可プレースホルダー1件)。

## 今日の要点

- ⚠古 [CDG×ステューシー「ワールドツアーTシャツ」(ホワイト)がSNKRDUNKで取引中](https://snkrdunk.com/apparels/938029) — publishedAtは2026-11-08(バックログ)。12/4発売・公式価格¥12,100。既存クラスタ`cdg-stussy-20261204`に統合(importance=1)。
- ⚠古 [CDG×ステューシーのコラボフーディー(ブラック)がSNKRDUNKで取引中](https://snkrdunk.com/apparels/938024) — publishedAtは2026-11-08(バックログ)。渋谷PARCO先行発売後、12/4一般発売・公式価格¥28,600。同クラスタ`cdg-stussy-20261204`(importance=1)。

## 削除・フィルタ誤検知

- **重複2件を削除、`excluded-log.md`に登録済み**:
  - AOL.com「Kylie Jenner Stuns in Knotted Comme des Garcons Cutout Dress at LA Premiere」
  - Hindustan Times「Kylie Jenner stuns in vintage Comme des Garçons dress with daring cut-outs...」
  - いずれもDune: Part Three LAプレミア/アフターパーティでのヴィンテージCDGタイアップ(カットアウト)ドレス姿を報じるもので、既に要約採用済みのNewsBreak記事と同一事象。前日までに同事象の重複(Page Six・twaslnews・Harper's BAZAAR・People.com)を削除済みの流れの続き。
- 取得不可: 繊研新聞(@SENKENplus)のX投稿(t.co短縮URL経由) — X/Twitterの本文がボット保護(HTTP 402)で取得不可のため`(要約取得不可)`。SPAM_URL_REには一致しないため削除はせず保持。

## リリースカレンダー・重要度・cluster

- productDrops: 新規追加なし(本日要約した記事の発売日はいずれも12/4で既に過去)。storeLaunchesは本日(JST 12/6・日曜)対象外(月曜のみ)。過去1年より古い項目の削除もなし。
- importance: 本日要約した3件(SNKRDUNK二次流通2件・繊研新聞取得不可1件)はいずれもimportance=1。
- cluster: 新規作成なし。SNKRDUNK 2件は既存クラスタ`cdg-stussy-20261204`を使い回し。

## directive

`directive`ラベルのopen Issueは1件(#44、SNS 2段階クエリ方式)。2026-11-19付でsnow自身が「進展があるまで日次コメントは控える」と決定済みで、コメント欄に状況変化なし。日次データ収集エージェントの対応範囲外のため本日もコメントなし。
