import { Injectable } from '@angular/core';
import { UserProgress, ActivityItem } from '../models/progress.model';
import { QuizScore } from '../models/quiz.model';
import { JournalPracticeAttempt } from '../models/journal-entry.model';

const STORAGE_KEY = 'financeAssistAI_progress';
const MAX_RECENT_ACTIVITY = 10;

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private progress: UserProgress;

  constructor() {
    this.progress = this.load();
    this.save(); // persist any cleanup that happened during load
  }

  private load(): UserProgress {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as UserProgress;
        // Clean up ghost Q0 entries created by old AI Assistant / Analyzer tracking
        data.practiceAttempts = (data.practiceAttempts || []).filter(
          (a) => a.questionId !== 0
        );
        data.recentActivity = (data.recentActivity || []).filter(
          (item) => !(item.type === 'practice' && item.title.includes('Q0'))
        );
        return data;
      }
    } catch {
      // ignore parse errors
    }
    return {
      completedLessons: [],
      quizScores: [],
      practiceAttempts: [],
      recentActivity: [],
    };
  }

  private save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    } catch {
      // localStorage may be unavailable in some environments
    }
  }

  getProgress(): UserProgress {
    return { ...this.progress };
  }

  markLessonComplete(lessonId: string, lessonTitle: string): void {
    if (!this.progress.completedLessons.includes(lessonId)) {
      this.progress.completedLessons.push(lessonId);
    }
    this.addActivity({
      type: 'lesson',
      title: `Completed: ${lessonTitle}`,
      date: new Date().toISOString(),
      result: 'Completed',
    });
    this.save();
  }

  isLessonComplete(lessonId: string): boolean {
    return this.progress.completedLessons.includes(lessonId);
  }

  saveQuizScore(score: QuizScore): void {
    this.progress.quizScores.push(score);
    this.addActivity({
      type: 'quiz',
      title: 'Practice Quiz',
      date: score.date,
      result: `${score.score}/${score.total} (${score.percentage}%)`,
    });
    this.save();
  }

  getLatestQuizScore(): QuizScore | null {
    if (this.progress.quizScores.length === 0) return null;
    return this.progress.quizScores[this.progress.quizScores.length - 1];
  }

  getBestQuizScore(): QuizScore | null {
    if (this.progress.quizScores.length === 0) return null;
    return this.progress.quizScores.reduce((best, s) =>
      s.percentage > best.percentage ? s : best
    );
  }

  savePracticeAttempt(attempt: JournalPracticeAttempt): void {
    // Skip ghost entries created by AI Chat or Analyzer (questionId 0 = not a real practice Q)
    if (attempt.questionId === 0) return;
    this.progress.practiceAttempts.push(attempt);
    this.addActivity({
      type: 'practice',
      title: attempt.scenarioTitle || `Journal Practice: Q${attempt.questionId}`,
      date: attempt.date,
      result: attempt.correct ? 'Correct ✓' : 'Incorrect ✗',
    });
    this.save();
  }

  getPracticeScore(): { correct: number; total: number; percentage: number } {
    const total = this.progress.practiceAttempts.length;
    const correct = this.progress.practiceAttempts.filter((a) => a.correct).length;
    return {
      correct,
      total,
      percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
    };
  }

  getRecentActivity(): ActivityItem[] {
    return [...this.progress.recentActivity].reverse();
  }

  private addActivity(item: ActivityItem): void {
    this.progress.recentActivity.push(item);
    if (this.progress.recentActivity.length > MAX_RECENT_ACTIVITY) {
      this.progress.recentActivity = this.progress.recentActivity.slice(-MAX_RECENT_ACTIVITY);
    }
  }

  resetProgress(): void {
    this.progress = {
      completedLessons: [],
      quizScores: [],
      practiceAttempts: [],
      recentActivity: [],
    };
    this.save();
  }
}
