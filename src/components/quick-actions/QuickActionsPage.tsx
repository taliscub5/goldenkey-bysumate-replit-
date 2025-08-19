import React from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  CreditCard, 
  TrendingUp, 
  Banknote, 
  Gamepad2, 
  Bitcoin, 
  Shield, 
  Plus,
  MessageCircle,
  Phone,
  Mail,
  Zap
} from 'lucide-react';

const ActionButton: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  onClick?: () => void;
  index: number;
  color?: string;
}> = ({ icon, label, onClick, index, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-blue-50 dark:bg-blue-900/20 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 text-blue-600 dark:text-blue-400',
    green: 'bg-green-50 dark:bg-green-900/20 group-hover:bg-green-100 dark:group-hover:bg-green-900/40 text-green-600 dark:text-green-400',
    purple: 'bg-purple-50 dark:bg-purple-900/20 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/40 text-purple-600 dark:text-purple-400',
    amber: 'bg-amber-50 dark:bg-amber-900/20 group-hover:bg-amber-100 dark:group-hover:bg-amber-900/40 text-amber-600 dark:text-amber-400',
    red: 'bg-red-50 dark:bg-red-900/20 group-hover:bg-red-100 dark:group-hover:bg-red-900/40 text-red-600 dark:text-red-400',
    orange: 'bg-orange-50 dark:bg-orange-900/20 group-hover:bg-orange-100 dark:group-hover:bg-orange-900/40 text-orange-600 dark:text-orange-400'
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      onClick={onClick}
      className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 border border-gray-100 dark:border-gray-700 group"
    >
      <div className={`p-4 rounded-xl mb-3 transition-colors duration-200 ${colorClasses[color as keyof typeof colorClasses]}`}>
        {icon}
      </div>
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center">{label}</span>
    </motion.button>
  );
};

export const QuickActionsPage = () => {
  const openWhatsApp = () => {
    window.open('https://wa.me/393123456789?text=Ciao, ho bisogno di supporto per Golden Key Investment', '_blank');
  };

  const openTelegram = () => {
    window.open('https://t.me/goldenkeyinvestment', '_blank');
  };

  const openEmail = () => {
    window.open('mailto:support@goldenkey.com?subject=Supporto Golden Key Investment', '_blank');
  };

  const actions = [
    { icon: <Send className="w-6 h-6" />, label: 'Trasferisci Fondi', color: 'blue' },
    { icon: <TrendingUp className="w-6 h-6" />, label: 'Investi VIP', color: 'green' },
    { icon: <CreditCard className="w-6 h-6" />, label: 'Carte Platinum', color: 'purple' },
    { icon: <Banknote className="w-6 h-6" />, label: 'Richiedi Prestito', color: 'amber' },
    { icon: <Gamepad2 className="w-6 h-6" />, label: 'Golden Games', color: 'red' },
    { icon: <Bitcoin className="w-6 h-6" />, label: 'Crypto Trading', color: 'orange' },
    { icon: <Shield className="w-6 h-6" />, label: 'Verifica KYC', color: 'blue' },
    { icon: <MessageCircle className="w-6 h-6" />, label: 'Chat Support', color: 'green', onClick: () => {} },
    { icon: <Phone className="w-6 h-6" />, label: 'WhatsApp VIP', color: 'green', onClick: openWhatsApp },
    { icon: <MessageCircle className="w-6 h-6" />, label: 'Telegram', color: 'blue', onClick: openTelegram },
    { icon: <Mail className="w-6 h-6" />, label: 'Email Support', color: 'red', onClick: openEmail },
    { icon: <Plus className="w-6 h-6" />, label: 'Altre Azioni', color: 'amber' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Zap className="w-10 h-10 text-yellow-500" />
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Azioni Rapide
          </h1>
        </div>
        <p className="text-slate-600 dark:text-slate-400">
          Accesso veloce alle funzioni più utilizzate della piattaforma
        </p>
      </motion.div>

      {/* Quick Actions Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-8 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <span className="bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent">
            Azioni VIP Premium
          </span>
          <motion.span
            className="ml-2 text-2xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ⚡
          </motion.span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {actions.map((action, index) => (
            <ActionButton key={index} {...action} index={index} />
          ))}
        </div>
      </motion.div>

      {/* Support Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-200/50 dark:border-blue-700/50"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
          <MessageCircle className="w-6 h-6 text-blue-500 mr-2" />
          Supporto Immediato
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.button
            onClick={openWhatsApp}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center space-x-3 bg-green-500 text-white p-4 rounded-xl hover:bg-green-600 transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span className="font-medium">WhatsApp VIP</span>
          </motion.button>
          
          <motion.button
            onClick={openTelegram}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center space-x-3 bg-blue-500 text-white p-4 rounded-xl hover:bg-blue-600 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="font-medium">Telegram</span>
          </motion.button>
          
          <motion.button
            onClick={openEmail}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center space-x-3 bg-red-500 text-white p-4 rounded-xl hover:bg-red-600 transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span className="font-medium">Email Support</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};