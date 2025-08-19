import React from 'react';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { validateUserSession } from '../services/checkUserSession';
import { AccountCards, QuickActions } from '../components/dashboard';
import { TrendingUp, Users, CreditCard, Globe, Copy, Share, Gift } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { generateReferralCode } from '../utils/referralUtils';

const StatCard: React.FC<{
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
  color: string;
  index: number;
}> = ({ title, value, change, icon: Icon, color, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ scale: 1.02 }}
    className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 hover:border-gold-accent/30 transition-all hover:shadow-glow duration-300"
  >
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <span className="text-sm text-gold-accent font-medium">{change}</span>
    </div>
    <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
      {value}
    </h3>
    <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm">
      {title}
    </p>
  </motion.div>
);

export const Dashboard: React.FC = () => {
  const [sessionLoading, setSessionLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [saldo, setSaldo] = React.useState(0);
  const userId = user?.id || 'demo-user-id';
  const referralCode = generateReferralCode(userId);
  const referralLink = `https://goldenkey.app/register?ref=${referralCode}`;

  const vaiAllaZonaVIP = () => {
    navigate('/vip');
  };

  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      // You could add a toast notification here
      alert('Link referral copiato negli appunti!');
    } catch (err) {
      console.error('Errore durante la copia:', err);
      alert('Errore durante la copia del link');
    }
  };

  const stats = [
    {
      title: 'Clienti Attivi',
      value: '12,847',
      change: '+12.5%',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Volume Transazioni',
      value: '€2.4M',
      change: '+8.2%',
      icon: TrendingUp,
      color: 'bg-green-500'
    },
    {
      title: 'Carte Emesse',
      value: '8,432',
      change: '+15.3%',
      icon: CreditCard,
      color: 'bg-purple-500'
    },
    {
      title: 'Paesi Serviti',
      value: '47',
      change: '+2',
      icon: Globe,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-light-text dark:text-dark-text font-editorial mb-2">
          Golden Key Dashboard
        </h1>
        <p className="text-light-text-secondary dark:text-dark-text-secondary">
          Benvenuto nella tua piattaforma di servizi premium Golden Key Investment
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Account Cards */}
      <AccountCards />

    </div>
  );
};