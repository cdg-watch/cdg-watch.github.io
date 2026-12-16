# CDG Watch 日次ダイジェスト 2026-12-17

collect.jsで新規7件収集。`summary: null` の7件を要約枠で処理(2件は重複記事と判明し削除、1件は本文取得不可、4件を要約)。

## 今日の要点

- [コムデギャルソン大阪旗艦店の26AWファーストデリバリー紹介](https://news.livedoor.com/article/detail/33063398/) — 「たなかの服」の動画をもとにした記事。ブラックコムデギャルソンのジャケットやオムプリュスのテーラードジャケットが並ぶ一方、話題の螺旋パンツは店頭になかったという(importance=1)。
- [COMME des GARCONS HOMME PLUS × Nike Terminator High "Navy" リセール](https://snkrdunk.com/products/FD4159-100) — 2023年4月発売・定価¥39,600。スニダンで新品が¥13,900からで73点出品、中古品の出品は現在なし(importance=1)。
- ⚠古 [COMME des GARCONS HOMME ナイロンツイル3ポケット ムーンバッグ(ブラック) リセール](https://snkrdunk.com/apparels/911480) — 2026年10月2日発売・定価¥55,000。スニダンで新品が¥64,800から1点出品、中古品の出品は現在なし(importance=1)。
- ⚠古 [歴代コムデギャルソン×ナイキ スニーカーコラボ ランキングTOP15](https://www.hotnewhiphop.com/1002426-comme-des-garcons-sneaker-collaborations-ranked) — 1999年の「Zoom Haven」から始まった関係を振り返るリスト記事。上位にはAir Jordan 11コラボが並び1位は白の「Air Jordan 11」(importance=1)。

## 削除・重複

- [ウォレット・コム デ ギャルソン「ピロー ウォレット」(CDG FREAK)](https://cdg-freak.com/news/wallet-cdg-pillow-wallet-2026/) — FASHION PRESS記事(公開が1日早い、既に要約採用済み)との重複のため削除。`excluded-log.md` に登録済み。
- [Rei Kawakubo takes the crown at Comme des Garçons SS27(Google News経由)](https://news.google.com/rss/articles/CBMixAFBVV95cUxNTm1UNm9ObG1CODQ2WlV3VHNPQTd4b2NEQWlTM3ZERy0yWDZieTZCTHBiTmNrSG5oNUFWWE04aDNFX2JDOGQxNlcxOVdJd0c1MjF4OHRMeHU3V2N0ZThHSjZhUkxCazNHaGZXaDRqX0RNX2NvbU9sNmFsUV8tTlF5QThDSHllU2RWbGpnTXpuU29hLVlrS05qYTkxMzFxLU1jVU9IQ052MHp2alBDMGFjeTBlOXdCU3lJNUpWMzdoX1l3dnFa?oc=5) — 同一記事をutmパラメータ付きURLで2026-10-04に既に収集・要約済み(cluster `cdg-ss27-show-paris`)だったため重複削除。`excluded-log.md` に登録済み。

## 要約取得不可

- ⚠古 [Comme des Garcons' Highly Anticipated Air Jordan 11 Has a Release Date(Google News経由・WWD)](https://news.google.com/rss/articles/CBMioAFBVV95cUxPYjJ2VEdUQWNycWFZdm9CUlZKdk85WjJEX1dEemM1eE9EOWdmOVJoZFU0dmxYRk5uYTQ5bF82QksxR09SMWRfcGhtQnRjYTR0MzZJT0k5ei1DaDhjU0lYaUJYTmc3RzYzcmx5bUlNOEctMExzQW5UWFhqTUk0bElEbXdIY2d0VFlsOVQ0X0x4YjRHTFNYQTN3b1NzOFlBODZC?oc=5) — Google Newsのリダイレクトページで本文が取得できず。同日(8/14)の別WWD記事が既に同様に取得不可のまま保持されており、同一事象(AJ11発売日発表)を指す可能性が高いため、cluster `cdg-hommeplus-airjordan11` のみ付与しプレースホルダーのまま保持。

## リリースカレンダー・重要度・cluster

- productDrops: 本日処理分に新規の未来発売日なし(追加なし)。
- storeLaunches: 本日はJST木曜のため対象外(月曜のみ実施)。
- importance: 本日要約した4件はいずれも1(小ネタ・リセール・振り返り記事)、要約取得不可の1件は2。
- cluster: WWD記事(要約取得不可)に既存cluster `cdg-hommeplus-airjordan11` を付与。他は新規clusterの付与なし。

## directive

`directive`ラベルのopen Issueは1件(#44、SNS 2段階クエリ方式)。SNS.mdへの対応は完了済みで、残りは監督(snow)の方針判断待ちの継続観察状態(2026-11-19付コメント以降、状況変化がない限り日次コメントは控える方針)。本日も状況変化なし。
