import { expect, test } from '@playwright/test';

test('3D AI mascot chat assistant answers portfolio queries, keeps follow-up context, and navigates cleanly', async ({ page }) => {
  await page.goto('/');

  const launcher = page.getByRole('button', { name: 'Buka asisten chat portofolio' });
  await expect(launcher).toBeVisible();
  await expect(launcher).not.toContainText(/Tanya Asisten/i);

  const canvas = launcher.locator('canvas.mascot-3d-canvas');
  await expect(canvas).toBeVisible();

  // Verify the 3D canvas actually rendered non-empty pixels
  await expect
    .poll(() =>
      canvas.evaluate((el) => {
        if (!(el instanceof HTMLCanvasElement)) return 0;
        const ctx = el.getContext('2d');
        if (!ctx) return 0;
        const data = ctx.getImageData(0, 0, el.width, el.height).data;
        let alphaPixels = 0;
        for (let i = 3; i < data.length; i += 16) {
          if (data[i] > 0) alphaPixels += 1;
        }
        return alphaPixels;
      })
    )
    .toBeGreaterThan(50);

  await launcher.click();

  const panel = page.getByRole('region', { name: 'Percakapan dengan Asisten Rafli' });
  await expect(panel).toBeVisible();
  await expect(panel).not.toContainText(/lokal/i);

  // Quick-reply chip interaction
  await panel.getByRole('button', { name: 'Siapa Rafli Maulana?' }).click();
  await expect(panel).toContainText('Universitas Teknologi Yogyakarta');
  await expect(panel.getByRole('link', { name: 'Unduh CV (PDF)' })).toBeVisible();

  // Specific project inquiry
  const input = panel.getByRole('textbox', { name: 'Tulis pertanyaan untuk asisten portofolio' });
  await input.fill('Ceritakan proyek MindMeter');
  await panel.getByRole('button', { name: 'Kirim pertanyaan' }).click();

  await expect(panel).toContainText('87,73%');
  await expect(panel.locator('.chat-specimen-title')).toContainText('MindMeter');

  // Contextual follow-up without repeating the project name
  await input.fill('Pakai teknologi apa?');
  await panel.getByRole('button', { name: 'Kirim pertanyaan' }).click();
  await expect(panel).toContainText('Pada proyek MindMeter, Rafli memanfaatkan kombinasi');

  // Navigate to the project case study via inline action pill while keeping chat history
  await panel.getByRole('link', { name: 'Studi Kasus Lengkap' }).last().click();
  await expect(page).toHaveURL(/\/projects#mindmeter$/);
  await expect(panel).toContainText('Pada proyek MindMeter');

  // Reset conversation and close via Escape key with focus restored to launcher
  await panel.getByRole('button', { name: 'Reset percakapan' }).click();
  await expect(panel).not.toContainText('Pada proyek MindMeter');

  await input.focus();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(launcher).toBeFocused();
});

test('3D mascot walks along the bottom of the screen following the mouse cursor and opens panel in bounds', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/#about');

  const launcher = page.getByRole('button', { name: 'Buka asisten chat portofolio' });
  await expect(launcher).toBeVisible();

  const initialBox = await launcher.boundingBox();
  expect(initialBox).not.toBeNull();
  expect(initialBox!.x).toBeGreaterThan(1000);

  // Move mouse cursor to the left side of the screen and watch the 3D mascot walk there
  await page.mouse.move(160, 320);

  await expect
    .poll(async () => {
      const box = await launcher.boundingBox();
      return box ? box.x + box.width / 2 : 9999;
    }, { timeout: 6000 })
    .toBeLessThan(240);

  // Click the mascot at its new walked-to position on the left side
  await launcher.click();

  const panel = page.getByRole('region', { name: 'Percakapan dengan Asisten Rafli' });
  await expect(panel).toBeVisible();

  const panelBox = await panel.boundingBox();
  expect(panelBox).not.toBeNull();
  expect(panelBox!.x).toBeGreaterThanOrEqual(12);
  expect(panelBox!.x + panelBox!.width).toBeLessThanOrEqual(1280 - 12);
});
