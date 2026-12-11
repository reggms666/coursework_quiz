import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Modal } from 'ui-library'

import { Layout } from '../components/Layout'
import { useQuiz } from '../context/QuizContext'

export const AdminHomePage = () => {
  const { quizzes, deleteQuiz } = useQuiz()
  const [deleteId, setDeleteId] = useState<string | null>(null)

  return (
    <Layout isAuth>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ margin: 0, color: '#f3f4f6' }}>Управление викторинами</h1>
        <Link to="/admin/edit" style={{ textDecoration: 'none', width: 'fit-content' }}>
          <Button>+ Создать викторину</Button>
        </Link>
      </div>
      
      {quizzes.length === 0 ? (
        <div style={{ padding: '40px', background: '#1f2937', borderRadius: '12px', textAlign: 'center', color: '#9ca3af', border: '1px solid #374151' }}>
          Викторин пока нет. Нажмите &quot;Создать викторину&quot;, чтобы добавить первую.
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {quizzes.map((q) => (
            <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: '#1f2937', borderRadius: '12px', border: '1px solid #374151' }}>
              <div>
                <h3 style={{ margin: '0 0 8px', color: '#f3f4f6' }}>{q.title}</h3>
                <span style={{ color: '#9ca3af' }}>Вопросов: {q.questions.length}</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Link to={`/admin/edit/${q.id}`} style={{ textDecoration: 'none', width: 'fit-content' }}>
                  <Button variant="secondary">Редактировать</Button>
                </Link>
                <Button variant="danger" onClick={() => setDeleteId(q.id)}>Удалить</Button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Удалить викторину?">
        <p style={{ color: '#d1d5db' }}>Вы уверены, что хотите удалить эту викторину? Все вопросы и результаты будут потеряны.</p>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button variant="danger" onClick={() => { if (deleteId) deleteQuiz(deleteId); setDeleteId(null) }}>Да, удалить</Button>
        </div>
      </Modal>
    </Layout>
  )
}