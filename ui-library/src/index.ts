export * from './Button/Button'
export * from './Input/Input'
export * from './Modal/Modal'
export * from './QuestionCard/QuestionCard'
export * from './Scoreboard/Scoreboard'
export * from './types'

export type QuestionType = 'multiple-choice' | 'free-text'
export type QuizMode = 'multiple-choice' | 'free-text' | 'mixed'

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
  mode: QuizMode
  questions: Question[]
}

export interface ScoreRecord {
  id: string
  player: string
  quizTitle: string
  score: number
  date: string
}