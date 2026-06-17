import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import RegistrationPage from './pages/RegistrationPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import BookSearchPage from './pages/BookSearchPage'
import IssueBookPage from './pages/IssueBookPage'
import ReturnBookPage from './pages/ReturnBookPage'
import AIRecommendationPage from './pages/AIRecommendationPage'
import DemandPredictionPage from './pages/DemandPredictionPage'
import BorrowRequestsPage from './pages/BorrowRequestsPage'
import UserHistoryPage from './pages/UserHistoryPage'
import ReportsPage from './pages/ReportsPage'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'
import BookCard from './components/BookCard'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        {/* Protected Routes */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <DashboardPage />

            </ProtectedRoute>
          } 
        />
        <Route 
          path="/books/search" 
          element={
            <ProtectedRoute>
              <BookSearchPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/books/issue" 
          element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <IssueBookPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/books/return" 
          element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <ReturnBookPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/ai/recommendations" 
          element={
            <ProtectedRoute>
              <AIRecommendationPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/ai/prediction" 
          element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <DemandPredictionPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/books/requests" 
          element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <BorrowRequestsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/history" 
          element={
            <ProtectedRoute>
              <UserHistoryPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/reports" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ReportsPage />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  )
}

export default App
