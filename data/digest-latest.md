# CDG Watch 日次ダイジェスト 2026-12-02

collect.jsで新規7件収集。`summary: null` の7件すべてを処理(要約5件・取得不可2件
[popbee・vogue.ph、いずれもアクセス制限(Cloudflare/AWS WAF)でWebFetch不可])。削除・フィルタ誤検知はなし。

## 今日の要点

- [コム デ ギャルソン×マリメッコ 限定トートバッグ](https://fashionweekdaily.com/fashion-beauty-collaborations-december-2026-collabs/) — マリメッコのアーカイブ柄4種をシルクスクリーンで配したショッパー型トート2サイズを12/1発売。国内直営店26店舗とソウル・香港・バンコク等海外一部店舗限定。既存クラスタ `cdg-marimekko-bag-2026` で同日分のpopbee記事(取得不可)と束ね。
- [HOLIDAYS WITH BE@RBRICK](https://openers.jp/en/design/design_features/T3Snelfs) — 川久保玲デザインのBE@RBRICKと関連アパレル・アクセサリー計22点を、青山・丸の内・大阪・京都・福岡(福岡のみ12/11〜)とパリ・NY等で12/1〜28展開。既存クラスタ `cdg-bearbrick-holidays-2026` を使用、スケジュールへの新規追加なし(既存登録と同一キャンペーン)。
- [『今日の1番さん』コム デ ギャルソン×ベアブリック編](https://www.fashionsnap.com/article/1bansan-commedesgarcons-bearbrick-2026/) — FASHIONSNAPの連載で、12/1青山店発売のベアブリックコラボを購入した写真家とアパレル自営業の2人を取材。ブランドの前衛性やジェンダーを超えた着こなしが支持理由として語られる。同クラスタ `cdg-bearbrick-holidays-2026` に束ね。

⚠古(公開日が本日から7日より前): [コム デ ギャルソン オムプリュス×ナイキ エアジョーダン11「ブラック」中古出品](https://snkrdunk.com/products/IV7639-001/used/53351009)(publishedAt 2026-11-21、SNKRDUNK)。

二次流通: 本日1件(上記SNKRDUNK)。定価5万3000円に対し中古相場5万8000円前後と要約済み。既存タグ`二次流通`を維持、既存クラスタ`cdg-hommeplus-airjordan11`に統合。

その他: [コム デ ギャルソン二つ折り財布のAmazonタイムセール記事](https://www.walkerplus.com/article/1154044/image12115840.html)(21%オフ)は初出2023-08-26とみられ、Google Newsフィード経由で再掲・新着扱いになった可能性。importance=1、タグ`再販/セール`。

取得不可: popbee(マリメッコトート記事、AWS WAFチャレンジで本文取得不可。タイトルから `コラボ` タグ・既存クラスタのみ付与)、vogue.ph(Adrian Joffe氏インタビュー、Cloudflareで403。タイトルから`インタビュー`タグのみ付与)。いずれもスパムドメインではないため削除せず、`summary`に「(要約取得不可)」を記録。

リリースカレンダー: `productDrops`は既存登録(マリメッコ・BE@RBRICK)が本日分をカバーしており新規追加なし。
storeLaunchesは本日(JST 12/2・水曜)対象外(月曜のみ)。過去1年より古い項目の削除もなし。

重要度: マリメッココラボ・BE@RBRICKキャンペーンはimportance=2。1番さん取材・Amazonセール・SNKRDUNK中古はimportance=1。取得不可の2件はimportance未設定。

重複整理・フィルタ誤検知の削除: 本日はなし。

cluster: 新規作成なし。既存の`cdg-marimekko-bag-2026`・`cdg-bearbrick-holidays-2026`・`cdg-hommeplus-airjordan11`を使い回し。

directive: `directive`ラベルのopen Issueは2件。
- #44(SNS 2段階クエリ方式): SNS運用エージェント側の継続観察事項(監督判断待ち)であり、日次データ収集エージェントの対応範囲外。状況変化なく本日も対応・コメントなし。
- #48(SNS運用エージェント2026-11-30分の実行漏れ、4回目再発): 記録のみで完了する内容で、完了条件は監督からsnowへの日報伝達。日次データ収集エージェント側のコード・データ対応事項なし。
