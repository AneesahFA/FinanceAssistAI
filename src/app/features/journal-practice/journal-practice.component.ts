import { Component, OnInit } from '@angular/core';
import { JournalPracticeService, JournalFeedback } from '../../core/services/journal-practice.service';
import { ProgressService } from '../../core/services/progress.service';
import { JournalPracticeQuestion } from '../../core/models/journal-entry.model';

@Component({
  selector: 'app-journal-practice',
  templateUrl: './journal-practice.component.html',
  styleUrls: ['./journal-practice.component.scss'],
})
export class JournalPracticeComponent implements OnInit {
  questions: JournalPracticeQuestion[] = [];
  currentIndex = 0;
  selectedDebit = '';
  selectedCredit = '';
  amountInput = '';
  feedback: JournalFeedback | null = null;
  formError = '';
  sessionCorrect = 0;
  sessionTotal = 0;
  finished = false;

  get currentQuestion(): JournalPracticeQuestion | null {
    return this.questions[this.currentIndex] ?? null;
  }

  get progressPct(): number {
    return this.questions.length > 0
      ? Math.round((this.currentIndex / this.questions.length) * 100)
      : 0;
  }

  constructor(
    private practiceService: JournalPracticeService,
    private progressService: ProgressService
  ) {}

  ngOnInit(): void {
    this.questions = this.practiceService.getQuestions();
  }

  submit(): void {
    this.formError = '';

    if (!this.selectedDebit) {
      this.formError = 'Please select a debit account.';
      return;
    }
    if (!this.selectedCredit) {
      this.formError = 'Please select a credit account.';
      return;
    }

    const amount = parseFloat(String(this.amountInput));
    if (String(this.amountInput).trim() === '' || isNaN(amount) || amount <= 0) {
      this.formError = 'Please enter a valid positive amount.';
      return;
    }

    if (!this.currentQuestion) return;

    this.feedback = this.practiceService.validateAnswer(this.currentQuestion, {
      debitAccount: this.selectedDebit,
      creditAccount: this.selectedCredit,
      amount,
    });

    this.sessionTotal++;
    if (this.feedback.correct) this.sessionCorrect++;

    this.progressService.savePracticeAttempt({
      questionId: this.currentQuestion.id,
      scenarioTitle: `Q${this.currentQuestion.id}: ${this.currentQuestion.scenario.slice(0, 50)}…`,
      correct: this.feedback.correct,
      date: new Date().toISOString(),
    });
  }

  next(): void {
    this.feedback = null;
    this.selectedDebit = '';
    this.selectedCredit = '';
    this.amountInput = '';
    this.formError = '';

    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
    } else {
      this.finished = true;
    }
  }

  restart(): void {
    this.currentIndex = 0;
    this.sessionCorrect = 0;
    this.sessionTotal = 0;
    this.feedback = null;
    this.selectedDebit = '';
    this.selectedCredit = '';
    this.amountInput = '';
    this.formError = '';
    this.finished = false;
    this.questions = this.practiceService.shuffleQuestions();
  }
}
