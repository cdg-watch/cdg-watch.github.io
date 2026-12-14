# CDG Watch 日次ダイジェスト 2026-12-15

collect.jsで新規8件収集。`summary: null` の8件を要約(うち2件は本文アクセス不可、重複・無関係記事の削除は発生せず)。

## 今日の要点

- [アンダーカバー×シンディ・シャーマン、90年代コム デ ギャルソンDM作品使用アイテム発売](https://www.designscene.net/2026/12/undercover-x-cindy-sherman.html) — 1990年代にコム デ ギャルソンのダイレクトメール用に制作されたシンディ・シャーマン作品を使い、コーチジャケットやTシャツなど7型を12/12発売(importance=3)。
- [コム デ ギャルソン福岡店、博多駅前へ移転リニューアルオープン](https://www.fashion-press.net/news/154633) — 12/11オープン、全18ブランドを取り扱い。記念限定Tシャツ2型(各12,100円)も発売(importance=3)。
- [VERDY×ドーバーストリートマーケット、ホリデーカプセル展開中](https://hypebeast.com/jp/2026/12/verdy-holidays-dsm-collaboration-release-info) — コム デ ギャルソン ウォレットとのコラボを含む第1弾は販売中、第2弾は12/17発売予定(importance=2)。
- [ナイキ×コム デ ギャルソン オム プリュス「ドルチェ」、DSMロンドンで在庫復活](https://news.livedoor.com/article/detail/33055634/) — 5月発売即完売の人気コラボスニーカーが店頭に再入荷(importance=2)。

## 削除・フィルタ誤検知

- なし。collect.js側のスパム・重複フィルタ([excluded]/[rehash])で4件が収集時点で弾かれており、items.jsonへの追加自体がなかったため手動削除は発生せず。

## 要約取得不可

- [BAPE×COMME des GARÇONSの初コラボコレクション](https://hypebeast.com/jp/2020/6/bape-comme-des-garcons-collab-collection-osaka) — 本文取得時にHTTP 405で失敗(Hypebeastはスパムドメインではないため削除せず要約取得不可のまま保持)。2020年記事がGoogle News経由で本日新着扱いとなった事例。
- [COMME des GARÇONS大阪内にBAPE STOREオープン](https://hypebeast.com/jp/2020/4/comme-des-garcons-bape-osaka-store-info) — 同上、HTTP 405で本文取得不可。こちらも2020年の記事。

## リリースカレンダー・重要度・cluster

- productDrops: 追加なし。UNDERCOVER×シンディ・シャーマン(12/12)・VERDY×DSM第1弾(12/10)は既存エントリと同一イベントで、既に登録済み。VERDY×DSM第2弾(12/17)はCOMME des GARÇONS製品が含まれるか記事内で確認できなかったため見送り。
- storeLaunches: 本日はJST火曜のため対象外(月曜のみ実施)。
- importance: UNDERCOVER×シンディ・シャーマン=3、福岡店移転=3、VERDY×DSM=2、ナイキ×CDGドルチェ再入荷=2、26AW購入品レビュー=1、元CDG店員TikToker=1。
- cluster: UNDERCOVER×シンディ・シャーマン記事は既存cluster `undercover-cindysherman-cdgdm-2026` を、VERDY×DSM記事は既存cluster `verdy-holidays-dsm-cdgwallet-2026` を使い回し(いずれも12/10頃のCDG FREAK初出記事と同一イベント)。

## directive

`directive`ラベルのopen Issueは1件(#44、SNS 2段階クエリ方式)。SNS.mdへの対応は完了済みで、残りは監督(snow)の方針判断待ちの継続観察状態。状況変化がないため本日もコメントなし。
