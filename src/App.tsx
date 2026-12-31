import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EventMarquee } from './components/EventMarquee';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { WorkPage } from './pages/WorkPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { PartnershipsPage } from './pages/PartnershipsPage';
import { JoinTeamPage } from './pages/JoinTeamPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        id="main-content"
        tabIndex={-1}
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="flex-1 outline-none"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<EventDetailPage />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/join" element={<JoinTeamPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

function PageMarquee() {
  const { pathname } = useLocation();
  if (pathname === '/') return null;
  return <EventMarquee />;
}

export function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-[#E63946] focus:text-[#F5F2EC] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.16em]"
          >
            Skip to main content
          </a>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#080808] text-[#F5F2EC]">
            <Navbar />
            <AnimatedRoutes />
            <PageMarquee />
            <Footer />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
