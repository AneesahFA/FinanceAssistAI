import { JournalPracticeQuestion } from '../models/journal-entry.model';

export const PRACTICE_QUESTIONS: JournalPracticeQuestion[] = [
  {
    id: 1,
    scenario:
      'Your company, Apex Solutions, receives $5,000 cash from a customer for consulting services completed today.',
    amount: 5000,
    hint: 'Cash is received (asset increases) and revenue is earned.',
    correctDebitAccount: 'Cash',
    correctCreditAccount: 'Service Revenue',
    explanation:
      'When cash is received for services, Cash (asset) increases — debit it. Service Revenue (revenue) is earned — credit it. Revenue accounts have a normal credit balance and increase with a credit.',
    debitOptions: ['Cash', 'Accounts Receivable', 'Service Revenue', 'Unearned Revenue'],
    creditOptions: ['Cash', 'Service Revenue', 'Accounts Payable', 'Salaries Expense'],
  },
  {
    id: 2,
    scenario:
      'Apex Solutions pays $1,200 cash to cover the monthly office rent for the current period.',
    amount: 1200,
    hint: 'An expense is incurred and cash leaves the business.',
    correctDebitAccount: 'Rent Expense',
    correctCreditAccount: 'Cash',
    explanation:
      'Rent Expense is incurred this period (expense increases — debit it). Cash is paid out (asset decreases — credit it). Expenses are debited when they increase.',
    debitOptions: ['Cash', 'Prepaid Rent', 'Rent Expense', 'Accounts Payable'],
    creditOptions: ['Rent Expense', 'Cash', 'Accounts Receivable', 'Service Revenue'],
  },
  {
    id: 3,
    scenario:
      'Apex Solutions purchases $3,500 of office equipment on credit from a vendor (Net 30 terms).',
    amount: 3500,
    hint: 'An asset is acquired but not yet paid — a liability is created.',
    correctDebitAccount: 'Office Equipment',
    correctCreditAccount: 'Accounts Payable',
    explanation:
      'Office Equipment (asset) increases — debit it. Since it was purchased on credit, Accounts Payable (liability) increases — credit it. Liabilities increase with a credit.',
    debitOptions: ['Cash', 'Office Equipment', 'Accounts Payable', 'Supplies Expense'],
    creditOptions: ['Office Equipment', 'Cash', 'Accounts Payable', 'Service Revenue'],
  },
  {
    id: 4,
    scenario:
      'Apex Solutions sends a $7,500 invoice to a client for a completed project. Payment is expected in 45 days.',
    amount: 7500,
    hint: 'Revenue is earned but cash has not been received yet — who owes the company money?',
    correctDebitAccount: 'Accounts Receivable',
    correctCreditAccount: 'Service Revenue',
    explanation:
      'The client owes Apex money, so Accounts Receivable (asset) increases — debit it. Revenue is earned when the service is delivered, not when cash is received — credit Service Revenue.',
    debitOptions: ['Cash', 'Accounts Receivable', 'Service Revenue', 'Unearned Revenue'],
    creditOptions: ['Accounts Receivable', 'Service Revenue', 'Cash', 'Accounts Payable'],
  },
  {
    id: 5,
    scenario:
      'Apex Solutions pays the $3,500 vendor invoice from Question 3 in full.',
    amount: 3500,
    hint: 'A previously recorded liability is being paid off with cash.',
    correctDebitAccount: 'Accounts Payable',
    correctCreditAccount: 'Cash',
    explanation:
      'Paying off a liability reduces Accounts Payable — debit it (liabilities decrease with a debit). Cash is paid out (asset decreases) — credit it.',
    debitOptions: ['Office Equipment', 'Accounts Payable', 'Cash', 'Accounts Receivable'],
    creditOptions: ['Accounts Payable', 'Cash', 'Office Equipment', 'Service Revenue'],
  },
  {
    id: 6,
    scenario:
      'Apex Solutions receives $7,500 cash from the client who was invoiced in Question 4.',
    amount: 7500,
    hint: 'Cash comes in and the receivable balance is cleared.',
    correctDebitAccount: 'Cash',
    correctCreditAccount: 'Accounts Receivable',
    explanation:
      'Cash is received (asset increases) — debit Cash. The receivable is no longer outstanding, so Accounts Receivable (asset) decreases — credit it.',
    debitOptions: ['Accounts Receivable', 'Cash', 'Service Revenue', 'Unearned Revenue'],
    creditOptions: ['Cash', 'Accounts Receivable', 'Service Revenue', 'Rent Expense'],
  },
  {
    id: 7,
    scenario:
      'Apex Solutions pays $2,400 for a 12-month business insurance policy, effective immediately.',
    amount: 2400,
    hint: 'The full benefit has not been used yet — is this an expense now or in the future?',
    correctDebitAccount: 'Prepaid Insurance',
    correctCreditAccount: 'Cash',
    explanation:
      'Since the 12-month policy provides future benefit, the full amount is recorded as Prepaid Insurance (an asset — debit it). Cash is paid out (asset decreases — credit it). Each month, $200 is moved from Prepaid Insurance to Insurance Expense.',
    debitOptions: ['Insurance Expense', 'Prepaid Insurance', 'Cash', 'Accounts Payable'],
    creditOptions: ['Prepaid Insurance', 'Cash', 'Insurance Expense', 'Accounts Receivable'],
  },
  {
    id: 8,
    scenario:
      'Apex Solutions receives a $10,000 deposit from a new client for a project starting next month.',
    amount: 10000,
    hint: 'Cash is received but the service has NOT been performed yet — has revenue been earned?',
    correctDebitAccount: 'Cash',
    correctCreditAccount: 'Unearned Revenue',
    explanation:
      'Cash is received (asset increases — debit it). The service has not been delivered yet, so revenue is NOT earned. This creates Unearned Revenue, a liability — credit it. Revenue is recognized only when earned.',
    debitOptions: ['Accounts Receivable', 'Cash', 'Service Revenue', 'Unearned Revenue'],
    creditOptions: ['Cash', 'Unearned Revenue', 'Service Revenue', 'Accounts Payable'],
  },
  {
    id: 9,
    scenario:
      'Apex Solutions records monthly depreciation of $500 on its office equipment.',
    amount: 500,
    hint: 'The equipment\'s value is being allocated as an expense, not directly to the asset account.',
    correctDebitAccount: 'Depreciation Expense',
    correctCreditAccount: 'Accumulated Depreciation',
    explanation:
      'Depreciation Expense (expense) increases — debit it. The credit goes to Accumulated Depreciation, a contra-asset account that reduces the book value of the equipment, rather than directly reducing the asset account.',
    debitOptions: ['Office Equipment', 'Depreciation Expense', 'Cash', 'Accumulated Depreciation'],
    creditOptions: ['Depreciation Expense', 'Accumulated Depreciation', 'Cash', 'Office Equipment'],
  },
  {
    id: 10,
    scenario:
      'Apex Solutions pays employees $8,000 in wages for the current pay period.',
    amount: 8000,
    hint: 'Employees are paid for their work — an expense is incurred and cash decreases.',
    correctDebitAccount: 'Wages Expense',
    correctCreditAccount: 'Cash',
    explanation:
      'Wages Expense (expense) increases when employees are paid for their work — debit it. Cash is paid out (asset decreases) — credit it.',
    debitOptions: ['Cash', 'Wages Payable', 'Wages Expense', 'Accounts Payable'],
    creditOptions: ['Wages Expense', 'Cash', 'Accounts Receivable', 'Service Revenue'],
  },
];
