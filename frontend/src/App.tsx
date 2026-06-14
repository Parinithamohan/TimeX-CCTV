import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import PersonDetailPage from './pages/PersonDetailPage'
import MonitoringPage from './pages/MonitoringPage'
import TrackingPage from './pages/TrackingPage'
import MatchesPage from './pages/MatchesPage'
import SettingsPage from './pages/SettingsPage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <HomePage />
            </MainLayout>
          }
        />
        <Route
          path="/monitoring"
          element={
            <MainLayout>
              <MonitoringPage />
            </MainLayout>
          }
        />
        <Route
          path="/persons"
          element={
            <MainLayout>
              <PersonDetailPage />
            </MainLayout>
          }
        />
        <Route
          path="/users"
          element={
            <MainLayout>
              <MatchesPage />
            </MainLayout>
          }
        />
        <Route
          path="/reports"
          element={
            <MainLayout>
              <SearchPage />
            </MainLayout>
          }
        />
        <Route
          path="/tracking"
          element={
            <MainLayout>
              <TrackingPage />
            </MainLayout>
          }
        />
        <Route
          path="/matches"
          element={
            <MainLayout>
              <MatchesPage />
            </MainLayout>
          }
        />
        <Route
          path="/settings"
          element={
            <MainLayout>
              <SettingsPage />
            </MainLayout>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
