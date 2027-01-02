import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const catalogue = JSON.parse(readFileSync("apps/catalogue.json", "utf8"));
const pages = [
  { slug: "", fichier: "index.html", url: "https://mialai-ai.github.io/pwavre-rouge/" },
  ...catalogue.map((a) => ({
    slug: a.slug,
    fichier: `apps/${a.slug}/index.html`,
    url: `https://mialai-ai.github.io/pwavre-rouge/apps/${a.slug}/`,
  })),
];

test("SEO : titres et descriptions uniques, canonical, Open Graph, JSON-LD", () => {
  const titres = new Set();
  const descriptions = new Set();
  for (const page of pages) {
    const html = readFileSync(page.fichier, "utf8");
    const titre = html.match(/<title>(.*?)<\/title>/)?.[1];
    const desc = html.match(/<meta name="description" content="(.*?)">/)?.[1];
    assert.ok(titre && titre.length > 25, page.fichier);
    assert.ok(desc && desc.length >= 80 && desc.length <= 200, `${page.fichier} description ${desc?.length}`);
    assert.ok(!titres.has(titre), `titre en double ${titre}`);
    assert.ok(!descriptions.has(desc), "description en double");
    titres.add(titre); descriptions.add(desc);
    assert.ok(html.includes(`<link rel="canonical" href="${page.url}">`), page.fichier);
    assert.ok(html.includes('property="og:image"'), page.fichier);
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.equal(ld.url, page.url);
    if (page.slug) {
      assert.equal(ld["@type"], "WebApplication");
      assert.equal(ld.offers.price, "0");
    }
    // Contenu descriptif statique et liens internes réels, sans JavaScript.
    assert.ok(html.includes("contenu descriptif"), page.fichier);
    for (const autre of catalogue) {
      if (autre.slug === page.slug) continue;
      assert.ok(html.includes(`apps/${autre.slug}/`) || html.includes(`../${autre.slug}/`),
        `${page.fichier} ne lie pas ${autre.slug}`);
    }
  }
});

test("SEO : sitemap et robots", () => {
  const sitemap = readFileSync("sitemap.xml", "utf8");
  for (const page of pages) assert.ok(sitemap.includes(`<loc>${page.url}</loc>`), page.url);
  const robots = readFileSync("robots.txt", "utf8");
  assert.ok(robots.includes("Allow: /"));
  assert.ok(!/Disallow:\s*\/(js|css|shared|apps)/.test(robots));
  assert.ok(robots.includes("Sitemap: https://mialai-ai.github.io/pwavre-rouge/sitemap.xml"));
});

test("Histoires hors catalogue et hors référencement, code conservé", () => {
  assert.ok(!catalogue.some((a) => a.slug === "histoires"));
  assert.ok(!readFileSync("sitemap.xml", "utf8").includes("histoires"));
  assert.ok(!readFileSync("index.html", "utf8").includes("apps/histoires/"));
  const page = readFileSync("apps/histoires/index.html", "utf8");
  assert.ok(page.includes('<meta name="robots" content="noindex, nofollow">'));
  assert.ok(!page.includes("canonical") && !page.includes("og:"));
  // Le code reste là et fonctionnel en accès direct.
  assert.ok(readFileSync("apps/histoires/logique-histoire.js", "utf8").includes("analyserHistoire"));
});
