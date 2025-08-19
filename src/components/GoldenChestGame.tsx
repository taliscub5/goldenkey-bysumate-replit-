import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../lib/supabase';
import PopupVincita from './PopupVincita';

interface GameStep {
  type: 'free' | 'topup20' | 'topup50';
  reward: number;
  message: string;
}

const rewards = {
  free: [10],
  topup20: [0, 5, 10, 20, 50, 100, 250, 500],
  topup50: [0, 50, 100, 250, 500, 750, 1000],
};

const getRandomReward = (type: 'free' | 'topup20' | 'topup50') => {
  const pool = rewards[type];
  return pool[Math.floor(Math.random() * pool.length)];
};

const GoldenChestGame: React.FC = () => {
  const [balance, setBalance] = useState<number>(0);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');
  const [popupAmount, setPopupAmount] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSaldo = async () => {
      try {
        const user = await supabase.auth.getUser();
        const userId = user.data?.user?.id || '00000000-0000-0000-0000-000000000001';

        const saldoIniziale = await caricaSaldo(userId);
        setBalance(saldoIniziale);
      } catch (error) {
        console.error('Error fetching balance:', error);
        setBalance(0);
      }
    };

    fetchSaldo();
  }, []);

  const salvaSaldo = async (userId: string, nuovoSaldo: number) => {
    try {
      // Try to update wallet_tokens table first (matches existing schema)
      const { error: walletError } = await supabase
        .from('wallet_tokens')
        .upsert([{ user_id: userId, saldo: nuovoSaldo }], { onConflict: 'user_id' });

      if (walletError) {
        // Fallback to portafoglio_utente table
        const { error: portafoglioError } = await supabase
          .from('portafoglio_utente')
          .upsert([{ user_id: userId, saldo: nuovoSaldo }], { onConflict: 'user_id' });
        
        if (portafoglioError) {
          console.error('Errore nel salvataggio del saldo:', portafoglioError.message);
          return false;
        }
      }
      return true;
    } catch (error) {
      console.error('Error saving balance:', error);
      return false;
    }
  };

  const caricaSaldo = async (userId: string): Promise<number> => {
    try {
      // Try wallet_tokens table first
      const { data: walletData, error: walletError } = await supabase
        .from('wallet_tokens')
        .select('saldo')
        .eq('user_id', userId)
        .maybeSingle();

      if (!walletError && walletData) {
        return walletData.saldo || 0;
      }

      // Fallback to portafoglio_utente table
      const { data: portafoglioData, error: portafoglioError } = await supabase
        .from('portafoglio_utente')
        .select('saldo')
        .eq('user_id', userId)
        .maybeSingle();

      if (!portafoglioError && portafoglioData) {
        return portafoglioData.saldo || 0;
      }

      console.warn('Nessuna tabella saldo trovata, usando valore predefinito');
      return 0;
    } catch (error) {
      console.error('Error loading balance:', error);
      return 0;
    }
  };

  const saveGameHistory = async (vincita: number, tipo: string) => {
    const user = await supabase.auth.getUser();
    const userId = user.data?.user?.id || '00000000-0000-0000-0000-000000000001';
    
    const { error } = await supabase
      .from('storico_gioco_chest')
      .insert([
        {
          user_id: userId,
          vincita,
          tipo,
        },
      ]);

    if (error) {
      console.error('Errore nel salvataggio storico:', error);
    }
  };

  const handlePlay = async (type: 'free' | 'topup20' | 'topup50') => {
    if (loading) return;
    
    setLoading(true);
    
    try {
      const user = await supabase.auth.getUser();
      const userId = user.data?.user?.id || '00000000-0000-0000-0000-000000000001';
      
      const win = Math.random() < 0.4; // 40% chance
      const amount = win ? getRandomReward(type) : 0;
      const newBalance = balance + amount;

      setBalance(newBalance);
      
      // Try to save to database, but continue even if it fails
      await salvaSaldo(userId, newBalance);

      if (win) {
        setPopupMessage('Hai vinto!');
        setPopupAmount(amount);
        await saveGameHistory(amount, 'vittoria');
      } else {
        setPopupMessage('Hai perso! Ritenta.');
        setPopupAmount(undefined);
        await saveGameHistory(0, 'sconfitta');
      }

      if (newBalance >= 1000) {
        setBalance(10); // Reset to bonus
        await salvaSaldo(userId, 10);
        setPopupMessage('Hai raggiunto 1000€! Il forziere si è chiuso. Riparti con 10€');
        setPopupAmount(undefined);
      }

      setShowPopup(true);
    } catch (error) {
      console.error('Error playing game:', error);
      setPopupMessage('Errore durante il gioco. Riprova.');
      setPopupAmount(undefined);
      setShowPopup(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      <div className="relative z-10 text-center">
        {/* Header */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <motion.span
              className="text-4xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🏰
            </motion.span>
            <h2 className="text-3xl font-bold text-white drop-shadow-lg">
              Golden Chest Game
            </h2>
            <motion.span
              className="text-4xl"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              💰
            </motion.span>
          </div>
          
          <motion.div
            className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30"
            whileHover={{ scale: 1.02 }}
          >
            <p className="text-white text-lg mb-2">Saldo attuale:</p>
            <motion.p
              className="text-4xl font-bold text-white drop-shadow-lg"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              €{balance}
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Game Buttons */}
        <div className="space-y-4">
          <motion.button
            onClick={() => handlePlay('free')}
            disabled={loading}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-4 px-6 rounded-2xl w-full font-bold text-lg shadow-xl border-2 border-white/20 backdrop-blur-sm transition-all duration-300 disabled:opacity-50"
          >
            <div className="flex items-center justify-center space-x-3">
              <span className="text-2xl">🎁</span>
              <span>Primo giro gratuito (10€)</span>
              <span className="text-2xl">✨</span>
            </div>
          </motion.button>

          <motion.button
            onClick={() => handlePlay('topup20')}
            disabled={loading}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white py-4 px-6 rounded-2xl w-full font-bold text-lg shadow-xl border-2 border-white/20 backdrop-blur-sm transition-all duration-300 disabled:opacity-50"
          >
            <div className="flex items-center justify-center space-x-3">
              <span className="text-2xl">⚡</span>
              <span>Ricarica 20€ per continuare</span>
              <span className="text-2xl">🚀</span>
            </div>
          </motion.button>

          <motion.button
            onClick={() => handlePlay('topup50')}
            disabled={loading}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white py-4 px-6 rounded-2xl w-full font-bold text-lg shadow-xl border-2 border-white/20 backdrop-blur-sm transition-all duration-300 disabled:opacity-50"
          >
            <div className="flex items-center justify-center space-x-3">
              <span className="text-2xl">💎</span>
              <span>Ricarica 50€ per puntare a 500€</span>
              <span className="text-2xl">🎯</span>
            </div>
          </motion.button>
        </div>

        {/* Loading indicator */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 flex items-center justify-center space-x-2"
          >
            <div className="w-4 h-4 bg-white rounded-full animate-bounce"></div>
            <span className="text-white">Giocando...</span>
          </motion.div>
        )}

        {/* Decorative Elements */}
        <motion.div
          className="mt-6 flex justify-center space-x-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {['💰', '🎲', '🍀', '⭐', '🎊'].map((emoji, index) => (
            <motion.span
              key={index}
              className="text-2xl"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.2,
                ease: "easeInOut"
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Popup */}
      {showPopup && (
        <PopupVincita
          message={popupMessage}
          amount={popupAmount}
          onClose={() => setShowPopup(false)}
        />
      )}
    </motion.div>
  );
};

export default GoldenChestGame;