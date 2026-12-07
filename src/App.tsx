import { AnimatePresence } from 'framer-motion'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { MobileNav } from './components/MobileNav'
import { ContactModal } from './components/ContactModal'
import { Toast } from './components/Toast'
import { ScrollToTop } from './components/ScrollToTop'
import { Footer } from './components/Footer'
import { UIProvider } from './context/UIContext'
import Home from './pages/Home'
import Resume from './pages/Resume'
import DesignPortfolio from './pages/DesignPortfolio'
import DesignProjectPage from './pages/DesignProjectPage'
import VideoPortfolio from './pages/VideoPortfolio'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/curriculo" element={<Resume />} />
        <Route path="/design" element={<DesignPortfolio />} />
        <Route path="/design/:slug" element={<DesignProjectPage />} />
        <Route path="/videomaker" element={<VideoPortfolio />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <UIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col pb-24 md:pb-6">
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-6 sm:px-6 sm:pt-10">
            <AnimatedRoutes />
          </main>
          <Footer />
          <MobileNav />
          <ContactModal />
          <Toast />
        </div>
      </BrowserRouter>
    </UIProvider>
  )
}
