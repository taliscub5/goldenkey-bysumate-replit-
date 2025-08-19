import React from 'react';
import { motion } from 'framer-motion';
import { 
  Crown, 
  Zap, 
  Star, 
  Diamond, 
  Sparkles, 
  Gift,
  TrendingUp,
  Shield,
  Headphones,
  CreditCard
} from 'lucide-react';

const VIPActionButton: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  description: string;
  onClick?: () => void;
  index: number;
  gradient: string;
}> = ({ icon, label, description, onClick, index, gradient }) => {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl p-6 text-white shadow-2xl hover:scale-105 transition-all duration-300 ${gradient}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
      <div className="relative z-10 flex flex-col items-center text-center space-y-3">
        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-lg">{label}</h3>
          <p className="text-sm opacity-90">{description}</p>
        </div>
      </div>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        animate={{ x: [-100, 300] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </motion.button>
  );
};

export const VIPQuickActions = () => {
  const vipActions = [
    {
      icon: <Crown className="w-8 h-8" />,
      label: 'Consulenza VIP',
      description: 'Consulente dedicato 24/7',
      gradient: 'bg-gradient-to-br from-amber-500 to-yellow-600'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      label: 'Investimenti Premium',
      description: 'Rendimenti fino al 12%',
      gradient: 'bg-gradient-to-br from-green-500 to-emerald-600'
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      label: 'Carte Platinum',
      description: 'Limiti illimitati',
      gradient: 'bg-gradient-to-br from-purple-500 to-indigo-600'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      label: 'Protezione Elite',
      description: 'Assicurazione premium',
      gradient: 'bg-gradient-to-br from-blue-500 to-cyan-600'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      label: 'Transazioni Instant',
      description: 'Zero commissioni',
      gradient: 'bg-gradient-to-br from-orange-500 to-red-600'
    },
    {
      icon: <Gift className="w-8 h-8" />,
      label: 'Rewards VIP',
      description: 'Cashback 5%',
      gradient: 'bg-gradient-to-br from-pink-500 to-rose-600'
    }
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Crown className="w-10 h-10 text-amber-500" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent">
            Azioni VIP Esclusive
          </h1>
          <Sparkles className="w-10 h-10 text-amber-500" />
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Accesso immediato ai servizi premium riservati ai clienti VIP
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vipActions.map((action, index) => (
          <VIPActionButton key={index} {...action} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-amber-500/20 to-yellow-600/20 border border-amber-500/30 rounded-2xl p-6 text-center"
      >
        <Star className="w-12 h-12 text-amber-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Status VIP Attivo
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Goditi tutti i vantaggi del tuo account premium Golden Key
        </p>
        <div className="flex items-center justify-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-600 dark:text-green-400">Attivo</span>
          </div>
          <div className="flex items-center space-x-2">
            <Headphones className="w-4 h-4 text-amber-500" />
            <span className="text-gray-600 dark:text-gray-400">Supporto 24/7</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};