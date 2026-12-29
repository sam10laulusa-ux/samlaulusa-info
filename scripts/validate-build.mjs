import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import assert from "node:assert/strict";
const walk = (dir) =>
  readdirSync(dir).flatMap((n) =>
    statSync(dir + "/" + n).isDirectory()
      ? walk(dir + "/" + n)
      : [dir + "/" + n],
  );
const pages = walk("dist").filter((p) => p.endsWith(".html"));
const descriptions = new Set();
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
let links = 0,
  images = 0;
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  assert.doesNotMatch(html, /gridiron/i, page);
  assert.doesNotMatch(
    html,
    /\b(?:manufactur\w*|production|suppliers?|order minimums?)\b/i,
    page,
  );
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${page}: single H1`);
  assert.match(html, /<link rel="canonical" href="https:\/\/samlaulusa.info/);
  const route = page.slice("dist".length, -"index.html".length);
  const canonical = "https://samlaulusa.info" + route;
  assert(html.includes(`<link rel="canonical" href="${canonical}"`), page);
  assert(html.includes(`<meta property="og:url" content="${canonical}"`), page);
  assert.equal(
    sitemap.includes(`<loc>${canonical}</loc>`),
    !html.includes('content="noindex"'),
    page,
  );
  const description = html.match(
    /<meta name="description" content="([^"]+)"/,
  )?.[1];
  assert(description, page);
  descriptions.add(description);
  assert.doesNotMatch(
    html,
    /<ol\b|Building businesses\.|Creative &amp; AI Solutions Builder|real-world challenges|[Ii]mplemented solution|[Vv]erified outcome|rather than|[Ii]t.s not .*?but |127\.0\.0\.1|localhost/,
    page,
  );
  assert.doesNotMatch(
    html,
    /Sina HQ|SinaHQ|Auxili|Orem, Utah|Expected Aug 2026|I manage HOA/,
  );
  for (const [, id] of html.matchAll(/aria-describedby="(summary-[^"]+)"/g)) {
    assert.equal(html.split(`id="${id}"`).length, 2, `${page}: unique ${id}`);
  }
  for (const [, path] of html.matchAll(/(?:src|href)="(\/[^"#]*)"/g)) {
    if (path === "/" || path.startsWith("/#")) continue;
    assert(
      existsSync("dist" + path) || existsSync("dist" + path + "/index.html"),
      `${page}: missing ${path}`,
    );
    links++;
  }
  for (const [, attrs] of html.matchAll(/<img\s([^>]+)>/g)) {
    assert.match(attrs, /alt="[^"]+"/);
    images++;
  }
}
for (const route of ["experience", "resume", "resume/print"]) {
  const html = readFileSync(`dist/${route}/index.html`, "utf8");
  assert.match(html, /May 2026 – present/, route);
  assert.match(html, /Dec 2025 – Oct 2026/, route);
  assert.doesNotMatch(html, /Past role · started|Aug 2025 – present/, route);
}
for (const route of ["business", "about"]) {
  const html = readFileSync(`dist/${route}/index.html`, "utf8");
  assert.match(html, /<main[\s\S]*?May 2026[\s\S]*?<\/main>/, route);
  if (route === "business") {
    assert.match(html, /<meta name="description" content="[^"]+May 2026/);
  }
}
for (const root of [
  "dist",
  "dist/ai-technology",
  "dist/about",
  "dist/resume",
  "dist/resume/print",
]) {
  const html = readFileSync(`${root}/index.html`, "utf8");
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
  for (const interest of [/electronics/i, /programming/i, /cybersecurity/i]) {
    assert.match(main, interest, root);
  }
}

const photos = readFileSync("dist/photography/index.html", "utf8");
assert.equal((photos.match(/class="photo-item"/g) || []).length, 19);
assert.equal((photos.match(/View photograph:/g) || []).length, 19);
assert(!existsSync("dist/sam-laulusa-resume.pdf"), "Old résumé not published");
assert(existsSync("dist/_redirects"));
assert(existsSync("dist/robots.txt"));
assert(existsSync("dist/sitemap.xml"));
console.log(
  `PASS: ${pages.length} prerendered pages, ${links} internal links/assets, ${images} image descriptions; all 19 photos preserved; stale claims absent.`,
);

const titleSet = new Set(
  pages.map(
    (p) => readFileSync(p, "utf8").match(/<title>([\s\S]*?)<\/title>/)?.[1],
  ),
);
assert.equal(
  titleSet.size,
  pages.length,
  "Page-specific titles must be generated",
);
assert.equal(
  descriptions.size,
  pages.length,
  "Each page needs its own description",
);
for (const root of [
  "dist",
  "dist/portfolio",
  "dist/ai-technology",
  "dist/about",
]) {
  assert.match(
    readFileSync(root + "/index.html", "utf8"),
    /href="\/ai-technology\/first-and-data"/,
  );
}
const footballDemo = readFileSync(
  "dist/ai-technology/first-and-data/index.html",
  "utf8",
);
assert.match(footballDemo, /<h1>First and Data/);
assert.match(footballDemo, /<meta property="og:title" content="First and Data/);
assert.match(footballDemo, /Fictional game/);
assert.doesNotMatch(sitemap, /gridiron/i);
const redirects = readFileSync("dist/_redirects", "utf8").split(/\r?\n/);
for (const oldPath of ["/ai-technology/gridiron", "/ai-technology/gridiron/"]) {
  assert(redirects.includes(`${oldPath} /ai-technology/first-and-data/ 301`));
}
assert.equal((footballDemo.match(/class="pass-target"/g) || []).length, 20);
assert.match(
  footballDemo.replaceAll("<!-- -->", ""),
  /13 of 20 passes for 179 yards/,
);
const home = readFileSync("dist/index.html", "utf8");
assert.match(home, /Founder and owner of/);
assert.match(home, /src="\/designs\/utah-mountain-rugby-kit\.webp"/);
assert.doesNotMatch(home, /mountain-view-bruins-rugby-kit/);
assert.match(home, /I design and supply uniforms for schools and clubs/);
const intro = home
  .match(/<div class="hero-intro">([\s\S]*?)<\/div>/)[1]
  .replace(/<svg[\s\S]*?<\/svg>/g, "")
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+([,.])/g, "$1")
  .trim()
  .split(/\s+/);
assert(intro.length <= 90, "Keep the opening pitch concise");
console.log(
  `PASS: ${intro.length} words in the introduction, distinct metadata for every page, First and Data demo and project links verified.`,
);
assert.match(
  readFileSync("dist/ai-technology/makaia-crm/index.html", "utf8"),
  /<meta property="og:title" content="Makaia CRM/,
);
