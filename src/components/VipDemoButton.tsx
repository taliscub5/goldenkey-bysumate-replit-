import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function VipDemoButton() {
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleDemoLogin = async () => {
    setLoading(true);

    try {
      // Use demo credentials that will trigger mock authentication
      const { error } = await signIn('demo@goldenkey.com', 'demo123');

      if (error) {
        console.warn('Demo login fallback triggered');
        // The AuthContext will handle demo authentication automatically
      }
    } catch (err) {
      console.warn('Demo login using fallback method');
      // The AuthContext will handle demo authentication automatically
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      onClick={handleDemoLogin}
      disabled={loading}
      whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(212, 175, 55, 0.4)" }}
      whileTap={{ scale: 0.98 }}
      className="w-full bg-gradient-to-r from-gold-accent via-yellow-500 to-gold-accent text-navy-primary py-4 rounded-xl font-bold text-lg shadow-glow hover:shadow-glow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
    >
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{ x: [-100, 300] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />
      
      <div className="relative z-10 flex items-center justify-center space-x-3">
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-navy-primary border-t-transparent rounded-full animate-spin"></div>
            <span>Accesso in corso...</span>
          </>
        ) : (
          <>
            <Crown className="w-6 h-6" />
            <span>🚀 Accesso Demo VIP</span>
            <Zap className="w-6 h-6" />
          </>
        )}
      </div>
    </motion.button>
  );
}