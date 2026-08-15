import { Component, OnInit } from '@angular/core';
import { AccountingKnowledgeService } from '../../core/services/accounting-knowledge.service';
import { ProgressService } from '../../core/services/progress.service';
import { QuizQuestion } from '../../core/models/quiz.model';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss'],
})
export class QuizComponent implements OnInit {
  questions: QuizQuestion[] = [];
  currentIndex = 0;
  selectedOption: number | null = null;
  submitted = false;
  finished = false;
  score = 0;

  get currentQuestion(): QuizQuestion | null {
    return this.questions[this.currentIndex] ?? null;
  }

  get progressPct(): number {
    return this.questions.length > 0
      ? Math.round((this.currentIndex / this.questions.length) * 100)
      : 0;
  }

  get percentage(): number {
    return this.questions.length > 0
      ? Math.round((this.score / this.questions.length) * 100)
      : 0;
  }

  get grade(): string {
    if (this.percentage >= 90) return 'Excellent!';
    if (this.percentage >= 75) return 'Great Job!';
    if (this.percentage >= 60) return 'Good Effort!';
    return 'Keep Practicing!';
  }

  constructor(
    private knowledgeService: AccountingKnowledgeService,
    private progressService: ProgressService
  ) {}

  ngOnInit(): void {
    this.questions = this.knowledgeService.getQuizQuestions();
  }

  selectOption(index: number): void {
    if (!this.submitted) {
      this.selectedOption = index;
    }
  }

  submitAnswer(): void {
    if (this.selectedOption === null || !this.currentQuestion) return;
    this.submitted = true;
    if (this.selectedOption === this.currentQuestion.correctIndex) {
      this.score++;
    }
  }

  next(): void {
    this.submitted = false;
    this.selectedOption = null;
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
    } else {
      this.finished = true;
      this.progressService.saveQuizScore({
        date: new Date().toISOString(),
        score: this.score,
        total: this.questions.length,
        percentage: this.percentage,
      });
    }
  }

  restart(): void {
    this.currentIndex = 0;
    this.score = 0;
    this.selectedOption = null;
    this.submitted = false;
    this.finished = false;
    this.questions = [...this.knowledgeService.getQuizQuestions()].sort(() => Math.random() - 0.5);
  }

  getOptionClass(index: number): string {
    if (!this.submitted) {
      return this.selectedOption === index ? 'selected' : '';
    }
    if (index === this.currentQuestion?.correctIndex) return 'correct';
    if (index === this.selectedOption) return 'incorrect';
    return '';
  }
}
