import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { SavedJobsProvider } from './context/SavedJobsContext'
import { ApplicationsProvider } from './context/ApplicationsContext'
import ScrollToTop from './components/common/ScrollToTop'
import PublicLayout from './components/layout/PublicLayout'
import AuthLayout from './components/layout/AuthLayout'
import DashboardLayout from './components/layout/DashboardLayout'

// Public
import LandingPage from './pages/public/LandingPage'
import JobsPage from './pages/public/JobsPage'
import JobDetailsPage from './pages/public/JobDetailsPage'
import CompaniesPage from './pages/public/CompaniesPage'
import CompanyDetailsPage from './pages/public/CompanyDetailsPage'
import AboutPage from './pages/public/AboutPage'
import ContactPage from './pages/public/ContactPage'
import PrivacyPage from './pages/public/PrivacyPage'
import TermsPage from './pages/public/TermsPage'
import NotFoundPage from './pages/public/NotFoundPage'

// Auth
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'
import RoleSelectPage from './pages/auth/RoleSelectPage'

// Student
import StudentDashboardPage from './pages/student/StudentDashboardPage'
import ExploreJobsPage from './pages/student/ExploreJobsPage'
import ExploreInternshipsPage from './pages/student/ExploreInternshipsPage'
import MyApplicationsPage from './pages/student/MyApplicationsPage'
import SavedJobsPage from './pages/student/SavedJobsPage'
import ResumePage from './pages/student/ResumePage'
import StudentProfilePage from './pages/student/StudentProfilePage'
import StudentNotificationsPage from './pages/student/StudentNotificationsPage'
import StudentSettingsPage from './pages/student/StudentSettingsPage'

// Recruiter
import RecruiterDashboardPage from './pages/recruiter/RecruiterDashboardPage'
import RecruiterCompanyPage from './pages/recruiter/RecruiterCompanyPage'
import PostJobPage from './pages/recruiter/PostJobPage'
import ManageJobsPage from './pages/recruiter/ManageJobsPage'
import ApplicantsPage from './pages/recruiter/ApplicantsPage'
import ShortlistedPage from './pages/recruiter/ShortlistedPage'
import CandidateDetailsPage from './pages/recruiter/CandidateDetailsPage'
import InterviewsPage from './pages/recruiter/InterviewsPage'
import RecruiterNotificationsPage from './pages/recruiter/RecruiterNotificationsPage'
import RecruiterSettingsPage from './pages/recruiter/RecruiterSettingsPage'

// Admin
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'
import AdminRecruitersPage from './pages/admin/AdminRecruitersPage'
import AdminCompaniesPage from './pages/admin/AdminCompaniesPage'
import AdminJobsPage from './pages/admin/AdminJobsPage'
import AdminReportsPage from './pages/admin/AdminReportsPage'
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage'
import AdminNotificationsPage from './pages/admin/AdminNotificationsPage'
import AdminSettingsPage from './pages/admin/AdminSettingsPage'

function AppToaster() {
  const { isDark } = useTheme()

  return (
    <Toaster
      position="top-right"
      containerStyle={{ zIndex: 100 }}
      toastOptions={{
        duration: 3500,
        style: {
          borderRadius: '12px',
          border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
          background: isDark ? '#15223a' : '#ffffff',
          color: isDark ? '#f8fafc' : '#0f172a',
          fontSize: '13px',
          boxShadow: '0 18px 45px -22px rgba(15, 23, 42, 0.45)',
        },
        success: { iconTheme: { primary: '#10b981', secondary: '#ffffff' } },
        error: { iconTheme: { primary: '#f43f5e', secondary: '#ffffff' } },
      }}
    />
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="jobs" element={<JobsPage />} />
        <Route path="jobs/:jobId" element={<JobDetailsPage />} />
        <Route path="companies" element={<CompaniesPage />} />
        <Route path="companies/:companyId" element={<CompanyDetailsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="auth" element={<AuthLayout />}>
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="reset-password" element={<ResetPasswordPage />} />
        <Route path="role" element={<RoleSelectPage />} />
      </Route>

      <Route path="student" element={<DashboardLayout role="student" />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboardPage />} />
        <Route path="jobs" element={<ExploreJobsPage />} />
        <Route path="jobs/:jobId" element={<JobDetailsPage />} />
        <Route path="internships" element={<ExploreInternshipsPage />} />
        <Route path="applications" element={<MyApplicationsPage />} />
        <Route path="saved" element={<SavedJobsPage />} />
        <Route path="resume" element={<ResumePage />} />
        <Route path="profile" element={<StudentProfilePage />} />
        <Route path="notifications" element={<StudentNotificationsPage />} />
        <Route path="settings" element={<StudentSettingsPage />} />
      </Route>

      <Route path="recruiter" element={<DashboardLayout role="recruiter" />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<RecruiterDashboardPage />} />
        <Route path="company" element={<RecruiterCompanyPage />} />
        <Route path="post-job" element={<PostJobPage />} />
        <Route path="jobs" element={<ManageJobsPage />} />
        <Route path="applicants" element={<ApplicantsPage />} />
        <Route path="applicants/:candidateId" element={<CandidateDetailsPage />} />
        <Route path="shortlisted" element={<ShortlistedPage />} />
        <Route path="interviews" element={<InterviewsPage />} />
        <Route path="notifications" element={<RecruiterNotificationsPage />} />
        <Route path="settings" element={<RecruiterSettingsPage />} />
      </Route>

      <Route path="admin" element={<DashboardLayout role="admin" />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="analytics" element={<AdminAnalyticsPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="recruiters" element={<AdminRecruitersPage />} />
        <Route path="companies" element={<AdminCompaniesPage />} />
        <Route path="jobs" element={<AdminJobsPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="notifications" element={<AdminNotificationsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      <Route path="login" element={<Navigate to="/auth/login" replace />} />
      <Route path="register" element={<Navigate to="/auth/register" replace />} />
      <Route path="dashboard" element={<Navigate to="/student/dashboard" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <SavedJobsProvider>
        <ApplicationsProvider>
          <BrowserRouter>
            <ScrollToTop />
            <AppRoutes />
            <AppToaster />
          </BrowserRouter>
        </ApplicationsProvider>
      </SavedJobsProvider>
    </ThemeProvider>
  )
}
