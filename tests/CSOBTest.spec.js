const { test, expect } = require('@playwright/test');

// ─── Constants ────────────────────────────────────────────────────────────────

const BASE_URL = 'https://www.csob.cz';
const SPORENI_URL = `${BASE_URL}/lide/sporeni`;

const SELECTORS = {
  cookieBanner:     '#onetrust-policy-title',
  acceptCookiesBtn: '#onetrust-accept-btn-handler',
  logo:             'img[src="/documents/10710/4049264/logo.svg?v2"]',
  sporeniNavLink:   '(//a[@href="/lide/sporeni"])[1]',
  sporeniPageTitle: '//h1[text()="Spoření"]',
};

// Version-independent — matches on stable filename, ignores cache-bust suffix like ?v2503
const SPORENI_IMAGE_SELECTORS = [
  'img[srcset*="dlazdice-promo-sporeni-s-bonusem-m"]',
  'img[srcset*="dlazdice-duo-profit-m"]',
  'img[srcset*="dlazdice-terminovany-vklad-m"]',
  'img[srcset*="dlazdice-stavebni-sporeni-m"]',
  'img[srcset*="dlazdice-doplnkove-penzijni-sporeni-m"]',
  'img[srcset*="dlazdice-mena-sporeni-m"]',
  'img[srcset*="dlazdice-drobne-2-m"]',
];

// ─── Helper ───────────────────────────────────────────────────────────────────

async function acceptCookiesIfPresent(page) {
  const isVisible = await page.locator(SELECTORS.cookieBanner)
    .isVisible({ timeout: 5_000 })
    .catch(() => false);

  if (isVisible) {
    await page.locator(SELECTORS.acceptCookiesBtn).click();
    await page.locator(SELECTORS.cookieBanner).waitFor({ state: 'hidden', timeout: 5_000 });
    console.log('[cookies] Banner accepted.');
  } else {
    console.log('[cookies] No cookie banner detected.');
  }
}

// ─── Test ─────────────────────────────────────────────────────────────────────

test('Home Page', async ({ page }) => {

  // 0) Maximize the browser window
  await page.setViewportSize({ width: 1920, height: 1080 });

  // 1) Navigate and verify URL
  await page.goto(BASE_URL);
  await expect(page).toHaveURL(BASE_URL + '/');

  // 2) Cookie banner is visible; accept it
  await expect(page.locator(SELECTORS.cookieBanner)).toBeVisible();
  await page.screenshot({ path: 'screenshots/cookie-banner.png', fullPage: true });
  await acceptCookiesIfPresent(page);

  // 3) CSOB logo is visible
  await expect(page.locator(SELECTORS.logo)).toBeVisible();

  // 4) Navigate to Sporení and verify URL + heading
  await page.locator(SELECTORS.sporeniNavLink).click();
  await expect(page).toHaveURL(SPORENI_URL);
  await expect(page.locator(SELECTORS.sporeniPageTitle)).toBeVisible();
  await page.screenshot({ path: 'screenshots/sporeni-page.png', fullPage: true });

  // 5) All 7 product tile images are visible
  for (const selector of SPORENI_IMAGE_SELECTORS) {
    await expect(
      page.locator(selector),
      `Missing tile image: ${selector}`
    ).toBeVisible({ timeout: 10_000 });
  }

});