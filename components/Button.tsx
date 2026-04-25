import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline-white' | 'outline-navy';
  onClick?: (event?: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  href?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '',
  href,
  disabled,
  type
}) => {
  // Base styles: positioning, font, transitions, focus states
  const baseStyles = "group inline-flex items-center justify-center px-8 py-3.5 text-base font-bold tracking-wide transition-colors duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    // Solid Orange - High visibility (CTAs)
    primary: "bg-orange text-white hover:bg-orange/90 focus:ring-orange shadow-lg shadow-orange/20 hover:shadow-orange/30",
    
    // Solid Navy - Secondary actions
    secondary: "bg-navy text-white hover:bg-navy/90 focus:ring-navy shadow-lg shadow-navy/20 hover:shadow-navy/30 dark:bg-slate-700 dark:hover:bg-slate-600",
    
    // White Border - For DARK backgrounds (e.g., Hero, Footer)
    'outline-white': "border-2 border-white/30 text-white hover:border-white hover:bg-white hover:text-navy hover:shadow-white/20 backdrop-blur-sm",
    
    // Navy Border - For LIGHT backgrounds (e.g., About page, Services)
    // Dark mode: Adapts to white/gray border to be visible on slate-900
    'outline-navy': "border-2 border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white hover:shadow-navy/20 dark:border-white/20 dark:text-gray-200 dark:hover:border-white dark:hover:bg-white dark:hover:text-navy"
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.02, y: -2 },
    whileTap: { scale: 0.98, y: 0 },
    transition: { type: "spring", stiffness: 400, damping: 17 }
  };

  if (href) {
    const linkStyles = disabled ? `${combinedStyles} pointer-events-none opacity-50` : combinedStyles;
    
    const handleLinkClick = (e: React.MouseEvent<HTMLElement>) => {
       if (disabled) {
         e.preventDefault();
         return;
       }
       if (onClick) onClick(e);
    };

    // If it's an internal link (starts with /), use React Router Link
    if (href.startsWith('/')) {
      return (
        <Link to={href} onClick={handleLinkClick} className="inline-block">
          <motion.div {...motionProps} className={linkStyles}>
            {children}
          </motion.div>
        </Link>
      );
    }
    // External or hash link
    return (
      <motion.a href={href} className={linkStyles} onClick={handleLinkClick} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button onClick={onClick} className={combinedStyles} disabled={disabled} type={type} {...motionProps}>
      {children}
    </motion.button>
  );
};

export default Button;