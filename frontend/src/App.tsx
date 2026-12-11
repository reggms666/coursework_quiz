import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import { QuizProvider } from './context/QuizContext'
import { AdminEditPage } from './pages/AdminEditPage'
import { AdminHomePage } from './pages/AdminHomePage'
import { HowToPlayPage } from './pages/HowToPlayPage'
import { LandingPage } from './pages/LandingPage'
import { RecordsPage } from './pages/RecordsPage'
import { RoleSelectPage } from './pages/RoleSelectPage'
import { UserHomePage } from './pages/UserHomePage'
import { UserPlayPage } from './pages/UserPlayPage'

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const isAdmin = sessionStorage.getItem('isAdmin') === 'true'

  return isAdmin ? <>{children}</> : <Navigate to="/login" replace />
}

const App = () => (
  <QuizProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/how-to-play" element={<HowToPlayPage />} />
        <Route path="/login" element={<RoleSelectPage />} />
        
        {/* Защищенные маршруты админа */}
        <Route path="/admin" element={<AdminRoute><AdminHomePage /></AdminRoute>} />
        <Route path="/admin/edit" element={<AdminRoute><AdminEditPage /></AdminRoute>} />
        <Route path="/admin/edit/:id" element={<AdminRoute><AdminEditPage /></AdminRoute>} />

        {/* Маршруты игрока */}
        <Route path="/user" element={<UserHomePage />} />
        <Route path="/user/play/:id" element={<UserPlayPage />} />

        {/* Общие страницы */}
        <Route path="/records" element={<RecordsPage />} />
        <Route path="*" element={<div>404 Страница не найдена</div>} />
      </Routes>
    </BrowserRouter>
  </QuizProvider>
)

export default App