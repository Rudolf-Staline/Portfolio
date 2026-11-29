import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { join } from "node:path";
import {
  allRoutes,
  getMetadata,
  alternatePath,
  catalogue,
} from "../dist-ssr/entry-server.js";
const origin = "https://rudolf-hounlete-portfolio.vercel.app",
  broken = new Set();
assert.equal(new Set(allRoutes).size, allRoutes.length, "unique routes");
assert.equal(
  new Set(catalogue.map((p) => p.id)).size,
  catalogue.length,
  "unique project identifiers",
);
for (const p of catalogue) {
  assert(p.sources.length, `${p.id}: source required`);
  for (const lang of ["fr", "en"]) {
    for (const field of ["title", "summary", "method", "result"])
      assert(p[lang][field]?.length > 5, `${p.id}/${lang}: ${field}`);
    assert(p[lang].note, `${p.id}/${lang}: limitations`);
    assert(p.role[lang], `${p.id}/${lang}: attribution`);
  }
  assert.deepEqual(
    p.fr.stack.length,
    p.en.stack.length,
    "matching technologies",
  );
}
for (const route of allRoutes) {
  const m = getMetadata(route),
    html = await readFile(join("dist", route, "index.html"), "utf8");
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${route}: one h1`);
  assert(html.includes(`<html lang="${m.locale}">`), `${route}: language`);
  assert(
    html.includes(`rel="canonical" href="${origin}${route}"`),
    `${route}: canonical`,
  );
  assert(
    html.includes(
      `hreflang="en" href="${origin}${alternatePath(route, "en")}"`,
    ),
    `${route}: English alternate`,
  );
  assert(!html.includes("<!--app-html-->"));
  assert(!html.includes("/projects/generated/"));
  assert(!html.includes("rudolf43.chatgpt.site"));
  if (m.section === "projects")
    assert.equal(
      (html.match(/class="project-row"/g) || []).length,
      catalogue.length,
      "all projects available without JavaScript",
    );
  for (const match of html.matchAll(/(?:src|href)="(\/[^"#]*)"/g)) {
    const path = match[1].split("#")[0];
    try {
      await access(join("dist", path, path.endsWith("/") ? "index.html" : ""));
    } catch {
      broken.add(`${route} → ${path}`);
    }
  }
}
assert.equal(broken.size, 0, [...broken].join("\n"));
const sitemap = await readFile("dist/sitemap.xml", "utf8");
assert.equal((sitemap.match(/<loc>/g) || []).length, allRoutes.length);
assert(
  (await readFile("dist/404.html", "utf8")).includes(
    'name="robots" content="noindex"',
  ),
);
assert(
  (await readFile("dist/CV_Rudolf_HOUNLETE.pdf"))
    .subarray(0, 4)
    .equals(Buffer.from("%PDF")),
);
console.log(
  `Verified ${allRoutes.length} static bilingual pages; ${catalogue.length} projects; sources, limitations, language pairs, local links, sitemap, 404 and PDF signature.`,
);
