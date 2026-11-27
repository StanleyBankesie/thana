# OmniSuite ERP — Exhaustive Module-by-Module Analysis

This document provides a detailed breakdown of each functional module in OmniSuite ERP based directly on codebase inspection and database schema verification.

---

## 1. Administration & System Setup (`adm_`)

- **Primary Purpose:** Centralized governance, multi-company administration, branch scoping, user provisioning, security, and document templates.
- **Key Navigation & Submenus:**
  - Company & Branch Setup (`/administration`, `/select-branch`)
  - User Directory & User Onboarding (`/administration/users`, `/administration/users/new`)
  - Role Setup & Granular Permissions (`/admin/roles`, `/admin/user-permissions`)
  - Dashboard Permissions Matrix (`/administration/access/dashboard-permissions`)
  - System Audit Log Book (`/reports/system-log-book`)
  - User Login Activity & Security Audits (`/user-login-activity`)
  - Document & Print Templates (`/settings/templates`)
- **Core Transactions & Workflows:**
  - Multi-tier company and branch registration.
  - Per-user branch assignment with data-sharing isolation policies.
  - Role definition mapped to specific page actions (View, Create, Edit, Delete, Approve, Export).
  - Inactivity session timeout and password complexity enforcement.
- **Business Benefits:** Ensures absolute accountability, prevents cross-branch operational leakage, and provides complete traceability for regulatory audits.

---

## 2. Sales Management (`sal_`)

- **Primary Purpose:** Comprehensive end-to-end quote-to-cash pipeline for wholesale, B2B distribution, and corporate commerce.
- **Key Navigation & Submenus:**
  - Sales Overview Dashboard (`/sales`, `/sales/dashboard`)
  - Quotations & Price Proposals (`/sales/quotations`, `/sales/quotations/new`)
  - Sales Orders (`/sales/sales-orders`, `/sales/sales-orders/new`)
  - Sales Invoices (`/sales/invoices`, `/sales/invoices/new`)
  - Delivery Orders & Dispatch Notes (`/sales/delivery`, `/sales/delivery/new`)
  - Sales Returns & Credit Notes (`/sales/returns`, `/sales/returns/new`)
  - Customer Directory & Credit Profiles (`/sales/customers`, `/sales/customers/new`)
  - Bulk Sales Import Tool (`/sales/sales-upload`)
- **Core Reports & Dashboards:**
  - Monthly Sales Trends & Gross Margins (`MonthlySalesTrendReportPage`)
  - Revenue by Customer & Revenue by Product
  - Quotation Conversion Rate Analytics
  - Accounts Receivable Aging & Customer Outstanding Balances
  - Sales Order Fulfillment Status
- **Business Benefits:** Accelerates order-to-cash cycles, stops revenue leakage, controls customer credit limits before dispatch, and prevents unbilled deliveries.

---

## 3. Procurement & Purchasing (`pur_`)

- **Primary Purpose:** Requisition-to-payment control ensuring all company expenditure is budgeted, competitively sourced, and verified against physical deliveries.
- **Key Navigation & Submenus:**
  - Procurement Overview (`/purchase`, `/purchase/dashboard`)
  - Purchase Requisitions (`/purchase/general-requisitions`)
  - Request for Quotations (RFQs) (`/purchase/rfqs`)
  - Supplier Quotations & Bid Evaluation (`/purchase/supplier-quotations`, `/purchase/quotation-analysis`)
  - Purchase Orders (`/purchase/purchase-orders-local`)
  - Direct Purchases (`/purchase/direct-purchase`)
  - Supplier Bill Verification (`/purchase/bills`)
  - Supplier Directory & Ledger (`/purchase/suppliers`)
- **Core Reports & Dashboards:**
  - Purchase Register & Purchase Aging (`PurchaseAgingReportPage`)
  - Departmental Spending Analysis
  - Supplier Performance & On-Time Delivery Rates
  - Price Variance Reports (PO price vs Invoice price)
  - Supplier Outstanding Payables
- **Business Benefits:** Eliminates unauthorized purchases, cuts procurement costs via competitive multi-vendor RFQ comparisons, and enforces 3-way matching (PO vs GRN vs Vendor Bill).

---

## 4. Inventory & Warehouse Management (`inv_`)

- **Primary Purpose:** Real-time visibility, valuation, batch tracking, and multi-location movement control across all stock-keeping units (SKUs).
- **Key Navigation & Submenus:**
  - Inventory Dashboard & Stock Health (`/inventory`, `/inventory/dashboard`)
  - Items & Product Catalog (`/inventory/items`)
  - Item Categories & Groups (`/inventory/item-groups`)
  - Warehouse Multi-Location Directory (`/inventory/warehouses`)
  - Stock Balances & Valuation (`/inventory/stock-balances`)
  - Stock Journal & Adjustments (`/inventory/stock-journal`, `/inventory/stock-updation`)
  - Stock Transfers between Branches/Warehouses (`/inventory/stock-transfer`)
  - Daily Stock Takes & Cycle Counts (`/inventory/daily-stock-take`)
  - Batch & Expiry Date Management (`/inventory/item-batches`)
- **Core Reports & Dashboards:**
  - Fast-Moving vs Slow-Moving Stock Analytics
  - Expired & Near-Expiry Inventory Alerts
  - Stock Reorder Level Alerts
  - Stock Movement Ledger & Transfer Registers
- **Business Benefits:** Prevents stockouts and excess holding costs, stops warehouse shrinkage, and ensures FIFO/batch compliance for perishable goods.

---

## 5. Finance & General Ledger Accounting (`fin_`)

- **Primary Purpose:** Rigorous financial management, multi-currency accounting, cash flow tracking, budget control, and statutory compliance.
- **Key Navigation & Submenus:**
  - Financial Control Dashboard (`/finance`, `/finance/dashboard`)
  - Chart of Accounts Management (`/finance/chart-of-accounts`, `/finance/accounts`)
  - Journal Vouchers (`/finance/journal-voucher`, `/finance/journal-voucher/create`)
  - Payment Vouchers & Approvals (`/finance/payment-voucher`, `/finance/payment-voucher/create`)
  - Receipt Vouchers (`/finance/receipt-voucher`, `/finance/receipt-voucher/create`)
  - Contra Vouchers (Bank Transfers & Cash Deposits) (`/finance/contra-voucher`)
  - Bank Accounts & Bank Reconciliation (`/finance/bank-reconciliation`)
  - Fiscal Budgets & Expense Control Limits (`/finance/budgets`)
- **Core Reports & Dashboards:**
  - Real-Time Profit & Loss (Income Statement)
  - Balance Sheet
  - Trial Balance & General Ledger Detail
  - Cash Flow Statement & Liquidity Projections
  - Budget Variance Analysis (Budgeted vs Actual Spending)
  - Debtors & Creditors Aging Registers
- **Business Benefits:** Provides real-time visibility into company profitability, prevents unauthorized cash disbursements through approval workflows, and ensures audit readiness.

---

## 6. Point of Sale (POS) (`pos_`)

- **Primary Purpose:** High-speed counter checkout, cashier session reconciliation, receipt printing, and real-time inventory deduction for retail stores.
- **Key Navigation & Submenus:**
  - POS Terminal Sales Entry (`/pos`, `/pos/sales-entry`)
  - Cashier Session Management (Open Shift / Close Shift / Cash Reconciliation)
  - Sales Returns & Item Exchanges (`/pos/returns`)
  - Receipt Printing & Cash Drawer Control
  - Offline Sales Mode (IndexedDB storage with automatic background synchronization)
- **Core Features & Benefits:** Rapid barcode scanning, touch-screen product tiles, split-tender payments (Cash, Mobile Money, Card), and automated cash drawer balance audits.

---

## 7. Business Intelligence & Analytics (`bi_`)

- **Primary Purpose:** Cross-functional executive analytics, automated anomaly detection, custom reporting widgets, and trend forecasting.
- **Key Navigation & Submenus:**
  - BI Analytics Dashboard (`/business-intelligence`, `/business-intelligence/analytics`)
  - Custom Dashboard Builder (`/business-intelligence/dashboards`)
  - Multidimensional Data Explorer & Dataset Queries (`/business-intelligence/explorer`)
  - Automated Business Insights (`/business-intelligence/insights`)
  - ETL Data Sync Pipelines & Data Quality Logs (`/business-intelligence/pipelines`)
- **Core Visualizations & KPIs:** Revenue velocity, gross profit margins, inventory turnover ratios, customer acquisition trends, and cross-branch operational heatmaps.
- **Business Benefits:** Transforms raw transactional data into actionable executive insights, empowering management to make fast, evidence-based business decisions.

---

## 8. Human Resource & Payroll Management (`hr_`)

- **Primary Purpose:** Comprehensive employee lifecycle management, biometric attendance integration, statutory tax calculations (PAYE, SSNIT), and payroll disbursement.
- **Components & Database Assets:** 74 tables in database (`hr_`), full UI component tree in `client/src/pages/modules/human-resources/`.
- **Key Modules Implemented:**
  - Employee Master Registry (`/human-resources/employees`)
  - Biometric Attendance & Shift Roster Management (`/human-resources/attendance`, `/human-resources/roster`)
  - Leave Applications & Accrual Balance Tracking (`/human-resources/leave`)
  - Staff Loans & Salary Advances (`/human-resources/loans`)
  - Ghana Tax Reliefs & Tier 1/2/3 Pension Setup (`/human-resources/tax-config`, `/human-resources/tax-reliefs`)
  - Monthly Payroll Processing, Bank Advice Generation & Automated Payslips (`/human-resources/payroll`, `/human-resources/payslips`)
  - Performance Appraisals & Organogram Hierarchy (`/human-resources/performance`, `/human-resources/organogram`)
- **Implementation Status:** Architecture and backend schema complete (74 tables); frontend UI components built; currently staged for unified AppRoutes routing reinstatement.

---

## 9. Fixed Asset Management (`ast_`)

- **Primary Purpose:** Fixed asset tracking from acquisition to retirement, tag nomenclature, depreciation scheduling (Straight Line / Reducing Balance), asset transfers, and disposal accounting.
- **Database Assets:** 10 dedicated tables (`ast_assets`, `ast_depreciation_runs`, `ast_asset_transfers`, `ast_asset_disposals`).
- **Core Benefits:** Automatically logs asset depreciation into the general ledger, ensures physical asset counts match balance sheet values, and tracks asset locations across branches.

---

## 10. Facilities Management (`fm_`)

- **Primary Purpose:** Commercial property management, multi-tier space hierarchies (Properties, Buildings, Floors, Zones, Spaces), tenant service contracts, SLAs, janitorial inspections, and incident logs.
- **Database Assets:** 20+ specialized tables (`fm_properties`, `fm_buildings`, `fm_spaces`, `fm_service_contracts`, `fm_sla_policies`, `fm_work_order_checklists`).
- **Core Benefits:** Enforces preventive facility maintenance, tracks vendor SLAs, and automates utility and tenant service cost allocations.

---

## 11. Maintenance Management (`maint_`)

- **Primary Purpose:** Plant, machinery, and equipment maintenance, preventive maintenance schedules, breakdown logs, work order execution, and spare parts material requisitions.
- **Database Assets:** 25 normalized tables (`maint_equipment`, `maint_job_orders`, `maint_schedules`, `maint_downtime_logs`, `maint_material_requisitions`).
- **Core Benefits:** Minimizes machine downtime, extends capital asset lifespans, and maintains full audit history for equipment service logs.

---

## 12. Transport & Fleet Logistics (`trans_`, `fleet_`)

- **Primary Purpose:** Vehicle registry, driver logbooks, trip route dispatches, fuel consumption logs, vehicle servicing schedules, and geofence tracking alerts.
- **Database Assets:** 21 tables (`trans_vehicles`, `trans_drivers`, `trans_trips`, `trans_fuel_logs`, `fleet_alerts`, `fleet_geofences`).
- **Core Benefits:** Eliminates fuel siphoning and unauthorized trips, lowers fleet maintenance overheads, and tracks per-trip profitability.

---

## 13. Production & Manufacturing (`prod_`)

- **Primary Purpose:** Multi-level Bills of Materials (BOM), production planning, shop-floor work orders, machine operator tracking, material utilization, and quality control (QC) inspection.
- **Database Assets:** 32 tables (`prod_boms`, `prod_work_orders`, `prod_job_cards`, `prod_material_utilizations`, `prod_qc_inspections`).
- **Core Benefits:** Accurately calculates finished goods manufacturing costs, minimizes raw material scrap, and tracks shop-floor labor productivity.

---

## 14. Project Management & Contracting (`pm_`, `prj_`)

- **Primary Purpose:** Project budgeting, phase milestone tracking, project expense allocations, subcontractor commitments, and customer project progress billings.
- **Database Assets:** `pm_projects`, `pm_project_budgets`, `prj_invoices`, `prj_quotations`.
- **Core Benefits:** Prevents project budget overruns, ties purchase orders directly to specific project cost codes, and tracks project profitability in real time.

---

## 15. Intelligent Features: Banks AI & Social Feed

- **Banks AI Assistant:** Built-in intelligent ERP companion accessible from the floating UI widget or full-page portal. Capable of parsing ERP records, answering business questions ("What were yesterday's top sales?"), diagnosing log issues, and assisting navigation.
- **Company Social Feed:** Internal organizational collaboration board supporting announcements, team updates, milestone celebrations, and document sharing.
