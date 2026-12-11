import { useState, type KeyboardEvent } from 'react'

import type { Question } from '../types'

import './QuestionCard.css'

interface QuestionCardProps {
  question: Question
  onAnswer: (isCorrect: boolean) => void
}

export const QuestionCard = ({ question, onAnswer }: QuestionCardProps) => {
  const [selected, setSelected] = useState<string | null>(null)
  const [freeText, setFreeText] = useState('')
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle')

  const handleSubmit = (answer: string) => {
    if (status !== 'idle') return

    const isCorrect = answer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase()
    
    setStatus(isCorrect ? 'correct' : 'wrong')
    setSelected(answer)
    onAnswer(isCorrect)
  }

  // Обработка Enter
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && freeText.trim()) {
      handleSubmit(freeText)
    }
  }

  return (
    <div className={`question-card ${status}`}>
      <h2 style={{ textAlign: 'center' }}>{question.text}</h2>
      
      {question.type === 'multiple-choice' ? (
        <div className="options">
          {question.options?.map((opt) => (
            <button
              key={opt}
              className={`option ${selected === opt ? status : ''}`}
              onClick={() => handleSubmit(opt)}
              disabled={status !== 'idle'}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <div className="free-text">
          <input
            type="text"
            value={freeText}
            onChange={(e) => setFreeText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={status !== 'idle'}
            placeholder="Введите ваш ответ..."
          />
          <button onClick={() => handleSubmit(freeText)} disabled={!freeText || status !== 'idle'}>
            Ответить
          </button>
        </div>
      )}
      
      {status !== 'idle' && (
        <p className={`result ${status}`} style={{ textAlign: 'center' }}>
          {status === 'correct' ? 'Правильно!' : `Неправильно. Правильный ответ: ${question.correctAnswer}`}
        </p>
      )}
    </div>
  )
}