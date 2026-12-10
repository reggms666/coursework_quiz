import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface LayoutProps {
  children: ReactNode
  hideLogout?: boolean
  isAuth?: boolean
}

export const Layout = ({ children, hideLogout = false, isAuth = false }: LayoutProps) => {
  const handleLogout = () => {
    sessionStorage.removeItem('playerName')
    sessionStorage.removeItem('isAdmin')
    window.location.href = '/'
  }

  return (
    <div style={{ minHeight: '100vh', background: '#111827', fontFamily: 'system-ui, sans-serif' }}>
      {isAuth && (
        <nav style={{ background: '#1f2937', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
          <div style={{ display: 'flex', gap: '24px' }}>
            <Link to="/user" style={{ color: '#818cf8', fontWeight: 'bold', textDecoration: 'none' }}>Викторины</Link>
            <Link to="/records" style={{ color: '#9ca3af', textDecoration: 'none' }}>Рекорды</Link>
          </div>
          
          {!hideLogout && (
            <button 
              onClick={handleLogout}
              style={{ 
                padding: '8px 16px', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', 
                borderRadius: '6px', cursor: 'pointer', fontWeight: 600, width: 'fit-content'
              }}
            >
              Выйти
            </button>
          )}
        </nav>
      )}
      
      <main style={{ padding: '32px', maxWidth: '1000px', margin: '0 auto' }}>
        {children}
      </main>
    </div>
  )
}