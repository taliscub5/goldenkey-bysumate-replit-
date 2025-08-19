import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  CreditCard, 
  TrendingUp, 
  Wallet, 
  Crown, 
  Settings, 
  HelpCircle, 
  ChevronLeft,
  ChevronRight,
  Banknote,
  Smartphone,
  Users,
  Bitcoin,
  Receipt,
  Send,
  Gamepad2,
  Building,
  User,
  Landmark,
  MessageSquare,
  Star,
  Coins,
  Mail,
  Phone,
  MessageCircle,
  Headphones,
  Zap,
  QrCode
} from 'lucide-react';
import { Logo } from './Logo';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSectionChange }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuSections = [
    {
      title: 'Dashboard',
      items: [
        { id: 'dashboard', label: 'Panoramica', icon: Home, color: 'text-blue-500' },
        { id: 'wallet', label: 'Wallet & IBAN', icon: Wallet, color: 'text-green-500' },
      ]
    },
    {
      title: 'Pagamenti Veloci',
      items: [
        { id: 'qr-payments', label: 'Pagamenti QR', icon: QrCode, color: 'text-blue-600' },
        { id: 'quick-actions', label: 'Azioni Rapide', icon: Zap, color: 'text-yellow-500' },
      ]
    },
    {
      title: 'Zona VIP',
      items: [
        { id: 'vip', label: 'Diventa VIP', icon: Crown, color: 'text-amber-500' },
        { id: 'vip-quick-actions', label: 'Azioni Rapide VIP', icon: Zap, color: 'text-yellow-500' },
      ]
    },
    {
      title: 'Giochi',
      items: [
        { id: 'games', label: 'Giochi VIP', icon: Gamepad2, color: 'text-pink-500' },
        { id: 'treasure-game', label: 'Tesoro Monete', icon: Coins, color: 'text-yellow-600' },
      ]
    },
    {
      title: 'Portafoglio',
      items: [
        { id: 'cards', label: 'Carte Virtuali', icon: CreditCard, color: 'text-indigo-500' },
        { id: 'transactions', label: 'Transazioni', icon: Receipt, color: 'text-teal-500' },
      ]
    },
    {
      title: 'Investimenti',
      items: [
        { id: 'investments', label: 'Investimenti', icon: TrendingUp, color: 'text-purple-500' },
      ]
    },
    {
      title: 'Servizi Finanziari',
      items: [
        { id: 'loans', label: 'Prestiti fino €1,500', icon: Banknote, color: 'text-orange-500' },
        { id: 'payments', label: 'Metodi Pagamento', icon: Send, color: 'text-blue-600' },
      ]
    },
    {
      title: 'Crypto Bitcoin',
      items: [
        { id: 'crypto', label: 'Crypto Market', icon: Bitcoin, color: 'text-yellow-500' },
        { id: 'bitcoin-requests', label: 'Richieste Bitcoin', icon: Bitcoin, color: 'text-orange-600' },
      ]
    }
  ];

  const bottomItems = [
    { id: 'settings', label: 'Impostazioni', icon: Settings, color: 'text-gray-500' },
    { id: 'feedback-page', label: 'Feedback Clienti', icon: Star, color: 'text-yellow-500' },
    { id: 'support', label: 'Supporto', icon: Headphones, color: 'text-blue-500' },
  ];

  const MenuItem = ({ item, isBottom = false }: { item: any; isBottom?: boolean }) => (
    <motion.button
      onClick={() => onSectionChange(item.id)}
      whileHover={{ scale: 1.02, x: 2 }}
      whileTap={{ scale: 0.98 }}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        activeSection === item.id
          ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/30 shadow-lg'
          : 'hover:bg-white/5 dark:hover:bg-gray-800/50'
      }`}
    >
      <div className={`p-2 rounded-lg ${
        activeSection === item.id 
          ? 'bg-amber-500/20 text-amber-400' 
          : `${item.color} bg-white/10 dark:bg-gray-800/50 group-hover:bg-white/20`
      }`}>
        <item.icon className="w-5 h-5" />
      </div>
      
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            className="flex-1 text-left"
          >
            <span className={`font-medium ${
              activeSection === item.id 
                ? 'text-amber-400' 
                : 'text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white'
            }`}>
              {item.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {activeSection === item.id && (
        <motion.div
          layoutId="activeIndicator"
          className="w-1 h-8 bg-gradient-to-b from-amber-400 to-yellow-500 rounded-full"
        />
      )}
    </motion.button>
  );

  const SectionTitle = ({ title }: { title: string }) => (
    <AnimatePresence>
      {!isCollapsed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="px-4 py-2"
        >
          <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {title}
          </h3>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <motion.div
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-screen bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-700 flex flex-col relative"
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Logo size="sm" animated={false} />
              </motion.div>
            )}
          </AnimatePresence>
          
          <motion.button
            onClick={() => setIsCollapsed(!isCollapsed)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="flex-1 overflow-y-auto py-4 px-2">
        <div className="space-y-6">
          {menuSections.map((section, sectionIndex) => (
            <div key={section.title}>
              <SectionTitle title={section.title} />
              <div className="space-y-1">
                {section.items.map((item) => (
                  <MenuItem key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Items */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-2">
        <div className="space-y-1">
          {bottomItems.map((item) => (
            <MenuItem key={item.id} item={item} isBottom />
          ))}
        </div>
      </div>

      {/* VIP Badge */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="p-4"
          >
            <div className="bg-gradient-to-r from-amber-500 to-yellow-600 rounded-xl p-3 text-center">
              <Crown className="w-6 h-6 text-black mx-auto mb-2" />
              <p className="text-black font-bold text-sm">Zona VIP</p>
              <p className="text-black/80 text-xs">Accesso Premium</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};