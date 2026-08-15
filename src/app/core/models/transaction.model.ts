export interface Transaction {
  transactionId: string;
  date: string;
  description: string;
  accountNumber: string;
  accountName: string;
  debit: number;
  credit: number;
  department: string;
  reference: string;
  hasError?: boolean;
  errorDescription?: string;
}

export interface TransactionGroup {
  groupId: string;
  description: string;
  transactions: Transaction[];
}
