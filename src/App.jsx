import { Routes, Route } from 'react-router-dom'
import { InviteProvider } from './context/InviteContext'
import Nav from './components/Nav'
import Footer from './components/Footer'
import FeedbackWidget from './components/FeedbackWidget'
import NaviLauncher from './components/NaviLauncher'
import InviteModal from './components/InviteModal'
import Home from './pages/Home'
import About from './pages/About'
import Meetings from './pages/Meetings'
import Guidelines from './pages/Guidelines'
import Resources from './pages/Resources'
import Contact from './pages/Contact'

export default function App() {
  return (
    <InviteProvider>
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/meetings" element={<Meetings />} />
          <Route path="/guidelines" element={<Guidelines />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />

      {/* Floating feedback — bottom-right on every page */}
      <FeedbackWidget />

      {/* Navi guide — bottom-left on every page */}
      <NaviLauncher />

      {/* Invite modal — triggered from any page */}
      <InviteModal />
    </InviteProvider>
  )
}
