import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Automated accessibility check (WCAG 2.1 A and AA) on every page, at phone
// and desktop size. axe finds roughly a third of accessibility problems;
// it does not replace checking with a keyboard and a screen reader.

const pages = ['/', '/impressum', '/datenschutz'];
const sizes = [
  { name: 'mobile', width: 375, height: 667 },
  { name: 'desktop', width: 1440, height: 900 },
];

for (const size of sizes) {
  for (const path of pages) {
    test(`${path} has no detectable accessibility problems (${size.name})`, async ({ page }) => {
      await page.setViewportSize({ width: size.width, height: size.height });
      await page.goto(path);
      await page.waitForLoadState('networkidle');

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const summary = results.violations.map(
        (v) =>
          `${v.id} (${v.impact}): ${v.help} - ${v.nodes.length}x, e.g. ${v.nodes[0]?.target.join(' ')}`
      );
      expect(summary, summary.join('\n')).toEqual([]);
    });
  }
}
