import { TransactionGroup } from '../models/transaction.model';

export const TRANSACTION_GROUPS: TransactionGroup[] = [
  {
    groupId: 'TXG-001',
    description: 'Office Supply Purchase — Balanced',
    transactions: [
      {
        transactionId: 'TXN-1001',
        date: '2024-01-05',
        description: 'Office supplies purchased on account',
        accountNumber: '5200',
        accountName: 'Supplies Expense',
        debit: 450,
        credit: 0,
        department: 'Administration',
        reference: 'PO-2024-001',
      },
      {
        transactionId: 'TXN-1002',
        date: '2024-01-05',
        description: 'Office supplies purchased on account',
        accountNumber: '2000',
        accountName: 'Accounts Payable',
        debit: 0,
        credit: 450,
        department: 'Administration',
        reference: 'PO-2024-001',
      },
    ],
  },
  {
    groupId: 'TXG-002',
    description: 'Client Invoice — Balanced',
    transactions: [
      {
        transactionId: 'TXN-1003',
        date: '2024-01-10',
        description: 'Invoice sent to client for consulting services',
        accountNumber: '1200',
        accountName: 'Accounts Receivable',
        debit: 12000,
        credit: 0,
        department: 'Consulting',
        reference: 'INV-2024-055',
      },
      {
        transactionId: 'TXN-1004',
        date: '2024-01-10',
        description: 'Invoice sent to client for consulting services',
        accountNumber: '4100',
        accountName: 'Service Revenue',
        debit: 0,
        credit: 12000,
        department: 'Consulting',
        reference: 'INV-2024-055',
      },
    ],
  },
  {
    groupId: 'TXG-003',
    description: 'Payroll Payment — Balanced',
    transactions: [
      {
        transactionId: 'TXN-1005',
        date: '2024-01-15',
        description: 'Semi-monthly payroll disbursement',
        accountNumber: '5000',
        accountName: 'Salaries Expense',
        debit: 28500,
        credit: 0,
        department: 'All Departments',
        reference: 'PR-2024-01A',
      },
      {
        transactionId: 'TXN-1006',
        date: '2024-01-15',
        description: 'Semi-monthly payroll disbursement',
        accountNumber: '1000',
        accountName: 'Cash',
        debit: 0,
        credit: 28500,
        department: 'All Departments',
        reference: 'PR-2024-01A',
      },
    ],
  },
  {
    groupId: 'TXG-004',
    description: 'Equipment Purchase — UNBALANCED (intentional error)',
    transactions: [
      {
        transactionId: 'TXN-1007',
        date: '2024-01-18',
        description: 'Purchased server equipment for IT department',
        accountNumber: '1510',
        accountName: 'Computer Equipment',
        debit: 9500,
        credit: 0,
        department: 'IT',
        reference: 'PO-2024-012',
        hasError: true,
        errorDescription: 'Debit amount $9,500 does not match credit amount $9,050 — likely a data entry error (transposition: 95 vs 90).',
      },
      {
        transactionId: 'TXN-1008',
        date: '2024-01-18',
        description: 'Purchased server equipment for IT department',
        accountNumber: '2000',
        accountName: 'Accounts Payable',
        debit: 0,
        credit: 9050,
        department: 'IT',
        reference: 'PO-2024-012',
        hasError: true,
        errorDescription: 'Credit amount $9,050 does not match debit amount $9,500 — entry is unbalanced.',
      },
    ],
  },
  {
    groupId: 'TXG-005',
    description: 'Insurance Payment — Balanced',
    transactions: [
      {
        transactionId: 'TXN-1009',
        date: '2024-01-20',
        description: 'Annual business insurance premium paid',
        accountNumber: '1300',
        accountName: 'Prepaid Insurance',
        debit: 3600,
        credit: 0,
        department: 'Administration',
        reference: 'CHK-10042',
      },
      {
        transactionId: 'TXN-1010',
        date: '2024-01-20',
        description: 'Annual business insurance premium paid',
        accountNumber: '1000',
        accountName: 'Cash',
        debit: 0,
        credit: 3600,
        department: 'Administration',
        reference: 'CHK-10042',
      },
    ],
  },
  {
    groupId: 'TXG-006',
    description: 'Customer Payment Received — Balanced',
    transactions: [
      {
        transactionId: 'TXN-1011',
        date: '2024-01-22',
        description: 'Cash received from client for INV-2024-055',
        accountNumber: '1000',
        accountName: 'Cash',
        debit: 12000,
        credit: 0,
        department: 'Consulting',
        reference: 'INV-2024-055',
      },
      {
        transactionId: 'TXN-1012',
        date: '2024-01-22',
        description: 'Cash received from client for INV-2024-055',
        accountNumber: '1200',
        accountName: 'Accounts Receivable',
        debit: 0,
        credit: 12000,
        department: 'Consulting',
        reference: 'INV-2024-055',
      },
    ],
  },
  {
    groupId: 'TXG-007',
    description: 'Depreciation Entry — WRONG ACCOUNT (intentional error)',
    transactions: [
      {
        transactionId: 'TXN-1013',
        date: '2024-01-31',
        description: 'Monthly depreciation on office equipment',
        accountNumber: '5500',
        accountName: 'Depreciation Expense',
        debit: 750,
        credit: 0,
        department: 'Administration',
        reference: 'AJE-2024-001',
      },
      {
        transactionId: 'TXN-1014',
        date: '2024-01-31',
        description: 'Monthly depreciation on office equipment — credited to wrong account',
        accountNumber: '1510',
        accountName: 'Computer Equipment',
        debit: 0,
        credit: 750,
        department: 'Administration',
        reference: 'AJE-2024-001',
        hasError: true,
        errorDescription: 'Depreciation should credit "Accumulated Depreciation" (account 1511), not the asset account directly (account 1510). This reduces the asset balance instead of accumulating depreciation separately.',
      },
    ],
  },
  {
    groupId: 'TXG-008',
    description: 'Month-End Rent Accrual — Balanced',
    transactions: [
      {
        transactionId: 'TXN-1015',
        date: '2024-01-31',
        description: 'Accrued office rent not yet invoiced',
        accountNumber: '5100',
        accountName: 'Rent Expense',
        debit: 4200,
        credit: 0,
        department: 'Administration',
        reference: 'AJE-2024-002',
      },
      {
        transactionId: 'TXN-1016',
        date: '2024-01-31',
        description: 'Accrued office rent not yet invoiced',
        accountNumber: '2100',
        accountName: 'Accrued Liabilities',
        debit: 0,
        credit: 4200,
        department: 'Administration',
        reference: 'AJE-2024-002',
      },
    ],
  },
];

export const CSV_HEADER =
  'Transaction ID,Date,Description,Account Number,Account Name,Debit,Credit,Department,Reference\n';

export function generateCSVContent(): string {
  const rows: string[] = [];
  rows.push(CSV_HEADER.trim());
  TRANSACTION_GROUPS.forEach((group) => {
    group.transactions.forEach((tx) => {
      rows.push(
        [
          tx.transactionId,
          tx.date,
          `"${tx.description}"`,
          tx.accountNumber,
          `"${tx.accountName}"`,
          tx.debit,
          tx.credit,
          `"${tx.department}"`,
          tx.reference,
        ].join(',')
      );
    });
  });
  return rows.join('\n');
}
