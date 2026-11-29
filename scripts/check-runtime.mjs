import { chromium } from "@playwright/test";
import { allRoutes } from "../dist-ssr/entry-server.js";
import { writeFile } from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
const errors = [],
  failures = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
for (const path of allRoutes) {
  const r = await page.goto("http://127.0.0.1:4173" + path);
  if (!r.ok()) failures.push({ path, status: r.status() });
  await page.locator("h1").waitFor();
}
await page.goto("http://127.0.0.1:4173/404.html");
if (
  !(await page
    .getByRole("heading", { name: "Cette page manque à l’appel." })
    .count())
)
  failures.push({ page: "404" });
await writeFile(
  "docs/refonte/runtime.json",
  JSON.stringify({ routes: allRoutes.length, errors, failures }, null, 2),
);
await browser.close();
console.log({ routes: allRoutes.length, errors, failures });
if (errors.length || failures.length) process.exitCode = 1;
