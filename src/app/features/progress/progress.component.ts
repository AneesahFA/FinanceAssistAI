import { Component, OnInit } from '@angular/core';
import { ProgressService } from '../../core/services/progress.service';
import { AccountingKnowledgeService } from '../../core/services/accounting-knowledge.service';
import { UserProgress, ActivityItem } from '../../core/models/progress.model';
import { QuizScore } from '../../core/models/quiz.model';

@Component({
  selector: 'app-progress',
  templateUrl: './progress.component.html',
  styleUrls: ['./progress.component.scss'],
})
export class ProgressComponent implements OnInit {
  progress!: UserProgress;
  totalLessons = 0;
  completedLessons: string[] = [];
  lessonTitles: Record<string, string> = {};
  practiceStats = { correct: 0, total: 0, percentage: 0 };
  recentActivity: ActivityItem[] = [];
  quizScores: QuizScore[] = [];
  bestScore: QuizScore | null = null;
  showResetConfirm = false;

  get lessonProgressPct(): number {
    return this.totalLessons > 0
      ? Math.round((this.completedLessons.length / this.totalLessons) * 100)
      : 0;
  }

  constructor(
    private progressService: ProgressService,
    private knowledgeService: AccountingKnowledgeService
  ) {}

  ngOnInit(): void {
    const lessons = this.knowledgeService.getLessons();
    this.totalLessons = lessons.length;
    lessons.forEach((l) => (this.lessonTitles[l.id] = l.title));

    this.progress = this.progressService.getProgress();
    this.completedLessons = this.progress.completedLessons;
    this.quizScores = this.progress.quizScores;
    this.practiceStats = this.progressService.getPracticeScore();
    this.recentActivity = this.progressService.getRecentActivity().slice(0, 8);
    this.bestScore = this.progressService.getBestQuizScore();
  }

  confirmReset(): void {
    this.showResetConfirm = true;
  }

  cancelReset(): void {
    this.showResetConfirm = false;
  }

  resetAll(): void {
    this.progressService.resetProgress();
    this.showResetConfirm = false;
    this.ngOnInit();
  }

  objectKeys(obj: Record<string, string>): string[] {
    return Object.keys(obj);
  }

  getActivityIcon(type: ActivityItem['type']): string {
    const icons: Record<ActivityItem['type'], string> = { lesson: '📚', quiz: '🎯', practice: '✍️', analyzer: '🔍' };
    return icons[type];
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
}
