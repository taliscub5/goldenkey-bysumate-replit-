import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, Trophy, Target, Play, Pause } from 'lucide-react';

const COLORS = ['🟡', '🔴', '🔵', '🟢', '🟣'];

export const CoinGame = () => {
  const [currentCoins, setCurrentCoins] = useState<string[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameTime, setGameTime] = useState(30);
  const [totalCoins, setTotalCoins] = useState(847);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && gameTime > 0) {
      interval = setInterval(() => {
        setGameTime(prev => prev - 1);
        generateNewCoins();
      }, 1000);
    } else if (gameTime === 0) {
      setIsPlaying(false);
      if (score > 0) {
        const reward = Math.floor(score / 10);
        setTotalCoins(prev => prev + reward);
      }
    }
    return () => clearInterval(interval);
  }, [isPlaying, gameTime]);

  const generateNewCoins = () => {
    const newCoins = Array.from({ length: 5 }, () => 
      COLORS[Math.floor(Math.random() * COLORS.length)]
    );
    setCurrentCoins(newCoins);
  };

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    const matches = currentCoins.filter(coin => coin === color).length;
    if (matches > 0) {
      setScore(prev => prev + matches * 10);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setStreak(0);
    setGameTime(30);
    generateNewCoins();
  };

  const pauseGame = () => {
    setIsPlaying(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl p-6 text-white"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Coins className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold">Coin Game</h3>
            <p className="text-sm opacity-90">Indovina i colori!</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">{totalCoins} 🪙</p>
          <p className="text-sm opacity-90">Monete totali</p>
        </div>
      </div>

      <div className="bg-white/10 rounded-xl p-4 mb-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex space-x-4">
            <div className="text-center">
              <p className="text-sm opacity-90">Punteggio</p>
              <p className="text-xl font-bold">{score}</p>
            </div>
            <div className="text-center">
              <p className="text-sm opacity-90">Streak</p>
              <p className="text-xl font-bold">{streak}</p>
            </div>
            <div className="text-center">
              <p className="text-sm opacity-90">Tempo</p>
              <p className="text-xl font-bold">{gameTime}s</p>
            </div>
          </div>
          <button
            onClick={isPlaying ? pauseGame : startGame}
            className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition-all duration-200"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
        </div>

        {isPlaying && (
          <div className="space-y-4">
            <div className="flex justify-center space-x-2">
              <AnimatePresence>
                {currentCoins.map((coin, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, rotate: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    exit={{ scale: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl"
                  >
                    {coin}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="flex justify-center space-x-2">
              {COLORS.map((color) => (
                <motion.button
                  key={color}
                  onClick={() => handleColorSelect(color)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-2xl p-2 rounded-lg transition-all duration-200 ${
                    selectedColor === color ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {color}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {!isPlaying && gameTime === 0 && score > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-4"
          >
            <Trophy className="w-12 h-12 mx-auto mb-2 text-yellow-300" />
            <p className="text-lg font-bold">Partita finita!</p>
            <p className="text-sm opacity-90">
              Hai guadagnato {Math.floor(score / 10)} monete!
            </p>
          </motion.div>
        )}
      </div>

      <div className="text-xs opacity-75 text-center">
        🎯 Raggiungi 1000 monete per guadagnare €5 nel wallet!
      </div>
    </motion.div>
  );
};