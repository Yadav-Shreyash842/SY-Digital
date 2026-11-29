import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import HomePage from './pages/HomePage'
import ProtectedRoute from './routes/ProtectedRoute'
import RoleRoute from './routes/RoleRoute'
import PageViewTracker from './components/analytics/PageViewTracker'

const AuthLayout = lazy(() => import('./layouts/AuthLayout'))
const AdminLayout = lazy(() => import('./layouts/AdminLayout'))
const ClientLayout = lazy(() => import('./layouts/ClientLayout'))

const ContactPage = lazy(() => import('./pages/public/ContactPage'))
const ScheduleMeetingPage = lazy(() => import('./pages/public/ScheduleMeetingPage'))
const AboutPage = lazy(() => import('./pages/public/AboutPage'))
const ServicesPage = lazy(() => import('./pages/public/ServicesPage'))
const ServiceDetailsPage = lazy(() => import('./pages/public/ServiceDetailsPage'))
const PortfolioPage = lazy(() => import('./pages/public/PortfolioPage'))
const ProjectDetailsPage = lazy(() => import('./pages/public/ProjectDetailsPage'))
const BlogListingPage = lazy(() => import('./pages/public/BlogListingPage'))
const BlogDetailsPage = lazy(() => import('./pages/public/BlogDetailsPage'))
const PricingPage = lazy(() => import('./pages/public/PricingPage'))
const TestimonialsPage = lazy(() => import('./pages/public/TestimonialsPage'))
const FAQPage = lazy(() => import('./pages/public/FAQPage'))
const PrivacyPage = lazy(() => import('./pages/public/LegalPage').then((m) => ({ default: m.PrivacyPage })))
const TermsPage = lazy(() => import('./pages/public/LegalPage').then((m) => ({ default: m.TermsPage })))
const NotFoundPage = lazy(() => import('./pages/public/NotFoundPage'))
const Unauthorized = lazy(() => import('./components/errors/Unauthorized'))

const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'))
const EmailVerificationPage = lazy(() => import('./pages/auth/EmailVerificationPage'))

const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminAnalyticsPage = lazy(() => import('./pages/admin/AdminAnalyticsPage'))
const AdminBlogsPage = lazy(() => import('./pages/admin/AdminBlogsPage'))
const AdminMediaPage = lazy(() => import('./pages/admin/AdminMediaPage'))
const AdminMeetingsPage = lazy(() => import('./pages/admin/AdminMeetingsPage'))
const AdminMessagesPage = lazy(() => import('./pages/admin/AdminMessagesPage'))
const AdminNotificationsPage = lazy(() => import('./pages/admin/AdminNotificationsPage'))
const AdminPaymentsPage = lazy(() => import('./pages/admin/AdminPaymentsPage'))
const AdminPortfolioPage = lazy(() => import('./pages/admin/AdminPortfolioPage'))
const AdminProfilePage = lazy(() => import('./pages/admin/AdminProfilePage'))
const AdminProjectsPage = lazy(() => import('./pages/admin/AdminProjectsPage'))
const AdminReviewsPage = lazy(() => import('./pages/admin/AdminReviewsPage'))
const AdminRolesPage = lazy(() => import('./pages/admin/AdminRolesPage'))
const AdminServicesPage = lazy(() => import('./pages/admin/AdminServicesPage'))
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'))
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage'))
const AdminProjectRequestsPage = lazy(() => import('./pages/admin/AdminProjectRequestsPage'))
const AdminAuditLogsPage = lazy(() => import('./pages/admin/AdminAuditLogsPage'))

const ClientDashboard = lazy(() => import('./pages/client/ClientDashboard'))
const ClientProjectsPage = lazy(() => import('./pages/client/ClientProjectsPage'))
const ClientMeetingsPage = lazy(() => import('./pages/client/ClientMeetingsPage'))
const ClientInvoicesPage = lazy(() => import('./pages/client/ClientInvoicesPage'))
const MessagesPage = lazy(() => import('./pages/client/MessagesPage'))
const ClientFeaturePage = lazy(() => import('./pages/client/ClientFeaturePage'))
const RequestProjectPage = lazy(() => import('./pages/client/RequestProjectPage'))

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-primary-bg" aria-busy="true">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#15423B]/20 border-t-[#15423B]" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <PageViewTracker />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="schedule-meeting" element={<ScheduleMeetingPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:slug" element={<ServiceDetailsPage />} />
            <Route path="portfolio" element={<PortfolioPage />} />
            <Route path="portfolio/:slug" element={<ProjectDetailsPage />} />
            <Route path="blog" element={<BlogListingPage />} />
            <Route path="blog/:slug" element={<BlogDetailsPage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="testimonials" element={<TestimonialsPage />} />
            <Route path="faq" element={<FAQPage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="terms" element={<TermsPage />} />
          </Route>

          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/verify-email" element={<EmailVerificationPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<RoleRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="analytics" element={<AdminAnalyticsPage />} />
                <Route path="services" element={<AdminServicesPage />} />
                <Route path="projects" element={<AdminProjectsPage />} />
                <Route path="portfolio" element={<AdminPortfolioPage />} />
                <Route path="blogs" element={<AdminBlogsPage />} />
                <Route path="reviews" element={<AdminReviewsPage />} />
                <Route path="notifications" element={<AdminNotificationsPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
                <Route path="profile" element={<AdminProfilePage />} />
                <Route path="messages" element={<AdminMessagesPage />} />
                <Route path="meetings" element={<AdminMeetingsPage />} />
                <Route path="payments" element={<AdminPaymentsPage />} />
                <Route path="media" element={<AdminMediaPage />} />
                <Route path="users" element={<AdminUsersPage />} />
                <Route path="roles" element={<AdminRolesPage />} />
                <Route path="audit-logs" element={<AdminAuditLogsPage />} />
                <Route path="project-requests" element={<AdminProjectRequestsPage />} />
              </Route>
            </Route>
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<RoleRoute allowedRoles={['client']} />}>
              <Route path="/client" element={<ClientLayout />}>
                <Route index element={<ClientDashboard />} />
                <Route path="projects" element={<ClientProjectsPage />} />
                <Route path="request-project" element={<RequestProjectPage />} />
                <Route path="meetings" element={<ClientMeetingsPage />} />
                <Route path="invoices" element={<ClientInvoicesPage />} />
                <Route path="messages" element={<MessagesPage />} />
                <Route
                  path="profile"
                  element={
                    <ClientFeaturePage
                      variant="profile"
                      title="Profile"
                      subtitle="Update your contact, company, and notification preferences."
                    />
                  }
                />
                <Route
                  path="settings"
                  element={
                    <ClientFeaturePage
                      variant="settings"
                      title="Settings"
                      subtitle="Customize your portal experience and connection preferences."
                    />
                  }
                />
              </Route>
            </Route>
          </Route>

          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
