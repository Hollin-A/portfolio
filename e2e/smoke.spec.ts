import { expect, test } from "@playwright/test";
import { profile } from "../src/data/profile";

const { hero, work, projects, writing, contact } = profile;
const projectsWithImage = projects.items.filter((p) => p.image);

test("page loads with the profile's content", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(profile.metadata.title);
  await expect(page.locator("h1")).toHaveText(hero.heading);
  for (const heading of [
    work.heading,
    projects.heading,
    writing.heading,
    contact.heading,
  ]) {
    await expect(
      page.getByRole("heading", { level: 2, name: heading }),
    ).toBeVisible();
  }
});

test("theme toggle switches theme and survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");

  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(
    page.getByRole("button", { name: "Switch to light theme" }),
  ).toBeVisible();

  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(
    page.getByRole("button", { name: "Switch to light theme" }),
  ).toBeVisible();
});

test("system dark scheme applies with no stored choice", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test.describe("project layout at 1280px", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("image sits left of its text, 240px wide, 16:9", async ({ page }) => {
    await page.goto("/");
    for (const project of projectsWithImage) {
      const item = page.locator("#projects li", {
        has: page.getByRole("heading", { name: project.name }),
      });
      const image = await item.locator("img").boundingBox();
      const text = await item.locator("div").first().boundingBox();
      if (!image || !text) throw new Error(`${project.name}: no box`);
      expect(image.x + image.width, project.name).toBeLessThanOrEqual(
        text.x + 1,
      );
      expect(image.width, project.name).toBeCloseTo(240, 0);
      expect(
        Math.abs(image.width / image.height / (16 / 9) - 1),
        project.name,
      ).toBeLessThanOrEqual(0.02);
    }
  });
});

test.describe("at 375px", () => {
  test.use({ viewport: { width: 375, height: 800 } });

  test("project image is above its text, full column width, 16:9", async ({
    page,
  }) => {
    await page.goto("/");
    for (const project of projectsWithImage) {
      const item = page.locator("#projects li", {
        has: page.getByRole("heading", { name: project.name }),
      });
      const image = await item.locator("img").boundingBox();
      const text = await item.locator("div").first().boundingBox();
      if (!image || !text) throw new Error(`${project.name}: no box`);
      expect(image.y + image.height, project.name).toBeLessThanOrEqual(
        text.y + 1,
      );
      expect(
        Math.abs(image.width - text.width),
        project.name,
      ).toBeLessThanOrEqual(1);
      expect(
        Math.abs(image.width / image.height / (16 / 9) - 1),
        project.name,
      ).toBeLessThanOrEqual(0.02);
    }
  });

  test("page has no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  });
});

test("links have hrefs and labels; images have alt text", async ({ page }) => {
  await page.goto("/");
  for (const project of projects.items) {
    const item = page.locator("#projects li", {
      has: page.getByRole("heading", { name: project.name }),
    });
    for (const link of project.links) {
      const anchor = item.getByRole("link", { name: link.label, exact: true });
      await expect(anchor).toBeVisible();
      await expect(anchor).toHaveAttribute("href", link.href);
    }
  }

  const images = page.locator("img");
  expect(await images.count()).toBeGreaterThanOrEqual(projectsWithImage.length);
  for (const alt of await images.evaluateAll((imgs) =>
    imgs.map((img) => img.getAttribute("alt")),
  )) {
    expect(alt?.trim()).toBeTruthy();
  }
});

test("robots.txt and sitemap.xml are served", async ({ request }) => {
  for (const path of ["/robots.txt", "/sitemap.xml"]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }
});

test("share image is a PNG", async ({ request }) => {
  const response = await request.get("/opengraph-image");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
});

test("page has share meta tags with an absolute og:image", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  const ogImage = page.locator('meta[property="og:image"]');
  await expect(ogImage).toHaveAttribute(
    "content",
    /^https:\/\/hollin\.dev\/.+/,
  );
});

test("icon is served", async ({ request }) => {
  const response = await request.get("/icon.svg");
  expect(response.status()).toBe(200);
});
