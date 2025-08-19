import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

interface ChestGameProps {
  userId?: string;
  userBalance?: number;
  setUserBalance?: (balance: number) => void;
}

const ChestGame: React.FC<ChestGameProps> = ({ 
  userId: propUserId, 
  userBalance: propUserBalance, 
  setUserBalance: propSetUserBalance 
}) => {
  const [saldo, setSaldo] = useState(propUserBalance || 0);
  const [userId, setUserId] = useState<string | null>(propUserId || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data: user } = await supabase.auth.getUser();
        if (user?.user?.id) {
          setUserId(user.user.id);
          
          // Only fetch from database if no prop balance provided
          if (propUserBalance === undefined) {
            const { data, error } = await supabase
              .from("users")
              .select("saldo")
              .eq("id", user.user.id)
              .maybeSingle();
              
            if (!error && data) {
              setSaldo(data.saldo || 0);
            }
          }
        }
      } catch (error) {
        console.error('Error fetching user:', error);
        setSaldo(10); // Fallback demo balance
      }
    };

    if (!propUserId) {
      fetchUser();
    }
  }, [propUserId, propUserBalance]);

  // Sync with prop changes
  useEffect(() => {
    if (propUserBalance !== undefined) {
      setSaldo(propUserBalance);
    }
  }, [propUserBalance]);

  const gioca = async (costo: number, premioMassimo: number) => {
    if (!userId || loading) return;

    if (costo > saldo) {
      toast.error("Saldo insufficiente. Ricarica per continuare.");
      return;
    }

    setLoading(true);

    try {
      const vincita = Math.random() < 0.5 ? Math.floor(Math.random() * premioMassimo) : 0;
      const nuovoSaldo = saldo - costo + vincita;

      setSaldo(nuovoSaldo);
      
      // Update parent component if callback provided
      if (propSetUserBalance) {
        propSetUserBalance(nuovoSaldo);
      }

      // Try to update database
      try {
        await supabase
          .from("users")
          .update({ saldo: nuovoSaldo })
          .eq("id", userId);
      } catch (dbError) {
        console.log("Database update failed, continuing with local state");
      }

      if (vincita > 0) {
        toast.success(`Hai vinto ${vincita}€!`);
      } else {
        toast.error("Hai perso. Riprova!");
      }
    } catch (error) {
      console.error('Error playing game:', error);
      toast.error('Errore durante il gioco');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-600 p-8 rounded-3xl shadow-2xl text-center overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/30 via-transparent to-orange-500/30"></div>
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
      
      <div className="relative z-10">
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
              Gioco del Forziere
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
              €{saldo}
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Game Buttons */}
        <div className="space-y-4">
          <motion.button
            onClick={() => gioca(0, 10)}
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
            onClick={() => gioca(20, 100)}
            disabled={loading || saldo < 20}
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
            onClick={() => gioca(50, 500)}
            disabled={loading || saldo < 50}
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
      </div>
    </motion.div>
  );
};

export default ChestGame;