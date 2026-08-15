import { Component, OnInit } from '@angular/core';
import { ProgressService } from '../../core/services/progress.service';
import { AccountingKnowledgeService } from '../../core/services/accounting-knowledge.service';
import { ActivityItem, UserProgress } from '../../core/models/progress.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  progress!: UserProgress;
  recentActivity: ActivityItem[] = [];
  totalLessons = 0;
  completedCount = 0;
  progressPercent = 0;
  latestQuizScore: string | null = null;

  quickLinks = [
    { label: 'Learn Accounting', icon: '📚', route: '/learn', description: '8 core accounting topics' },
    { label: 'Journal Practice', icon: '✍️', route: '/practice', description: '10 realistic scenarios' },
    { label: 'Practice Quiz', icon: '🎯', route: '/quiz', description: '15 multiple-choice questions' },
    { label: 'Transaction Analyzer', icon: '🔍', route: '/analyzer', description: 'Identify errors in transactions' },
    { label: 'Glossary', icon: '📖', route: '/glossary', description: '27 accounting terms' },
    { label: 'My Progress', icon: '📈', route: '/progress', description: 'Track your learning journey' },
    { label: 'AI Assistant', icon: '🤖', route: '/ai-assistant', description: 'Ask accounting questions in natural language' },
  ];

  constructor(
    private progressService: ProgressService,
    private knowledgeService: AccountingKnowledgeService
  ) {}

  ngOnInit(): void {
    this.totalLessons = this.knowledgeService.getLessons().length;
    this.progress = this.progressService.getProgress();
    this.completedCount = this.progress.completedLessons.length;
    this.progressPercent =
      this.totalLessons > 0 ? Math.round((this.completedCount / this.totalLessons) * 100) : 0;
    this.recentActivity = this.progressService.getRecentActivity().slice(0, 5);

    const best = this.progressService.getBestQuizScore();
    if (best) {
      this.latestQuizScore = `${best.score}/${best.total} (${best.percentage}%)`;
    }
  }

  getActivityIcon(type: ActivityItem['type']): string {
    const icons: Record<ActivityItem['type'], string> = {
      lesson: '📚',
      quiz: '🎯',
      practice: '✍️',
      analyzer: '🔍',
    };
    return icons[type];
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}
