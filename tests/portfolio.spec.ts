import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("catalogue search, accents, combined filters and reset", async ({
  page,
}) => {
  await page.goto("/projets/");
  const rows = page.locator(".project-row");
  const count = await rows.count();
  expect(count).toBeGreaterThan(30);
  await page.getByRole("searchbox").fill("clarte");
  await expect(rows).toHaveCount(1);
  await expect(rows).toContainText("Clarté");
  await page.getByRole("button", { name: "Réinitialiser" }).click();
  await page.getByLabel("Domaine", { exact: true }).selectOption("science");
  await page.getByLabel("Nature", { exact: true }).selectOption("academic");
  expect(await rows.count()).toBeGreaterThan(1);
  await page.getByLabel("État", { exact: true }).selectOption("delivered");
  await expect(
    page.getByText("Aucun projet pour cette recherche."),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Voir tous les projets", exact: true })
    .click();
  await expect(rows).toHaveCount(count);
});
test("language switch preserves case study", async ({ page }) => {
  await page.goto("/projets/risksim/");
  await page.getByRole("link", { name: "Read in English" }).click();
  await expect(page).toHaveURL("/en/projects/risksim/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#context")).toContainText("Daniel Awaga");
  await page.getByRole("link", { name: "Lire en français" }).click();
  await expect(page).toHaveURL("/projets/risksim/");
});
test("mobile menu is keyboard accessible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".menu")).toHaveAttribute("open", "");
  await page
    .locator(".menu")
    .getByRole("link", { name: "Compétences" })
    .click();
  await expect(page.locator("h1")).toContainText("capacités");
});
test("all main navigation and case pages have no runtime errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of [
    "/",
    "/en/",
    "/projets/",
    "/en/projects/",
    "/recherche/",
    "/parcours/",
    "/competences/",
    "/distinctions/",
    "/cv/",
    "/contact/",
    "/projets/pediappend/",
    "/en/projects/name-that-llm/",
  ]) {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});
test("educational controls change the soliton and remain labelled", async ({
  page,
}) => {
  await page.goto("/recherche/");
  const wave = page.locator(".science-demo polyline");
  const before = await wave.getAttribute("points");
  await page.getByRole("slider").first().fill("2");
  expect(await wave.getAttribute("points")).not.toEqual(before);
  await expect(page.locator(".science-demo")).toContainText(
    "Démonstration pédagogique",
  );
});
test("PDF and DOCX downloads are real files", async ({ request }) => {
  for (const [path, signature] of [
    ["/CV_Rudolf_HOUNLETE.pdf", "%PDF"],
    ["/CV_Rudolf_HOUNLETE.docx", "PK"],
  ]) {
    const response = await request.get(path);
    expect(response.ok()).toBeTruthy();
    expect(
      (await response.body()).subarray(0, signature.length).toString(),
    ).toBe(signature);
  }
});
test("no JavaScript: catalogue, navigation, studies still usable", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4173/projets/");
  expect(await page.locator(".project-row").count()).toBeGreaterThan(30);
  await page.getByRole("link", { name: "RiskSim" }).first().click();
  await expect(page.locator("#results")).toContainText("application Windows");
  await context.close();
});
test("legacy hash project links redirect", async ({ page }) => {
  await page.goto("/#projet/01");
  await expect(page).toHaveURL("/projets/pediappend/");
});
for (const width of [320, 390, 768, 1024, 1440, 1920])
  test(`responsive ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "/",
      "/projets/",
      "/recherche/",
      "/parcours/",
      "/projets/risksim/",
      "/en/projects/horizon-planner/",
      "/contact/",
    ]) {
      await page.goto(path);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path,
      ).toBeTruthy();
    }
  });
for (const path of [
  "/",
  "/projets/",
  "/recherche/",
  "/parcours/",
  "/projets/risksim/",
  "/projets/pediappend/",
  "/en/projects/financial-stress/",
  "/competences/",
  "/distinctions/",
  "/cv/",
  "/contact/",
])
  test(`axe AA ${path}`, async ({ page }) => {
    await page.goto(path);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  });
test("reduced motion and 200 percent text remain usable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/projets/");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  await expect(page.getByRole("searchbox")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
});
