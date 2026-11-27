const fs = require('fs');

const files = [
  'client/src/pages/modules/sales/SalesHome.jsx',
  'client/src/pages/modules/purchase/PurchaseHome.jsx',
  'client/src/pages/modules/inventory/InventoryHome.jsx',
  'client/src/pages/modules/finance/FinanceRoutes.jsx',
  'client/src/pages/modules/administration/AdministrationHome.jsx',
  'client/src/pages/modules/pos/PosHome.jsx'
];

files.forEach(f => {
  if (fs.existsSync(f)) {
    const c = fs.readFileSync(f, 'utf8');
    const matches = c.match(/path\s*=\s*["'][^"']+["']/g) || [];
    console.log('=== ' + f + ' ===');
    console.log(matches.slice(0, 15).join('\n'));
  }
});
