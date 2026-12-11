export type QuestionType = 'multiple-choice' | 'free-text'

export interface Question {
  id: string
  type: QuestionType
  text: string
  options?: string[]
  correctAnswer: string
}

export interface Quiz {
  id: string
  title: string
  questions: Question[]
}

export interface ScoreRecord {
  id: string
  player: string
  quizTitle: string
  score: number
  date: string
}