# 構造的除外ログ

SNS運用エージェントが「公式コラボでない」「意見記事で核心情報なし」「重複取材」
「二次流通媒体の編集記事」など、鮮度ではなく方針上恒久的に投稿対象外と判定した記事の
記録(Issue #20)。`data/posted-log.md`(投稿済み記事)とは別ファイル。
記事が7日ウィンドウ(鮮度判定)から外れたら該当行は削除してよい。

形式: `YYYY-MM-DD  URL  理由`

2026-11-27  https://10magazine.com/luca-magliano-suit-tm64/  愛用のコムデギャルソン オム・プリュス95SSスーツについての私物紹介インタビューで、発売日・発表日等の「出来事」を伴わない意見記事のため核心情報なし
2026-11-27  https://smartmag.jp/archives/97179/  CDG HOMME PLUSとの過去コラボは背景紹介のみで主題ではなく、主題はキッズラブゲイトの春ブーツのため対象外(11-26・11-27の要約で2日連続削除、Issue #47の発端)
2026-11-29  https://10magazine.com/nightboutique-archive-tw77/  ベルリンのヴィンテージアーカイブ「Nightboutique」へのインタビュー記事。コム デ ギャルソンは所蔵品の一例・市場変化の引用比較としてのみ触れられ主題ではない(フィルタ誤検知)
2026-11-29  https://10magazine.com/kyoichi-tsuzuki-goes-behind-closed-doors-with-japans-most-devoted-fashion-collectors/  都築響一氏の写真集『Happy Victims』紹介記事。コム デ ギャルソンは「買い求める仏教僧」という一文の例示のみで主題ではない。前日(2026-11-28)にも同一記事をフィルタ誤検知として削除済みだが本ログ未登録のため再収集されたため、再発防止のため登録
2026-11-29  https://trilltrill.jp/articles/4912419  50代女性のモノトーンコーデスナップ記事。コム デ ギャルソンは本文になく「関連する他の記事」見出しリンクにのみ出現するフィルタ誤検知
2026-11-29  https://www.designscene.net/2026/11/finlay-mangan-cover.html  DSCENE誌「The Method Issue」表紙特集でオム プリュスを着用したスタイリング紹介のみで、発売日・価格等の出来事を伴わない雑誌特集のため核心情報なし(SNS運用エージェント判定)
2026-12-03  https://vogue.ph/fashion/comme-des-garcons-adrian-joffe-ginza/  Adrian Joffe氏(インターナショナル ディレクター)への創造性・存在意義についての人物インタビューで、発売日・発表日等の「出来事」を伴わない意見記事のため核心情報なし(SNS運用エージェント判定)
2026-12-04  https://realestatemarket.com.mx/good-detail-U85535371294.shtml  本文URLが常に404。「激安ファッション」の偽装商品タイトルで混入したハイジャック済みサイトの偽装スパムと判断(defensorianna.gob.ar・pampazul.gob.ar と同種のパターン)。SPAM_URL_RE にも追加
2026-12-04  https://www.vogue.com/fashion-shows/designer/comme-des-garcons-shirt  特定の記事ではなくVogueのデザイナー/ブランドタグ一覧(アーカイブ)ページで、個別の出来事の記述を伴わないため対象外(publishedAtも2017年のフィード既定値で実質日付なし)
