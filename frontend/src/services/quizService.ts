import type { Quiz, ScoreRecord } from '../types'

const QUIZZES_KEY = 'quizzes'
const RECORDS_KEY = 'records'

export const quizService = {
  getQuizzes: (): Quiz[] => {
    try {
      const saved = localStorage.getItem(QUIZZES_KEY)

      if (!saved) return []
      
      const parsed = JSON.parse(saved)

      return Array.isArray(parsed) ? parsed : []
    } catch (error) {
      console.error('Ошибка чтения викторин из localStorage:', error)

      try {
        localStorage.removeItem(QUIZZES_KEY)
      } catch {
        // Игнорируем, если доступ к localStorage полностью заблокирован
      }

      return []
    }
  },

  saveQuizzes: (quizzes: Quiz[]): void => {
    try {
      localStorage.setItem(QUIZZES_KEY, JSON.stringify(quizzes))
    } catch (error) {
      console.error('Ошибка сохранения викторин:', error)
      alert('Не удалось сохранить викторину. Возможно, переполнено хранилище браузера.')
    }
  },

  getRecords: (): ScoreRecord[] => {
    try {
      const saved = localStorage.getItem(RECORDS_KEY)

      if (!saved) return []
      
      const parsed = JSON.parse(saved)

      return Array.isArray(parsed) ? parsed : []
    } catch (error) {
      console.error('Ошибка чтения рекордов из localStorage:', error)

      try {
        localStorage.removeItem(RECORDS_KEY)
      } catch {
        // Игнорируем, если доступ к localStorage полностью заблокирован
      }

      return []
    }
  },

  saveRecords: (records: ScoreRecord[]): void => {
    try {
      localStorage.setItem(RECORDS_KEY, JSON.stringify(records))
    } catch (error) {
      console.error('Ошибка сохранения рекордов:', error)
      alert('Не удалось сохранить рекорд. Возможно, переполнено хранилище браузера.')
    }
  }
}