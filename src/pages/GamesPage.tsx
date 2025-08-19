import React from 'react';
import { motion } from 'framer-motion';
import { CoinChestGame } from '../components/CoinChestGame';
import { WalletBonusManager } from '../components/WalletBonusManager';
import { Gamepad2, Trophy, Coins, Star, Gift } from 'lucide-react';

export const GamesPage: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<'games' | 'bonuses'>('games');

  const gameStats = [
    { label: 'Monete Totali', value: '847 🪙', color: 'text-yellow-500' },
    { label: 'Partite Giocate', value: '23', color: 'text-blue-500' },
    { label: 'Vittorie', value: '18', color: 'text-green-500' },
    { label: 'Streak Migliore', value: '12', color: 'text-purple-500' },
  ];

  const achievements = [
    { name: 'Prima Vittoria', description: 'Vinci la tua prima partita', unlocked: true, icon: '🏆' },
    { name: 'Streak Master', description: 'Ottieni 10 vittorie consecutive', unlocked: true, icon: '🔥' },
    { name: 'Coin Collector', description: 'Raccogli 1000 monete', unlocked: false, icon: '💰' },
    { name: 'Lucky Seven', description: 'Vinci 7 partite di fila', unlocked: true, icon: '🍀' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Gamepad2 className="w-10 h-10 text-pink-500" />
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Golden Games
          </h1>
          <Coins className="w-10 h-10 text-yellow-500" />
        </div>
        <p className="text-slate-600 dark:text-slate-400">
          Gioca, vinci e guadagna Golden Coins per ottenere premi reali!
        </p>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('games')}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
            activeTab === 'games'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          🎮 Golden Games
        </button>
        <button
          onClick={() => setActiveTab('bonuses')}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
            activeTab === 'bonuses'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          🎁 Bonus Wallet
        </button>
      </div>

      {/* Game Stats */}
      {activeTab === 'games' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {gameStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50 shadow-xl text-center"
            >
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      )}

      {activeTab === 'games' && (
        <div className="grid grid-cols-1 gap-6">
          {/* Unified CoinChest Game */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <CoinChestGame />
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-yellow-500/20 rounded-lg">
                <Trophy className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Achievements
              </h2>
            </div>

            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                    achievement.unlocked
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600'
                  }`}
                >
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <h3 className={`font-medium ${
                      achievement.unlocked 
                        ? 'text-green-700 dark:text-green-300' 
                        : 'text-slate-700 dark:text-slate-300'
                    }`}>
                      {achievement.name}
                    </h3>
                    <p className={`text-sm ${
                      achievement.unlocked 
                        ? 'text-green-600 dark:text-green-400' 
                        : 'text-slate-600 dark:text-slate-400'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>
                  {achievement.unlocked && (
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {activeTab === 'bonuses' && <WalletBonusManager />}
      {/* Rewards Shop */}
      {activeTab === 'games' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Gift className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Negozio Premi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: '€5 Wallet Bonus', cost: 1000, icon: '💰', available: true },
              { name: '€10 Wallet Bonus', cost: 2000, icon: '💎', available: false },
              { name: 'Carta VIP Gratis', cost: 1500, icon: '💳', available: true },
              { name: '€20 Wallet Bonus', cost: 4000, icon: '🏆', available: false },
              { name: 'Consulenza VIP', cost: 3000, icon: '👑', available: false },
              { name: 'Cashback 2x', cost: 2500, icon: '⚡', available: true },
            ].map((reward, index) => (
              <motion.div
                key={reward.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-xl border text-center transition-all ${
                  reward.available
                    ? 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 hover:border-purple-300 dark:hover:border-purple-600 cursor-pointer'
                    : 'bg-slate-100 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 opacity-50'
                }`}
              >
                <div className="text-3xl mb-2">{reward.icon}</div>
                <h3 className="font-medium text-slate-900 dark:text-white mb-1">
                  {reward.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {reward.cost} 🪙
                </p>
                <motion.button
                  whileHover={reward.available ? { scale: 1.05 } : {}}
                  whileTap={reward.available ? { scale: 0.95 } : {}}
                  disabled={!reward.available}
                  className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                    reward.available
                      ? 'bg-purple-500 text-white hover:bg-purple-600'
                      : 'bg-slate-300 dark:bg-slate-600 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {reward.available ? 'Riscatta' : 'Non Disponibile'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};