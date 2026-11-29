# CDG Watch 日次ダイジェスト 2026-11-30

collect.jsで新規3件収集。`summary: null` の3件を処理(要約2件・取得不可1件[Hypebeast、
WAFにブロックされ本文取得不可])。削除・フィルタ誤検知はなし。

## 今日の要点

- [COMME des GARÇONS x Marimekko Totes and Shoppers: December 1 Release Details - stupidDOPE](https://stupiddope.com/2026/11/comme-des-garcons-marimekko-tote-capsule-december-1/) — マリメッコのプリントアーカイブから4柄を選び、トート・ショッパー各2柄×2サイズで展開するカプセルコレクション。12/1に国内コム デ ギャルソン店舗で発売(既存の `cdg-marimekko-bag-2026` クラスタに合流)。
- [COMME des GARCONS HOMME PLUS × Nike Terminator High "Black"の新品/中古フリマ(通販)｜スニダン - SNKRDUNK](https://snkrdunk.com/products/FD4159-101) — ナイキとのコラボスニーカー(型番FD4159-101)がスニダンに新品/中古フリマ出品(最安値約1.5万円、定価39,600円)。二次流通掲載。
- [The COMME des GARÇONS x Marimekko Capsule Cuts Four Finnish Prints Into Everyday Bags - Hypebeast](https://hypebeast.com/2026/11/comme-des-garcons-marimekko-tote-bag-collaboration-collection-release-info) — AWS WAFのチャレンジページに阻まれ本文取得不可。`summary` は「(要約取得不可)」。上記stupidDOPE記事と同一事象のため `cdg-marimekko-bag-2026` クラスタのみ付与し要約は据え置き。

⚠古(公開日が本日から7日より前): 該当なし。

二次流通: 本日1件(SNKRDUNK)。既存商品ページのフリマ出品情報。

リリースカレンダー: マリメッココラボの発売日(12/1)は既に `data/schedule.json` の
`productDrops` に登録済み(fashion-press.net記事経由)のため追加なし。
storeLaunchesは本日(JST 11/30・月曜)対象だが、CDG FREAKの立ち上がり日程ページに
11/20以降の新規日程が未掲載(ページ自体が10/10更新のまま)のため、未来分の追加なし。
過去1年より古い項目の削除もなし。

重要度: stupidDOPE記事(新作コラボ発表)は importance=2。SNKRDUNKの二次流通掲載は
importance=1(ルーティンのフリマ情報)。

タグ: stupidDOPE/Hypebeastは既存の`コラボ`に`新作`(stupidDOPEのみ)。SNKRDUNKは
`二次流通`に`コラボ`を追加。

重複整理・フィルタ誤検知の削除: 本日はなし。

cluster: 新規clusterなし。既存の `cdg-marimekko-bag-2026`(stupidDOPE・Hypebeast)
と `cdg-nike-terminator-high`(SNKRDUNK)を使い回し。

directive: `directive`ラベルのopen Issueは1件(#44, SNS 2段階クエリ方式)。
11/20付でsnowが「進展があるまで日次コメントは控える」と決定済みで、状況に変化なし
(SNS運用エージェント側の継続観察事項であり、日次データ収集エージェントの対応範囲外)。
本日も対応・コメントなし。
