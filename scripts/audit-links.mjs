import { catalogue } from "../dist-ssr/entry-server.js";
import { writeFile } from "node:fs/promises";
const urls = [
    ...new Set(
      catalogue.flatMap((p) => p.sources.map((s) => s.href).filter(Boolean)),
    ),
  ],
  results = [];
for (let i = 0; i < urls.length; i += 5)
  await Promise.all(
    urls.slice(i, i + 5).map(async (url) => {
      try {
        const r = await fetch(url, {
          signal: AbortSignal.timeout(15000),
          headers: { "User-Agent": "Portfolio-link-audit" },
        });
        results.push({ url, status: r.status, ok: r.ok });
        await r.body?.cancel();
      } catch (e) {
        results.push({ url, error: String(e), ok: false });
      }
    }),
  );
await writeFile(
  "docs/refonte/external-links.json",
  JSON.stringify(results, null, 2),
);
console.log(
  JSON.stringify({
    total: results.length,
    passed: results.filter((r) => r.ok).length,
    failed: results.filter((r) => !r.ok),
  }),
);
