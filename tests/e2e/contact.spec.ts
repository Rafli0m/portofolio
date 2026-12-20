import { request as sendHttp } from 'node:http';
import { expect, test } from '@playwright/test';

const sample = {
  name: 'Nama Pengujian',
  email: 'pengujian@example.test',
  subject: 'Kolaborasi portofolio',
  message: 'Ini hanya pesan pengujian untuk server lokal.',
};

test('contact delivers valid JSON through the local SMTP fixture', async ({ request }) => {
  const response = await request.post('/api/contact', { data: sample });
  expect(response.status()).toBe(201);
  expect(response.headers()['cache-control']).toBe('no-store');
  expect(await response.json()).toMatchObject({
    message: 'Pesan terkirim. Rafli akan membalas secepatnya.',
    mode: 'smtp',
    analysis: { category: 'collaboration' },
  });
});

test('contact classification treats abbreviations as words', async ({ request }) => {
  const response = await request.post('/api/contact', {
    data: { ...sample, subject: '', message: 'Perlu bantuan untuk halaman HTML dan CSS.' },
  });
  expect(response.status()).toBe(201);
  expect(await response.json()).toMatchObject({ analysis: { technologies: ['frontend'] } });
});

test('contact distinguishes invalid input, oversized bodies, and cross-site submissions', async ({ request }) => {
  const malformed = await request.post('/api/contact', {
    headers: { 'Content-Type': 'application/json' },
    data: '{',
  });
  expect(malformed.status()).toBe(400);

  const invalid = await request.post('/api/contact', { data: { ...sample, email: 'invalid' } });
  expect(invalid.status()).toBe(422);
  expect(await invalid.json()).toMatchObject({ errors: { email: 'Format alamat email tidak valid.' } });

  const largeBody = await request.post('/api/contact', { data: { ...sample, message: 'x'.repeat(50 * 1024) } });
  expect(largeBody.status()).toBe(413);

  const crossSite = await request.post('/api/contact', {
    data: sample,
    headers: { 'Sec-Fetch-Site': 'cross-site' },
  });
  expect(crossSite.status()).toBe(403);
});

test('contact caps streamed bytes even without Content-Length', async ({ baseURL }) => {
  if (!baseURL) throw new Error('Test server URL is unavailable.');
  const status = await new Promise<number | undefined>((resolve, reject) => {
    const request = sendHttp(new URL('/api/contact', baseURL), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Transfer-Encoding': 'chunked' },
    }, (response) => {
      response.resume();
      response.once('end', () => resolve(response.statusCode));
    });
    request.once('error', reject);
    request.write('{"message":"');
    request.write('x'.repeat(30 * 1024));
    request.end('x'.repeat(30 * 1024) + '"}');
  });
  expect(status).toBe(413);
});

test('contact limits repeated delivery for the same trusted client address', async ({ request }) => {
  const headers = { 'x-portfolio-test-client-ip': '2001:db8::1' };
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await request.post('/api/contact', { data: sample, headers });
    expect(response.status()).toBe(201);
  }
  const limited = await request.post('/api/contact', { data: sample, headers });
  expect(limited.status()).toBe(429);
  expect(Number(limited.headers()['retry-after'])).toBeGreaterThan(0);
});

test('enhanced form reports validation and keeps the message available for correction', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(AbortSignal, 'timeout', { configurable: true, value: undefined });
  });
  await page.goto('/#contact');
  await page.getByLabel('Nama', { exact: true }).fill('   ');
  await page.getByLabel('Alamat email').fill(sample.email);
  await page.getByLabel('Pesan', { exact: true }).fill(sample.message);
  await page.getByRole('button', { name: 'Kirim pesan' }).click();

  const name = page.getByLabel('Nama', { exact: true });
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(name).toHaveAccessibleDescription('Nama wajib diisi.');
  await expect(page.getByLabel('Pesan', { exact: true })).toHaveValue(sample.message);

  await name.fill(sample.name);
  await page.getByRole('button', { name: 'Kirim pesan' }).click();
  await expect(page.locator('#form-status')).toContainText('Pesan terkirim.');
  await expect(page.getByLabel('Pesan', { exact: true })).toHaveValue('');
});

test.describe('native form', () => {
  test.use({ javaScriptEnabled: false });

  test('submits using POST and keeps personal data out of the URL', async ({ page }) => {
    await page.goto('/#contact');
    await page.getByLabel('Nama', { exact: true }).fill(sample.name);
    await page.getByLabel('Alamat email').fill(sample.email);
    await page.getByLabel('Pesan', { exact: true }).fill(sample.message);
    const submitted = page.waitForRequest((request) => request.url().endsWith('/api/contact'));
    await page.getByRole('button', { name: 'Kirim pesan' }).click();
    expect((await submitted).method()).toBe('POST');
    await expect(page).toHaveURL(/\/api\/contact$/);
    await expect(page.getByRole('heading', { name: 'Status pesan' })).toBeVisible();
    await expect(page.getByText('Pesan terkirim.', { exact: false })).toBeVisible();
  });
});
