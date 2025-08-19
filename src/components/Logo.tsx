import React from 'react';
import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  animated = true,
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl'
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <motion.div
      initial={animated ? { opacity: 0, scale: 0.8 } : {}}
      animate={animated ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className={`flex items-center space-x-3 ${className}`}
    >
      <motion.div
        animate={animated ? { rotate: [0, 5, -5, 0] } : {}}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-gold-accent/20 rounded-full blur-lg" />
        <div className="relative bg-gradient-to-br from-gold-accent to-yellow-600 p-2 rounded-full shadow-glow">
          <Crown className={`${iconSizes[size]} text-navy-primary`} />
        </div>
      </motion.div>
      
      <div className="flex flex-col">
        <motion.h1
          initial={animated ? { x: -20, opacity: 0 } : {}}
          animate={animated ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`${sizeClasses[size]} font-bold bg-gradient-to-r from-gold-accent to-yellow-600 bg-clip-text text-transparent font-editorial`}
        >
          GOLDEN KEY
        </motion.h1>
        {size !== 'sm' && (
          <motion.p
            initial={animated ? { x: -20, opacity: 0 } : {}}
            animate={animated ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-xs text-light-text-secondary dark:text-dark-text-secondary font-medium"
          >
            INVESTMENT
          </motion.p>
        )}
      </div>
    </motion.div>
  );
};