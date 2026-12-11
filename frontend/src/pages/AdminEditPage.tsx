import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Input } from 'ui-library'

import { Layout } from '../components/Layout'
import { useQuiz } from '../context/QuizContext'
import type { Question, QuestionType, QuizMode } from '../types'

export const AdminEditPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { quizzes, addQuiz, updateQuiz } = useQuiz()

  const existingQuiz = id ? quizzes.find((q) => q.id === id) : null

  const [title, setTitle] = useState(existingQuiz ? existingQuiz.title : '')
  const [quizMode, setQuizMode] = useState<QuizMode>(existingQuiz ? existingQuiz.mode : 'multiple-choice')
  const [questions, setQuestions] = useState<Question[]>(existingQuiz ? existingQuiz.questions : [])

  const [editingId, setEditingId] = useState<string | null>(null)
  const [qType, setQType] = useState<QuestionType>('multiple-choice')
  const [qText, setQText] = useState('')
  const [qOptions, setQOptions] = useState(['', '', ''])
  const [qAnswer, setQAnswer] = useState('')

  const handleModeChange = (newMode: QuizMode) => {
    if (newMode === quizMode) return

    if (questions.length > 0 && newMode !== 'mixed') {
      const hasIncompatibleQuestions = questions.some(q => q.type !== newMode)

      if (hasIncompatibleQuestions) {
        const confirmChange = window.confirm(
          'В викторине уже есть вопросы другого типа. Если вы смените режим, вам придется удалить старые вопросы или изменить их. Продолжить?'
        )
        
        if (!confirmChange) return
        
        setQuestions(questions.filter(q => q.type === newMode))
      }
    }

    setQuizMode(newMode)
    
    if (newMode !== 'mixed') {
      setQType(newMode)
    }
  }

  const handleEditClick = (q: Question) => {
    setEditingId(q.id)
    setQType(q.type)
    setQText(q.text)
    setQOptions(q.options || ['', '', ''])
    setQAnswer(q.correctAnswer)
    
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setEditingId(null)
    setQText('')
    setQOptions(['', '', ''])
    setQAnswer('')
    
    if (quizMode !== 'mixed') setQType(quizMode)
    else setQType('multiple-choice')
  }

  const saveQuestion = () => {
    if (!qText || !qAnswer) return alert('Заполните вопрос и ответ')

    if (quizMode !== 'mixed' && qType !== quizMode) {
      return alert(`В этом режиме можно добавлять только вопросы типа "${quizMode === 'multiple-choice' ? 'Выбор ответа' : 'Свободный'}"`)
    }
    
    const newQ: Question = {
      id: editingId || Date.now().toString(),
      type: qType,
      text: qText,
      correctAnswer: qAnswer
    }
    
    if (qType === 'multiple-choice') {
      newQ.options = qOptions.filter((o) => o.trim() !== '')
    }

    if (editingId) {
      setQuestions(questions.map((q) => q.id === editingId ? newQ : q))
    } else {
      setQuestions([...questions, newQ])
    }
    
    resetForm()
  }

  const deleteQuestion = (questionId: string) => {
    if (window.confirm('Вы уверены, что хотите удалить этот вопрос?')) {
      setQuestions(questions.filter((q) => q.id !== questionId))
      if (editingId === questionId) resetForm()
    }
  }

  const saveQuiz = () => {
    if (!title) return alert('Введите название')

    if (questions.length === 0) {
      return alert('Добавьте хотя бы один вопрос, чтобы сохранить викторину')
    }
    
    const quizData = { id: id || Date.now().toString(), title, mode: quizMode, questions }
    
    if (id) updateQuiz(quizData)
    else addQuiz(quizData)
    
    navigate('/admin')
  }

  return (
    <Layout isAuth>
      <h1 style={{ color: '#f3f4f6' }}>{id ? 'Редактировать' : 'Создать'} викторину</h1>
      
      <div style={{ marginBottom: '24px' }}>
        <Input label="Название викторины" value={title} onChange={(e) => setTitle(e.target.value)} />
        
        <div style={{ background: '#1f2937', padding: '16px', borderRadius: '12px', border: '1px solid #374151' }}>
          <label style={{ color: '#d1d5db', fontWeight: 'bold', display: 'block', marginBottom: '12px' }}>Режим викторины:</label>
          <div style={{ display: 'flex', gap: '20px', color: '#d1d5db' }}>
            <label style={{ cursor: 'pointer' }}><input type="radio" checked={quizMode === 'multiple-choice'} onChange={() => handleModeChange('multiple-choice')} /> Выбор ответа</label>
            <label style={{ cursor: 'pointer' }}><input type="radio" checked={quizMode === 'free-text'} onChange={() => handleModeChange('free-text')} /> Свободный</label>
            <label style={{ cursor: 'pointer' }}><input type="radio" checked={quizMode === 'mixed'} onChange={() => handleModeChange('mixed')} /> Смешанный</label>
          </div>
        </div>
      </div>
      
      <div style={{ 
        background: '#1f2937', padding: '24px', borderRadius: '12px', marginBottom: '32px', 
        border: editingId ? '2px solid #818cf8' : '2px solid #374151' 
      }}>
        <h3 style={{ marginTop: 0, color: '#818cf8' }}>{editingId ? 'Редактирование вопроса' : 'Добавление нового вопроса'}</h3>
        
        {quizMode === 'mixed' && (
          <div style={{ display: 'flex', gap: '20px', marginBottom: '16px', color: '#d1d5db' }}>
            <label style={{ cursor: 'pointer' }}><input type="radio" checked={qType === 'multiple-choice'} onChange={() => setQType('multiple-choice')} /> Выбор ответа</label>
            <label style={{ cursor: 'pointer' }}><input type="radio" checked={qType === 'free-text'} onChange={() => setQType('free-text')} /> Свободный</label>
          </div>
        )}
        
        <Input label="Текст вопроса" value={qText} onChange={(e) => setQText(e.target.value)} />
        
        {qType === 'multiple-choice' ? (
          <div>
            {qOptions.map((_, i) => (
              <Input key={i} label={`Вариант ${i + 1}`} value={qOptions[i]} onChange={(e) => { const o = [...qOptions]

                o[i] = e.target.value; setQOptions(o) }} />
            ))}
            <Input label="Правильный ответ (должен совпадать с одним из вариантов)" value={qAnswer} onChange={(e) => setQAnswer(e.target.value)} />
          </div>
        ) : (
          <Input label="Правильный ответ (свободный текст)" value={qAnswer} onChange={(e) => setQAnswer(e.target.value)} />
        )}
        
        <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
          <Button onClick={saveQuestion}>{editingId ? 'Сохранить изменения' : 'Добавить в список'}</Button>
          {editingId && <Button variant="danger" onClick={resetForm}>Отмена</Button>}
        </div>
      </div>

      <h3 style={{ color: '#f3f4f6' }}>Список вопросов ({questions.length})</h3>
      <div style={{ background: '#1f2937', padding: '20px', borderRadius: '12px', marginBottom: '32px', border: '1px solid #374151' }}>
        {questions.length === 0 ? (
          <p style={{ color: '#9ca3af', margin: 0 }}>Вопросов пока нет.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {questions.map((q, i) => (
              <li key={q.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #374151' }}>
                <div>
                  <strong style={{ display: 'block', marginBottom: '4px', color: '#f3f4f6' }}>{i + 1}. {q.text}</strong>
                  <div style={{ fontSize: '14px', color: '#9ca3af' }}>
                    Ответ: <span style={{ color: '#10b981', fontWeight: 'bold' }}>{q.correctAnswer}</span> ({q.type === 'multiple-choice' ? 'Выбор ответа' : 'Свободный'})
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Button variant="secondary" onClick={() => handleEditClick(q)}>Изменить</Button>
                  <Button variant="danger" onClick={() => deleteQuestion(q.id)}>Удалить</Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ display: 'flex', gap: '16px' }}>
        <Button onClick={saveQuiz}>Сохранить викторину</Button>
        <Button variant="secondary" onClick={() => navigate('/admin')}>Вернуться назад</Button>
      </div>
    </Layout>
  )
}