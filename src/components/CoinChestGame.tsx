import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, Trophy, Target, Play, Pause, Crown, Zap } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { toast } from 'react-hot-toast';

const COLORS = ['🟡', '🔴', '🔵', '🟢', '🟣'];

export const CoinChestGame = () => {
  // Coin Game States
  const [currentCoins, setCurrentCoins] = useState<string[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [coinScore, setCoinScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameTime, setGameTime] = useState(30);
  const [totalCoins, setTotalCoins] = useState(847);
  
  // Chest Game States
  const [saldo, setSaldo] = useState(0);
  const [userId, setUserId] = useState<string | null>(null);
  const [gamePhase, setGamePhase] = useState<'coins' | 'chest'>('coins');
  const [chestUnlocked, setChestUnlocked] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: user } = await supabase.auth.getUser();
      if (user?.user?.id) {
        setUserId(user.user.id);
        try {
          const { data, error } = await supabase
            .from("users")
            .select("saldo")
            .eq("id", user.user.id)
            .single();
          if (!error && data) {
            setSaldo(data.saldo || 0);
          }
        } catch (error) {
          setSaldo(10); // Fallback demo
        }
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && gameTime > 0) {
      interval = setInterval(() => {
        setGameTime(prev => prev - 1);
        generateNewCoins();
      }, 1000);
    } else if (gameTime === 0) {
      setIsPlaying(false);
      checkChestUnlock();
    }
    return () => clearInterval(interval);
  }, [isPlaying, gameTime, coinScore]);

  const generateNewCoins = () => {
    // Rendi il gioco più difficile - solo 3 colori invece di 5
    const limitedColors = COLORS.slice(0, 3);
    const newCoins = Array.from({ length: 6 }, () => 
      limitedColors[Math.floor(Math.random() * limitedColors.length)]
    );
    setCurrentCoins(newCoins);
  };

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    const matches = currentCoins.filter(coin => coin === color).length;
    
    // Rendi più difficile: serve almeno 3 match per vincere punti
    if (matches >= 3) {
      const points = matches * 5; // Ridotto da 10 a 5
      setCoinScore(prev => prev + points);
      setStreak(prev => prev + 1);
      toast.success(`+${points} punti! ${matches} match!`);
    } else {
      setStreak(0);
      toast.error('Servono almeno 3 colori uguali!');
    }
  };

  const checkChestUnlock = () => {
    // Serve un punteggio molto alto per sbloccare il forziere
    if (coinScore >= 200) {
      setChestUnlocked(true);
      setGamePhase('chest');
      toast.success('🎉 Hai sbloccato il Forziere Dorato!');
    } else {
      toast.error(`Serve almeno 200 punti per il forziere! Hai: ${coinScore}`);
      // Reset per rigioccare
      setCoinScore(0);
      setStreak(0);
      setGameTime(30);
    }
  };

  const startCoinGame = () => {
    setIsPlaying(true);
    setCoinScore(0);
    setStreak(0);
    setGameTime(30);
    setChestUnlocked(false);
    setGamePhase('coins');
    generateNewCoins();
  };

  const playChestGame = async (costo: number, premioMassimo: number) => {
    if (!userId) return;

    if (costo > saldo) {
      toast.error("Saldo insufficiente per giocare al forziere!");
      return;
    }

    // Rendi la vincita molto difficile - solo 15% di possibilità
    const vincita = Math.random() < 0.15 ? Math.floor(Math.random() * premioMassimo) : 0;
    const nuovoSaldo = saldo - costo + vincita;

    if (vincita > 0) {
      toast.success(`🎉 Hai vinto ${vincita}€!`);
    } else {
      toast.error("😔 Hai perso! Riprova con il gioco dei colori!");
    }

    setSaldo(nuovoSaldo);

    // Salva in database
    try {
      await supabase
        .from("users")
        .update({ saldo: nuovoSaldo })
        .eq("id", userId);
    } catch (error) {
      console.log("Database update failed, continuing with local state");
    }

    // Reset del gioco dopo aver giocato al forziere
    setChestUnlocked(false);
    setGamePhase('coins');
    setCoinScore(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-yellow-400/30 to-transparent rounded-full -mr-20 -mt-20"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-cyan-400/20 to-transparent rounded-full -ml-16 -mb-16"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <motion.div
              className="p-3 bg-white/20 rounded-xl backdrop-blur-sm"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Coins className="w-8 h-8" />
            </motion.div>
            <div>
              <h3 className="text-2xl font-bold">CoinChest Game</h3>
              <p className="text-sm opacity-90">Indovina i colori per sbloccare il forziere!</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">{totalCoins} 🪙</p>
            <p className="text-sm opacity-90">Monete totali</p>
          </div>
        </div>

        {/* Game Stats */}
        <div className="bg-white/10 rounded-2xl p-4 mb-6 backdrop-blur-sm">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-sm opacity-90">Punteggio</p>
              <p className="text-2xl font-bold text-yellow-300">{coinScore}</p>
            </div>
            <div>
              <p className="text-sm opacity-90">Streak</p>
              <p className="text-2xl font-bold text-green-300">{streak}</p>
            </div>
            <div>
              <p className="text-sm opacity-90">Tempo</p>
              <p className="text-2xl font-bold text-blue-300">{gameTime}s</p>
            </div>
            <div>
              <p className="text-sm opacity-90">Saldo €</p>
              <p className="text-2xl font-bold text-orange-300">{saldo}</p>
            </div>
          </div>
        </div>

        {/* Game Phase Indicator */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center space-x-4 bg-white/10 rounded-full px-6 py-2 backdrop-blur-sm">
            <div className={`flex items-center space-x-2 ${gamePhase === 'coins' ? 'text-yellow-300' : 'text-white/50'}`}>
              <Coins className="w-5 h-5" />
              <span className="font-medium">Fase Colori</span>
            </div>
            <div className="w-2 h-2 bg-white/30 rounded-full"></div>
            <div className={`flex items-center space-x-2 ${gamePhase === 'chest' ? 'text-orange-300' : 'text-white/50'}`}>
              <Crown className="w-5 h-5" />
              <span className="font-medium">Forziere</span>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {gamePhase === 'coins' && (
            <motion.div
              key="coins"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="space-y-6"
            >
              {/* Coin Game Controls */}
              <div className="flex justify-center">
                <motion.button
                  onClick={isPlaying ? () => setIsPlaying(false) : startCoinGame}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/20 hover:bg-white/30 px-8 py-4 rounded-2xl transition-all duration-200 flex items-center space-x-3 font-bold text-lg backdrop-blur-sm"
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  <span>{isPlaying ? 'Pausa' : 'Inizia Gioco'}</span>
                </motion.button>
              </div>

              {isPlaying && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  {/* Current Coins Display */}
                  <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                    <p className="text-center mb-4 font-bold">Trova almeno 3 colori uguali:</p>
                    <div className="flex justify-center space-x-3 mb-6">
                      <AnimatePresence>
                        {currentCoins.map((coin, index) => (
                          <motion.div
                            key={index}
                            initial={{ scale: 0, rotate: 0 }}
                            animate={{ scale: 1, rotate: 360 }}
                            exit={{ scale: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-4xl"
                          >
                            {coin}
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>

                    {/* Color Selection */}
                    <div className="flex justify-center space-x-3">
                      {COLORS.slice(0, 3).map((color) => (
                        <motion.button
                          key={color}
                          onClick={() => handleColorSelect(color)}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          className={`text-3xl p-4 rounded-2xl transition-all duration-200 ${
                            selectedColor === color ? 'bg-white/40 scale-110' : 'bg-white/10 hover:bg-white/20'
                          }`}
                        >
                          {color}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Progress to Chest */}
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Progresso Forziere</span>
                      <span>{coinScore}/200 punti</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((coinScore / 200) * 100, 100)}%` }}
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full h-3"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {!isPlaying && coinScore > 0 && !chestUnlocked && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 bg-white/10 rounded-2xl backdrop-blur-sm"
                >
                  <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-300" />
                  <p className="text-xl font-bold mb-2">Tempo scaduto!</p>
                  <p className="text-lg mb-4">Punteggio: {coinScore}/200</p>
                  {coinScore < 200 && (
                    <p className="text-red-300">Serve almeno 200 punti per sbloccare il forziere!</p>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}

          {gamePhase === 'chest' && chestUnlocked && (
            <motion.div
              key="chest"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-6"
            >
              <div className="text-center mb-6">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-6xl mb-4"
                >
                  🏰
                </motion.div>
                <h2 className="text-3xl font-bold mb-2">Forziere Sbloccato!</h2>
                <p className="text-lg opacity-90">Hai guadagnato l'accesso al forziere dorato!</p>
              </div>

              <div className="space-y-4">
                <motion.button
                  onClick={() => playChestGame(0, 10)}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 py-4 px-6 rounded-2xl font-bold text-lg shadow-xl flex items-center justify-center space-x-3"
                >
                  <span className="text-2xl">🎁</span>
                  <span>Premio Gratuito (10€)</span>
                </motion.button>

                <motion.button
                  onClick={() => playChestGame(20, 50)}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 py-4 px-6 rounded-2xl font-bold text-lg shadow-xl flex items-center justify-center space-x-3"
                >
                  <span className="text-2xl">⚡</span>
                  <span>Rischia 20€ per vincere fino a 50€</span>
                </motion.button>

                <motion.button
                  onClick={() => playChestGame(50, 200)}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 py-4 px-6 rounded-2xl font-bold text-lg shadow-xl flex items-center justify-center space-x-3"
                >
                  <span className="text-2xl">💎</span>
                  <span>Rischia 50€ per vincere fino a 200€</span>
                </motion.button>

                <motion.button
                  onClick={() => {
                    setGamePhase('coins');
                    setChestUnlocked(false);
                    setCoinScore(0);
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white/20 hover:bg-white/30 py-3 px-6 rounded-xl font-medium transition-all duration-200"
                >
                  🔄 Torna al gioco dei colori
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Game Rules */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 bg-white/10 rounded-xl p-4 backdrop-blur-sm"
        >
          <h4 className="font-bold mb-2 text-center">📋 Regole del Gioco</h4>
          <div className="text-xs space-y-1 opacity-90">
            <p>🎯 <strong>Fase 1:</strong> Trova almeno 3 colori uguali per guadagnare punti</p>
            <p>🏆 <strong>Obiettivo:</strong> Raggiungi 200 punti in 30 secondi per sbloccare il forziere</p>
            <p>💰 <strong>Fase 2:</strong> Gioca al forziere per vincere premi fino a €2000</p>
            <p>🎁 <strong>Condivisione:</strong> Condividi sui social per sbloccare premi extra</p>
            <p>🚀 <strong>Livelli:</strong> Supera i livelli per aumentare le vincite massime</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};