import { Lesson } from '../models/lesson.model';

export const LESSONS: Lesson[] = [
  {
    id: 'general-ledger',
    title: 'General Ledger',
    category: 'Fundamentals',
    icon: 'book',
    definition:
      'The General Ledger (GL) is the master record of all financial transactions of a business. It is the complete, authoritative record from which financial statements are prepared. Every financial transaction is recorded in at least two accounts in the general ledger, following the double-entry bookkeeping principle.',
    businessExample:
      'Acme Corp uses its General Ledger to track everything from office supply purchases to major equipment investments. When they sell $5,000 worth of products to a customer, the GL records an increase in Accounts Receivable and an increase in Sales Revenue. At month-end, the accounting team uses the GL to verify all entries are in balance and to prepare the income statement and balance sheet.',
    keyPoints: [
      'The GL contains all accounts used by a business (assets, liabilities, equity, revenue, expenses).',
      'Each account in the GL has a unique account number for easy reference.',
      'Every debit must be balanced with an equal credit — this is the foundation of double-entry bookkeeping.',
      'The GL is the source of truth for generating trial balances and financial statements.',
      'A Chart of Accounts (COA) is the organized list of all GL accounts used by a company.',
    ],
    journalEntry: {
      description: 'Recording a cash sale of $1,000',
      entries: [
        { account: 'Cash (1000)', debit: 1000 },
        { account: 'Sales Revenue (4000)', credit: 1000 },
      ],
    },
  },
  {
    id: 'debit-credit',
    title: 'Debit and Credit',
    category: 'Fundamentals',
    icon: 'swap_horiz',
    definition:
      'Debits and credits are the two sides of every accounting entry. A debit (DR) increases asset and expense accounts while decreasing liability, equity, and revenue accounts. A credit (CR) increases liability, equity, and revenue accounts while decreasing asset and expense accounts. The total debits must always equal the total credits.',
    businessExample:
      'Bright Star Café purchases $500 of coffee supplies on credit. The supplies (an asset) increase, so it is debited. Accounts Payable (a liability) increases because the café owes the supplier, so it is credited. Total debits ($500) = Total credits ($500). The accounting equation stays balanced.',
    keyPoints: [
      'Debit is always on the LEFT side; Credit is always on the RIGHT side.',
      'Assets and Expenses have DEBIT normal balances (increase with a debit).',
      'Liabilities, Equity, and Revenue have CREDIT normal balances (increase with a credit).',
      'The accounting equation: Assets = Liabilities + Equity must always stay balanced.',
      'A helpful memory tool: DEALER — Dividends, Expenses, Assets increase with Debits; Liabilities, Equity, Revenue increase with Credits.',
    ],
    journalEntry: {
      description: 'Purchase of supplies on credit for $500',
      entries: [
        { account: 'Supplies Expense (5200)', debit: 500 },
        { account: 'Accounts Payable (2000)', credit: 500 },
      ],
    },
  },
  {
    id: 'journal-entries',
    title: 'Journal Entries',
    category: 'Fundamentals',
    icon: 'edit_note',
    definition:
      'A journal entry is the formal record of a financial transaction in the accounting system. It identifies the date, the accounts affected, the amounts debited and credited, and a brief description. Journal entries are the first step in the accounting cycle and are recorded in chronological order in the general journal before posting to the general ledger.',
    businessExample:
      'On March 15th, TechSolutions Inc. pays $2,400 for a 12-month insurance policy. The accountant records a journal entry debiting Prepaid Insurance for $2,400 (an asset — because future coverage was paid in advance) and crediting Cash for $2,400 (reducing the cash balance). Each month, $200 is expensed as the coverage is used.',
    keyPoints: [
      'Every journal entry must include: date, account names, debit amounts, credit amounts, and a description.',
      'Debits are listed before credits in a journal entry.',
      'Credits are typically indented to visually distinguish them from debits.',
      'A compound journal entry involves more than two accounts but debits must still equal credits.',
      'Journal entries should always be supported by a source document (receipt, invoice, contract).',
    ],
    journalEntry: {
      description: 'Payment of 12-month insurance premium of $2,400',
      entries: [
        { account: 'Prepaid Insurance (1300)', debit: 2400 },
        { account: 'Cash (1000)', credit: 2400 },
      ],
    },
  },
  {
    id: 'accounts-payable',
    title: 'Accounts Payable',
    category: 'Liabilities',
    icon: 'trending_down',
    definition:
      'Accounts Payable (AP) is a liability account representing amounts a company owes to suppliers and vendors for goods or services received but not yet paid for. AP is a key part of a company\'s working capital and reflects short-term obligations typically due within 30-90 days.',
    businessExample:
      'Green Valley Hardware orders $8,000 of inventory from a supplier on Net 30 terms (payment due in 30 days). When the goods arrive, the accountant records a debit to Inventory (asset increases) and a credit to Accounts Payable (liability increases). When the invoice is paid 25 days later, Accounts Payable is debited (decreases) and Cash is credited (decreases).',
    keyPoints: [
      'AP represents money owed by the company — it is a current liability on the balance sheet.',
      'The AP aging report tracks how long invoices have been outstanding.',
      'Paying AP on time maintains good supplier relationships and can earn early payment discounts.',
      'AP is part of working capital: Current Assets - Current Liabilities = Working Capital.',
      'When AP increases, cash flow from operations decreases on the cash flow statement.',
    ],
    journalEntry: {
      description: 'Received inventory worth $8,000 on account (Net 30)',
      entries: [
        { account: 'Inventory (1400)', debit: 8000 },
        { account: 'Accounts Payable (2000)', credit: 8000 },
      ],
    },
  },
  {
    id: 'accounts-receivable',
    title: 'Accounts Receivable',
    category: 'Assets',
    icon: 'trending_up',
    definition:
      'Accounts Receivable (AR) is an asset account representing amounts owed to a company by customers for goods or services delivered on credit. AR reflects revenue that has been earned but not yet collected. It is a current asset expected to be converted to cash within 30-90 days.',
    businessExample:
      'Sunrise Consulting completes a $15,000 project for a client and sends an invoice with Net 45 payment terms. The accountant records a debit to Accounts Receivable (asset increases — money is owed) and a credit to Service Revenue (revenue is earned). When the client pays three weeks later, Cash is debited and Accounts Receivable is credited.',
    keyPoints: [
      'AR is listed on the balance sheet as a current asset.',
      'The AR aging report categorizes outstanding invoices by how long they have been unpaid (0-30, 31-60, 61-90 days).',
      'Allowance for Doubtful Accounts is a contra-asset to AR that estimates uncollectible amounts.',
      'Days Sales Outstanding (DSO) measures how long it takes on average to collect AR.',
      'When AR increases, revenue is earned but not yet collected — important for cash flow analysis.',
    ],
    journalEntry: {
      description: 'Completed consulting service worth $15,000 on credit',
      entries: [
        { account: 'Accounts Receivable (1200)', debit: 15000 },
        { account: 'Service Revenue (4100)', credit: 15000 },
      ],
    },
  },
  {
    id: 'trial-balance',
    title: 'Trial Balance',
    category: 'Reporting',
    icon: 'balance',
    definition:
      'A Trial Balance is a listing of all general ledger account balances at a specific point in time. Its purpose is to verify that total debits equal total credits, confirming the mathematical accuracy of the general ledger before financial statements are prepared. An adjusted trial balance includes adjusting entries; an unadjusted trial balance does not.',
    businessExample:
      'At the end of November, the accounting team at MidWest Manufacturing pulls a trial balance. They list every GL account with its current balance in either the debit or credit column. After adding up both columns, debits total $425,000 and credits total $425,000. The trial balance is in balance, confirming no mathematical errors were made during the month.',
    keyPoints: [
      'A balanced trial balance does NOT guarantee there are no errors — only that debits equal credits.',
      'Errors that still pass: missing an entry entirely, duplicating an entry, entering wrong amounts in both columns.',
      'The trial balance is a step in the accounting cycle, used to prepare financial statements.',
      'Adjusted Trial Balance includes month-end adjusting entries (accruals, deferrals, depreciation).',
      'If the trial balance does not balance, a transposition error or mathematical error is likely.',
    ],
  },
  {
    id: 'month-end-close',
    title: 'Month-End Close',
    category: 'Process',
    icon: 'event_available',
    definition:
      'Month-End Close is the process of completing all accounting activities for a month to ensure financial records are accurate and ready for reporting. It involves reconciling accounts, recording adjusting journal entries, reviewing the trial balance, and producing financial statements. A clean close ensures management has timely, accurate financial information.',
    businessExample:
      'On the last day of October, the accounting team at Riverstone Retail begins their close checklist: they reconcile the bank statement to the GL, record accrued payroll of $12,500, record depreciation of $3,000, confirm all vendor invoices are recorded, and run the adjusted trial balance. After all items are cleared, they produce the October income statement and balance sheet for management review.',
    keyPoints: [
      'Key close tasks: bank reconciliation, accruals, deferrals, depreciation, prepaid amortization.',
      'Accruals record expenses or revenue that have occurred but have not yet been invoiced or paid.',
      'Deferrals move previously recorded entries to the correct period (e.g., prepaid insurance expensed monthly).',
      'The close calendar defines deadlines for each task to ensure the financial statements are ready on time.',
      'Hard close (permanent) vs. soft close (preliminary) — a hard close finalizes the period.',
    ],
    journalEntry: {
      description: 'Recording accrued salaries of $12,500 at month-end',
      entries: [
        { account: 'Salaries Expense (5000)', debit: 12500 },
        { account: 'Accrued Salaries Payable (2100)', credit: 12500 },
      ],
    },
  },
  {
    id: 'fixed-assets',
    title: 'Fixed Assets & Depreciation',
    category: 'Assets',
    icon: 'precision_manufacturing',
    definition:
      'Fixed Assets (also called Property, Plant & Equipment or PP&E) are long-term tangible assets used in business operations, such as buildings, machinery, and vehicles. Depreciation is the systematic allocation of an asset\'s cost over its useful life, reducing the asset\'s book value each period and recording a depreciation expense.',
    businessExample:
      'Pacific Logistics buys a delivery truck for $45,000. The truck is expected to last 5 years with a $5,000 salvage value. Using the straight-line method: Annual Depreciation = ($45,000 - $5,000) / 5 = $8,000 per year. Each month, the accountant records $667 of depreciation expense, reducing the truck\'s book value until it reaches $5,000 at retirement.',
    keyPoints: [
      'Fixed assets are capitalized (recorded as an asset) rather than immediately expensed.',
      'Straight-Line Depreciation: (Cost - Salvage Value) / Useful Life = Annual Depreciation.',
      'Accumulated Depreciation is a contra-asset account that reduces the asset\'s carrying value on the balance sheet.',
      'Book Value = Original Cost - Accumulated Depreciation.',
      'When an asset is disposed of, the asset and accumulated depreciation accounts are removed and any gain/loss is recorded.',
    ],
    journalEntry: {
      description: 'Monthly depreciation on delivery truck ($8,000 / 12 = $667)',
      entries: [
        { account: 'Depreciation Expense (5500)', debit: 667 },
        { account: 'Accumulated Depreciation - Vehicles (1520)', credit: 667 },
      ],
    },
  },
];
