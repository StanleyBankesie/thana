const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const screensToCapture = [
  {
    url: 'http://localhost:4002/',
    destinations: [
      'video-production/01-corporate-introduction/screenshots/01-omnisuite-home-dashboard.png',
      'video-production/02-complete-product-overview/screenshots/01-omnisuite-home-dashboard.png'
    ],
    label: 'OmniSuite Main Navigation & ERP Dashboard'
  },
  {
    url: 'http://localhost:4002/sales',
    destinations: [
      'video-production/01-corporate-introduction/screenshots/02-sales-module-overview.png',
      'video-production/06-sales/screenshots/01-sales-dashboard.png'
    ],
    label: 'Sales Management Dashboard'
  },
  {
    url: 'http://localhost:4002/sales/sales-orders',
    destinations: [
      'video-production/06-sales/screenshots/02-sales-orders-management.png'
    ],
    label: 'Sales Orders List & Workflow'
  },
  {
    url: 'http://localhost:4002/sales/customers',
    destinations: [
      'video-production/06-sales/screenshots/03-customer-directory.png'
    ],
    label: 'Customer Accounts & Credit Limits'
  },
  {
    url: 'http://localhost:4002/purchase',
    destinations: [
      'video-production/01-corporate-introduction/screenshots/03-procurement-module-overview.png',
      'video-production/05-procurement/screenshots/01-procurement-dashboard.png'
    ],
    label: 'Procurement & Purchasing Overview'
  },
  {
    url: 'http://localhost:4002/purchase/purchase-orders-local',
    destinations: [
      'video-production/05-procurement/screenshots/02-purchase-orders.png'
    ],
    label: 'Purchase Order Management'
  },
  {
    url: 'http://localhost:4002/inventory',
    destinations: [
      'video-production/01-corporate-introduction/screenshots/04-inventory-module-overview.png',
      'video-production/04-inventory/screenshots/01-inventory-dashboard.png'
    ],
    label: 'Inventory Management Dashboard'
  },
  {
    url: 'http://localhost:4002/inventory/stock-balances',
    destinations: [
      'video-production/04-inventory/screenshots/02-stock-balances.png'
    ],
    label: 'Multi-Warehouse Stock Balances & Valuation'
  },
  {
    url: 'http://localhost:4002/finance',
    destinations: [
      'video-production/01-corporate-introduction/screenshots/05-finance-module-overview.png',
      'video-production/03-finance/screenshots/01-finance-dashboard.png'
    ],
    label: 'Finance & Accounting Dashboard'
  },
  {
    url: 'http://localhost:4002/finance/payment-voucher',
    destinations: [
      'video-production/03-finance/screenshots/02-payment-vouchers.png'
    ],
    label: 'Payment Voucher Processing & Control'
  },
  {
    url: 'http://localhost:4002/pos',
    destinations: [
      'video-production/01-corporate-introduction/screenshots/06-pos-module-overview.png',
      'video-production/14-pos/screenshots/01-pos-terminal-overview.png'
    ],
    label: 'Point of Sale Terminal & Retail Operations'
  },
  {
    url: 'http://localhost:4002/business-intelligence',
    destinations: [
      'video-production/01-corporate-introduction/screenshots/07-bi-module-overview.png',
      'video-production/15-business-intelligence/screenshots/01-bi-analytics-dashboard.png'
    ],
    label: 'Business Intelligence & Executive Analytics'
  },
  {
    url: 'http://localhost:4002/administration',
    destinations: [
      'video-production/01-corporate-introduction/screenshots/08-admin-module-overview.png',
      'video-production/16-administration/screenshots/01-admin-overview.png'
    ],
    label: 'Administration & System Setup'
  },
  {
    url: 'http://localhost:4002/admin/roles',
    destinations: [
      'video-production/16-administration/screenshots/02-role-permissions.png'
    ],
    label: 'Granular Role-Based Access Control'
  }
];

(async () => {
  console.log('Starting comprehensive screenshot capture for OmniSuite ERP...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1
  });
  const page = await context.newPage();

  // Navigate to login
  console.log('Logging in...');
  await page.goto('http://localhost:4002/login', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);

  // Fill credentials
  await page.locator('input').nth(0).fill('admin');
  await page.locator('input').nth(1).fill('admin');
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(3000);

  // Dismiss any dialogs/prompts
  try {
    await page.keyboard.press('Escape');
    const dismissBtns = page.locator('button:has-text("Dismiss"), button:has-text("Cancel"), button.ant-modal-close');
    const count = await dismissBtns.count();
    for (let i = 0; i < count; i++) {
      await dismissBtns.nth(i).click().catch(() => {});
    }
  } catch (e) {}

  await page.waitForTimeout(1500);

  for (const item of screensToCapture) {
    try {
      console.log(`Capturing: ${item.label} (${item.url})...`);
      await page.goto(item.url, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(2500); // Allow charts, tables, cards to render

      // Press escape to close any lingering modals/toasts
      try {
        await page.keyboard.press('Escape');
      } catch (e) {}

      // Take screenshot buffer
      const buffer = await page.screenshot({ fullPage: false });

      // Save to each target destination
      for (const dest of item.destinations) {
        const dir = path.dirname(dest);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(dest, buffer);
        console.log(` -> Saved to ${dest} (${buffer.length} bytes)`);
      }
    } catch (err) {
      console.error(`Failed to capture ${item.url}:`, err.message);
    }
  }

  await browser.close();
  console.log('All screenshots captured successfully!');
})();
