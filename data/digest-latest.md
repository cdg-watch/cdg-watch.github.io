# CDG Watch 日次ダイジェスト 2026-12-19

collect.jsで新規3件収集。`summary: null` の3件すべてを要約枠で処理(重複・無関係記事はなし、3件とも要約)。

## 今日の要点

- ⚠古 [コム デ ギャルソン CDG×ステューシー「8485 Zip Hoodie」(グレー) リセール](https://snkrdunk.com/apparels/938023) — スニーカーダンクで新品出品を確認。定価3万3880円に対し最安値は4万7000円前後から(importance=1)。
- ⚠古 [福岡・岩田屋本店「THE BEATLES COMME des GARÇONS」「PLAY COMME des GARÇONS」ポップアップ](https://www.fukuoka-navi.jp/413465) — 10月7日から開催された先行グラフィックTシャツ・青山店限定バッグ等のポップアップ(開催済みイベント、PR記事)(importance=1)。
- ⚠古 [コム デ ギャルソン オムプリュス×ナイキ エアジョーダン11「ブラック」 リセール](https://snkrdunk.com/products/IV7639-001) — スニーカーダンクで新品・中古出品を確認。定価5万3000円に対し新品最安値は6万円前後、中古は4万9500円から(importance=1)。

## 削除・重複

- 本日該当なし。

## 要約取得不可

- 本日該当なし(全てアクセス・要約可能だった)。

## リリースカレンダー・重要度・cluster

- productDrops: 本日要約した3件に新規の未来発売日なし(リセール出品2件・開催済みポップアップ1件のため追加なし)。
- storeLaunches: 本日はJST土曜のため対象外(月曜のみ実施)。
- importance: 3件とも1(リセール出品情報、および開催済みの過去ポップアップ紹介のPR記事)。
- cluster: リセール2件は既存clusterを再利用(`cdg-stussy-20261204`、`cdg-hommeplus-airjordan11`)。ポップアップ記事は新規cluster `cdg-beatles-iwataya-popup` を付与し、同一イベントを既に要約済みだった既存2件(CDG FREAK・FASHION PRESS、いずれもcluster未設定だった)にも遡って同clusterを付与し紐付けた。

## directive

`directive`ラベルのopen Issueは2件。
- #44(SNS 2段階クエリ方式): SNS.mdへの反映は完了済みで、改善傾向の確認は監督(snow)が数日分のデータで判断する継続観察状態。本日の日次エージェント側での追加対応なし。
- #49(SNS下書きの新着件数記載・新規要約項目の検討漏れ、2026-12-18分): 対応主体はSNS運用エージェント(SNS.md、post-draft.md生成フロー)であり、本日の日次エージェント(collect/要約/ダイジェスト)の作業範囲外と判断。本日の新着3件・要約3件という実数は本ダイジェスト冒頭に明記した。
