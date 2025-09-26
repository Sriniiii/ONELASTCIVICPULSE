import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import App from './App'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/auth/LoginPage'
import SignupPage from './pages/auth/SignupPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import OnboardingPage from './pages/onboarding/OnboardingPage'
import MapPage from './pages/MapPage'
import IssuesListPage from './pages/IssuesListPage'
import IssueDetailPage from './pages/IssueDetailPage'
import ReportIssuePage from './pages/ReportIssuePage'
import ProfilePage from './pages/ProfilePage'
import SettingsPage from './pages/SettingsPage'
import NotificationsPage from './pages/NotificationsPage'
import HelpPage from './pages/HelpPage'
import AuthorityDashboardPage from './pages/role-specific/AuthorityDashboardPage'
import NgoDashboardPage from './pages/role-specific/NgoDashboardPage'
import LeaderboardPage from './pages/gamification/LeaderboardPage'
import { ProtectedRoute } from './components/utility/ProtectedRoute'
import { AuthRedirect } from './components/utility/AuthRedirect'

export const Router: React.FC = () => {
  return (
    <Routes>
      <Route element={<AuthRedirect />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>
      
      <Route path="/onboarding" element={<OnboardingPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<App />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="map" element={<MapPage />} />
          <Route path="report" element={<ReportIssuePage />} />
          <Route path="issues" element={<IssuesListPage />} />
          <Route path="issue/:id" element={<IssueDetailPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="help" element={<HelpPage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />

          {/* Role-specific routes */}
          <Route path="authority" element={<AuthorityDashboardPage />} />
          <Route path="ngo" element={<NgoDashboardPage />} />
        </Route>
      </Route>
      
      {/* Fallback for any other route */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
