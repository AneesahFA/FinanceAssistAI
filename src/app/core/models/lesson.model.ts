export interface JournalEntryLine {
  account: string;
  debit?: number;
  credit?: number;
}

export interface JournalEntryExample {
  description: string;
  entries: JournalEntryLine[];
}

export interface Lesson {
  id: string;
  title: string;
  category: string;
  icon: string;
  definition: string;
  businessExample: string;
  keyPoints: string[];
  journalEntry?: JournalEntryExample;
}
