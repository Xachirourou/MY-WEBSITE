import React, { useState, useEffect } from 'react';
import Button from './Button';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 1. Setup Event Listener (Always active)
    const handleOpenEvent = () => setIsVisible(true);
    window.addEventListener('open-cookie-banner', handleOpenEvent);

    // 2. Check Initial Consent (for auto-open logic)
    const consent = localStorage.getItem('cookieConsent');
    let timer: ReturnType<typeof setTimeout>;

    if (!consent) {
      // Small delay for animation effect on first visit
      timer = setTimeout(() => setIsVisible(true), 1000);
    }

    // 3. Cleanup function
    return () => {
      window.removeEventListener('open-cookie-banner', handleOpenEvent);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 w-full z-[60] p-4 md:p-6"
        >
          <div className="max-w-7xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 p-6 md:flex items-center justify-between gap-6 relative">
            <button 
              onClick={() => setIsVisible(false)} 
              className="absolute top-2 right-2 text-gray-400 hover:text-navy dark:hover:text-white p-2 md:hidden"
            >
              <X size={20} />
            </button>

            <div className="flex items-start gap-4 mb-4 md:mb-0">
              <div className="bg-orange/10 p-3 rounded-full text-orange hidden sm:block">
                <Cookie size={24} />
              </div>
              <div>
                <h3 className="font-bold text-navy dark:text-white text-lg mb-1">Utilizamos Cookies 🍪</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed max-w-2xl">
                  Utilizamos cookies para melhorar a sua experiência de navegação e analisar o tráfego do site. 
                  Ao continuar, concorda com a nossa <Link to="/privacidade" className="text-orange underline hover:text-navy dark:hover:text-white">Política de Privacidade</Link>.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <button 
                onClick={handleReject}
                className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-navy dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                Rejeitar
              </button>
              <Button onClick={handleAccept} variant="primary" className="py-2 px-6 text-sm shadow-none">
                Aceitar Todos
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;