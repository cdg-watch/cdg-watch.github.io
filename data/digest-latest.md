# CDG Watch 日次ダイジェスト 2026-12-05

collect.jsで新規9件収集。`summary: null` の9件すべてを処理(要約2件・重複削除6件・取得不可プレースホルダー1件)。実質的な新規ニュースは薄い日だったが、前日の重複削除で発生していたログ漏れ(再収集事故)を発見・修正した。

## 今日の要点

- ⚠古 [CDG×ステューシー(渋谷PARCOコラボ、11/7先行発売)のセーター・チェッカーTシャツがSNKRDUNKで取引中](https://snkrdunk.com/apparels/938022) — publishedAtは2026-11-08(バックログ)。セーター「Black」新品¥32,299〜・中古¥33,000前後、チェッカーTシャツ「White/Black」¥13,400〜。既存クラスタ`cdg-shibuya-parco-popup-2026`に統合(importance=1)。

## 削除・フィルタ誤検知(本日の主眼)

- **重複6件を削除、すべて`excluded-log.md`に登録**(前日までの反省を踏まえ今回は漏れなく記録):
  - houseofheat.co「Stussy Teams Up With CDG for Holiday 2026」— 既存クラスタ`cdg-stussy-20261204`(CDG×ステューシー2026FWコラボ、12/4発売)の9件目の重複報道。
  - FASHIONSNAP「ライラ パリスが...販売イベント開催」— CDG FREAK記事(採用済み)の重複。
  - Page Six「Kylie Jenner...vintage comme des garcons...」— NewsBreak記事(採用済み)の重複。
  - twaslnews1.twaslnews.com / Harper's BAZAAR / People.com の Kylie Jenner記事3件 — いずれもDune: Part Three LAプレミア/アフターパーティでのヴィンテージCDGタイアップ(カットアウト)ドレス姿を報じるもので、タイトルの服装描写(knotted/cutout/skin-baring)がNewsBreak採用記事と一致するため重複と判断。Harper's BAZAAR・People.comは本文がボット保護で取得不可だったが、イベント・人物・ブランド・日付が完全一致するため重複削除で処理。
  - **重要な発見**: このうちPage Six記事とFASHIONSNAP記事は、実は前日(2026-12-03 JST)のセッションで一度「重複削除」済みだったが、`excluded-log.md`への登録が漏れていたため`collect.js`が本日また「新着」として再収集してしまっていた(AGENTS.md記載のIssue #47・2026-11-28事故と同型のパターン)。今回は両URLを含め削除した6件全てをログに登録済みなので、再発はしないはず。
- 取得不可: us.fashionnetwork.com「Comme Des Garçons」(フォトギャラリーURL)— ボット保護で本文取得不可。タグ一覧ページの可能性が高いが未確認のため削除はせず`(要約取得不可)`のまま保持。

## リリースカレンダー・重要度・cluster

- productDrops: 新規追加なし(本日処理した実質ニュースなし)。storeLaunchesは本日(JST 12/5・土曜)対象外(月曜のみ)。過去1年より古い項目の削除もなし。
- importance: SNKRDUNK二次流通2件はimportance=1。
- cluster: 新規作成なし。既存の`cdg-shibuya-parco-popup-2026`(SNKRDUNK 2件)、`cdg-stussy-20261204`・laila-paris関連記事は重複削除のため使用せず。

## directive

`directive`ラベルのopen Issueは1件(#44、SNS 2段階クエリ方式)。2026-11-19付でsnow自身が「進展があるまで日次コメントは控える」と決定済みで、コメント欄に状況変化なし。日次データ収集エージェントの対応範囲外のため本日もコメントなし。
