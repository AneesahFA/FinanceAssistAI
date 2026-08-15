import { Injectable } from '@angular/core';
import { Lesson } from '../models/lesson.model';
import { GlossaryTerm } from '../models/glossary.model';
import { QuizQuestion } from '../models/quiz.model';
import { TransactionGroup } from '../models/transaction.model';
import { LESSONS } from '../data/lessons.data';
import { GLOSSARY_TERMS } from '../data/glossary.data';
import { QUIZ_QUESTIONS } from '../data/quiz.data';
import { TRANSACTION_GROUPS, generateCSVContent } from '../data/transactions.data';

@Injectable({ providedIn: 'root' })
export class AccountingKnowledgeService {
  getLessons(): Lesson[] {
    return LESSONS;
  }

  getLessonById(id: string): Lesson | undefined {
    return LESSONS.find((l) => l.id === id);
  }

  getLessonsByCategory(category: string): Lesson[] {
    return LESSONS.filter((l) => l.category === category);
  }

  getGlossaryTerms(): GlossaryTerm[] {
    return [...GLOSSARY_TERMS].sort((a, b) => a.term.localeCompare(b.term));
  }

  searchGlossary(query: string): GlossaryTerm[] {
    if (!query || query.trim() === '') {
      return this.getGlossaryTerms();
    }
    const lower = query.toLowerCase().trim();
    return GLOSSARY_TERMS.filter(
      (t) =>
        t.term.toLowerCase().includes(lower) ||
        t.definition.toLowerCase().includes(lower) ||
        t.category.toLowerCase().includes(lower)
    ).sort((a, b) => a.term.localeCompare(b.term));
  }

  getQuizQuestions(): QuizQuestion[] {
    return QUIZ_QUESTIONS;
  }

  getTransactionGroups(): TransactionGroup[] {
    return TRANSACTION_GROUPS;
  }

  downloadSampleCSV(): void {
    const content = generateCSVContent();
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'finance-assist-sample-transactions.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  }
}
