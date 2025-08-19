import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Share, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { generateReferralCode } from '../utils/referralUtils';

export default function ReferralBox() {
  const { user, userProfile } = useAuth();
  const [copied, setCopied] = useState(false);

  const referralCode = user ? generateReferralCode(user.id) : 'LOADING';

  const copyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);
      // Reset after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      alert('Errore durante la copia del codice');
    }
  };

  const shareOnTikTok = () => {
    const text = encodeURIComponent(`🎁 Usa questo codice per Golden Key Investment: ${referralCode}`);
    window.open(`https://www.tiktok.com/upload?text=${text}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl w-full max-w-md mx-auto mt-6"
    >
      <div className="text-center">
        <h2 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
          🎁 Il tuo Codice Invito
        </h2>
        
        <div className="bg-slate-100 dark:bg-slate-700/50 p-4 rounded-lg mb-4">
          <p className="text-2xl font-mono font-bold text-slate-900 dark:text-white tracking-wider">
            {referralCode}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <motion.button
            onClick={copyReferralCode}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center justify-center space-x-2 w-full py-3 rounded-lg font-medium transition-all duration-200 ${
              copied
                ? 'bg-green-500 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            {copied ? (
              <>
                <CheckCircle className="w-4 h-4" />
                <span>✅ Copiato!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>📋 Copia Codice</span>
              </>
            )}
          </motion.button>

          <motion.button
            onClick={shareOnTikTok}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center space-x-2 w-full py-3 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all duration-200"
          >
            <Share className="w-4 h-4" />
            <span>🎥 Condividi su TikTok</span>
          </motion.button>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
          Condividi il tuo codice e guadagna premi per ogni amico che si registra!
        </p>
      </div>
    </motion.div>
  );
}