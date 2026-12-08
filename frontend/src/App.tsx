import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { QuizProvider } from './context/QuizContext'
import { AdminEditPage } from './pages/AdminEditPage'
import { AdminHomePage } from './pages/AdminHomePage'
import { HowToPlayPage } from './pages/HowToPlayPage'
import { LandingPage } from './pages/LandingPage'
import { RecordsPage } from './pages/RecordsPage'
import { RoleSelectPage } from './pages/RoleSelectPage'
import { UserHomePage } from './pages/UserHomePage'
import { UserPlayPage } from './pages/UserPlayPage'

const App = () => (
  <QuizProvider>
    <BrowserRouter>
      <Routes>
        {/* Новые страницы */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/how-to-play" element={<HowToPlayPage />} />
        
        {/* Вход и роли */}
        <Route path="/login" element={<RoleSelectPage />} />
        
        {/* Маршруты администратора */}
        <Route path="/admin" element={<AdminHomePage />} />
        <Route path="/admin/edit" element={<AdminEditPage />} />
        <Route path="/admin/edit/:id" element={<AdminEditPage />} />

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