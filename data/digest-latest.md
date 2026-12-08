# CDG Watch 日次ダイジェスト 2026-12-09

collect.jsで新規4件収集。`summary: null` の4件すべてを処理(要約2件、無関係/重複として削除2件)。

## 今日の要点

- [スニダンでプレイ コム デ ギャルソンのラウンドネックカーディガンが出品中](https://snkrdunk.com/apparels/665350/used/51742276) — エンブレム×ラインストーン、ブラック、Mサイズ、2万5600円の中古フリマ出品(importance=1)。
- [ELLEが川久保玲の2023年春夏コレクションを特集](https://www.elle.com/jp/runway/g41580167/comme-des-garcons-2023-spring-summer-collection/) — ⚠古 publishedAtは2022-10-10と旧ランウェイ特集の再掲(importance=1)。

## 削除・フィルタ誤検知

- [OCEANS「初冬のパタゴニアンスナップ5選」(Yahoo!ニュース)](https://news.yahoo.co.jp/articles/6f9d0bfdeffb102c8c528562b1880fef1b87de34/images/005) — コム デ ギャルソンは着用アイテムのキャプションに他ブランドと並んで名前が出るだけで無関係のため削除(excluded-log登録済み)。
- [UOMO「コム デ ギャルソンの新作ミニ財布と香水」](https://www.webuomo.jp/fashion/news/2026-12-01-Hl_TZQ/) — 既存クラスタ`cdg-wallet-parfums-extrasmall-2026`に同一内容の記事が既に4件(UOMO別記事・FASHION PRESS2件・CDG FREAK)採用済みの重複のため削除(excluded-log登録済み)。

## 要約取得不可

- なし。

## リリースカレンダー・重要度・cluster

- productDrops: 新規追加なし(本日要約した記事に未来日付の発売情報なし)。
- storeLaunches: 本日は月曜ではないため確認・更新なし。
- importance: スニダン記事=1、ELLE記事=1。
- cluster: 新規作成なし。既存clusterの使い回し対象もなし。

## directive

`directive`ラベルのopen Issueは1件(#44、SNS 2段階クエリ方式)。2026-11-19付でsnowが「進展があるまで日次コメントは控える」と決定済みで状況変化なし。本件はSNS運用エージェントの管轄(SNS.md)であり日次データ収集エージェントの対応範囲外のため、本日もコメントなし。
