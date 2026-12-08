import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from 'ui-library'

import { Layout } from '../components/Layout'
import { useQuiz } from '../context/QuizContext'

import type { QuizMode } from '../types'

const MODE_LABELS: Record<QuizMode, string> = {
  'multiple-choice': 'Выбор ответа',
  'free-text': 'Свободный',
  'mixed': 'Смешанный'
}

export const UserHomePage = () => {
  const { quizzes, playerName } = useQuiz()
  const [filter, setFilter] = useState<'all' | QuizMode>('all')

  const filteredQuizzes = quizzes.filter(q => filter === 'all' || q.mode === filter)

  return (
    <Layout isAuth>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ margin: '0 0 8px', color: '#f3f4f6' }}>Доступные викторины</h1>
          <p style={{ color: '#9ca3af', margin: 0 }}>Привет, {playerName || 'Игрок'}!</p>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', background: '#1f2937', padding: '6px', borderRadius: '8px', border: '1px solid #374151' }}>
          {(['all', 'multiple-choice', 'free-text', 'mixed'] as const).map((mode) => (
            <button 
              key={mode}
              onClick={() => setFilter(mode)}
              style={{ 
                padding: '8px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', 
                background: filter === mode ? '#4f46e5' : 'transparent', color: 'white',
                fontWeight: filter === mode ? 'bold' : 'normal'
              }}
            >
              {mode === 'all' ? 'Все' : MODE_LABELS[mode]}
            </button>
          ))}
        </div>
      </div>
      
      {filteredQuizzes.length === 0 ? (
        <p style={{ padding: '40px', background: '#1f2937', borderRadius: '12px', textAlign: 'center', color: '#9ca3af', border: '1px solid #374151' }}>
          Нет викторин с таким режимом.
        </p>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {filteredQuizzes.map((q) => (
            <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: '#1f2937', borderRadius: '12px', border: '1px solid #374151' }}>
              <div>
                <h3 style={{ margin: '0 0 8px', color: '#f3f4f6' }}>{q.title}</h3>
                <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: '#9ca3af' }}>
                  <span>Вопросов: {q.questions.length}</span>
                  <span style={{ color: '#818cf8', fontWeight: 'bold' }}>Режим: {MODE_LABELS[q.mode]}</span>
                </div>
              </div>
              <Link to={`/user/play/${q.id}`} style={{ width: 'fit-content' }}>
                <Button>Пройти</Button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </Layout>
  )
}