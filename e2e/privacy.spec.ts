import { test, expect } from '@playwright/test';

// Without consent no request may reach another server (German privacy law:
// DSGVO / TDDDG). The only outside content is a YouTube video, and it loads
// only after the visitor clicks play. See the Datenschutz page, section 3.

test.describe('Privacy', () => {
  test('no outside requests, cookies or storage before any click', async ({ page, context, baseURL }) => {
    const ownHost = new URL(baseURL!).host;
    const outside: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (url.protocol.startsWith('http') && url.host !== ownHost) outside.push(url.host);
    });

    await page.goto('/');
    // Scroll through the page so lazy images and sections load too
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
    });
    await page.waitForLoadState('networkidle');

    expect(outside, `requests to other servers: ${outside.join(', ')}`).toEqual([]);
    expect(await context.cookies()).toEqual([]);
    const storage = await page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)]);
    // `next dev` keeps a debug channel in sessionStorage; the built site stores nothing
    expect(storage.filter((key) => !key.startsWith('__next_debug'))).toEqual([]);
  });

  test('video thumbnails come from this site', async ({ page }) => {
    await page.goto('/#videos');
    const thumbnails = page.locator('#videos button img');
    await expect(thumbnails).toHaveCount(2);
    for (const src of await thumbnails.evaluateAll((imgs) => imgs.map((img) => img.getAttribute('src')))) {
      expect(src).toMatch(/^\/images\/video_thumbnails\//);
    }
  });

  test('the video loads from youtube-nocookie.com only after a click', async ({ page }) => {
    await page.goto('/#videos');
    await expect(page.locator('#videos iframe')).toHaveCount(0);

    // Block the actual video so the test does not contact YouTube
    await page.route('https://www.youtube-nocookie.com/**', (route) => route.abort());
    await page.locator('#videos button').first().click();

    const frame = page.locator('#videos iframe');
    await expect(frame).toHaveCount(1);
    await expect(frame).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\//);
  });

  test('the videos section says that playing a video contacts YouTube', async ({ page }) => {
    await page.goto('/#videos');
    const section = page.locator('#videos');
    await expect(section).toContainText('Daten an YouTube (Google) übertragen');
    await expect(section.getByRole('link', { name: 'Mehr dazu in der Datenschutzerklärung' })).toHaveAttribute(
      'href',
      '/datenschutz'
    );
  });
});
