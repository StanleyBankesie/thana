# OmniSuite ERP — User Training & Tutorial Video Scripts Pack

This package contains complete production-ready scripts for essential operational workflows in OmniSuite ERP.  
**Target Duration:** 1 to 2 minutes per tutorial.  
**Platform:** DistilBook Tutorial Mode / Loom / YouTube Knowledge Base.

---

## Tutorial 1: Creating and Approving a Purchase Order (TRN-01)
- **Module:** Procurement (`/purchase/purchase-orders-local`)
- **Duration:** 1:45 min | **Target Role:** Procurement Officer, Purchasing Manager
- **Narration Script:**
  > "Welcome to OmniSuite ERP training. In this tutorial, we will create and approve a local Purchase Order.  
  > From the main navigation, select **Procurement** and click **Purchase Orders**. Click the **New Order** button in the top right corner.  
  > Select your approved vendor from the supplier dropdown—notice their current balance and payment terms automatically populate. Choose the receiving warehouse branch and expected delivery date.  
  > In the items table, search for your inventory items by code or name. Enter the approved quantity and negotiated unit rate. The system automatically computes net amounts, applicable taxes, and the total order value.  
  > If this order requires management sign-off, click **Submit for Approval**. The designated approver receives an instant notification. Once approved, the Purchase Order is locked, stamped with an audit trail, and ready to be transmitted to the supplier via email or WhatsApp.  
  > Your Purchase Order is now active and awaiting physical goods receipt at the warehouse."

---

## Tutorial 2: Receiving Purchased Stock via Goods Receipt Note (TRN-02)
- **Module:** Inventory & Warehouse (`/inventory/stock-ops`)
- **Duration:** 1:30 min | **Target Role:** Warehouse Officer, Storekeeper
- **Narration Script:**
  > "In this tutorial, you'll learn how to receive physical inventory against an authorized Purchase Order using a Goods Receipt Note.  
  > Open the **Inventory** module and navigate to **Goods Receipt Notes**. Click **New GRN** and select the supplier and corresponding Purchase Order.  
  > OmniSuite automatically pulls the ordered item lines, quantities, and agreed prices. For each item delivered, inspect the shipment and enter the actual received quantity. If items are damaged or substandard, record the rejected quantity and select a rejection reason.  
  > If the item is batch-tracked, assign the manufacturer's batch number and expiry date.  
  > Click **Confirm Receipt**. Instantly, physical stock balances increase in your warehouse, the Purchase Order status updates to received, and the transaction is forwarded to Accounts Payable for bill matching. Fast, accurate, and completely auditable."

---

## Tutorial 3: Processing a Customer Sales Order & Delivery Note (TRN-03)
- **Module:** Sales Management (`/sales/sales-orders`)
- **Duration:** 2:00 min | **Target Role:** Sales Representative, Commercial Clerk
- **Narration Script:**
  > "In this tutorial, we will process a customer sales order and generate a delivery dispatch note.  
  > Navigate to **Sales Management** and select **Sales Orders**. Click **Create New Order**.  
  > Choose the customer. If the customer has an outstanding balance near their credit limit, OmniSuite displays an alert banner to prevent unapproved exposure.  
  > Select the dispatch warehouse. Add items to the order. As you select each item, OmniSuite displays real-time available stock in that warehouse—preventing sales of out-of-stock goods.  
  > Confirm payment terms, delivery address, and pricing tier. Click **Save and Confirm**.  
  > When the warehouse is ready to pack the goods, click **Generate Delivery Note**. The storekeeper verifies the items and marks the delivery as dispatched. Instantly, inventory is decremented from your warehouse, and the delivery note converts into a Sales Invoice with a single click.  
  > Your customer receives their automated invoice copy, and the revenue is immediately reflected in your sales analytics."

---

## Tutorial 4: Issuing and Approving a Payment Voucher (TRN-04)
- **Module:** Finance & Accounting (`/finance/payment-voucher`)
- **Duration:** 1:45 min | **Target Role:** Accounts Officer, Financial Controller
- **Narration Script:**
  > "Learn how to record and approve disbursements using OmniSuite ERP's Payment Voucher system.  
  > Open the **Finance** module and click **Payment Vouchers**. Click **Create Voucher**.  
  > Choose the disbursement type: Supplier Settlement, Direct Expense, or Advance Payment. Select the payee and the payment mode—Cash, Bank Transfer, or Check.  
  > Choose the paying bank account—notice the live book balance displays immediately to ensure sufficient liquidity.  
  > In the allocation table, select the specific supplier bills being settled or choose the expense account and cost center. Enter the payment amount and a clear operational narration.  
  > Click **Submit for Approval**. Depending on your company's financial limits, the voucher routes to the authorized supervisor or managing director. Upon approval, the general ledger updates automatically: Accounts Payable or Expenses are debited, and the Bank Account is credited. A print-ready, auditable voucher docket is generated instantly."

---

## Tutorial 5: Operating the Point of Sale (POS) Terminal & Shift Closing (TRN-05)
- **Module:** Point of Sale (`/pos`)
- **Duration:** 2:00 min | **Target Role:** Cashier, Retail Supervisor
- **Narration Script:**
  > "In this tutorial, we will walk through opening a cashier shift, conducting sales on the POS terminal, and closing the register.  
  > When starting your shift, open the **POS** module and click **Open Session**. Enter your starting float cash and click **Start Shift**.  
  > The POS interface displays fast-touch category tiles and a barcode scanner input. Scan the item barcode or tap the product tile. Selected items appear on the left with instant price and tax calculations.  
  > To process payment, click **Pay**. Select the tender type: Cash, Mobile Money, or Bank Card. OmniSuite supports split payments—for example, paying part in cash and part with Mobile Money. Click **Complete Sale**. The receipt prints instantly or is dispatched via SMS or WhatsApp, and stock balances decrement in real time.  
  > At the end of the day, click **Close Shift**. Enter your physical cash count. The system performs an instant blind reconciliation against system collections, highlighting any cash surplus or shortage. Confirm the closing, and the session summary posts directly to the central accounting ledger."
