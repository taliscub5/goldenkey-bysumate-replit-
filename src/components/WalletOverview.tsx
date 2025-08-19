import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { useWallet } from '../hooks/useWallet';
import { useAuth } from '../contexts/AuthContext';

interface WalletOverviewProps {
  showBalance?: boolean;
}

export const WalletOverview: React.FC<WalletOverviewProps> = ({ showBalance = true }) => {
  const { user } = useAuth();
  const { wallet, loading, error, refreshWallet } = useWallet();
  const [balanceVisible, setBalanceVisible] = React.useState(showBalance);

  const formatBalance = (amount: number) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: wallet?.currency || 'EUR',
      minimumFractionDigits: 2
    }).format(amount);
  };

  if (!user) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6"
      >
        <p className="text-light-text-secondary dark:text-dark-text-secondary">Accedi per vedere il saldo</p>
      </motion.div>
    );
  }

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6"
      >
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-light-glass dark:bg-dark-glass rounded w-1/2"></div>
          <div className="h-8 bg-light-glass dark:bg-dark-glass rounded w-3/4"></div>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-red-400/30 rounded-xl p-6"
      >
        <div className="flex items-center space-x-3 mb-3">
          <Wallet className="w-5 h-5 text-red-400" />
          <h2 className="text-lg font-semibold text-red-400">Errore Wallet</h2>
        </div>
        <p className="text-red-400 mb-2">{error}</p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={refreshWallet}
          className="text-sm text-light-text-secondary dark:text-dark-text-secondary hover:text-gold-accent transition-colors"
        >
          Riprova connessione
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-gradient-to-br from-light-surface/80 to-light-glass dark:from-dark-surface/80 dark:to-dark-glass backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 hover:border-gold-accent/30 transition-all hover:shadow-glow duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gold-accent/20 rounded-lg">
            <Wallet className="w-5 h-5 text-gold-accent" />
          </div>
          <h2 className="text-lg font-semibold text-light-text dark:text-dark-text">Saldo Disponibile</h2>
        </div>
        
        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setBalanceVisible(!balanceVisible)}
            className="p-2 text-light-text-secondary dark:text-dark-text-secondary hover:text-gold-accent transition-colors"
          >
            {balanceVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={refreshWallet}
            className="p-2 text-light-text-secondary dark:text-dark-text-secondary hover:text-gold-accent transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
      
      <div className="space-y-3">
        <motion.p
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="text-3xl font-bold text-gold-accent font-editorial"
        >
          {balanceVisible 
            ? formatBalance(wallet?.balance || 0)
            : '••••••'
          }
        </motion.p>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-light-text-secondary dark:text-dark-text-secondary">
            Account: {wallet?.accountId ? `***${wallet.accountId.slice(-4)}` : 'N/A'}
          </span>
          <span className="text-light-text-secondary dark:text-dark-text-secondary">
            {wallet?.currency || 'EUR'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default WalletOverview;