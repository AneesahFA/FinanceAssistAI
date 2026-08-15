import { Injectable } from '@angular/core';
import { JournalPracticeQuestion } from '../models/journal-entry.model';
import { PRACTICE_QUESTIONS } from '../data/journal-practice.data';

export interface JournalAnswer {
  debitAccount: string;
  creditAccount: string;
  amount: number | null;
}

export interface JournalFeedback {
  correct: boolean;
  debitCorrect: boolean;
  creditCorrect: boolean;
  amountCorrect: boolean;
  correctDebit: string;
  correctCredit: string;
  correctAmount: number;
  explanation: string;
}

@Injectable({ providedIn: 'root' })
export class JournalPracticeService {
  getQuestions(): JournalPracticeQuestion[] {
    return PRACTICE_QUESTIONS;
  }

  getQuestionById(id: number): JournalPracticeQuestion | undefined {
    return PRACTICE_QUESTIONS.find((q) => q.id === id);
  }

  validateAnswer(question: JournalPracticeQuestion, answer: JournalAnswer): JournalFeedback {
    const debitCorrect =
      answer.debitAccount.trim().toLowerCase() === question.correctDebitAccount.toLowerCase();
    const creditCorrect =
      answer.creditAccount.trim().toLowerCase() === question.correctCreditAccount.toLowerCase();
    const amountCorrect = answer.amount !== null && answer.amount === question.amount;
    const correct = debitCorrect && creditCorrect && amountCorrect;

    return {
      correct,
      debitCorrect,
      creditCorrect,
      amountCorrect,
      correctDebit: question.correctDebitAccount,
      correctCredit: question.correctCreditAccount,
      correctAmount: question.amount,
      explanation: question.explanation,
    };
  }

  shuffleQuestions(): JournalPracticeQuestion[] {
    const questions = [...PRACTICE_QUESTIONS];
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    return questions;
  }
}
