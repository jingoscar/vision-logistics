import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import RouteSeo from './components/RouteSeo'
import Analytics from './components/Analytics'
import PublicLayout from './components/PublicLayout'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Services from './pages/Services'
import SeaFreight from './pages/SeaFreight'
import AirFreight from './pages/AirFreight'
import Warehousing from './pages/Warehousing'
import SailingSchedule from './pages/SailingSchedule'
import LeadTime from './pages/LeadTime'
import NoticesBoard from './pages/NoticesBoard'
import ContactUs from './pages/ContactUs'
import Careers from './pages/Careers'
import ServiceDetail from './pages/ServiceDetail'
import NotFound from './pages/NotFound'
import LogoMockups from './pages/LogoMockups'
import HomeDesignMockups from './pages/HomeDesignMockups'
import { EXTRA_SERVICES } from './content/services'

import ProtectedRoute from './components/admin/ProtectedRoute'
import AdminLayout from './components/admin/AdminLayout'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminEnquiries from './pages/admin/AdminEnquiries'
import AdminAbout from './pages/admin/AdminAbout'
import AdminNotices from './pages/admin/AdminNotices'
import AdminSchedules from './pages/admin/AdminSchedules'
import AdminCareers from './pages/admin/AdminCareers'
import AdminContact from './pages/admin/AdminContact'
import AdminUsers from './pages/admin/AdminUsers'

function App() {
  return (
    <>
      <ScrollToTop />
      <RouteSeo />
      <Analytics />
      <Routes>
        {/* ── Public site ── */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/sea-freight" element={<SeaFreight />} />
          <Route path="/services/air-freight" element={<AirFreight />} />
          <Route path="/services/warehousing" element={<Warehousing />} />
          {EXTRA_SERVICES.map((s) => (
            <Route key={s.slug} path={`/services/${s.slug}`} element={<ServiceDetail service={s} />} />
          ))}
          <Route path="/sailing-schedule" element={<SailingSchedule />} />
          <Route path="/lead-time" element={<LeadTime />} />
          <Route path="/notices" element={<NoticesBoard />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/mockups" element={<ProtectedRoute><LogoMockups /></ProtectedRoute>} />
          <Route path="/home-mockups" element={<ProtectedRoute><HomeDesignMockups /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* ── Admin sign in (public) ── */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ── Admin area (auth required) ── */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="enquiries" element={<AdminEnquiries />} />
          <Route path="about" element={<AdminAbout />} />
          <Route path="notices" element={<AdminNotices />} />
          <Route path="schedules" element={<AdminSchedules />} />
          <Route path="careers" element={<AdminCareers />} />
          <Route path="contact" element={<AdminContact />} />
          <Route
            path="users"
            element={
              <ProtectedRoute requireRoot>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </>
  )
}

export default App
