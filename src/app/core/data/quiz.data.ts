import { QuizQuestion } from '../models/quiz.model';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Fundamentals',
    question: 'Which of the following accounts has a normal DEBIT balance?',
    options: ['Accounts Payable', 'Sales Revenue', 'Cash', 'Common Stock'],
    correctIndex: 2,
    explanation:
      'Cash is an asset account, and asset accounts have a normal DEBIT balance. They increase with a debit and decrease with a credit.',
  },
  {
    id: 2,
    category: 'Fundamentals',
    question: 'The accounting equation is best represented as:',
    options: [
      'Assets = Revenue − Expenses',
      'Assets = Liabilities + Equity',
      'Liabilities = Assets + Equity',
      'Equity = Assets − Revenue',
    ],
    correctIndex: 1,
    explanation:
      'The fundamental accounting equation is Assets = Liabilities + Equity. Every financial transaction must keep this equation in balance.',
  },
  {
    id: 3,
    category: 'Journal Entries',
    question: 'When a company pays cash for rent, which journal entry is correct?',
    options: [
      'Debit Cash; Credit Rent Expense',
      'Debit Rent Expense; Credit Accounts Payable',
      'Debit Rent Expense; Credit Cash',
      'Debit Cash; Credit Prepaid Rent',
    ],
    correctIndex: 2,
    explanation:
      'Paying rent in cash increases Rent Expense (debit) and decreases Cash (credit). Expenses increase with a debit, and assets decrease with a credit.',
  },
  {
    id: 4,
    category: 'Accounts Payable',
    question: 'Accounts Payable is classified as which type of account?',
    options: ['Asset', 'Expense', 'Revenue', 'Liability'],
    correctIndex: 3,
    explanation:
      'Accounts Payable is a current LIABILITY because it represents amounts the company owes to vendors or suppliers.',
  },
  {
    id: 5,
    category: 'Accounts Receivable',
    question: 'When a customer owes a company money for services already delivered, the company records:',
    options: [
      'Debit Cash; Credit Service Revenue',
      'Debit Accounts Receivable; Credit Service Revenue',
      'Debit Service Revenue; Credit Accounts Receivable',
      'Debit Accounts Payable; Credit Service Revenue',
    ],
    correctIndex: 1,
    explanation:
      'Revenue is earned when the service is delivered, not when cash is received. The company records AR (asset) as a debit because money is owed, and credits Service Revenue.',
  },
  {
    id: 6,
    category: 'Trial Balance',
    question: 'A trial balance proves that:',
    options: [
      'No errors were made in any transactions',
      'Total debits equal total credits in the ledger',
      'All accounts are accurate and complete',
      'Financial statements are ready to publish',
    ],
    correctIndex: 1,
    explanation:
      'A trial balance only verifies that total debits equal total credits. It does NOT guarantee the absence of errors — transactions could be missing or duplicated yet still balance.',
  },
  {
    id: 7,
    category: 'Debit and Credit',
    question: 'Which of the following correctly describes a credit to Accounts Payable?',
    options: [
      'The company paid a supplier invoice',
      'The company purchased goods on account',
      'The company recorded a customer payment',
      'The company wrote off a bad debt',
    ],
    correctIndex: 1,
    explanation:
      'When a company purchases goods on account (on credit), it CREDITS Accounts Payable (liability increases) and debits the appropriate asset or expense account.',
  },
  {
    id: 8,
    category: 'Fixed Assets',
    question: 'Straight-line depreciation on a $20,000 asset with $2,000 salvage value and 5-year life is:',
    options: ['$4,000 per year', '$3,600 per year', '$2,000 per year', '$18,000 per year'],
    correctIndex: 1,
    explanation:
      'Straight-line depreciation = (Cost - Salvage Value) / Useful Life = ($20,000 - $2,000) / 5 = $18,000 / 5 = $3,600 per year.',
  },
  {
    id: 9,
    category: 'Month-End Close',
    question: 'Which of the following is an example of an ACCRUAL journal entry?',
    options: [
      'Recording depreciation expense',
      'Recording revenue earned but not yet invoiced',
      'Amortizing prepaid insurance',
      'Recording a customer payment received',
    ],
    correctIndex: 1,
    explanation:
      'Accruals recognize revenue or expenses that have occurred but have not yet been billed or paid. Recording earned but uninvoiced revenue is an accrual entry.',
  },
  {
    id: 10,
    category: 'General Ledger',
    question: 'The Chart of Accounts is best described as:',
    options: [
      'A list of all customer invoices',
      'A report of all bank transactions',
      'An organized list of all GL accounts used by a company',
      'A summary of the monthly income statement',
    ],
    correctIndex: 2,
    explanation:
      'The Chart of Accounts is an organized index of all general ledger accounts used by a company, each assigned a unique account number.',
  },
  {
    id: 11,
    category: 'Accounts Receivable',
    question: 'The "Allowance for Doubtful Accounts" is classified as:',
    options: ['A liability', 'A contra-asset', 'An expense', 'An equity account'],
    correctIndex: 1,
    explanation:
      'Allowance for Doubtful Accounts is a CONTRA-ASSET account that offsets Accounts Receivable on the balance sheet to reflect the estimated uncollectible portion.',
  },
  {
    id: 12,
    category: 'Journal Entries',
    question: 'A compound journal entry is one that:',
    options: [
      'Has an error that must be corrected',
      'Involves only cash transactions',
      'Involves more than two accounts',
      'Is recorded at year-end only',
    ],
    correctIndex: 2,
    explanation:
      'A compound journal entry involves more than two accounts in a single entry, but total debits must still equal total credits.',
  },
  {
    id: 13,
    category: 'Fixed Assets',
    question: 'Accumulated Depreciation is classified as:',
    options: ['An expense account', 'A contra-asset account', 'A liability account', 'A revenue account'],
    correctIndex: 1,
    explanation:
      'Accumulated Depreciation is a contra-asset account that reduces the carrying (book) value of a fixed asset on the balance sheet.',
  },
  {
    id: 14,
    category: 'Fundamentals',
    question: 'Which type of account is increased by a CREDIT entry?',
    options: ['Asset', 'Expense', 'Liability', 'Dividends'],
    correctIndex: 2,
    explanation:
      'Liability accounts have a normal CREDIT balance and are increased with a credit. Assets, expenses, and dividends have normal debit balances.',
  },
  {
    id: 15,
    category: 'Month-End Close',
    question: 'A bank reconciliation is performed to:',
    options: [
      'Record all expenses for the period',
      'Match the GL cash balance with the bank statement balance',
      'Calculate depreciation for all fixed assets',
      'Accrue all unpaid liabilities',
    ],
    correctIndex: 1,
    explanation:
      'A bank reconciliation reconciles the company\'s general ledger cash balance with the bank statement balance, identifying timing differences and errors.',
  },
];
