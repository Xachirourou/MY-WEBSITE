import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import CallToAction from './components/CallToAction';
import CookieBanner from './components/CookieBanner';
import ChatWidget from './components/ChatWidget';
import PageLoader from './components/PageLoader';

// Pages
import Home from './pages/Home';
import AboutPage from './pages/About';
import ServicesPage from './pages/Services';
import PortfolioPage from './pages/Portfolio';
import ProjectDetails from './pages/ProjectDetails';
import BlogPage from './pages/Blog';
import BlogPostPage from './pages/BlogPost';
import ContactPage from './pages/Contact';
import QuotePage from './pages/Quote';
import NotFound from './pages/NotFound';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import FAQ from './pages/FAQ';

// Wrapper for individual page entry animations
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    className="min-h-screen w-full"
  >
    {children}
  </motion.div>
);

// Inner App Component to handle Location and Loading Logic
const InnerApp: React.FC<{ darkMode: boolean; toggleDarkMode: () => void }> = ({ darkMode, toggleDarkMode }) => {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  // Handle Page Transitions
  useEffect(() => {
    // Scroll to top immediately on route change
    window.scrollTo(0, 0);
    
    // Start Loading sequence
    setIsLoading(true);
    setIsFadingOut(false);
    
    // Minimum time the loader is visible (allows for animation to be seen)
    // Increased to 2400ms to ensure at least 3-4 icons cycle through
    const minLoadTime = 2400;
    // Time for the fade out transition
    const fadeDuration = 700;

    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, minLoadTime);

    const removeTimer = setTimeout(() => {
      setIsLoading(false);
      setIsFadingOut(false);
    }, minLoadTime + fadeDuration);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [location.pathname]);

  return (
    <>
      {/* Show Loader when loading */}
      {isLoading && <PageLoader isFadingOut={isFadingOut} />}

      <div className={`font-sans text-gray-900 dark:text-gray-100 bg-white dark:bg-slate-900 selection:bg-orange selection:text-white flex flex-col min-h-screen overflow-x-hidden transition-colors duration-300 ${isLoading ? 'h-screen overflow-hidden' : ''}`}>
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        
        <main className="flex-grow">
          {/* We hide the content slightly or just let the loader cover it. 
              Keeping content mounted ensures SEO/accessibility tools still see it 
              and it's ready when the loader fades. */}
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageWrapper key="home"><Home /></PageWrapper>} />
              <Route path="/sobre" element={<PageWrapper key="about"><AboutPage /></PageWrapper>} />
              <Route path="/servicos" element={<PageWrapper key="services"><ServicesPage /></PageWrapper>} />
              <Route path="/portfolio" element={<PageWrapper key="portfolio"><PortfolioPage /></PageWrapper>} />
              <Route path="/portfolio/:id" element={<PageWrapper key="project-details"><ProjectDetails /></PageWrapper>} />
              <Route path="/blog" element={<PageWrapper key="blog"><BlogPage /></PageWrapper>} />
              <Route path="/blog/:id" element={<PageWrapper key="blog-post"><BlogPostPage /></PageWrapper>} />
              <Route path="/contacto" element={<PageWrapper key="contact"><ContactPage /></PageWrapper>} />
              <Route path="/orcamento" element={<PageWrapper key="quote"><QuotePage /></PageWrapper>} />
              <Route path="/privacidade" element={<PageWrapper key="privacy"><PrivacyPolicy /></PageWrapper>} />
              <Route path="/termos" element={<PageWrapper key="terms"><Terms /></PageWrapper>} />
              <Route path="/faq" element={<PageWrapper key="faq"><FAQ /></PageWrapper>} />
              <Route path="*" element={<PageWrapper key="404"><NotFound /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </main>
        
        <CallToAction />
        <Footer />
        <CookieBanner />
        <ChatWidget />
      </div>
    </>
  );
};

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <Router>
      <InnerApp darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
    </Router>
  );
}

export default App;