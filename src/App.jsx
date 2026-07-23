import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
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

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/"                      element={<Home />} />
          <Route path="/about"                 element={<AboutUs />} />
          <Route path="/services"              element={<Services />} />
          <Route path="/services/sea-freight"  element={<SeaFreight />} />
          <Route path="/services/air-freight"  element={<AirFreight />} />
          <Route path="/services/warehousing"  element={<Warehousing />} />
          <Route path="/sailing-schedule"      element={<SailingSchedule />} />
          <Route path="/lead-time"             element={<LeadTime />} />
          <Route path="/notices"               element={<NoticesBoard />} />
          <Route path="/contact"               element={<ContactUs />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
