export interface JournalPracticeQuestion {
  id: number;
  scenario: string;
  amount: number;
  hint?: string;
  correctDebitAccount: string;
  correctCreditAccount: string;
  explanation: string;
  debitOptions: string[];
  creditOptions: string[];
}

export interface JournalPracticeAttempt {
  questionId: number;
  scenarioTitle: string;
  correct: boolean;
  date: string;
}
