# CDG Watch 日次ダイジェスト 2026-12-04

collect.jsで新規11件収集。`summary: null` の11件すべてを処理(要約7件・重複削除2件・無関係記事削除2件)。取得不可プレースホルダーの発生なし。

## 今日の要点

- [ステューシー × コム デ ギャルソン(CDG) コラボ全12型、12/4発売](https://www.fashionsnap.com/article/2026-12-03/cdg-stussy/) — 2021年以来のコラボで、パーカーやニット、コーチジャケット、トートなど。価格は1万1000円〜3万800円。CDG/ステューシー直営店とDover Street Market、各公式オンラインストアで取り扱う。英語圏3媒体(Sneaker Bar Detroit、Wisevoter、Hypebeast)にも同日掲載があり、既存クラスタ`cdg-stussy-20261204`に統合(4件とも要約・importance=2)。`schedule.json`のproductDropsには既に12/4の該当エントリがあるため追加は不要。
- [【ライラ パリス】コム デ ギャルソン・アーカイヴ販売「1970-1989」12/10開催](https://cdg-freak.com/news/laila-paris-cdg-archive-1970-1989-2026/) — 表参道のライラ パリスが1970〜80年代のヴィンテージアーカイブ約380点を販売。店舗は12/10〜20、オンラインは12/14 22時〜12/23 12時。1981年「黒の衝撃」コレクションの作品も含む。二次流通(アーカイブ・リセール)のため`二次流通`タグを付与、公式リリースカレンダーには追加せず。信頼ソースのCDG FREAKを優先し、同一内容のFASHIONSNAP記事は重複として削除。
- カイリー・ジェンナーが「Dune: Part Three」LAプレミアでヴィンテージのコム デ ギャルソンを着用 — ティモシー・シャラメと出席した際、本人がInstagramで「vintage comme for the win」と紹介したタイアップドレス姿が話題。NewsBreak(Reality Tea)記事を要約・採用、同内容のPage Six記事(本文アクセス不可)は重複として削除。
- ⚠古 [ジュンヤ ワタナベ マン × ベルバージン × Levi's、プリントで経年変化を再現した「リアル・フェイク」デニム](https://www.highsnobiety.com/p/eye-junya-watanabe-man-berber-jin-levis/) — publishedAtは2025-04-16(Google News経由のバックログ)。3度目のコラボで、2026年4月18日発売済み。

## 削除・フィルタ誤検知

- 重複(同一内容の別ソース記事、古い方を残して削除): Page Six「Kylie Jenner...」(→NewsBreak採用)、FASHIONSNAP「ライラ パリスが...販売イベント開催」(→CDG FREAK採用)。
- 無関係記事として削除(`excluded-log.md`に追記、`collect.js`のSPAM_URL_REにも`realestatemarket.com.mx`を追加して再収集を防止): realestatemarket.com.mx(ハイジャックされた不動産サイトの偽装商品ページ、常に404)、Vogue「Comme des Garçons Shirt」designer タグ一覧ページ(個別記事ではなくカテゴリページ、publishedAtも2017年のフィード既定値)。

## リリースカレンダー・重要度・cluster

- productDrops: 新規追加なし(12/4のCDG×ステューシーは既存エントリでカバー済み)。storeLaunchesは本日(JST 12/4・金曜)対象外(月曜のみ)。過去1年より古い項目の削除もなし。
- importance: CDG×ステューシー関連4件とライラ パリス archive はimportance=2。カイリー・ジェンナー記事とジュンヤ ワタナベ記事はimportance=1。
- cluster: 新規作成なし。既存の`cdg-stussy-20261204`を4件に使い回し(命名ゆれ防止)。

## directive

`directive`ラベルのopen Issueは1件(#44、SNS 2段階クエリ方式)。SNS運用エージェント側の継続観察事項であり、2026-11-19付でsnow自身が「進展があるまで日次コメントは控える」と決定済み。コメント欄を確認したところ状況変化なく、日次データ収集エージェントの対応範囲外のため本日もコメントなし。
