const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1
  });
  const page = await context.newPage();

  console.log('Navigating to login...');
  await page.goto('http://localhost:4002/login', { waitUntil: 'networkidle' });
  
  // Capture Login Screen
  const loginScreenshot = 'video-production/01-corporate-introduction/screenshots/00-omnisuite-login-screen.png';
  await page.screenshot({ path: loginScreenshot, fullPage: false });
  console.log('Saved login screenshot to', loginScreenshot);

  // Fill and login
  await page.locator('input').nth(0).fill('admin');
  await page.locator('input').nth(1).fill('admin');
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(3000);

  // Try dismissing any modal by pressing Escape or clicking Dismiss/Close
  try {
    const dismissBtn = page.locator('button:has-text("Dismiss"), button:has-text("Cancel"), button:has-text("Later"), [aria-label="Close"], button.ant-modal-close');
    if (await dismissBtn.count() > 0) {
      await dismissBtn.first().click().catch(() => {});
    }
    await page.keyboard.press('Escape');
  } catch (e) {}

  await page.waitForTimeout(1500);

  // Screenshot Home Page
  const homeScreenshot = 'video-production/01-corporate-introduction/screenshots/01-omnisuite-home-dashboard.png';
  await page.screenshot({ path: homeScreenshot, fullPage: false });
  console.log('Saved home dashboard screenshot to', homeScreenshot);

  // Check URL
  console.log('Current URL:', page.url());

  await browser.close();
})();
