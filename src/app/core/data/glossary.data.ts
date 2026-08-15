import { GlossaryTerm } from '../models/glossary.model';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Accounts Payable',
    definition:
      'A current liability account representing amounts a company owes to suppliers for goods or services received but not yet paid. Typically due within 30-90 days.',
    category: 'Liabilities',
    relatedTerms: ['Liability', 'Accounts Receivable', 'General Ledger'],
  },
  {
    term: 'Accounts Receivable',
    definition:
      'A current asset account representing amounts owed to a company by customers for goods or services delivered on credit but not yet collected.',
    category: 'Assets',
    relatedTerms: ['Asset', 'Accounts Payable', 'Revenue'],
  },
  {
    term: 'Accrual',
    definition:
      'An accounting method that recognizes revenue when earned and expenses when incurred, regardless of when cash is received or paid. Required by GAAP for most businesses.',
    category: 'Concepts',
    relatedTerms: ['Expense', 'Revenue', 'Deferral', 'Month-End Close'],
  },
  {
    term: 'Accumulated Depreciation',
    definition:
      'A contra-asset account that accumulates all depreciation expense charged against a fixed asset since its acquisition. It reduces the carrying (book) value of the asset on the balance sheet.',
    category: 'Assets',
    relatedTerms: ['Depreciation', 'Fixed Assets', 'Book Value'],
  },
  {
    term: 'Asset',
    definition:
      'A resource owned or controlled by a company that has economic value and is expected to provide future benefit. Assets are listed on the balance sheet and include cash, inventory, equipment, and buildings.',
    category: 'Assets',
    relatedTerms: ['Liability', 'Equity', 'Balance Sheet'],
  },
  {
    term: 'Balance Sheet',
    definition:
      'A financial statement that reports a company\'s assets, liabilities, and shareholders\' equity at a specific point in time. Summarized by: Assets = Liabilities + Equity.',
    category: 'Financial Statements',
    relatedTerms: ['Asset', 'Liability', 'Equity'],
  },
  {
    term: 'Book Value',
    definition:
      'The net value of an asset as recorded on the balance sheet, calculated as: Original Cost minus Accumulated Depreciation.',
    category: 'Assets',
    relatedTerms: ['Accumulated Depreciation', 'Fixed Assets', 'Depreciation'],
  },
  {
    term: 'Chart of Accounts',
    definition:
      'An organized index listing all general ledger accounts used by a company. Each account is assigned a unique number and name, categorized by type (asset, liability, equity, revenue, expense).',
    category: 'Concepts',
    relatedTerms: ['General Ledger', 'Journal Entry'],
  },
  {
    term: 'Credit',
    definition:
      'An entry on the right side of a T-account. Credits increase liability, equity, and revenue accounts; credits decrease asset and expense accounts.',
    category: 'Fundamentals',
    relatedTerms: ['Debit', 'Journal Entry', 'Double-Entry Bookkeeping'],
  },
  {
    term: 'Debit',
    definition:
      'An entry on the left side of a T-account. Debits increase asset and expense accounts; debits decrease liability, equity, and revenue accounts.',
    category: 'Fundamentals',
    relatedTerms: ['Credit', 'Journal Entry', 'Double-Entry Bookkeeping'],
  },
  {
    term: 'Deferral',
    definition:
      'A transaction where cash has been paid or received but the expense or revenue is recognized in a future period. Examples: prepaid expenses, unearned revenue.',
    category: 'Concepts',
    relatedTerms: ['Accrual', 'Prepaid Expense', 'Unearned Revenue'],
  },
  {
    term: 'Depreciation',
    definition:
      'The systematic allocation of a fixed asset\'s cost over its useful life as an expense. Methods include straight-line, declining balance, and units-of-production.',
    category: 'Assets',
    relatedTerms: ['Fixed Assets', 'Accumulated Depreciation', 'Book Value'],
  },
  {
    term: 'Double-Entry Bookkeeping',
    definition:
      'An accounting system where every transaction affects at least two accounts. For every debit, there must be an equal and offsetting credit. This keeps the accounting equation balanced.',
    category: 'Fundamentals',
    relatedTerms: ['Debit', 'Credit', 'Journal Entry', 'Trial Balance'],
  },
  {
    term: 'Equity',
    definition:
      'The residual interest in a company\'s assets after all liabilities are deducted. Calculated as: Assets minus Liabilities. Also called shareholders\' equity or owner\'s equity. Includes common stock, retained earnings, and additional paid-in capital.',
    category: 'Equity',
    relatedTerms: ['Asset', 'Liability', 'Retained Earnings'],
  },
  {
    term: 'Expense',
    definition:
      'The cost of resources consumed in operating a business to generate revenue. Examples include rent, salaries, utilities, depreciation, and insurance. Expenses decrease equity.',
    category: 'Income Statement',
    relatedTerms: ['Revenue', 'Income Statement', 'Accrual'],
  },
  {
    term: 'Fixed Assets',
    definition:
      'Long-term tangible assets used in business operations for more than one year. Also called Property, Plant & Equipment (PP&E). Examples: buildings, machinery, vehicles.',
    category: 'Assets',
    relatedTerms: ['Depreciation', 'Accumulated Depreciation', 'Book Value'],
  },
  {
    term: 'General Ledger',
    definition:
      'The master record of all financial transactions of a business, organized by account. It is the foundation from which financial statements are prepared. Contains all debit and credit entries.',
    category: 'Concepts',
    relatedTerms: ['Journal Entry', 'Chart of Accounts', 'Trial Balance'],
  },
  {
    term: 'Income Statement',
    definition:
      'A financial statement that reports a company\'s revenues, expenses, and net income or loss over a specific period (monthly, quarterly, or annually). Also called the Profit & Loss Statement (P&L).',
    category: 'Financial Statements',
    relatedTerms: ['Revenue', 'Expense', 'Net Income'],
  },
  {
    term: 'Journal Entry',
    definition:
      'A formal record of a financial transaction that identifies the date, accounts debited and credited, amounts, and a brief description. Entries are recorded in the general journal before being posted to the GL.',
    category: 'Fundamentals',
    relatedTerms: ['Debit', 'Credit', 'General Ledger'],
  },
  {
    term: 'Liability',
    definition:
      'An obligation a company owes to outside parties, representing claims against the company\'s assets. Examples include accounts payable, bank loans, and accrued expenses. Liabilities are listed on the balance sheet.',
    category: 'Liabilities',
    relatedTerms: ['Asset', 'Equity', 'Accounts Payable'],
  },
  {
    term: 'Net Income',
    definition:
      'The profit remaining after all expenses, taxes, and costs are subtracted from total revenue. Calculated as: Net Income = Revenue - Expenses. Net income increases retained earnings.',
    category: 'Income Statement',
    relatedTerms: ['Revenue', 'Expense', 'Retained Earnings'],
  },
  {
    term: 'Prepaid Expense',
    definition:
      'An asset account representing expenses paid in advance before the related service or benefit is consumed. Examples: prepaid insurance, prepaid rent. Expensed as the benefit is used.',
    category: 'Assets',
    relatedTerms: ['Deferral', 'Expense', 'Accrual'],
  },
  {
    term: 'Retained Earnings',
    definition:
      'Cumulative net income retained in the business after dividends are distributed. Part of shareholders\' equity. Increases with net income; decreases with net losses and dividends.',
    category: 'Equity',
    relatedTerms: ['Equity', 'Net Income', 'Dividends'],
  },
  {
    term: 'Revenue',
    definition:
      'Income earned from normal business activities, such as selling goods or providing services. Revenue increases equity. Recognized when earned under the accrual basis.',
    category: 'Income Statement',
    relatedTerms: ['Expense', 'Net Income', 'Accrual'],
  },
  {
    term: 'Trial Balance',
    definition:
      'A summary listing of all general ledger account balances at a specific date, organized into debit and credit columns. Used to verify that total debits equal total credits before preparing financial statements.',
    category: 'Reporting',
    relatedTerms: ['General Ledger', 'Adjusted Trial Balance', 'Financial Statements'],
  },
  {
    term: 'Unearned Revenue',
    definition:
      'A liability account representing cash received from customers for goods or services not yet delivered. Recognized as revenue only when the service is performed or goods are delivered.',
    category: 'Liabilities',
    relatedTerms: ['Revenue', 'Deferral', 'Liability'],
  },
  {
    term: 'Working Capital',
    definition:
      'A measure of short-term financial health. Calculated as: Current Assets minus Current Liabilities. Positive working capital indicates a company can cover its short-term obligations.',
    category: 'Financial Analysis',
    relatedTerms: ['Asset', 'Liability', 'Accounts Payable', 'Accounts Receivable'],
  },
];
