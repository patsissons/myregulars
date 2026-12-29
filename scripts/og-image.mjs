// Renders scripts/og-image.html to public/og.png (1200x630).
// src/app/layout.tsx points og:image / twitter:image at it.
import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";

const source = new URL("./og-image.html", import.meta.url);
const output = fileURLToPath(new URL("../public/og.png", import.meta.url));

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.goto(source.href, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: output, type: "png" });
  console.log(`wrote ${output}`);
} finally {
  await browser.close();
}
