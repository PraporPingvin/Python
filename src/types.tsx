// types.ts
export interface Lesson {
  id: number;
  title: string;
  description: string;
  content: string;
  completed: boolean;
  questions?: QuizQuestion[]; // Добавляем вопросы к урокам
}

export interface CodeExample {
  id: number;
  title: string;
  code: string;
  explanation: string;
}

export interface StatCardProps {
  icon: React.ReactNode;
  value: number | string;
  label: string;
}

export interface ProgressBarProps {
  progress: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuizSectionProps {
  questions: QuizQuestion[];
  onQuizComplete: (score: number, livesLeft: number) => void;
}