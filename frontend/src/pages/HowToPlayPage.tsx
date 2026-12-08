import { useNavigate } from 'react-router-dom'
import { Button } from 'ui-library'

import { Layout } from '../components/Layout'

export const HowToPlayPage = () => {
  const navigate = useNavigate()

  return (
    <Layout isAuth={false}>
      <div style={{ background: '#1f2937', padding: '40px', borderRadius: '16px', maxWidth: '700px', margin: '40px auto', border: '1px solid #374151' }}>
        <h1 style={{ marginBottom: '24px', color: '#818cf8' }}>Как играть?</h1>
        
        <div style={{ lineHeight: '1.8', fontSize: '16px', color: '#d1d5db' }}>
          <p><strong style={{color:'white'}}>1. Вход:</strong> Нажмите «Войти», выберите роль и введите имя (или пароль админа).</p>
          <p><strong style={{color:'white'}}>2. Выбор:</strong> В списке викторин используйте фильтр по режимам, чтобы найти подходящую игру.</p>
          <p><strong style={{color:'white'}}>3. Игра:</strong> Отвечайте на вопросы. Если не знаете ответ, нажмите «Пропустить», но помните, что последний вопрос пропустить нельзя.</p>
          <p><strong style={{color:'white'}}>4. Результат:</strong> После завершения ваш счет попадет в таблицу рекордов.</p>
        </div>

        <div style={{ marginTop: '32px' }}>
          <Button onClick={() => navigate('/')}>Назад</Button>
        </div>
      </div>
    </Layout>
  )
}