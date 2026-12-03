#!/usr/bin/env node
// コムデギャルソン関連ニュースを RSS から収集し data/items.json に追記する。
// 依存パッケージなし (Node 18+ の fetch を使用)。実行: node scripts/collect.js

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";

const DATA_PATH = new URL("../data/items.json", import.meta.url).pathname;
// Issue #47: 恒久除外ログ。SNS運用側が方針上の対象外と判定して記録したURLは
// 収集時に弾く(再収集→手動再除外の繰り返し防止)。
const EXCLUDED_LOG_PATH = new URL(
  "../data/excluded-log.md",
  import.meta.url
).pathname;
// Issue #41: snowの方針(2026-07-09)は「データは削除せず保持する」。
// 上限はメモリ・ファイルサイズの安全弁として残すが、トリムで要約済みの
// 完成データを消さないよう trimItems() 側で保護する。上限自体も
// 1000→3000 に引き上げ、当面トリム自体が発生しないようにした(2026-11-08)。
const MAX_ITEMS = 3000;

// ギャルソン関連判定(直接フィードは全記事が流れてくるためフィルタ必須)。
// 「ギャルソン(?!ヌ)」の否定先読みは誤検知対策: セレクトショップ
// 「ラ・ギャルソンヌ(La Garçonne)」が記事説明文に出るだけの無関係記事
// (例: FASHIONSNAP のブランドT.T記事)が「ギャルソン」に部分一致して混入した
const CDG_RE = /ギャルソン(?!ヌ)|Comme des Gar[cç]ons/i;

const SOURCES = [
  {
    name: "CDG FREAK",
    url: "https://cdg-freak.com/feed/",
  },
  // CDG FREAKのコレクション一覧(ルックブック)は /brand/ 配下の固定ページで、
  // 固定ページはRSSに載らないためREST APIから補完する(2026-07-19に
  // 2026AWルックブックの拾い漏れが発覚した対策)
  { name: "CDG FREAK", fetchItems: fetchCdgFreakPages },
  // 直接フィード(本物の記事URL+画像付き)。CDG関連記事のみ採用
  { name: "Hypebeast JP", url: "https://hypebeast.com/jp/feed", filter: CDG_RE },
  { name: "WWD JAPAN", url: "https://www.wwdjapan.com/feed", filter: CDG_RE },
  { name: "FASHIONSNAP", url: "https://www.fashionsnap.com/rss.xml", filter: CDG_RE },
  { name: "Fullress", url: "https://fullress.com/feed/", filter: CDG_RE },
  { name: "Sneaker News", url: "https://sneakernews.com/feed/", filter: CDG_RE },
  { name: "Sneaker Files", url: "https://www.sneakerfiles.com/feed/", filter: CDG_RE },
  // God Meets Fashion は国内発売日情報に強い。タイトルが「CDG」表記の記事が
  // あるためこのソースのみ \bCDG\b も許可(スニーカー文脈なら誤検知の心配が薄い)
  {
    name: "God Meets Fashion",
    url: "https://godmeetsfashion.com/feed/",
    filter: /ギャルソン(?!ヌ)|Comme des Gar[cç]ons|\bCDG\b/i,
  },
  // scout.js の初回調査(2026-07-19)で頻出が判明したメディア群。いずれも
  // 全記事が流れる直接フィードのためCDGフィルタ必須。AnOther/DazedはAtom形式
  { name: "WWD", url: "https://wwd.com/feed/rss/", filter: CDG_RE },
  { name: "Highsnobiety", url: "https://highsnobiety.com/feed/", filter: CDG_RE },
  { name: "AnOther", url: "https://www.anothermag.com/Feed", filter: CDG_RE },
  { name: "繊研新聞", url: "https://senken.co.jp/posts/feed.xml", filter: CDG_RE },
  { name: "Dazed", url: "https://www.dazeddigital.com/rss", filter: CDG_RE },
  { name: "Sneaker Freaker", url: "https://sneakerfreaker.com/rss.xml", filter: CDG_RE },
  { name: "10 Magazine", url: "https://10magazine.com/feed/", filter: CDG_RE },
  { name: "HUBE", url: "https://hubemag.com/feed", filter: CDG_RE },
  // RSSの無いサイトはページから収集(fetchItems を持つソース)
  { name: "Fashion Press", fetchItems: fetchFashionPress },
  // WEB UOMO(集英社)。サイト全体がbot対策(JSチャレンジ)配下でRSSも
  // サイトマップも素のfetchでは読めないため、Google News の site: 検索経由で
  // 拾う(2026-07-19追加)。UOMOの表記は「コム デ ギャルソン」(スペース入り)
  // なので検索は緩め+CDG_REフィルタで絞る。when:30d を付けても日付情報の
  // 無いページにクロール日が付いて混入することがあるため maxAgeDays でも防ぐ
  {
    name: "WEB UOMO (Google News経由)",
    url: "https://news.google.com/rss/search?q=site:webuomo.jp%20%E3%82%B3%E3%83%A0%20%E3%83%87%20%E3%82%AE%E3%83%A3%E3%83%AB%E3%82%BD%E3%83%B3%20when:30d&hl=ja&gl=JP&ceid=JP:ja",
    filter: CDG_RE,
    maxAgeDays: 30,
  },
  // Google News(網羅用。中継URLのため画像なし)
  {
    name: "Google News (日本語)",
    url: "https://news.google.com/rss/search?q=%22%E3%82%B3%E3%83%A0%E3%83%87%E3%82%AE%E3%83%A3%E3%83%AB%E3%82%BD%E3%83%B3%22&hl=ja&gl=JP&ceid=JP:ja",
  },
  {
    name: "Google News (English)",
    url: "https://news.google.com/rss/search?q=%22Comme+des+Gar%C3%A7ons%22&hl=en-US&gl=US&ceid=US:en",
  },
];

// Google News 経由で混入するSEOスパムドメイン(本文取得不可で要約もできない)。
// 2026-07-27: lechodelabaie.fr / cicus.us.es / tennis.fi / radiopiu.net を追加。
// いずれも無関係な既存サイト(仏の一般サイト、セビリア大学、フィンランドのテニス連盟、
// 伊のラジオ局)がハッキング/汚染されキーワード羅列タイトルでGoogle Newsに
// 混入したもの。日次要約時に計8件開いて確認したところ大半が404/503で本文取得不可、
// 唯一開けたradiopiu.netの1件もコムデギャルソンと無関係な内容だった
// 2026-08-09: bosnewslife.com を追加。ctype/shop/配下の「フリマアイテム一覧」を
// 装ったキーワード羅列タイトル(単語順がでたらめ)で3件混入したが、いずれも
// 該当URLは404で本文取得不可。同種のSEOスパム混入と判断
// 2026-09-05: onmotor.es(スペイン語の自動車専門サイト)、krepsiniozinios.lt
// (リトアニア語のバスケットボールニュースサイト)を追加。いずれもキーワード
// 羅列タイトルでGoogle Newsから3件混入したが、実際に開くとコムデギャルソンと
// 無関係な本来のサイト内容(自動車ニュース/バスケ記事)が表示され、該当記事は
// 存在しない(1件は404)。同種のSEOスパム/URL偽装と判断
// 2026-09-12: uponarriving.com(英語の旅行系ブログ)を追加。URLクエリ文字列に
// キーワード羅列(「コムデギャルソン オム プリュス...」)を仕込んだリンクが
// Google Newsに混入したが、実際に開くと旅行・クレジットカード記事のみの
// 通常のブログで該当記事は存在しない。同種のSEOスパム/URL偽装と判断
// 2026-09-16: sinartdigital.com(ボリビアの国営放送ニュースサイト「Trece
// Noticias」、スペイン語)を追加。「コムデギャルソンオム パッチワーク...」という
// キーワード羅列タイトルでGoogle News(日本語)に混入したが、実際のURLは
// クエリ文字列のみ(?x)でトップページに転送され、無関係な現地ニュースが
// 表示される。同種のSEOスパム/URL偽装と判断
// lostinanime.com: 2026-10-05に発覚。キーワード羅列タイトル(ブランド名+型番+
// 「完売スピード」等を無関係に連結)で中古転売アフィリエイトへ誘導するSEOスパム。
// アクセスは403で拒否されるが、タイトルパターン自体が既知スパムと同種のため追加
// jordanrussiacenter.org: NYU附属のロシア研究センター公式サイトが乗っ取られ、
// フリマ出品風タイトル(付属品完備・電池切れ等)でCDGキーワードを連結したスパムを
// Google Newsに流していた(2026-10-06検出)。現在はハック除去済みでトップページに
// リダイレクトされ本文は確認不可だが、タイトルパターンが既知スパムと同種のため追加
// elommal.com: 2026-10-14検出。アラビア語の求人/労働ポータル「بوابة العمال」が
// 乗っ取られ、「コムデギャルソン...【公式通販】」という日本語の偽公式通販タイトルで
// Google News(日本語)に混入。該当URLは常に404(Page Not Found)で本文は存在せず、
// 乗っ取りサイトによる偽装スパムと判断
// mountaingenius.org: 2026-10-16検出。イタリア語のWordPressブログ(本来は
// news/projects/data/management/event系の個人サイト)が乗っ取られ、「COMME des
// GARCONS (コムデギャルソン) Tシャツ・カットソー メンズ」という日本語の偽商品ページ
// タイトルでGoogle News(日本語)に混入。該当の/product/配下URLは常に404で本文は
// 存在せず、乗っ取りサイトによる偽装スパムと判断
// pampazul.gob.ar: 2026-11-09検出。アルゼンチンの政府系環境プログラム
// (Pampa Azul)のサイトが乗っ取られ、「最安値ファッション - コムデギャルソン...」
// という偽商品ページで混入。defensorianna.gob.ar と同種のgob.ar乗っ取りパターン
// realestatemarket.com.mx: 2026-12-04検出。メキシコの不動産情報サイトが
// 乗っ取られ、「激安ファッション - コムデギャルソン...」という偽商品ページで
// Google News(日本語)に混入。該当URLは常に404で本文は存在せず、defensorianna.gob.ar
// 等と同種の乗っ取りサイトによる偽装スパムと判断
const SPAM_URL_RE =
  /richardajkeys\.com|cfecgc-orange\.org|consumerthai\.org|lechodelabaie\.fr|cicus\.us\.es|(?:^|\/\/)(?:www\.)?tennis\.fi\/|radiopiu\.net|bosnewslife\.com|diocesisdesalamanca\.com|ecoconscience\.tv|fuelcarmagazine\.com|onmotor\.es|krepsiniozinios\.lt|sakhaparliament\.ru|defensorianna\.gob\.ar|pampazul\.gob\.ar|uponarriving\.com|sinartdigital\.com|carangolanoticias\.com\.br|lostinanime\.com|jordanrussiacenter\.org|elommal\.com|mountaingenius\.org|realestatemarket\.com\.mx/i;

// 焼き直し記事ガード(2026-08-02)。同一媒体がほぼ同じタイトル・ほぼ同じ本文の
// 記事を新しい記事IDで再発行し、publishedAt だけ新しい「新着」に見えるケースを
// 収集時点で弾く(例: SNKRDUNK が1月のAJ11リーク記事 articles/31273 を7月に
// articles/32920 としてほぼ同文で再発行。URLもタイトルのハッシュも異なるため
// 既存の重複排除をすり抜け、importance 3 でSNS候補に上がりかけた)。
// 判定: 同一媒体(publisher、無ければURLホスト)内で、正規化タイトルの
// 文字バイグラムDice係数が REHASH_SIM 以上、かつ先頭セグメント(最初の「｜」まで)
// が一致する場合に焼き直しとみなす。先頭セグメントは記事の状態を表すため
// (「最新リーク」→「4/18発売」等)、発売日決定などの正当な続報は先頭が変わって
// 通る(焼き直し=0.955 / 続報=0.907 / 別商品=0.75前後 で、しきい値0.9+先頭一致
// により焼き直しのみ分離できることを既存519件の全ペア走査で確認済み)
const REHASH_SIM = 0.9;

export function normTitle(t) {
  return t
    .normalize("NFKC")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // GARÇONS/GARCONS 等の表記ゆれを吸収
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

function bigrams(s) {
  const set = new Set();
  for (let i = 0; i < s.length - 1; i++) set.add(s.slice(i, i + 2));
  return set;
}

export function titleSimilarity(a, b) {
  const A = bigrams(normTitle(a));
  const B = bigrams(normTitle(b));
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const g of A) if (B.has(g)) inter++;
  return (2 * inter) / (A.size + B.size);
}

const titleLead = (t) => normTitle(t.split(/[｜|]/)[0]);

function publisherKey(item) {
  const p = (item.publisher ?? "").toLowerCase().trim();
  if (p) return p;
  try {
    return new URL(item.url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function isRehashOf(item, prev) {
  return (
    publisherKey(item) === publisherKey(prev) &&
    titleLead(item.title) === titleLead(prev.title) &&
    titleSimilarity(item.title, prev.title) >= REHASH_SIM
  );
}

// URL単位の重複排除の前処理。Yahoo!ニュースの画像サブページ(/images/001 等)は
// 記事本体と同一記事のため、比較用に本体URLへ正規化する(#11)
function normalizeUrl(url) {
  try {
    const u = new URL(url);
    u.pathname = u.pathname.replace(/\/images\/\d+\/?$/, "");
    return u.origin + u.pathname;
  } catch {
    return url;
  }
}

// Issue #47: data/excluded-log.md から恒久除外URLを読み込む。
// 形式は `YYYY-MM-DD  URL  理由` の行。URLは normalizeUrl() と同じ正規化で
// 比較する。ファイルが無ければ空集合(除外なし)として扱う。
export function loadExcludedUrls() {
  try {
    const text = readFileSync(EXCLUDED_LOG_PATH, "utf8");
    const urls = new Set();
    for (const m of text.matchAll(/https?:\/\/\S+/g))
      urls.add(normalizeUrl(m[0]));
    return urls;
  } catch {
    return new Set();
  }
}

// au PAY マーケット(africa-express.info)は客寄せの見出し語を変えつつ同一商品を
// 別URLで再出品するため、通常のURL正規化(normalizeUrl)では重複を検知できない
// (2026-08-03 監督指示 Issue #24)。URL末尾の数字セグメント(商品ID)が一致すれば
// 同一商品とみなす。他ドメインで同様のパターンが見つかれば対象を広げること
function africaExpressProductId(url) {
  try {
    const u = new URL(url);
    if (!/(^|\.)africa-express\.info$/.test(u.hostname)) return null;
    const seg = u.pathname.split("/").filter(Boolean).pop();
    return seg && /^\d+$/.test(seg) ? seg : null;
  } catch {
    return null;
  }
}

// 二次流通(リセール・中古・フリマ)系の出典は収集時点で自動タグ付けする。
// 日本語の業者名だけでなくドメイン表記(mercari, 2ndstreet 等)も併記すること
// (2026-07-24: ドメイン表記しか手がかりの無い項目がニュース側にすり抜けた対策)。
// 「古着」「中古」は汎用語だが、この語を含む記事は公式情報ではないため二次流通側に
// 寄せる方針(まれな誤検知は要約エージェントが AGENTS.md に従って付け直す)。
// tennis.fi は 2026-07-24 にここへ追加されたが、2026-07-27 の要約作業で実体は
// フィンランドのテニス連盟サイトがハッキングされたSEOスパム(本文404)と判明した
// ため削除し、SPAM_URL_RE 側で除外するよう移した(二次流通ではなく単純に無関係)
const RESALE_RE =
  /SNKRDUNK|スニーカーダンク|スニダン|メルカリ|mercari|ラクマ|rakuma|fril|ヤフオク|Yahoo!オークション|auctions?\.yahoo|shopping\.yahoo|PayPayフリマ|paypayfleamarket|セカンドストリート|2nd ?STREET|2ndstreet|トレファク|trefac|コメ兵|komehyo|au ?PAY ?マーケット|wowma|StockX|GOAT|Grailed|Depop|Vinted|RINKAN|リンカン|brute[-.]?(beauty|tokyo|store)?|ブルート|massivelyop|comian\.today|古着|中古/i;

// タイトルからカテゴリタグを機械的に推定(エージェントが後で精緻化する前の初期値)。
// 記事は複数タグを持ちうる。二次流通は RESALE_RE で別途付与。
const TAG_RULES = [
  ["コラボ", /コラボ|collab|\bx\b|×|nike|jordan|new balance|supreme|adidas|ナイキ|ジョーダン|ニューバランス/i],
  ["ショー/コレクション", /コレクション|collection|20\d\d\s?(春夏|秋冬|ss|fw|aw)|春夏|秋冬|runway|ランウェイ|ファッションウィーク|fashion week|ショー\b/i],
  ["新作", /新作|新商品|発売|リリース|入荷|登場|new arrival|drop|release|launch|お目見え/i],
  ["店舗", /オープン|開店|ポップアップ|pop[-\s]?up|期間限定|直営店|旗艦店|store opening|新店/i],
  ["インタビュー", /インタビュー|interview|語る|川久保玲|rei kawakubo|対談|独占/i],
  ["再販/セール", /セール|sale|再販|restock|再入荷|値下げ|割引|アウトレット/i],
];

function autoTags(title) {
  const tags = [];
  for (const [tag, re] of TAG_RULES) if (re.test(title)) tags.push(tag);
  return tags;
}

// CDG FREAK(信頼ソース)の常設ガイド/スケジュールページ(発売日・開催日のような
// 「出来事」を持たない随時更新の参考ページ)をニュース記事と区別するタグ付け
// (2026-10-18 監督指示 directive Issue #37)。
// URLパス(/guide/・schedule系スラッグ)に加え、タイトル(「ガイド」「スケジュール」
// 「全モデル」)でも判定する。全モデルカタログページ(例: /cdg-nike/)はURLパスだけ
// では一般のニュースURLと区別できないため、タイトル側の判定が必須
const CDG_FREAK_GUIDE_URL_RE = /cdg-freak\.com\/(?:guide\/|[^/]*schedule[^/]*\/?$)/i;
const CDG_FREAK_GUIDE_TITLE_RE = /ガイド|スケジュール|全モデル/;

function isCdgFreakGuidePage(url, title) {
  if (!/cdg-freak\.com/i.test(url)) return false;
  return CDG_FREAK_GUIDE_URL_RE.test(url) || CDG_FREAK_GUIDE_TITLE_RE.test(title);
}

function decodeEntities(s) {
  return s
    .replace(/<!\[CDATA\[(.*?)\]\]>/gs, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .trim();
}

function tag(block, name) {
  const m = block.match(new RegExp(`<${name}[^>]*>(.*?)</${name}>`, "s"));
  return m ? decodeEntities(m[1]) : "";
}

// フィード内の画像URLを拾う(URLのみ。画像自体は保存しない)
function itemImage(block) {
  const enc = block.match(
    /<(?:enclosure|media:content|media:thumbnail)[^>]+url="([^"]+)"/
  );
  if (enc) return decodeEntities(enc[1]);
  const html = tag(block, "content:encoded") + tag(block, "description");
  const img = html.match(/<img[^>]+src="([^"]+)"/i);
  return img ? decodeEntities(img[1]) : null;
}

// Google News の中継URLから本物の記事URLを復元する(内部API batchexecute を使用)。
// 非公式手法のため、失敗が続く場合は仕様変更を疑うこと。失敗時は null
export async function resolveGoogleNewsUrl(gnUrl) {
  try {
    const id = new URL(gnUrl).pathname.split("/").pop();
    const pageRes = await fetch(gnUrl, {
      headers: { "user-agent": "Mozilla/5.0 (cdg-watch)" },
      signal: AbortSignal.timeout(15000),
    });
    const page = await pageRes.text();
    const ts = page.match(/data-n-a-ts="([^"]+)"/)?.[1];
    const sg = page.match(/data-n-a-sg="([^"]+)"/)?.[1];
    if (!ts || !sg) return null;
    const inner = JSON.stringify([
      "garturlreq",
      [["X", "X", ["X", "X"], null, null, 1, 1, "US:en", null, 1,
        null, null, null, null, null, 0, 1],
       "X", "X", 1, [1, 1, 1], 1, 1, null, 0, 0, null, 0],
      id, Number(ts), sg,
    ]);
    const body =
      "f.req=" +
      encodeURIComponent(JSON.stringify([[["Fbv4je", inner, null, "generic"]]]));
    const res = await fetch(
      "https://news.google.com/_/DotsSplashUi/data/batchexecute",
      {
        method: "POST",
        headers: {
          "content-type": "application/x-www-form-urlencoded;charset=UTF-8",
          "user-agent": "Mozilla/5.0 (cdg-watch)",
        },
        body,
        signal: AbortSignal.timeout(15000),
      }
    );
    const text = await res.text();
    const m = text.match(/https?:(?:\\?\/){2}(?!news\.google)[^"\\]+/);
    return m ? m[0].replace(/\\\//g, "/") : null;
  } catch {
    return null;
  }
}

// デフォルト/ロゴ画像は代表画像として無価値なので除外する
const JUNK_IMG_RE =
  /ogp_default|default[-_]?ogp|no[-_]?image|noimage|logo|placeholder|googleusercontent/i;

// og:image がロゴ固定のサイト向けに、本文から商品画像を抜くサイト別ルール。
// パターンが変わったら該当サイトの行を直すだけで済むよう、ここに集約する。
function extractSiteImage(host, html) {
  if (/snkrdunk\.com$/.test(host)) {
    // 中古出品(apparel_used_listings)・新品(upload_bg_removed / images/products)
    // 非貪欲マッチ: HTML実体参照(&quot;等)でエスケープされたJSON内では
    // [^"\\ ]では終端を検出できず、後続の imageUrls などまで拾ってしまうため
    // 拡張子が最初に現れた時点で打ち切る(2026-09-17)
    const m = html.match(
      /https:\/\/cdn\.snkrdunk\.com\/(?:apparel_used_listings|used_listing|upload_bg_removed|images\/products)\/[^"\\ ]+?\.(?:jpe?g|png|webp)/i
    );
    return m ? m[0] : null;
  }
  return null;
}

// 記事ページの代表画像URLを取得。og:image → twitter:image → 本文の最初の大きな
// <img> の順に試す。取得不可・ロゴのみの場合は null
export async function fetchOgImage(url) {
  try {
    const res = await fetch(url, {
      headers: {
        "user-agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) " +
          "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
      },
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return null;
    const html = await res.text();

    // サイト別ルール: og:image がロゴ固定だが本文に商品画像があるサイト
    const host = new URL(url).hostname;
    const siteImg = extractSiteImage(host, html);
    if (siteImg) return decodeEntities(siteImg);

    for (const re of [
      /property="og:image(?::secure_url)?"[^>]*content="([^"]+)"/,
      /content="([^"]+)"[^>]*property="og:image"/,
      /name="twitter:image(?::src)?"[^>]*content="([^"]+)"/,
    ]) {
      const m = html.match(re);
      if (m && !JUNK_IMG_RE.test(m[1])) return decodeEntities(m[1]);
    }
    // フォールバック: 本文の最初の実写画像(og:imageを持たないサイト向け)
    for (const m of html.matchAll(/<img[^>]+src="(https:\/\/[^"]+)"/gi)) {
      const src = m[1];
      if (!JUNK_IMG_RE.test(src) && /\.(jpe?g|png|webp)(\?|$)/i.test(src))
        return decodeEntities(src);
    }
    return null;
  } catch {
    return null;
  }
}

// CDG FREAKのルックブック(コレクション一覧)はRSSフィードに流れないため別経路で拾う。
// 旧WordPress時代は固定ページREST API(/wp-json/wp/v2/pages)の/brand/配下から新着を
// 取得していたが、サイトがAstro静的構成に移行し同APIが404になり収集不能になっていた
// (2026-10-24 日次エージェント気づき)。ページURLも /brand/{サブライン}/{サブライン}-{シーズン}/
// から /collection/{サブライン}/{シーズン}/ に変わっている。WP REST APIの代わりに
// サイトマップ(lastmod付き)から該当パターンのURLを拾い、タイトルは各ページの<title>を取得する。
// 日次で回るため、初回導入時に古いルックブックを大量にバックログ入りさせないよう
// lastmod 14日以内に限定する
const CDG_FREAK_SEASON_PAGE_RE = /\/collection\/[^/]+\/\d{4}(?:ss|aw)\/?$/i;

async function fetchCdgFreakPages(isKnownUrl) {
  const indexRes = await fetch("https://cdg-freak.com/sitemap-index.xml", {
    headers: { "user-agent": "cdg-watch/1.0 (personal news aggregator)" },
    signal: AbortSignal.timeout(20000),
  });
  if (!indexRes.ok) throw new Error(`HTTP ${indexRes.status}`);
  const sitemapUrls = [...(await indexRes.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => m[1]
  );
  const cutoff = Date.now() - 14 * 24 * 60 * 60 * 1000;
  const items = [];
  for (const sitemapUrl of sitemapUrls) {
    const res = await fetch(sitemapUrl, {
      headers: { "user-agent": "cdg-watch/1.0 (personal news aggregator)" },
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) continue;
    const xml = await res.text();
    for (const block of xml.matchAll(/<url>(.*?)<\/url>/gs)) {
      const loc = tag(block[1], "loc");
      const lastmod = tag(block[1], "lastmod");
      if (!loc || !lastmod || !CDG_FREAK_SEASON_PAGE_RE.test(loc)) continue;
      const publishedAt = new Date(lastmod).toISOString();
      if (Date.parse(publishedAt) < cutoff) continue;
      if (isKnownUrl(loc)) continue;
      let title = null;
      try {
        const page = await fetch(loc, {
          headers: { "user-agent": "cdg-watch/1.0 (personal news aggregator)" },
          signal: AbortSignal.timeout(15000),
        });
        if (page.ok) title = tag(await page.text(), "title") || null;
      } catch {}
      if (!title) continue;
      items.push({
        title,
        url: loc,
        publishedAt,
        publisher: "CDG FREAK",
        image: null, // 既存の og:image 補完ステップに任せる
        _text: title,
      });
    }
  }
  return items;
}

// ファッションプレスはRSSが無いため、CDGブランドのニュース一覧ページから収集する。
// 一覧に日付が無いので、新着(未知のURL)のみ記事ページを開いて datePublished を取る。
// 画像は既存の og:image 補完ステップに任せる(image: null で返す)
async function fetchFashionPress(isKnownUrl) {
  const res = await fetch("https://www.fashion-press.net/news/brand/22", {
    headers: { "user-agent": "cdg-watch/1.0 (personal news aggregator)" },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const seen = new Set();
  const items = [];
  for (const m of html.matchAll(/<a[^>]+href="(\/news\/\d+)"[^>]*>(.*?)<\/a>/gs)) {
    const url = "https://www.fashion-press.net" + m[1];
    const title = decodeEntities(m[2].replace(/<[^>]+>/g, " "))
      .replace(/\s+/g, " ")
      .trim();
    // 一覧ページには他ブランドの関連記事も混ざるためタイトルでCDG判定する
    if (!title || seen.has(url) || !CDG_RE.test(title)) continue;
    seen.add(url);
    if (isKnownUrl(url)) continue;
    // 連続アクセスで日付取得が失敗することがあるため、間隔を空けて最大2回試す
    let publishedAt = null;
    for (let attempt = 0; attempt < 2 && !publishedAt; attempt++) {
      await new Promise((r) => setTimeout(r, attempt ? 2000 : 800));
      try {
        const page = await fetch(url, {
          headers: { "user-agent": "cdg-watch/1.0 (personal news aggregator)" },
          signal: AbortSignal.timeout(15000),
        });
        const date = (await page.text()).match(/"datePublished":"([^"]+)"/)?.[1];
        if (date) publishedAt = new Date(date).toISOString();
      } catch {}
    }
    items.push({
      title,
      url,
      publishedAt,
      publisher: "ファッションプレス",
      image: null,
      _text: title,
    });
    if (items.length >= 10) break; // 1回の実行で開く記事ページ数を抑える
  }
  return items;
}

function parseRss(xml) {
  return [...xml.matchAll(/<item>(.*?)<\/item>/gs)].map(([, block]) => ({
    title: tag(block, "title"),
    url: tag(block, "link"),
    publishedAt: tag(block, "pubDate")
      ? new Date(tag(block, "pubDate")).toISOString()
      : null,
    publisher: tag(block, "source") || null,
    image: itemImage(block),
    _text:
      tag(block, "title") +
      " " +
      tag(block, "description").replace(/<[^>]+>/g, "").slice(0, 500),
  }));
}

// Atomフィード(AnOther、Dazed等)用。RSS 2.0とはタグ構造が異なる
function parseAtom(xml) {
  return [...xml.matchAll(/<entry[\s>](.*?)<\/entry>/gs)].map(([, block]) => {
    const link =
      block.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/)?.[1] ??
      block.match(/<link[^>]*href="([^"]+)"/)?.[1] ??
      "";
    const date = tag(block, "published") || tag(block, "updated");
    return {
      title: tag(block, "title"),
      url: decodeEntities(link),
      publishedAt: date ? new Date(date).toISOString() : null,
      publisher: null,
      image: itemImage(block),
      _text:
        tag(block, "title") +
        " " +
        (tag(block, "summary") + tag(block, "content"))
          .replace(/<[^>]+>/g, "")
          .slice(0, 500),
    };
  });
}

function parseFeed(xml) {
  return /<feed[\s>]/.test(xml.slice(0, 1000)) ? parseAtom(xml) : parseRss(xml);
}

async function main() {
  const existing = existsSync(DATA_PATH)
    ? JSON.parse(readFileSync(DATA_PATH, "utf8"))
    : { updatedAt: null, items: [] };
  const known = new Set(existing.items.map((i) => i.id));
  const knownUrls = new Set(existing.items.map((i) => normalizeUrl(i.url)));
  const knownAfricaExpressIds = new Set(
    existing.items.map((i) => africaExpressProductId(i.url)).filter(Boolean)
  );
  // Issue #47: 恒久除外URL(要約時の手動再除外を繰り返さないための収集側ブロック)
  const excludedUrls = loadExcludedUrls();
  const added = [];

  for (const source of SOURCES) {
    let rawItems;
    try {
      if (source.fetchItems) {
        rawItems = await source.fetchItems((u) => knownUrls.has(normalizeUrl(u)));
      } else {
        const res = await fetch(source.url, {
          headers: { "user-agent": "cdg-watch/1.0 (personal news aggregator)" },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        rawItems = parseFeed(await res.text());
      }
    } catch (err) {
      console.error(`[skip] ${source.name}: ${err.message}`);
      continue;
    }
    for (const item of rawItems) {
      if (!item.url || !item.title) continue;
      if (source.filter && !source.filter.test(item._text)) continue;
      // ソース単位の鮮度ガード(Google News の日付誤りによる古記事混入対策)
      if (
        source.maxAgeDays &&
        item.publishedAt &&
        Date.now() - Date.parse(item.publishedAt) > source.maxAgeDays * 864e5
      )
        continue;
      delete item._text;
      const id = createHash("sha256")
        .update(item.title + (item.publisher ?? ""))
        .digest("hex")
        .slice(0, 16);
      if (known.has(id)) continue;
      known.add(id);
      // URLも判定に含める(出典名・タイトルに業者名が出ない直リンク項目対策)
      const resale = RESALE_RE.test(
        (item.publisher ?? "") + " " + item.title + " " + item.url
      );
      const tags = resale ? ["二次流通"] : autoTags(item.title);
      if (isCdgFreakGuidePage(item.url, item.title) && !tags.includes("参考ガイド"))
        tags.push("参考ガイド");
      added.push({
        id,
        ...item,
        feed: source.name,
        fetchedAt: new Date().toISOString(),
        summary: null, // 日次エージェントが日本語1〜2文で埋める
        tags,
      });
    }
  }

  // Google News の新着は本物の記事URLに差し替える(復元失敗時は中継URLのまま)
  for (const it of added.filter((i) => i.url.includes("news.google.com"))) {
    const real = await resolveGoogleNewsUrl(it.url);
    if (real) {
      it.url = real;
      if (RESALE_RE.test(real) && !it.tags.includes("二次流通"))
        it.tags.push("二次流通");
      if (isCdgFreakGuidePage(real, it.title) && !it.tags.includes("参考ガイド"))
        it.tags.push("参考ガイド");
    }
  }

  // 同じ記事が別の publisher 表記(例: "10 Magazine" / "10magazine.com")で
  // 別 id として二重登録されるのを防ぐ。URL解決後にURL単位で重複排除する
  // (id は title+publisher のハッシュのため、表記ゆれがあると別idになってしまう)。
  const deduped = [];
  for (const it of added) {
    if (SPAM_URL_RE.test(it.url)) continue;
    const normalized = normalizeUrl(it.url);
    // Issue #47: 恒久除外ログに載っているURLは収集しない。Google News経由の
    // 記事は中継URLで届き、この段階で本物のURLに差し替え済みのため、ここで
    // 判定する(SPAM_URL_RE と同じ位置)。
    if (excludedUrls.has(normalized)) {
      console.error(`[excluded] skip: ${it.title} (${it.url})`);
      continue;
    }
    if (knownUrls.has(normalized)) continue;
    const africaExpressId = africaExpressProductId(it.url);
    if (africaExpressId && knownAfricaExpressIds.has(africaExpressId)) {
      console.error(`[dup-product] skip: ${it.title} (既出商品ID: ${africaExpressId})`);
      continue;
    }
    // 焼き直し記事(同一媒体・同内容の新ID再発行)は既存項目+今回の採用分と
    // タイトル類似度で照合して除外する。URL解決後でないとホスト判定が
    // 中継URLになるため、この位置(Google News URL復元の後)で行う
    const rehashed = [...existing.items, ...deduped].find((prev) =>
      isRehashOf(it, prev)
    );
    if (rehashed) {
      console.error(`[rehash] skip: ${it.title} (既出: ${rehashed.url})`);
      continue;
    }
    knownUrls.add(normalized);
    if (africaExpressId) knownAfricaExpressIds.add(africaExpressId);
    deduped.push(it);
  }
  added.length = 0;
  added.push(...deduped);

  // フィードに画像が無かった新着はページの og:image で補完(最大40件)。
  // Google News の中継ページは og:image がロゴ画像のため対象外
  for (const it of added
    .filter((i) => !i.image && !i.url.includes("news.google.com"))
    .slice(0, 40)) {
    it.image = await fetchOgImage(it.url);
  }

  existing.items = trimItems(
    [...added, ...existing.items].sort((a, b) =>
      (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "")
    )
  );
  existing.updatedAt = new Date().toISOString();
  writeFileSync(DATA_PATH, JSON.stringify(existing, null, 2) + "\n");
  writeRss(existing.items);
  console.log(`added ${added.length} items (total ${existing.items.length})`);
}

// 上限超過時の切り詰め(Issue #41対応、2026-11-08)。
// 入力は publishedAt 降順ソート済みを前提とする。
// 要約済みの完成データ(summary があり "(要約取得不可)" でないもの)は
// 絶対に削除しない。削除対象は古い順の未要約(null)・取得不可プレース
// ホルダーのみで、削除した項目はすべてログに残す。未要約・取得不可を
// すべて削除しても上限を超える場合は、完成データを守るため上限超過の
// まま保持し、警告ログを出す(データ保持方針を上限より優先する)。
export function trimItems(sortedItems, max = MAX_ITEMS) {
  if (sortedItems.length <= max) return sortedItems;
  const isCompleted = (i) => !!i.summary && i.summary !== "(要約取得不可)";
  const kept = [...sortedItems];
  for (let idx = kept.length - 1; idx >= 0 && kept.length > max; idx--) {
    const it = kept[idx];
    if (isCompleted(it)) continue;
    console.error(
      `[trim] removed (未要約/取得不可): ${it.publishedAt ?? "?"} ${it.title} ${it.url}`
    );
    kept.splice(idx, 1);
  }
  if (kept.length > max) {
    console.error(
      `[trim] warning: ${kept.length} items exceed MAX_ITEMS=${max}, but all are summarized; keeping all (Issue #41 policy).`
    );
  }
  return kept;
}

// 自前のRSSフィードを生成(他ユーザーがFeedly等で購読できるようにする)
export function writeRss(items) {
  const SITE = "https://cdg-watch.github.io/";
  const xesc = (s) =>
    (s ?? "").replace(/[<>&"']/g, (c) =>
      ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[c])
    );
  const entries = items
    .filter((i) => !(i.tags ?? []).includes("二次流通"))
    .slice(0, 50)
    .map(
      (i) => `    <item>
      <title>${xesc(i.title)}</title>
      <link>${xesc(i.url)}</link>
      <guid isPermaLink="false">${i.id}</guid>
      ${i.publishedAt ? `<pubDate>${new Date(i.publishedAt).toUTCString()}</pubDate>` : ""}
      <source url="${SITE}">${xesc(i.publisher ?? i.feed)}</source>
      ${i.summary ? `<description>${xesc(i.summary)}</description>` : ""}
    </item>`
    )
    .join("\n");
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>CDG Watch — コムデギャルソン情報トラッカー</title>
    <link>${SITE}</link>
    <description>コムデギャルソン関連の最新情報を毎日自動収集(非公式ファンサイト)</description>
    <language>ja</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${entries}
  </channel>
</rss>
`;
  writeFileSync(new URL("../feed.xml", import.meta.url).pathname, rss);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
