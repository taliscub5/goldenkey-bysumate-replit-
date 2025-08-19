import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Bitcoin, 
  Copy, 
  Eye, 
  EyeOff, 
  RefreshCw, 
  Shield, 
  Wallet,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';

interface BitcoinAccountProps {
  onAccountGenerated?: (account: string) => void;
}

export const BitcoinAccount: React.FC<BitcoinAccountProps> = ({ onAccountGenerated }) => {
  const { user } = useAuth();
  const [account, setAccount] = useState<string>('');
  const [balance, setBalance] = useState<number>(0);
  const [balanceEUR, setBalanceEUR] = useState<number>(0);
  const [showAccount, setShowAccount] = useState(false);
  const [loading, setLoading] = useState(false);
  const [btcPrice, setBtcPrice] = useState<number>(44750);

  // Generate 27-character alphanumeric Bitcoin account
  const generateBitcoinAccount = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'GK'; // Golden Key prefix
    for (let i = 0; i < 25; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  useEffect(() => {
    if (user && !account) {
      const newAccount = generateBitcoinAccount();
      setAccount(newAccount);
      setBalance(0.00234567); // Demo balance
      setBalanceEUR(0.00234567 * btcPrice);
      
      if (onAccountGenerated) {
        onAccountGenerated(newAccount);
      }
    }
  }, [user, btcPrice]);

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(account);
      toast.success('Conto Bitcoin copiato negli appunti!');
    } catch (err) {
      toast.error('Errore durante la copia');
    }
  };

  const refreshBalance = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate small balance change
      const newBalance = balance + (Math.random() - 0.5) * 0.0001;
      setBalance(Math.max(0, newBalance));
      setBalanceEUR(newBalance * btcPrice);
      
      toast.success('Saldo aggiornato!');
    } catch (error) {
      toast.error('Errore durante l\'aggiornamento');
    } finally {
      setLoading(false);
    }
  };

  const formatAccount = (acc: string) => {
    if (!showAccount) return '•'.repeat(27);
    return acc.match(/.{1,4}/g)?.join(' ') || acc;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-orange-900/20 to-yellow-900/20 border border-orange-500/30 rounded-2xl p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-r from-orange-500 to-yellow-600 rounded-xl">
            <Bitcoin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Conto Bitcoin Golden Key
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Conto dedicato per trading BTC
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <motion.button
            onClick={() => setShowAccount(!showAccount)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            {showAccount ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </motion.button>
          
          <motion.button
            onClick={refreshBalance}
            disabled={loading}
            whileHover={{ scale: 1.05, rotate: 180 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </motion.button>
        </div>
      </div>

      {/* Account Number */}
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
            Numero Conto Bitcoin
          </label>
          <motion.button
            onClick={copyAccount}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-1 text-orange-500 hover:text-orange-600 transition-colors"
          >
            <Copy className="w-4 h-4" />
          </motion.button>
        </div>
        <div className="font-mono text-lg font-bold text-slate-900 dark:text-white tracking-wider">
          {formatAccount(account)}
        </div>
      </div>

      {/* Balance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Bitcoin className="w-5 h-5 text-orange-500" />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Saldo BTC
            </span>
          </div>
          <p className="text-2xl font-bold text-orange-600">
            {balance.toFixed(8)} BTC
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Valore EUR
            </span>
          </div>
          <p className="text-2xl font-bold text-green-600">
            €{balanceEUR.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Account Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="text-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
          <Shield className="w-6 h-6 text-blue-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Sicuro</p>
          <p className="text-xs text-slate-500">Crittografia avanzata</p>
        </div>
        
        <div className="text-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
          <Clock className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Veloce</p>
          <p className="text-xs text-slate-500">Transazioni istantanee</p>
        </div>
        
        <div className="text-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
          <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Verificato</p>
          <p className="text-xs text-slate-500">KYC completato</p>
        </div>
      </div>

      {/* Account Info */}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Wallet className="w-4 h-4 text-blue-500" />
          <span className="font-medium text-blue-700 dark:text-blue-300">
            Conto Bitcoin Dedicato
          </span>
        </div>
        <p className="text-sm text-blue-600 dark:text-blue-400">
          Questo conto è specificamente dedicato per acquisti, vendite e trading di Bitcoin. 
          Supporta bonifici SEPA e pagamenti con carte Golden Key.
        </p>
      </div>
    </motion.div>
  );
};