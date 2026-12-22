import { test } from "@playwright/test";

const sizes = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "phone", width: 375, height: 800 },
] as const;
const themes = ["light", "dark"] as const;

for (const size of sizes) {
  for (const theme of themes) {
    test(`${size.name}-${theme}`, async ({ page }) => {
      await page.setViewportSize({ width: size.width, height: size.height });
      await page.emulateMedia({ colorScheme: theme });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      await page.locator("img").evaluateAll((imgs) => {
        for (const img of imgs as HTMLImageElement[]) {
          img.loading = "eager";
        }
      });
      await page.waitForLoadState("networkidle");
      await page.screenshot({
        path: `screenshots/${size.name}-${theme}.png`,
        fullPage: true,
      });
    });
  }
}
