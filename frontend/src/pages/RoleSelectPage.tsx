import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input } from 'ui-library'

import { Layout } from '../components/Layout'
import { useQuiz } from '../context/QuizContext'

export const RoleSelectPage = () => {
  const navigate = useNavigate()
  const { setPlayerName } = useQuiz()
  
  const [mode, setMode] = useState<'select' | 'user' | 'admin'>('select')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')

  const handleUserLogin = () => {
    if (!name.trim()) return alert('Введите ваше имя')
    setPlayerName(name)
    navigate('/user')
  }

  const handleAdminLogin = () => {
    if (password === 'admin123') {
      navigate('/admin')
    } else {
      alert('Неверный пароль администратора')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') action()
  }

  return (
    <Layout isAuth={false}>
      <div style={{ maxWidth: '400px', margin: '80px auto', background: '#1f2937', padding: '40px', borderRadius: '16px', border: '1px solid #374151' }}>
        
        {mode === 'select' && (
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ marginBottom: '30px', fontSize: '28px', color: '#f3f4f6' }}>Выберите роль:</h1>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
              <Button onClick={() => setMode('user')}>Игрок</Button>
              <Button variant="secondary" onClick={() => setMode('admin')}>Админ</Button>
            </div>
          </div>
        )}

        {mode === 'user' && (
          <div>
            <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#f3f4f6' }}>Вход для игрока</h2>
            <div onKeyDown={(e) => handleKeyDown(e, handleUserLogin)}>
              <Input label="Ваше имя" value={name} onChange={(e) => setName(e.target.value)} placeholder="Например: Иван" />
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <Button onClick={handleUserLogin} style={{ flex: 1 }}>Войти</Button>
              <Button variant="secondary" onClick={() => setMode('select')} style={{ flex: 1 }}>Назад</Button>
            </div>
          </div>
        )}

        {mode === 'admin' && (
          <div>
            <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#f3f4f6' }}>Вход для админа</h2>
            <div onKeyDown={(e) => handleKeyDown(e, handleAdminLogin)}>
              <Input label="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Введите пароль" />
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              {/* Добавили flex: 1, чтобы кнопки были одинаковой ширины и заняли весь ряд */}
              <Button onClick={handleAdminLogin} style={{ flex: 1 }}>Войти</Button>
              <Button variant="secondary" onClick={() => setMode('select')} style={{ flex: 1 }}>Назад</Button>
            </div>
            <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '16px', textAlign: 'center' }}>Пароль: admin123</p>
          </div>
        )}

      </div>
    </Layout>
  )
}