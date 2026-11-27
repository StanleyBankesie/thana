# OmniSuite ERP — Module Integration & Workflow Verification

This document specifies the actual, confirmed cross-module integrations within OmniSuite ERP, documented through controller logic, database triggers, and shared foreign keys.

---

## 1. Verified Integration Workflows

```mermaid
flowchart LR
    subgraph Procurement & Supply Chain
        RFQ[RFQ / Supplier Bids] --> PO[Purchase Order]
        PO --> GRN[Goods Receipt Note]
    end
    
    subgraph Warehouse & Inventory
        GRN --> Stock[Stock Balance & Valuation Update]
        Stock --> Issue[Stock Transfer / Material Requisition]
    end
    
    subgraph Sales & Fulfillment
        SO[Sales Order] --> Delivery[Delivery Note]
        Delivery --> Stock
        Delivery --> SalInv[Sales Invoice]
    end
    
    subgraph Point of Sale
        POSTerminal[POS Sales Entry] --> Stock
        POSTerminal --> DailyCash[Cashier Session Closing]
    end
    
    subgraph General Ledger Finance
        GRN -.-> Bill[Supplier Bill]
        Bill --> PV[Payment Voucher]
        SalInv --> RV[Receipt Voucher / AR]
        DailyCash --> CashAcct[Bank / Cash Deposit]
        PV --> GL[(General Ledger Accounts)]
        RV --> GL
    end
    
    subgraph Business Intelligence
        GL -.-> BI[BI Fact Finance & Analytics]
        Stock -.-> BI
        SalInv -.-> BI
    end
```

---

## 2. Deep Dive: Key Verified Cross-Module Touchpoints

### 2.1 Procurement ➔ Inventory ➔ Finance
1. **Purchase Order to Inventory Inward:**
   - When a Purchase Order (`pur_orders`) is received via a Goods Receipt Note (`inv_goods_receipt_notes`), stock quantity is automatically incremented in the assigned warehouse location (`inv_stock_balances`).
   - Weighted average cost is updated based on landed purchase costs.
2. **Goods Receipt to Supplier Bill & Accounts Payable:**
   - A verified GRN generates or validates against a Supplier Bill (`pur_bills`).
   - The liability is booked to Accounts Payable, creating an outstanding supplier balance.
3. **Bill Settlement via Payment Voucher:**
   - Finance issues a Payment Voucher (`fin_payment_vouchers`) against the supplier bill, crediting the company bank account (`fin_bank_accounts`) and debiting Accounts Payable.

### 2.2 Sales ➔ Inventory ➔ Accounts Receivable
1. **Sales Order to Delivery Dispatch:**
   - A confirmed Sales Order (`sal_orders`) generates a Delivery Note (`sal_deliveries`).
   - Upon dispatch confirmation, inventory is immediately decremented from the designated warehouse, preventing double-selling.
2. **Delivery to Sales Invoice & Debtors Ledger:**
   - The delivery converts into a Sales Invoice (`sal_invoices`).
   - The customer's balance is updated in Accounts Receivable. If credit limits are exceeded, system notifications alert management.
3. **Receipt Voucher Cash Collection:**
   - Customer payment (bank transfer, cash, or check) is logged via a Receipt Voucher (`fin_receipt_vouchers`), clearing the customer invoice balance and debiting cash/bank.

### 2.3 Point of Sale (POS) ➔ Inventory ➔ Cash Reconciliation
1. **Real-Time Barcode Checkout:**
   - Each completed POS transaction (`pos_sales`) immediately decrements item inventory (`inv_stock_balances`).
2. **Session Reconciliation & Cash Drop:**
   - When a cashier closes their session (`pos_sessions`), actual cash counted is reconciled against expected system cash.
   - Variances are flagged, and verified cash collections automatically feed into the daily cash/banking register.

### 2.4 Multi-Branch Isolation & Shared Master Data
1. **Shared Master Data:**
   - Item master catalog (`inv_items`), chart of accounts (`fin_accounts`), and general categories are shared enterprise-wide.
2. **Branch-Scoped Transactions:**
   - All transactions carry `company_id` and `branch_id`. Standard users only view transactions corresponding to their active branch assignment.
   - Inter-branch inventory movements are controlled via formal Stock Transfer and Transfer Acceptance workflows (`inv_stock_transfers`, `inv_transfer_acceptances`).

### 2.5 Business Intelligence (BI) ETL Synchronization
1. **Automated Fact Table Population:**
   - Operational transactions populate dimensional fact tables: `bi_fact_sales`, `bi_fact_purchases`, `bi_fact_inventory`, `bi_fact_finance`.
2. **Live Executive Aggregation:**
   - The Executive Overview and BI Analytics dashboards query these pre-aggregated pipelines to present real-time margin analysis, cash runway, and inventory turns without impacting transactional database performance.
