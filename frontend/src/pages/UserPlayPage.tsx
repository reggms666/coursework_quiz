import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, QuestionCard } from 'ui-library'

import { Layout } from '../components/Layout'
import { useQuiz } from '../context/QuizContext'

export const UserPlayPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { quizzes, addRecord, playerName } = useQuiz()
  
  const quiz = quizzes.find((q) => q.id === id)

  const [answers, setAnswers] = useState<(boolean | null)[]>(() => {
    return quiz ? new Array(quiz.questions.length).fill(null) : []
  })
  
  const [currentIdx, setCurrentIdx] = useState(0)
  const [finished, setFinished] = useState(false)

  if (!quiz) {
    return <Layout isAuth><h2>Викторина не найдена</h2></Layout>
  }

  if (quiz.questions.length === 0) {
    return (
      <Layout isAuth>
        <div style={{ textAlign: 'center', padding: '40px', background: '#1f2937', borderRadius: '12px', border: '1px solid #374151' }}>
          <h2>В этой викторине пока нет вопросов.</h2>
          <Button onClick={() => navigate('/user')} style={{ marginTop: '20px' }}>Вернуться к списку</Button>
        </div>
      </Layout>
    )
  }

  const handleAnswer = (isCorrect: boolean) => {
    const newAnswers = [...answers]

    newAnswers[currentIdx] = isCorrect
    setAnswers(newAnswers)
  }

  const getNextUnansweredIndex = (): number => {
    for (let i = currentIdx + 1; i < quiz.questions.length; i++) {
      if (answers[i] === null) return i
    }

    for (let i = 0; i < quiz.questions.length; i++) {
      if (answers[i] === null) return i
    }

    return -1
  }

  const handleNext = () => {
    const nextIdx = getNextUnansweredIndex()
    
    if (nextIdx !== -1 && nextIdx !== currentIdx) {
      setCurrentIdx(nextIdx)
    } else if (nextIdx === -1) {
      finishQuiz()
    } else if (answers[currentIdx] !== null) {
      finishQuiz()
    }
  }

  const finishQuiz = () => {
    setFinished(true)
    const score = answers.filter(a => a === true).length
    
    addRecord({
      id: Date.now().toString(),
      player: playerName || 'Неизвестный',
      quizTitle: quiz.title,
      score: score,
      date: new Date().toLocaleDateString()
    })
  }

  const score = answers.filter(a => a === true).length
  const isCurrentAnswered = answers[currentIdx] !== null
  const isLastQuestion = getNextUnansweredIndex() === -1
  const unansweredCount = answers.filter(a => a === null).length
  const canSkip = unansweredCount > 1

  return (
    <Layout isAuth>
      {finished ? (
        <div style={{ textAlign: 'center', background: '#1f2937', padding: '40px', borderRadius: '12px' }}>
          <h1>Викторина завершена!</h1>
          <p style={{ fontSize: '24px' }}>Ваш результат: <strong>{score} из {quiz.questions.length}</strong></p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', marginTop: '24px' }}>
            <Button onClick={() => navigate('/records')}>Посмотреть рекорды</Button>
            <Button variant="secondary" onClick={() => navigate('/user')}>К списку викторин</Button>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h2>{quiz.title}</h2>
            <span style={{ color: '#9ca3af' }}>Отвечено: {answers.filter(a => a !== null).length} / {quiz.questions.length}</span>
          </div>
          
          <QuestionCard 
            key={quiz.questions[currentIdx].id} 
            question={quiz.questions[currentIdx]} 
            onAnswer={handleAnswer} 
          />
          
          <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '16px' }}>
            {!isCurrentAnswered && canSkip && (
              <Button variant="secondary" onClick={handleNext}>Пропустить</Button>
            )}
            
            {isCurrentAnswered && (
              <Button onClick={handleNext}>
                {isLastQuestion ? 'Завершить' : 'Следующий вопрос'}
              </Button>
            )}
          </div>
        </div>
      )}
    </Layout>
  )
}