import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Search, Globe, Shield, Smartphone } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '../contexts/AuthContext';

export const ModernTopBar: React.FC = () => {
  const { userProfile } = useAuth();

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-4 py-3 flex items-center justify-between sticky top-0 z-40"
    >
      {/* Left section - Search */}
      <div className="flex items-center space-x-3 flex-1 max-w-sm">
        <div className="relative w-full">
          <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Cerca transazioni, carte, investimenti..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-100/50 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50 rounded-lg focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-200 text-xs"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center space-x-3">
        {/* Security indicators */}
        <div className="hidden md:flex items-center space-x-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-1 bg-green-100/50 dark:bg-green-900/20 px-2 py-1 rounded-full"
          >
            <Shield className="w-3 h-3 text-green-600 dark:text-green-400" />
            <span className="text-xs font-medium text-green-700 dark:text-green-300">Sicuro</span>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-1 bg-blue-100/50 dark:bg-blue-900/20 px-2 py-1 rounded-full"
          >
            <Globe className="w-3 h-3 text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-medium text-blue-700 dark:text-blue-300">SSL</span>
          </motion.div>
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-1.5 bg-slate-100/50 dark:bg-slate-800/50 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-colors duration-200"
        >
          <Bell className="w-4 h-4 text-slate-600 dark:text-slate-400" />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full"
          />
        </motion.button>

        {/* Mobile app indicator */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:flex p-1.5 bg-slate-100/50 dark:bg-slate-800/50 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-colors duration-200"
        >
          <Smartphone className="w-4 h-4 text-slate-600 dark:text-slate-400" />
        </motion.button>

        {/* User Profile */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-2 bg-gradient-to-r from-gold-accent/10 to-yellow-500/10 px-3 py-1.5 rounded-lg cursor-pointer border border-gold-accent/20"
        >
          <div className="w-6 h-6 bg-gradient-to-r from-gold-accent to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-xs">
              {userProfile?.full_name?.charAt(0) || 'U'}
            </span>
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {userProfile?.full_name || 'Utente'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {userProfile?.vip_tier === 'platinum' ? '👑 VIP Platinum' : 'Standard'}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};