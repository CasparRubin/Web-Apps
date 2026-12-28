/**
 * Tells IndexNow search engines (Bing and others) which pages changed.
 * Run it after a deployment is live: it reads the live sitemap and submits the
 * pages changed in the last days (default 2), for example
 * `bun run indexnow 7`. Free, and without an account.
 */
const HOST = "helvety.com";
// Public by design: the file /<key>.txt on the site proves who may submit.
const KEY = "45b65817fb1670804cdb6639de676c29";
const DAY_MS = 24 * 60 * 60 * 1000;

const days = Number(process.argv[2] ?? 2);
if (!(days > 0)) throw new Error("The number of days must be above 0.");

const sitemap = await fetch(`https://${HOST}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`Sitemap: HTTP ${sitemap.status}`);

const since = Date.now() - days * DAY_MS;
const urlList = [...(await sitemap.text()).matchAll(/<url>(.*?)<\/url>/gs)]
  .map(([, entry]) => ({
    url: entry.match(/<loc>(.*?)<\/loc>/)?.[1],
    changed: Date.parse(entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? ""),
  }))
  .filter(({ url, changed }) => url && changed >= since)
  .map(({ url }) => url);

if (urlList.length === 0) {
  console.log(`No page changed in the last ${days} days.`);
} else {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, urlList }),
  });
  if (!response.ok) {
    throw new Error(
      `IndexNow: HTTP ${response.status} ${await response.text()}`
    );
  }
  console.log(`IndexNow: HTTP ${response.status}, submitted:`);
  console.log(urlList.join("\n"));
}
