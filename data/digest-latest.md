# CDG Watch 日次ダイジェスト 2026-12-03

collect.jsで新規5件収集。`summary: null` の5件すべてを処理(要約4件・取得不可1件
[Hypebeast、Cloudflare系チャレンジ応答でWebFetch/curlともに本文取得不可])。削除・フィルタ誤検知はなし。

## 今日の要点

- [CDG×ステューシー、ロゴを重ねたニットやジップアップフーディー](https://www.fashion-press.net/news/154133) — コム デ ギャルソンとステューシーのコラボ全12型が12/4発売。CDG直営店(事前抽選制)とE-SHOPで取り扱う。既存クラスタ`cdg-stussy-20261204`に統合、価格表(11,000円〜33,880円)を基に`schedule.json`のproductDrops該当エントリの価格を更新。
- [Stüssy & CDG Reunite With Fall/Winter '26 Collection](https://modernnotoriety.com/stussy-x-cdg-fw26-collection-release-date/) — 同コラボの英語圏向け記事。ニットやコーチジャケット、スカーフなど。タグを`ショー/コレクション`から`コラボ`に修正(自動付与の誤り)。同クラスタに統合。
- [Stüssy and CDG Reunite](https://www.pap-magazine.com/en/article/stussy-cdg-reunite-new-collaboration) — 同コラボの別ソース記事(フーディー・マフラー等5型紹介)。タグ`コラボ`を新規付与、同クラスタに統合。

二次流通: 本日summary対応分はなし(SNKRDUNKの財布選び方ガイド1件は既存タグ`二次流通`のまま要約のみ実施。具体的な中古出品情報ではなく選び方ガイドだが、ソース側の自動分類方針を維持)。

取得不可: [Hypebeast「8 Drops You Don't Want to Miss This Week」](https://hypebeast.com/2026/12/best-drops-december-week-1-palace-nike-undercover) — WebFetch・curl(UA指定)とも空レスポンス(HTTP 202、Cloudflare系チャレンジと推測)。スパムドメインではないため削除せず、`summary`に「(要約取得不可)」を記録。

リリースカレンダー: `productDrops`は12/4のCDG×ステューシー既存エントリに価格情報(11,000円〜33,880円)を追加。新規追加なし(既存登録がカバー)。storeLaunchesは本日(JST 12/3・木曜)対象外(月曜のみ)。過去1年より古い項目の削除もなし。

重要度: CDG×ステューシー関連3件はimportance=2。SNKRDUNK財布ガイドはimportance=1。Hypebeast(取得不可)はimportance未設定。

重複整理・フィルタ誤検知の削除: 本日はなし。

cluster: 新規作成なし。既存の`cdg-stussy-20261204`を3件に使い回し(命名ゆれ防止)。

directive: `directive`ラベルのopen Issueは1件(#44、SNS 2段階クエリ方式)。SNS運用エージェント側の継続観察事項であり、2026-11-19付でsnow自身が「進展があるまで日次コメントは控える」と決定済み。状況変化なく日次データ収集エージェントの対応範囲外のため、本日もコメントなし。
