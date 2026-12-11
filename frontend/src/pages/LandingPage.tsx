import { useNavigate } from 'react-router-dom'
import { Button } from 'ui-library'

import { Layout } from '../components/Layout'

export const LandingPage = () => {
  const navigate = useNavigate()

  return (
    <Layout isAuth={false}>
      <div style={{ textAlign: 'center', marginTop: '120px' }}>
        <h1 style={{ fontSize: '56px', marginBottom: '40px', color: '#818cf8', letterSpacing: '-1px' }}>Coursework Quiz</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <Button onClick={() => navigate('/login')} style={{ width: '220px', padding: '16px' }}>Войти</Button>
          <Button variant="secondary" onClick={() => navigate('/how-to-play')} style={{ width: '220px', padding: '16px' }}>Как играть?</Button>
        </div>
      </div>
    </Layout>
  )
}