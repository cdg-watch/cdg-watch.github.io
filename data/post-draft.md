# X投稿ドラフト 2026-12-14

## 本日の投稿(確定)

(見送り)

本日朝のcollect.js実行は新着2件(ケイリー・ジェンナーのヴィンテージCDGドレス着用記事〈yahoo.com、⚠古・初出2026-12-03〉、CDG×ステューシーコラボキャップの二次流通出品〈snkrdunk.com〉)で、`node scripts/make-post.js` は前者を先頭トピックとして叩き台を生成したが、いずれも方針上対象外と判断した。

- ケイリー・ジェンナーの記事は、同一の着用エピソード(Dune: Part Three LAプレミア後アフターパーティー)を報じるNewsBreak記事を2026-12-05に確定投稿済み(posted-log.md該当行)。今回のyahoo.com版は内容が完全に同一のため、重複防止(SNS.md「判定はURL一致ではなく内容で行う」)により不採用。この着用エピソードの二次シンジケート記事はPage Six・twaslnews・Harper's BAZAAR・People.com・AOL・Hindustan Timesなど既に6件がexcluded-log.mdに重複登録されており、今回のyahoo.com版が11日間で少なくとも7件目。
- SNKRDUNKのコラボキャップ出品は二次流通のため対象外。

items.json直近10日分の他候補も確認したが、いずれも方針上対象外だった:
- BE@RBRICKホリデーキャンペーンの追加ソース(parisselectbook.com 12/10・nssmag.com 12/09)はcluster `cdg-bearbrick-holidays-2026`(11/26投稿済み)の海外拠点紹介の繰り返しで新規核心情報なし(12/10・12/11・12/12にも同種判定済み)。
- Verdy Holidays at DSM(hypebeast.com 12/10)はcluster `verdy-holidays-dsm-cdgwallet-2026`、UNDERCOVER×シンディ・シャーマン(fashionsnap.com 12/10)はcluster `undercover-cindysherman-cdgdm-2026`で、いずれもCDG FREAK版を12/11・12/12に確定投稿済みと同一トピック。
- ジュンヤワタナベ単独展(cdg-freak.com 12/08)は12/10投稿済み。
- UOMOのミニ財布「エクストラ スモール」(webuomo.jp 12/06)はcluster `cdg-wallet-parfums-extrasmall-2026`で12/08に重複判定済み。
- WWDJAPANの訪日客スナップ記事(12/12)は12/13に「単独特集でなく核心情報薄」として不採用済み。
- Supreme×CDG SHIRT関連2件(snkrdunk.com)は二次流通のため対象外。
- FashionNetwork Franceのフォトギャラリーページ(us.fashionnetwork.com)は要約取得不可・出来事記述なしのため候補にならず。

鮮度・方針基準を満たす新規の一次情報が0本だったため見送り。Issue直近コメント(12-13分、作成2026-12-12T22:36:10Z)とposted-log.mdの最新行(2026-12-13)は一致しており未通知の欠落なし。日付ギャップも差1日で問題なし。

エンゲージメント候補: `site:x.com コムデギャルソン ファン` で調査したが、x.comの個人プロフィール・投稿はヒットせず(日本語ファッションメディアの記事のみ)。フォロー候補・いいね候補とも本日は該当なし。

## 今週の改善メモ(週次振り返り・月曜)

今週(12/08〜12/14)のドラフト履歴を振り返ると、ケイリー・ジェンナーのヴィンテージCDGドレス着用エピソード(Dune: Part Three LAプレミア)が12/03の初出以降、11日間で少なくとも7件の二次シンジケート記事(Page Six・twaslnews・Harper's BAZAAR・People.com・AOL・Hindustan Times・yahoo.com)を生み続けており、そのたびにSNS運用エージェントが内容を個別確認して重複判定・見送りする手間が発生している。また同様に、BE@RBRICKホリデーキャンペーンのcluster `cdg-bearbrick-holidays-2026` も海外拠点を紹介する類似記事(nss magazine・parisselectbook等)が12/09〜12/14にかけて複数回出現し、都度「新規核心情報なし」と判定している。

改善案: posted-log.mdに記録済みのトピックについて、代表記事のタイトルから抽出した固有名詞の組み合わせ(人物名+ブランド+イベント名、またはコラボ名+キャンペーン名)を軽量なキーワードリストとして保持し、`scripts/collect.js` の収集段階でタイトル類似度チェックに使えるようにすれば、既出トピックのシンジケート記事・類似記事をより早期に(SNS側の個別確認前に)弾けるのではないか。現状の重複排除は主にURL完全一致・excluded-log.mdの手動登録に依存しており、今回のように新しいドメインから同一内容の記事が出るたびに手動確認が必要になっている。
