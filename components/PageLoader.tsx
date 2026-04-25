import React, { useState, useEffect } from 'react';
import { Monitor, ShoppingBag, BarChart, Server } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PageLoaderProps {
  isFadingOut: boolean;
}

const PageLoader: React.FC<PageLoaderProps> = ({ isFadingOut }) => {
  // Start with a random index so the user sees different services each time
  const [activeIndex, setActiveIndex] = useState(() => Math.floor(Math.random() * 4));

  const icons = [
    { 
      Icon: Monitor, 
      color: 'text-navy dark:text-white', 
      bg: 'bg-navy/10 dark:bg-white/10', 
      border: 'border-navy/20 dark:border-white/20' 
    },
    { 
      Icon: ShoppingBag, 
      color: 'text-orange', 
      bg: 'bg-orange/10', 
      border: 'border-orange/20' 
    },
    { 
      Icon: BarChart, 
      color: 'text-blue-600 dark:text-blue-400', 
      bg: 'bg-blue-100 dark:bg-blue-900/20', 
      border: 'border-blue-200 dark:border-blue-800' 
    },
    { 
      Icon: Server, 
      color: 'text-green-600 dark:text-green-400', 
      bg: 'bg-green-100 dark:bg-green-900/20', 
      border: 'border-green-200 dark:border-green-800' 
    }
  ];

  useEffect(() => {
    // Adjusted to 800ms - fast enough to see multiple icons, slow enough to be smooth
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % icons.length);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-slate-950"
        >
          <div className="relative flex flex-col items-center">
            {/* Brand Logo - Fixed */}
            <motion.div 
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-3xl font-heading font-bold text-navy dark:text-white mb-16"
            >
              AG<span className="text-orange">.</span>
            </motion.div>

            {/* Animated Cards Container */}
            <div className="relative w-24 h-24 mb-12">
               <AnimatePresence mode="wait">
                 {icons.map((item, index) => {
                   const isActive = index === activeIndex;
                   const ItemIcon = item.Icon;
                   if (!isActive) return null;
                   return (
                     <motion.div 
                       key={index}
                       initial={{ opacity: 0, scale: 0.75, rotate: 12 }}
                       animate={{ opacity: 1, scale: 1.1, rotate: 0 }}
                       exit={{ opacity: 0, scale: 0.75, rotate: -12 }}
                       transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
                       className={`absolute inset-0 flex items-center justify-center rounded-2xl border-2 shadow-lg ${item.bg} ${item.border}`}
                     >
                       <ItemIcon size={32} className={`${item.color}`} />
                     </motion.div>
                   );
                 })}
               </AnimatePresence>
            </div>

            {/* Custom Loading Bar */}
            <div className="w-48 h-1 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
              <motion.div 
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 h-full w-full bg-orange origin-left"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;