# OmniSuite ERP — Technology Architecture Overview

**Developer:** Stanness Technologies  
**Application Architecture:** Decoupled Modern Client-Server Enterprise SaaS / On-Premise Stack

---

## 1. Technology Stack Summary

```mermaid
graph TD
    Client[React 18 Single Page App / PWA<br/>Vite + Tailwind CSS + Ant Design + Redux Toolkit] -->|REST / JSON APIs & WebSocket| Server[Node.js 22 + Express 4 Enterprise Server]
    Server -->|MySQL2 Pool / Relational Queries| DB[(MySQL 8 Database<br/>530+ Normalized Tables)]
    Server -->|Session Cache & Rate Limiting| Redis[(Redis / Upstash Cache)]
    Server -->|Automated Notifications| Messaging[Meta WhatsApp Cloud API / Green API / SMTP Email]
    Client -->|Local Caching & Queuing| IndexedDB[(Browser IndexedDB<br/>Offline Transactions)]
```

### 1.1 Frontend Architecture
- **Framework:** React 18.3.1 with functional components and React Hooks.
- **Build Tool:** Vite 6.0 with code-splitting, manual chunking for document generators, maps, and flowcharts.
- **UI Frameworks:** Ant Design (`antd` v6.5) paired with custom Tailwind CSS utility styling and Lucide React icons.
- **State Management:** Redux Toolkit (`@reduxjs/toolkit` v2.11) with global store reset on branch switching to prevent cross-branch data contamination.
- **Offline & Resilience:** Service Workers with Web Push notifications, IndexedDB (`pos_db`, offline sync queues), and optimistic UI synchronization.
- **Mapping & Geospatial:** Leaflet & Google Maps API for fleet route tracking and customer geolocation.
- **Visualizations & Charts:** React Flow for workflow diagramming, custom canvas charts, and Ant Design statistical widgets.
- **Document & PDF Generation:** jsPDF, jsPDF-AutoTable, HTML2Canvas, ExcelJS, and XLSX for automated export of invoices, receipts, and management reports.

### 1.2 Backend Architecture
- **Runtime:** Node.js (v22.x) running Express.js v4.19.
- **Database Engine:** MySQL 8.x (`mysql2` connection pooling with parameterized queries and transaction rollback safety).
- **In-Memory Cache & Session Management:** Redis (via `ioredis`) and `rate-limit-redis` for distributed session locking, rate limiting, and cached analytics.
- **Security & Hardening:** Helmet HTTP header protections, CORS origin whitelisting, Joi schema input validation, XSS sanitization, and BCrypt password hashing.
- **Real-Time Layer:** Socket.io v4.8 with Redis adapter for live user notifications, social company feed updates, and internal chat threads.
- **Queue & Background Jobs:** BullMQ and Node-Cron for scheduled report consolidation, email digest dispatch, and database automated maintenance tasks.
- **Communication Gateways:** Meta WhatsApp Business API, Green API, Arkesel SMS Gateway, and Nodemailer (SMTP TLS) for automated transactional messaging.

### 1.3 Database Schema Organization
The `omnisuite` database contains over **530 production tables** organized into strict domain namespaces:
- `adm_` (41 tables): System settings, companies, branches, user credentials, roles, granular page permissions, audit logs.
- `sal_` (28 tables): Customers, price lists, quotations, sales orders, delivery notes, sales invoices, discount schemes.
- `pur_` (29 tables): Vendors, RFQs, purchase requisitions, purchase orders, goods receipt notes (GRN), supplier bills.
- `inv_` (43 tables): Stock items, categories, warehouses, batches, serial numbers, stock adjustments, transfer orders.
- `fin_` (29 tables): General ledger accounts, cost centers, payment vouchers, receipt vouchers, contra vouchers, bank reconciliations, fiscal budgets.
- `pos_` (12 tables): Cashier sessions, sales terminals, payment tenders, receipt printers, return dockets.
- `hr_` (74 tables): Employees, departments, attendance logs, shift rosters, allowances, tax reliefs, loans, payroll runs, payslips, appraisals.
- `ast_` (10 tables): Fixed assets, asset categories, depreciation runs, transfers, revaluations, disposals.
- `fm_` (20+ tables): Properties, buildings, zones, spaces, service contracts, SLAs, janitorial logs, security patrols.
- `maint_` (25 tables): Equipment registry, maintenance job orders, inspection parameters, downtime logs, spare parts requisitions.
- `trans_` & `fleet_` (21 tables): Vehicle records, drivers, routes, fuel logs, maintenance servicing, trip expenses, geofence alerts.
- `prod_` (32 tables): Bills of Materials (BOM), work orders, job cards, machine centers, routing steps, quality control checklists.
- `bi_` (22 tables): Dimensional warehouse tables (`dim_date`, `fact_sales`, `fact_finance`, `fact_inventory`), ETL sync pipelines, automated insights, custom dashboard configurations.
