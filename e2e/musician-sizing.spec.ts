import { test, expect } from '@playwright/test';

// Musician photos fill a fixed 128x176 frame (Tailwind w-32 h-44) via
// next/image `fill`; the grid is 2 columns on mobile and 4 from `sm` (640px).
const FRAME = { width: 128, height: 176 };

test.describe('Musician Section Photo Sizing', () => {
  const breakpoints = [
    { name: 'mobile', width: 375, height: 667, columns: 2 },
    { name: 'tablet', width: 768, height: 1024, columns: 4 },
    { name: 'desktop', width: 1440, height: 900, columns: 4 },
  ];

  for (const bp of breakpoints) {
    test(`musicians section renders sharply at ${bp.name} (${bp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: bp.width, height: bp.height });
      await page.goto('/#bandvorstellung');

      const musikerHeading = page.locator('h3:has-text("Die Musiker")');
      await expect(musikerHeading).toBeVisible();

      // All 4 musician images are present
      const images = page.locator('#bandvorstellung img[alt*="von Alegría"]');
      await expect(images).toHaveCount(4);

      for (let i = 0; i < 4; i++) {
        const img = images.nth(i);
        await img.scrollIntoViewIfNeeded();

        // Image actually loaded (lazy images included)
        await expect
          .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
          .toBe(true);

        // Rendered at the frame size
        const box = await img.boundingBox();
        expect(box, `image ${i} has no layout box`).not.toBeNull();
        expect(Math.round(box!.width)).toBe(FRAME.width);
        expect(Math.round(box!.height)).toBe(FRAME.height);
      }

      // Screenshot of the section for visual verification
      const section = musikerHeading.locator('..');
      await section.screenshot({ path: `./e2e/screenshots/musiker-${bp.name}.png` });
    });

    test(`musician grid has ${bp.columns} columns at ${bp.name} (${bp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: bp.width, height: bp.height });
      await page.goto('/#bandvorstellung');

      const grid = page.locator('h3:has-text("Die Musiker")').locator('..').locator('> div:last-child');
      const { display, columns } = await grid.evaluate((el) => {
        const style = window.getComputedStyle(el);
        return {
          display: style.display,
          columns: style.gridTemplateColumns.split(' ').filter(Boolean).length,
        };
      });
      expect(display).toBe('grid');
      expect(columns).toBe(bp.columns);
    });
  }
});
