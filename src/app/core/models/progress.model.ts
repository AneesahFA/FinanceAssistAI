import { QuizScore } from './quiz.model';
import { JournalPracticeAttempt } from './journal-entry.model';

export interface ActivityItem {
  type: 'lesson' | 'quiz' | 'practice' | 'analyzer';
  title: string;
  date: string;
  result?: string;
}

export interface UserProgress {
  completedLessons: string[];
  quizScores: QuizScore[];
  practiceAttempts: JournalPracticeAttempt[];
  recentActivity: ActivityItem[];
}
