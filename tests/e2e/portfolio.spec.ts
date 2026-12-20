import { expect, test } from '@playwright/test';
import { CERTIFICATES, SITE_CONFIG } from '../../src/data/portfolio';
import { PROJECTS } from '../../src/data/projects';

test('section links preserve history and the project index keeps its fragment', async ({ page }) => {
  await page.goto('/');
  const navigation = page.getByRole('navigation', { name: 'Navigasi utama' });
  await navigation.getByRole('link', { name: 'Proyek', exact: true }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(navigation.getByRole('link', { name: 'Proyek', exact: true })).toHaveAttribute('aria-current', 'location');
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);

  await page.goto('/projects');
  await page.getByRole('navigation', { name: 'Indeks proyek' })
    .getByRole('link', { name: /MindMeter/ }).click();
  await expect(page).toHaveURL(/\/projects#mindmeter$/);
  await expect(page.locator('#mindmeter')).toBeFocused();
});

test('project filtering, search, and the keyboard-operated detail dialog work', async ({ page }) => {
  await page.goto('/#projects');
  const projects = page.locator('#projects');
  const filter = projects.getByRole('button', { name: /Data & ML/ });
  await filter.click();
  await expect(filter).toHaveAttribute('aria-pressed', 'true');
  await expect(projects.locator('.wheel-card')).toHaveCount(PROJECTS.filter((project) => project.category === 'ml').length);

  const search = projects.getByRole('textbox', { name: 'Cari proyek portofolio' });
  await search.fill('tidak ditemukan');
  await expect(projects.getByRole('status')).toContainText('Tidak ada proyek');
  await search.fill('MindMeter');
  await expect(projects.locator('.wheel-card')).toHaveCount(1);
  const opener = projects.getByRole('button', { name: 'Lihat Detail' });
  await opener.focus();
  await page.keyboard.press('Enter');

  const dialog = page.getByRole('dialog', { name: 'MindMeter' });
  const close = dialog.getByRole('button', { name: 'Tutup detail proyek' });
  await expect(close).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('tab', { name: 'Ringkasan' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByRole('tab', { name: 'Sorotan Teknis' })).toBeFocused();
  await expect(dialog.getByRole('tabpanel', { name: 'Sorotan Teknis' })).toBeVisible();
  await page.keyboard.press('End');
  await expect(dialog.getByRole('tab', { name: 'Teknologi' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test('the expanded catalogue presents Aldera Tech and handles the private projects', async ({ page }) => {
  await page.goto('/#projects');
  const gallery = page.locator('#projects');
  const chooser = gallery.getByRole('combobox', { name: 'Pilih proyek' });
  await expect(chooser.locator('option')).toHaveCount(PROJECTS.length);
  await expect(chooser.locator('option[value="umkm-success"], option[value="smartmbg"], option[value="bus-booking"], option[value="clustering"]')).toHaveCount(0);
  await expect(gallery.locator('.wheel-card')).toHaveCount(5);
  await expect(gallery.getByRole('heading', { name: 'Aldera Tech' })).toBeVisible();
  const cover = gallery.locator('.wheel-card.is-front img');
  await expect(cover).toHaveAttribute('alt', 'Beranda situs publik Aldera Tech');
  await expect.poll(() => cover.evaluate((image) => image instanceof HTMLImageElement ? image.naturalWidth : 0)).toBeGreaterThan(0);
  await expect(gallery.getByRole('link', { name: 'Lihat Situs' })).toHaveAttribute('href', 'https://aldera.tech/');
  await expect(gallery.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/AlderaTech/aldera-tech');

  await chooser.selectOption('guardian-lab');
  await expect(gallery.getByRole('heading', { name: 'Guardian Lab' })).toBeVisible();
  await expect(gallery.getByText('Repositori privat', { exact: true })).toBeVisible();
  await expect(gallery.getByRole('link', { name: 'GitHub', exact: true })).toHaveCount(0);

  await chooser.selectOption('vector');
  await expect(gallery.getByRole('link', { name: 'Model Publik' })).toHaveAttribute('href', 'https://github.com/Rafli0m/vector-AI');

  await page.goto('/projects#guardian-lab');
  await expect(page.locator('article.project-detail-card')).toHaveCount(PROJECTS.length);
  await expect(page.locator('#guardian-lab').getByText('Repositori privat', { exact: true })).toBeVisible();
  await expect(page.locator('#umkm-success, #smartmbg, #bus-booking, #clustering')).toHaveCount(0);
  await expect(page.locator('#aldera-tech img')).toHaveAttribute('alt', 'Beranda situs publik Aldera Tech');
  await expect(page.locator('#mindmeter img')).toHaveAttribute('alt', /grafik probabilitas tiga kelas stres/);
});

test('project navigation stays in place as dossier content changes', async ({ page }) => {
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#projects');
    await page.mouse.move(0, 0);
    await page.evaluate(() => document.fonts.ready);

    const navigation = page.getByRole('group', { name: 'Navigasi proyek pilihan' });
    const chooser = navigation.getByRole('combobox', { name: 'Pilih proyek' });
    const next = navigation.getByRole('button', { name: 'Proyek berikutnya' });
    const getPositions = () => navigation.evaluate((element) =>
      Array.from(element.querySelectorAll('.stage-nav-btn, .wheel-dial-select'), (control) => {
        const rect = control.getBoundingClientRect();
        return { x: rect.left, y: rect.top + window.scrollY };
      })
    );

    const positions = await getPositions();
    for (const project of PROJECTS) {
      await chooser.selectOption(project.id);
      await expect(page.locator('.wheel-dossier-title')).toHaveText(project.title);
      expect(await getPositions()).toEqual(positions);
    }

    await next.scrollIntoViewIfNeeded();
    const bounds = await next.boundingBox();
    if (!bounds) throw new Error('Project navigation is unavailable.');
    const point = { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
    for (const project of PROJECTS) {
      await page.mouse.click(point.x, point.y);
      await expect(chooser).toHaveValue(project.id);
    }
  }
});

test('certificate dialog keeps focus inside and restores the trigger', async ({ page }) => {
  await page.goto('/#certificates');
  const gallery = page.locator('#certificates');
  await gallery.getByRole('button', { name: /Data & Python/ }).click();
  await expect(gallery.locator('.cert-slide-card')).toHaveCount(3);
  const opener = gallery.getByRole('button', { name: 'Lihat Sertifikat', exact: true });
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('button', { name: 'Tutup pratinjau sertifikat' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('link', { name: 'Verifikasi di Dicoding' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test('home opens the intro automatically and lets visitors skip or replay it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const trigger = page.getByRole('button', { name: 'Putar Intro' });
  const intro = page.getByRole('dialog', { name: 'RAFLI MAULANA' });
  const skip = intro.getByRole('button', { name: 'Lewati Intro' });
  await expect(skip).toBeFocused();
  await skip.click();
  await expect(intro).toHaveCount(0);

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(intro).toBeVisible();
  await expect(intro).toHaveCount(0);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await trigger.click();
  await expect(intro.getByRole('button', { name: 'Tutup Intro' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(intro).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('the loading screen covers the homepage before JavaScript hydrates', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  let releaseScripts!: () => void;
  const scriptsReady = new Promise<void>((resolve) => { releaseScripts = resolve; });
  await page.route('**/_next/static/**/*.js', async (route) => {
    await scriptsReady;
    await route.continue();
  });

  const loadingScreen = page.locator('.intro-modal .ds-preloader');
  const homepage = page.locator('.editorial-page');
  try {
    await page.goto('/', { waitUntil: 'commit' });
    await expect(loadingScreen).toBeVisible();
    await expect(homepage).toBeHidden();
    await expect(page.locator('.intro-modal')).not.toHaveAttribute('open', '');
  } finally {
    releaseScripts();
  }

  await expect(page.getByRole('button', { name: 'Lewati Intro' })).toBeFocused();
  await expect(loadingScreen).toHaveCount(0);
  await expect(homepage).toBeVisible();
});

test('the entry intro closes automatically with reduced motion', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const intro = page.getByRole('dialog', { name: 'RAFLI MAULANA' });
  await expect(intro).toBeVisible();
  await expect(intro).toHaveCount(0);
});

test('a direct link to a section opens at the section without an intro', async ({ page }) => {
  await page.goto('/#contact');
  await expect(page.locator('#contact')).toBeInViewport();
  await page.getByLabel('Nama', { exact: true }).fill('Uji tautan langsung');
  await expect(page.getByRole('dialog', { name: 'RAFLI MAULANA' })).toHaveCount(0);
});

test('section dividers follow scrolling and motion respects visitor preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('.intro-modal')).toHaveCount(0);
  await page.evaluate(() => document.fonts.ready);

  const line = page.locator('#about .section-strip-line');
  const lineY = await line.evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
  const getProgress = () => line.evaluate((element) => Number(element.style.getPropertyValue('--section-progress')));
  const scrollToLineOffset = (offset: number) => page.evaluate(({ y, offset }) => {
    window.scrollTo({ top: Math.max(0, y - window.innerHeight * offset), behavior: 'instant' });
  }, { y: lineY, offset });

  await scrollToLineOffset(0.8);
  await expect.poll(getProgress).toBeGreaterThan(0.1);
  const initialProgress = await getProgress();
  await scrollToLineOffset(0.4);
  await expect.poll(getProgress).toBeGreaterThan(initialProgress + 0.3);

  const software = page.locator('.software-grid');
  await software.scrollIntoViewIfNeeded();
  await expect(software).toHaveClass(/visible/);
  await expect(software.locator('.software-tile').last()).toHaveCSS('opacity', '1');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#skills');
  await expect(page.locator('.skill-pill').first()).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.skill-pill').first()).toHaveCSS('opacity', '1');
});

test('mobile navigation opens, dismisses, and follows a section link', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const title = await page.locator('.poster-line-bottom').boundingBox();
  const badge = await page.locator('.poster-pill-badge').boundingBox();
  expect(title && badge && badge.y >= title.y + title.height).toBe(true);

  const toggle = page.locator('#hamburger');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await page.getByRole('navigation', { name: 'Navigasi utama' }).getByRole('link', { name: 'Kontak', exact: true }).click();
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('metadata, local fonts, lazy previews, and downloadable assets are available', async ({ page, request }) => {
  const externalFonts: string[] = [];
  page.on('request', (requested) => {
    if (requested.url().includes('fonts.googleapis.com') || requested.url().includes('fonts.gstatic.com')) {
      externalFonts.push(requested.url());
    }
  });
  await page.goto('/');
  await expect(page.locator('#hero-img')).toBeVisible();
  await expect(page.locator('.wheel-card-screen img').first()).toHaveAttribute('loading', 'lazy');
  await expect(page.locator('.wheel-card-screen img[loading="eager"]')).toHaveCount(0);
  await expect(page.locator('.cert-slide-preview-box img[loading="lazy"]')).toHaveCount(CERTIFICATES.length);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  expect(externalFonts).toEqual([]);

  const projectPage = await page.goto('/projects');
  expect(projectPage?.headers()['x-content-type-options']).toBe('nosniff');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', /\/projects$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/projects$/);

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain('/projects</loc>');
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain('/sitemap.xml');

  const assets = [
    SITE_CONFIG.cvUrl,
    ...PROJECTS.flatMap(({ image }) => image ? [image] : []),
    ...CERTIFICATES.flatMap(({ pdfUrl, previewImage }) => [pdfUrl, previewImage]),
  ];
  for (const path of assets) {
    expect((await request.head(path)).status(), path).toBe(200);
  }
});
