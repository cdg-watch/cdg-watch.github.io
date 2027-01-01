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
2026-12-05  https://houseofheat.co/stussy-cdg-holiday-2026-collection  CDG×ステューシー2026FWコラボ(12/4発売)の重複取材。既存クラスタ`cdg-stussy-20261204`に同一コラボを報じる記事が既に8件あり統合済みのため、より新しい本記事は重複として削除(前日12/3の同種削除が未登録だったため再収集された教訓を踏まえ今回は登録)
2026-12-05  https://www.fashionsnap.com/article/2026-12-03/laila-paris-comme-des-garcons/  ライラ パリスのコムデギャルソン・アーカイブ販売イベントの重複取材。CDG FREAK記事(https://cdg-freak.com/news/laila-paris-cdg-archive-1970-1989-2026/)を既に要約採用済みのため重複削除。前日12/3にも同一URLを重複削除済みだが本ログに未登録のため本日再収集された(Issue #47と同型の事故。今回登録して再発防止)
2026-12-05  https://pagesix.com/2026/12/03/style/kylie-jenner-shows-skin-in-vintage-comme-des-garcons-at-dune-part-3-la-premiere-with-timothee-chalamet/  Kylie JennerがDune: Part Three LAプレミアでヴィンテージCDGタイアップドレスを着用した件の重複取材。NewsBreak記事(https://www.newsbreak.com/reality-tea-1552139/5045125937058-kylie-jenner-s-vintage-comme-des-garcons-tie-up-dress-has-cutouts-throughout)を既に要約採用済み。前日12/3にも同一URLを重複削除済みだが本ログに未登録のため本日再収集された(Issue #47と同型の事故。今回登録して再発防止)
2026-12-05  https://twaslnews1.twaslnews.com/8816777/  Kylie Jennerの同じCDGタイアップ/カットアウトドレス(LAプレミア)を報じる重複取材(本文はボット保護で未取得だがタイトルの服装描写がNewsBreak採用記事と一致)。NewsBreak記事を既に要約採用済みのため重複削除
2026-12-05  https://www.harpersbazaar.com/celebrity/latest/a74604920/kylie-jenner-surprise-appearance-dune-part-three-after-party/  Kylie JennerのDune: Part Three関連イベント出席(同日同カップル)を報じる重複取材(本文はボット保護で未取得)。NewsBreak記事を既に要約採用済みのため重複削除
2026-12-05  https://people.com/kylie-jenner-attends-dune-part-three-afterparty-plunging-dress-supports-timothee-chalamet-12295981  Kylie JennerのDune: Part Three関連イベント出席(同日同カップル、スキンベアリングドレス=カットアウトドレスと同一と判断)を報じる重複取材(本文はボット保護で未取得)。NewsBreak記事を既に要約採用済みのため重複削除
2026-12-06  https://www.aol.com/articles/kylie-jenner-stuns-knotted-comme-055110000.html  Kylie JennerがDune: Part Three LAプレミアでヴィンテージCDGのノット/カットアウトドレスを着用した件の重複取材。NewsBreak記事を既に要約採用済みのため重複削除
2026-12-06  https://www.hindustantimes.com/lifestyle/fashion/kylie-jenner-stuns-in-vintage-comme-des-garcons-dress-with-daring-cut-outs-at-timothee-chalamet-dune-part-three-afterparty-101796357313318.html  Kylie JennerのDune: Part Three関連イベント(ヴィンテージCDGのカットアウトドレス)を報じる重複取材。NewsBreak記事を既に要約採用済みのため重複削除
2026-12-07  https://www.fashion-press.net/shops/3687/snap/4547  セレクトショップのスナップ(着用写真)ページで、PLAY CDGのTシャツ着用を紹介するのみ。WebFetchで確認したところ価格・発売日・取扱店等の商品情報は本文になく、新商品の発表でもないため核心情報なし(SNS運用エージェント判定)
2026-12-08  https://news.yahoo.co.jp/articles/6f9d0bfdeffb102c8c528562b1880fef1b87de34/images/005  OCEANSの「初冬のパタゴニアンスナップ5選」というスタイリング記事。コム デ ギャルソンは着用アイテムのキャプション(コート/シャツ/パンツ)に他の多数ブランドと並んで名前が出るだけで、本文での紹介・出来事はないフィルタ誤検知
2026-12-09  https://www.webuomo.jp/fashion/news/2026-12-01-Hl_TZQ/  ウォレット コム デ ギャルソン「EXTRA SMALL」シリーズとパルファムミニチュアセット(12/1発売)の重複取材。既存クラスタ`cdg-wallet-parfums-extrasmall-2026`に同一内容の記事が既に4件(UOMO別記事・FASHION PRESS2件・CDG FREAK)採用済みのため重複削除
2026-12-12  https://www.fashionsnap.com/article/2026-12-12/commedesgarcons-fukuoka-renewal/  コム デ ギャルソン福岡店移転リニューアル(432平方メートル・限定Tシャツ2型)の重複取材。CDG FREAK記事(https://cdg-freak.com/news/cdg-fukuoka-renewal-2026/、公開時刻がより早い)を既に要約採用済みのため重複削除
2026-12-15  https://news.yahoo.co.jp/articles/b758231715306495dbe806e7a6a35487ed1bde88/images/005  OCEANSの「秋冬の定番「コート」の最新コーデ集」というスタイリング記事。コム デ ギャルソンは着用アイテムのキャプション(コートはコムデギャルソンオム/シャツはコムデギャルソンシャツ/パンツはコムデギャルソンオムドゥ)に他の多数ブランドと並んで名前が出るだけで、本文での紹介・出来事はないフィルタ誤検知(2026-12-08のOCEANS記事と同型)
2026-12-17  https://cdg-freak.com/news/wallet-cdg-pillow-wallet-2026/  ウォレット コム デ ギャルソン「ピロー ウォレット」(12/19発売・ラムスキン財布/ポーチ4型)の重複取材。FASHION PRESS記事(https://www.fashion-press.net/news/154731、公開が1日早い)を既に要約採用済みのため重複削除
2026-12-17  https://news.google.com/rss/articles/CBMixAFBVV95cUxNTm1UNm9ObG1CODQ2WlV3VHNPQTd4b2NEQWlTM3ZERy0yWDZieTZCTHBiTmNrSG5oNUFWWE04aDNFX2JDOGQxNlcxOVdJd0c1MjF4OHRMeHU3V2N0ZThHSjZhUkxCazNHaGZXaDRqX0RNX2NvbU9sNmFsUV8tTlF5QThDSHllU2RWbGpnTXpuU29hLVlrS05qYTkxMzFxLU1jVU9IQ052MHp2alBDMGFjeTBlOXdCU3lJNUpWMzdoX1l3dnFa?oc=5  Google NewsのDazed記事(Rei Kawakubo takes the crown at Comme des Garçons SS27)へのリダイレクトURLだが、同一記事はutmパラメータ付きURLで2026-10-04に既に収集・要約済み(cluster `cdg-ss27-show-paris`)のため重複削除
2026-12-17  https://news.livedoor.com/article/detail/33063398/  YouTube「たなかの服」の動画をもとにした大阪旗艦店訪問レポート記事(SNS運用エージェント判定)。WebFetchで本文確認した結果、価格・型番・発売日等の核心情報がなく、店舗訪問日も「8月7日」(26AW店頭立ち上がりの2日後)で出来事自体も古い、初心者視点の視聴感想記事のため対象外
2026-12-18  https://www.excite.co.jp/news/article/Fashionsnap551576/image/1/  コム デ ギャルソン福岡店移転リニューアルの重複記事。同一内容をCDG FREAK記事(https://cdg-freak.com/news/cdg-fukuoka-renewal-2026/、公開が古い)とFASHION PRESS記事(https://www.fashion-press.net/news/154633)で既に要約採用済みのため重複削除
2026-12-18  https://spur.hpplus.jp/fashion/news/2026-11-03-mzKz0A/  プレイ・コム デ ギャルソン新作ハートTシャツ(ドット・迷彩柄、11/7発売)の重複記事。同一内容をFASHIONSNAP記事・FASHION PRESS記事(いずれも公開が古い、2026-11-03付)で既に要約採用済みのため重複削除
2026-12-20  https://www.fukuoka-navi.jp/417890  コム デ ギャルソン ゲリラストアFUKUOKA(薬院、10/27〜12/6開催)のPR記事。会期は既に終了済みで、イベント自体は2026-10-23に別ソース(CDG FREAK)で投稿済み・重複(SNS運用エージェント判定)
2026-12-26  https://news.yahoo.co.jp/articles/ff70108b0ffcaa93332306071863a0ffd919dfb6/images/005  OCEANSの「シャツの着こなしが上手な大人たち」特集。コム デ ギャルソン・シャツは大人世代4人のコーディネート例の一つとして紹介されるのみで、価格・発売日・取扱店等の核心情報を伴わない意見記事(12/23・12/24・12/25の3日連続で同一判定が続いたため今回登録)
2026-12-27  https://www.webuomo.jp/fashion/matome/LzkL2A/  UOMOの「年末のダブル開運日に買うべき7選」ギフトガイド記事。コム デ ギャルソンの該当商品はウォレット コム デ ギャルソン「EXTRA SMALL」シリーズの財布・ポーチで、同シリーズは既存クラスタ`cdg-wallet-parfums-extrasmall-2026`に4件既に要約採用済みのため重複削除
2026-12-27  https://youtu.be/eyIozduLLXE?si  YouTube「BELLA YouTube」のお気に入りバッグ紹介動画。oEmbedでタイトル以外の本文・説明文が取得できず、商品名・価格・発売日等の核心情報を伴わない個人の感想動画(2026-12-17のたなかの服動画記事と同型判定)のため対象外
2026-12-27  https://news.livedoor.com/article/image_detail/33055634/?img_id  同一記事(たなかの服のナイキ×コムデギャルソン「ドルチェ」入手動画)の画像ギャラリーページ。topics/detail/33055634/に本体記事として既に要約採用済みのため重複削除
2026-12-28  https://www.yahoo.com/entertainment/celebrity/fashion/articles/kylie-jenner-vintage-comme-des-100424378.html  カイリー・ジェンナーがヴィンテージCDGタイアップドレスを着用した件(2026-12-05投稿済みのNewsBreak記事と同一エピソード)の重複取材。同一着用報道は2026-12-05〜12-14だけで7件以上のシンジケート記事が確認されており継続的に再発するため、SNS運用エージェントが構造的対象外(重複取材)として登録
2026-12-29  https://www.fashion-press.net/shops/3687/snap/4546/12566  セレクトショップ(shop 3687)のスナップ(着用写真)ページで、PLAY CDGのハートエンブレム入りピンクカーディガン着用を紹介するのみ。見出し・要約から価格・発売日・取扱店等の核心情報がないと分かるため、WebFetchで本文確認せず構造的対象外と判定(2026-12-07の同shop/snap形式記事「マーク 山口」スナップと同型判定、監督指示2026-12-07)
2027-01-01  https://www.abvmucet25.co.in/lifestyle/komudegyarusontenpochikaku-75259/  「最寄りのコムデギャルソン店舗・取扱店ガイド」と題するSEOコンテンツファーム記事。WebFetchで本文確認した結果、店名(青山店・DSM銀座・伊勢丹新宿等)は実在だが在庫率・割引率等の数値に出典がなく、関連記事欄も無関係ジャンル(映画・鎮痛剤・競輪等)が並ぶ生成的な検索流入狙いコンテンツと判断し無関係記事として削除
