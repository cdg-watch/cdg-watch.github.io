# CDG Watch 日次ダイジェスト 2026-11-29

collect.jsで新規10件収集。`summary: null` の10件を処理(要約7件・削除3件[無関係記事・
フィルタ誤検知]・取得不可1件[リンク切れ])。大きな新作発表はなく、雑誌特集・
過去のコーディネートスナップ・SNKRDUNKの二次流通掲載が中心。

## 今日の要点

- [Finlay Mangan Covers DSCENE Magazine's The Method Issue - dscene magazine](https://www.designscene.net/2026/11/finlay-mangan-cover.html) — DSCENE最新号「The Method Issue」の表紙特集でコム デ ギャルソン・オム プリュスを着用。川久保玲のメンズウェア観が企画テーマの参照点に。
- [コムデギャルソン オムドゥ 21SS DG-T016 ブラック ジップアップ フーディ L - SNKRDUNK](https://snkrdunk.com/apparel-free-used-items/53587093) — リンク先がHTTP 404(Page not found)で要約取得不可。SPAM_URL_RE未登録のドメインのため削除はせず据え置き。

⚠古(公開日が本日から7日より前):
- [COMME des GARCONS HOMME Batoner W-Name Wool Crew Neck Knit "Black" - SNKRDUNK](https://snkrdunk.com/apparels/880283)(publishedAt 2026-09-04) — 二次流通掲載。現在出品はなく参考価格75,900円。
- [“化繊”の無限の可能性。コムデギャルソンの非天然素材 - TRILL](https://trilltrill.jp/articles/4836184)(publishedAt 2026-07-07) — ポリエステル等を天然素材と並ぶ基本素材として扱うブランドの姿勢を紹介する特集記事。
- [COMME des GARCONS HOMME Deux Eco Leather Tote Bag "Black" - SNKRDUNK](https://snkrdunk.com/apparels/789218)(publishedAt 2026-04-03) — 二次流通掲載。関連中古品はサイズSで36,850円。

二次流通: 本日3件(SNKRDUNK、うち1件は取得不可で据え置き)。いずれも新規出品ではなく
既存商品ページ・関連中古品の掲載。

リリースカレンダー: 本日処理分に発売日・入荷日の記載なしのため `data/schedule.json`
への追加なし。storeLaunchesは本日(JST 11/29・日曜)が月曜ではないため対象外。
過去1年より古い項目もなし。

重要度: 本日要約した7件はいずれも小ネタ・バックログ扱いで importance=1
(公式新作発表・大型コラボ・ショーに該当するものはなし)。

タグ: 雑誌特集・コーディネートスナップ3件は`その他`。SNKRDUNK掲載2件は既存の`二次流通`
タグを維持。

重複整理・フィルタ誤検知の削除: 3件。
- 10 Magazine「Nightboutique」アーカイブインタビュー — コム デ ギャルソンは所蔵品の
  一例・市場変化の引用比較としてのみ登場し主題ではない。
- 10 Magazine「都築響一×ファッションコレクター」記事 — コム デ ギャルソンは
  「買い求める仏教僧」という一文の例示のみ。前日(11/28)にも同一記事を削除済みだが
  `excluded-log.md` 未登録のため再収集されていたため、今回登録して再発防止。
- TRILL「50代モノトーンコーデ」スナップ — コム デ ギャルソンは本文になく
  「関連する他の記事」見出しリンクにのみ出現。
上記3件は再発防止のため `data/excluded-log.md` に追加登録。

cluster: 本日の新規clusterなし(いずれも単発記事・既存商品ページ)。

directive: `directive`ラベルのopen Issueは1件(#44, SNS 2段階クエリ方式)。
11/20付でsnowが「進展があるまで日次コメントは控える」と決定済みで、以降も状況に
変化なし(SNS運用エージェント側の継続観察事項であり、日次データ収集エージェントの
対応範囲外)。本日も対応・コメントなし。
