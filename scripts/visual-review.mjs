import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
const cycle = process.argv[2] || "cycle2",
  base = process.env.BASE_URL || "http://127.0.0.1:5174";
await mkdir(`screenshots/${cycle}`, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const pages = [
  ["home", "/"],
  ["catalogue", "/projets/"],
  ["risksim", "/projets/risksim/"],
  ["financial", "/projets/financial-stress/"],
  ["dossier-jaune", "/projets/dossier-jaune/"],
  ["research", "/recherche/"],
  ["journey", "/parcours/"],
];
const results = [];
for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  const page = await browser.newPage({ viewport: { width, height: 1000 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  for (const [name, path] of pages) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.screenshot({
      path: `screenshots/${cycle}/${name}-${width}.png`,
      fullPage: true,
    });
    results.push({
      name,
      width,
      ...(await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }))),
      errors: [...errors],
    });
  }
  if (width === 390) {
    await page.locator("summary").click();
    await page.screenshot({ path: `screenshots/${cycle}/menu-390.png` });
  }
  await page.close();
}
await browser.close();
await writeFile(
  `screenshots/${cycle}/checks.json`,
  JSON.stringify(results, null, 2),
);
console.log(
  JSON.stringify(results.filter((r) => r.overflow || r.errors.length)),
);
console.log(`${results.length} captures`);
