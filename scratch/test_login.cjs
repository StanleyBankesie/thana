const { chromium } = require('playwright');

(async () => {
  try {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    
    console.log('Navigating to login...');
    await page.goto('http://localhost:4002/login', { waitUntil: 'networkidle' });
    
    console.log('Filling credentials...');
    // Look for username and password fields
    await page.locator('input').nth(0).fill('admin');
    await page.locator('input').nth(1).fill('admin');
    
    console.log('Submitting login form...');
    await page.locator('button[type="submit"]').click();
    
    // Wait for navigation
    await page.waitForTimeout(4000);
    console.log('Post-login URL:', page.url());
    
    const title = await page.title();
    console.log('Post-login Title:', title);
    
    // Check text on page
    const bodyText = await page.locator('body').innerText();
    console.log('Body snippet:\n', bodyText.slice(0, 400));
    
    await browser.close();
  } catch (err) {
    console.error('Test login error:', err);
  }
})();
