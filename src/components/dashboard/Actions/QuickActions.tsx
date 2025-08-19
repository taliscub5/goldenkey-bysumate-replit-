import React from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  CreditCard, 
  TrendingUp, 
  FileText, 
  Gamepad2, 
  Bitcoin, 
  Shield, 
  Plus,
  Banknote,
  MessageCircle,
  Phone,
  Mail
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
      className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 border border-gray-100 dark:border-gray-700 group"
    >
      <div className={`p-3 rounded-xl mb-2 transition-colors duration-200 ${colorClasses[color as keyof typeof colorClasses]}`}>
        {icon}
      </div>
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center">{label}</span>
    </motion.button>
  );
};

export const QuickActions = () => {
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
    { icon: <Send className="w-5 h-5" />, label: 'Trasferisci', color: 'blue' },
    { icon: <TrendingUp className="w-5 h-5" />, label: 'Investi VIP', color: 'green' },
    { icon: <CreditCard className="w-5 h-5" />, label: 'Carte Platinum', color: 'purple' },
    { icon: <Banknote className="w-5 h-5" />, label: 'Finanziamenti', color: 'amber' },
    { icon: <Gamepad2 className="w-5 h-5" />, label: 'Golden Coins', color: 'red' },
    { icon: <Bitcoin className="w-5 h-5" />, label: 'Crypto VIP', color: 'orange' },
    { icon: <Shield className="w-5 h-5" />, label: 'KYC Premium', color: 'blue' },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'Chat Support', color: 'green', onClick: () => {} },
    { icon: <Phone className="w-5 h-5" />, label: 'WhatsApp', color: 'green', onClick: openWhatsApp },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'Telegram', color: 'blue', onClick: openTelegram },
    { icon: <Mail className="w-5 h-5" />, label: 'Email VIP', color: 'red', onClick: openEmail },
    { icon: <Plus className="w-5 h-5" />, label: 'Altro', color: 'amber' }
  ];

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
        <span className="bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent">
          Azioni Rapide VIP
        </span>
        <motion.span
          className="ml-2 text-2xl"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ⚡
        </motion.span>
      </h2>
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {actions.map((action, index) => (
          <ActionButton key={index} {...action} index={index} />
        ))}
      </div>
    </div>
  );
};