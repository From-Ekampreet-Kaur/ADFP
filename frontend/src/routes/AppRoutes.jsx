import { Navigate, Route, Routes } from 'react-router-dom'
import { PublicLayout } from '../components/layout/PublicLayout'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { ProtectedRoute } from '../components/routes/ProtectedRoute'
import { LandingPage } from '../pages/public/LandingPage'
import { AboutPage } from '../pages/public/AboutPage'
import { CoursesPage } from '../pages/public/CoursesPage'
import { ContactPage } from '../pages/public/ContactPage'
import { LoginPage } from '../pages/auth/LoginPage'
import { RegisterPage } from '../pages/auth/RegisterPage'
import { StudentDashboardPage } from '../pages/student/StudentDashboardPage'
import { StudentProfilePage } from '../pages/student/StudentProfilePage'
import { AdmissionFormPage } from '../pages/student/AdmissionFormPage'
import { ApplicationStatusPage } from '../pages/student/ApplicationStatusPage'
import { FeesPage } from '../pages/student/FeesPage'
import { PaymentHistoryPage } from '../pages/student/PaymentHistoryPage'
import { StudentNotificationsPage } from '../pages/student/StudentNotificationsPage'
import { SupportPage } from '../pages/student/SupportPage'
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage'
import { StudentManagementPage } from '../pages/admin/StudentManagementPage'
import { AdmissionManagementPage } from '../pages/admin/AdmissionManagementPage'
import { CourseManagementPage } from '../pages/admin/CourseManagementPage'
import { FeeManagementPage } from '../pages/admin/FeeManagementPage'
import { AdminNotificationsPage } from '../pages/admin/AdminNotificationsPage'
import { ReportsPage } from '../pages/admin/ReportsPage'
import { DocumentVerificationPage } from '../pages/admin/DocumentVerificationPage'
import { NotFoundPage } from '../pages/public/NotFoundPage'

export const AppRoutes = () => (
  <Routes>
    <Route element={<PublicLayout />}>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Route>

    <Route
      path="/student"
      element={(
        <ProtectedRoute allowedRoles={['student']}>
          <DashboardLayout section="student" />
        </ProtectedRoute>
      )}
    >
      <Route index element={<Navigate to="/student/dashboard" replace />} />
      <Route path="dashboard" element={<StudentDashboardPage />} />
      <Route path="profile" element={<StudentProfilePage />} />
      <Route path="admission" element={<AdmissionFormPage />} />
      <Route path="status" element={<ApplicationStatusPage />} />
      <Route path="fees" element={<FeesPage />} />
      <Route path="payments" element={<PaymentHistoryPage />} />
      <Route path="notifications" element={<StudentNotificationsPage />} />
      <Route path="support" element={<SupportPage />} />
    </Route>

    <Route
      path="/admin"
      element={(
        <ProtectedRoute allowedRoles={['admin']}>
          <DashboardLayout section="admin" />
        </ProtectedRoute>
      )}
    >
      <Route index element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="dashboard" element={<AdminDashboardPage />} />
      <Route path="students" element={<StudentManagementPage />} />
      <Route path="admissions" element={<AdmissionManagementPage />} />
      <Route path="courses" element={<CourseManagementPage />} />
      <Route path="fees" element={<FeeManagementPage />} />
      <Route path="notifications" element={<AdminNotificationsPage />} />
      <Route path="reports" element={<ReportsPage />} />
      <Route path="documents" element={<DocumentVerificationPage />} />
    </Route>

    <Route path="/dashboard" element={<Navigate to="/student/dashboard" replace />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
)
