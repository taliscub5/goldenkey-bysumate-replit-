import React from 'react';
import { motion } from 'framer-motion';
import {
  Home,
  Wallet,
  CreditCard,
  TrendingUp,
  Crown,
  Settings,
  User,
  Send,
  Bitcoin,
  Banknote,
  Gamepad2,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Receipt,
  Smartphone,
  Users,
  Shield
} from 'lucide-react';
import { Logo } from './Logo';

interface ModernSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  color: string;
  badge?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

export const ModernSidebar: React.FC<ModernSidebarProps> = ({
  activeSection,
  onSectionChange,
  collapsed,
  onToggleCollapse,
}) => {
  const menuSections: MenuSection[] = [
    {
      title: 'Dashboard',
      items: [
        { id: 'dashboard', label: 'Panoramica', icon: Home, color: 'text-blue-500' },
        { id: 'wallet', label: 'Wallet', icon: Wallet, color: 'text-green-500' },
      ]
    },
    {
      title: 'Pagamenti',
      items: [
        { id: 'transactions', label: 'Transazioni', icon: Receipt, color: 'text-purple-500' },
        { id: 'cards', label: 'Carte', icon: CreditCard, color: 'text-indigo-500' },
        { id: 'payments', label: 'Metodi Pagamento', icon: Send, color: 'text-blue-600' },
      ]
    },
    {
      title: 'Investimenti',
      items: [
        { id: 'investments', label: 'Portfolio', icon: TrendingUp, color: 'text-emerald-500' },
        { id: 'crypto', label: 'Crypto', icon: Bitcoin, color: 'text-orange-500' },
      ]
    },
    {
      title: 'Servizi',
      items: [
        { id: 'loans', label: 'Prestiti', icon: Banknote, color: 'text-amber-500' },
        { id: 'referral', label: 'Assicurazione Viaggi e Famiglia', icon: Shield, color: 'text-green-500' },
        { id: 'vip', label: 'VIP Zone', icon: Crown, color: 'text-yellow-500', badge: 'VIP' },
        { id: 'games', label: 'Golden Games', icon: Gamepad2, color: 'text-pink-500' },
      ]
    },
    {
      title: 'Account',
      items: [
        { id: 'profile', label: 'Profilo', icon: User, color: 'text-slate-500' },
        { id: 'settings', label: 'Impostazioni', icon: Settings, color: 'text-gray-500' },
        { id: 'support', label: 'Supporto', icon: Headphones, color: 'text-blue-500' },
      ]
    }
  ];

  const MenuItem: React.FC<{ item: MenuItem; sectionTitle: string }> = ({ item, sectionTitle }) => {
    const isActive = activeSection === item.id;

    return (
      <motion.button
        onClick={() => onSectionChange(item.id)}
        whileHover={{ scale: 1.02, x: collapsed ? 0 : 4 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl transition-all duration-200 group relative ${
          isActive
            ? 'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 shadow-lg backdrop-blur-sm'
            : 'hover:bg-white/50 dark:hover:bg-white/5'
        }`}
      >
        {/* Active indicator */}
        {isActive && (
          <motion.div
            layoutId="activeIndicator"
            className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-r-full"
          />
        )}

        {/* Icon */}
        <div className={`p-2 rounded-lg transition-colors ${
          isActive 
            ? 'bg-gold-accent/20 text-gold-accent' 
            : `${item.color} bg-white/50 dark:bg-white/10 group-hover:bg-white/80 dark:group-hover:bg-white/20`
        }`}>
          <item.icon className="w-5 h-5" />
        </div>

        {/* Label and Badge */}
        {!collapsed && (
          <div className="flex-1 flex items-center justify-between">
            <span className={`font-medium transition-colors ${
              isActive 
                ? 'text-gold-accent' 
                : 'text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white'
            }`}>
              {item.label}
            </span>
            {item.badge && (
              <span className="px-2 py-1 text-xs font-bold bg-gradient-to-r from-yellow-400 to-amber-500 text-black rounded-full">
                {item.badge}
              </span>
            )}
          </div>
        )}

        {/* Tooltip for collapsed state */}
        {collapsed && (
          <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
            {item.label}
          </div>
        )}
      </motion.button>
    );
  };

  return (
    <motion.div
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col relative shadow-xl"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Logo size="sm" animated={false} />
            </motion.div>
          )}
          
          <motion.button
            onClick={onToggleCollapse}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {menuSections.map((section, sectionIndex) => (
          <div key={section.title}>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-3 py-2 mb-2"
              >
                <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {section.title}
                </h3>
              </motion.div>
            )}
            <div className="space-y-1">
              {section.items.map((item) => (
                <MenuItem key={item.id} item={item} sectionTitle={section.title} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* VIP Status Badge */}
      {!collapsed && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4"
        >
          <div className="bg-gradient-to-r from-amber-500 to-yellow-600 rounded-xl p-4 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-amber-500/20"></div>
            <div className="relative z-10">
              <Crown className="w-6 h-6 text-black mx-auto mb-2" />
              <p className="text-black font-bold text-sm">Status VIP</p>
              <p className="text-black/80 text-xs">Platinum Member</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};