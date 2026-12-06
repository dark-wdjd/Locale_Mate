// Notify IndexNow (Bing, and through it DuckDuckGo, Yandex, Seznam and others)
// that pages on www.meetchengdu.com were added or changed.
//
//   node scripts/indexnow.mjs https://www.meetchengdu.com/blog/new-article [more URLs]
//   node scripts/indexnow.mjs --all        # every URL in the live sitemap
//
// The key is public by design: IndexNow checks that
// https://www.meetchengdu.com/<key>.txt contains it (client/public/<key>.txt).

const HOST = "www.meetchengdu.com";
const KEY = "2f00b40fbf4351c656a4e7721c674fbe";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

async function sitemapUrls() {
  const response = await fetch(`https://${HOST}/sitemap.xml`);
  if (!response.ok) throw new Error(`sitemap.xml returned ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
}

const args = process.argv.slice(2);
const urls = args.includes("--all") ? await sitemapUrls() : args;
if (!urls.length) {
  console.error("Usage: node scripts/indexnow.mjs <url> [url…] | --all");
  process.exit(1);
}
const foreign = urls.filter(url => new URL(url).host !== HOST);
if (foreign.length) {
  console.error(`Only ${HOST} URLs can be submitted with this key:\n${foreign.join("\n")}`);
  process.exit(1);
}

const keyCheck = await fetch(KEY_LOCATION);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`Key file not live yet at ${KEY_LOCATION}; deploy first.`);
  process.exit(1);
}

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});
// 200 = received, 202 = received, key validation pending. Anything else is an error.
console.log(`IndexNow: HTTP ${response.status} for ${urls.length} URL(s)`);
if (response.status !== 200 && response.status !== 202) {
  console.error(await response.text());
  process.exit(1);
}
