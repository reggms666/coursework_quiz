import { useNavigate } from 'react-router-dom'
import { Scoreboard, Button } from 'ui-library'

import { Layout } from '../components/Layout'
import { useQuiz } from '../context/QuizContext'

export const RecordsPage = () => {
  const { records } = useQuiz()
  const navigate = useNavigate()

  return (
    <Layout isAuth>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ margin: 0 }}>Таблица рекордов</h1>
        <Button onClick={() => navigate('/user')}>К списку викторин</Button>
      </div>
      <Scoreboard records={records} />
    </Layout>
  )
}