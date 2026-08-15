export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}

export interface QuizResult {
  questionId: number;
  selectedIndex: number;
  correct: boolean;
}

export interface QuizScore {
  date: string;
  score: number;
  total: number;
  percentage: number;
}
