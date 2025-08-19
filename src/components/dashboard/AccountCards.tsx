import React from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Wallet, CreditCard, TrendingUp, PiggyBank, Coins, Star, Shield } from 'lucide-react';

interface AccountCardProps {
  title: string;
  balance: string;
  change: string;
  changeType: 'positive' | 'negative';
  icon: React.ReactNode;
  gradient: string;
  index: number;
}

const AccountCard: React.FC<AccountCardProps> = ({ title, balance, change, changeType, icon, gradient, index }) => {
  const [showBalance, setShowBalance] = React.useState(true);

  return (
    <div className="relative perspective-1000">
      <motion.div
        initial={{ opacity: 0, y: 30, rotateX: 15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ 
          duration: 0.6, 
          delay: index * 0.15,
          type: "spring",
          stiffness: 100
        }}
        whileHover={{ 
          scale: 1.05, 
          rotateY: 5,
          rotateX: -2,
          z: 50
        }}
        className={`${gradient} rounded-2xl p-5 text-white relative overflow-hidden cursor-pointer shadow-2xl border border-white/20 aspect-[1.6/1] min-h-[140px]`}
        style={{
          transformStyle: 'preserve-3d',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3), 0 1px 8px rgba(0,0,0,0.2)'
        }}
      >
        {/* Chip Card Effect */}
        <div className="absolute top-4 left-4 w-8 h-6 bg-gradient-to-br from-yellow-200 to-yellow-400 rounded-md opacity-80"></div>
        
        {/* Card Pattern */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-white bg-opacity-5 rounded-full -mr-10 -mt-10"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-white bg-opacity-10 rounded-full -ml-8 -mb-8"></div>
        
        {/* Holographic Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 rounded-2xl"
          animate={{
            background: [
              'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)',
              'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)',
              'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)'
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <div className="relative z-10 h-full flex flex-col justify-between">
          {/* Header */}
          <div className="flex justify-between items-start">
            <motion.div 
              className="p-2 bg-white bg-opacity-20 rounded-lg backdrop-blur-sm border border-white/30"
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ duration: 0.2 }}
            >
              {icon}
            </motion.div>
            <div className="flex items-center space-x-2">
              <Star className="w-3 h-3 text-yellow-300" />
              <button 
                onClick={() => setShowBalance(!showBalance)}
                className="p-1.5 hover:bg-white hover:bg-opacity-20 rounded-md transition-all duration-200 backdrop-blur-sm"
              >
                {showBalance ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              </button>
            </div>
          </div>
          
          {/* Card Number Style */}
          <div className="my-2">
            <div className="flex space-x-1 mb-1">
              {[1,2,3,4].map((dot) => (
                <div key={dot} className="w-1 h-1 bg-white/60 rounded-full"></div>
              ))}
            </div>
            <h3 className="text-xs font-medium opacity-90 tracking-wider uppercase">{title}</h3>
          </div>
          
          {/* Balance */}
          <div className="flex justify-between items-end">
            <div>
              <motion.p 
                className="text-xl font-bold mb-1 font-mono tracking-wide"
                animate={{ scale: showBalance ? 1 : 0.95 }}
                transition={{ duration: 0.3 }}
              >
                {showBalance ? balance : '••••••'}
              </motion.p>
              <p className={`text-xs flex items-center ${changeType === 'positive' ? 'text-green-200' : 'text-red-200'}`}>
                <TrendingUp className={`w-2 h-2 mr-1 ${changeType === 'negative' ? 'rotate-180' : ''}`} />
                {change}
              </p>
            </div>
            
            {/* Card Brand */}
            <div className="text-right">
              <div className="text-xs opacity-75 mb-1">GOLDEN KEY</div>
              <div className="flex space-x-1">
                <div className="w-4 h-2 bg-white/80 rounded-sm"></div>
                <div className="w-4 h-2 bg-white/60 rounded-sm"></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Magnetic Stripe */}
        <div className="absolute bottom-8 left-0 right-0 h-0.5 bg-black/30"></div>
      </motion.div>
    </div>
  );
};

export const AccountCards = () => {
  const accounts = [
    {
      title: 'Wallet VIP',
      balance: '€2,486.50',
      change: '+12.4% questo mese',
      changeType: 'positive' as const,
      icon: <Wallet className="w-6 h-6" />,
      gradient: 'bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500'
    },
    {
      title: 'Investimenti Premium',
      balance: '€8,250.00',
      change: '+5.2% rendimento',
      changeType: 'positive' as const,
      icon: <TrendingUp className="w-6 h-6" />,
      gradient: 'bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600'
    },
    {
      title: 'Carte Platinum',
      balance: '€1,432.80',
      change: 'Limite: €1,500',
      changeType: 'positive' as const,
      icon: <CreditCard className="w-6 h-6" />,
      gradient: 'bg-gradient-to-br from-purple-500 via-violet-600 to-indigo-700'
    },
    {
      title: 'Golden Coins',
      balance: '847 🪙',
      change: '+23 oggi',
      changeType: 'positive' as const,
      icon: <Coins className="w-6 h-6" />,
      gradient: 'bg-gradient-to-br from-pink-500 via-rose-600 to-red-600'
    }
  ];

  return (
    <div className="mb-8">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center"
      >
        <CreditCard className="w-6 h-6 mr-3 text-gold-accent" />
        Le Tue Carte Premium
        <motion.span
          className="ml-2 text-lg"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💳
        </motion.span>
      </motion.h2>
      
      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {accounts.map((account, index) => (
          <AccountCard key={index} {...account} index={index} />
        ))}
      </div>
      
      {/* Cards Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-6 bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 rounded-xl p-4 border border-slate-200 dark:border-slate-600"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="w-5 h-5 text-blue-500" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Portafoglio Totale</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">Valore combinato di tutte le carte</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-green-600">€13,016.30</p>
            <p className="text-sm text-green-500">+8.7% questo mese</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};