/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react'

import { quizService } from '../services/quizService'

import type { Quiz, ScoreRecord } from '../types'

interface QuizContextType {
  quizzes: Quiz[]
  records: ScoreRecord[]
  playerName: string | null
  setPlayerName: (name: string | null) => void
  addQuiz: (quiz: Quiz) => void
  updateQuiz: (quiz: Quiz) => void
  deleteQuiz: (id: string) => void
  addRecord: (record: ScoreRecord) => void
}

const QuizContext = createContext<QuizContextType | undefined>(undefined)

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>(() => quizService.getQuizzes())
  const [records, setRecords] = useState<ScoreRecord[]>(() => quizService.getRecords())

  const [playerName, setPlayerName] = useState<string | null>(() => {
    return sessionStorage.getItem('playerName') || null
  })

  const handleSetPlayerName = (name: string | null) => {
    setPlayerName(name)
    if (name) sessionStorage.setItem('playerName', name)
    else sessionStorage.removeItem('playerName')
  }

  const addQuiz = (quiz: Quiz) => {
    const newQuizzes = [...quizzes, quiz]

    setQuizzes(newQuizzes)
    quizService.saveQuizzes(newQuizzes)
  }
  
  const updateQuiz = (updated: Quiz) => {
    const newQuizzes = quizzes.map((q) => q.id === updated.id ? updated : q)

    setQuizzes(newQuizzes)
    quizService.saveQuizzes(newQuizzes)
  }
  
  const deleteQuiz = (id: string) => {
    const newQuizzes = quizzes.filter((q) => q.id !== id)

    setQuizzes(newQuizzes)
    quizService.saveQuizzes(newQuizzes)
  }
  
  const addRecord = (record: ScoreRecord) => {
    const newRecords = [...records, record]

    setRecords(newRecords)
    quizService.saveRecords(newRecords)
  }

  return (
    <QuizContext.Provider value={{ 
      quizzes, records, playerName, setPlayerName: handleSetPlayerName, 
      addQuiz, updateQuiz, deleteQuiz, addRecord 
    }}>
      {children}
    </QuizContext.Provider>
  )
}

export const useQuiz = () => {
  const context = useContext(QuizContext)
  
  if (!context) throw new Error('useQuiz must be used within QuizProvider')
  
  return context
}