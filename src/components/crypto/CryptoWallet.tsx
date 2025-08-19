import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bitcoin, 
  Send, 
  Download, 
  CreditCard, 
  Banknote, 
  Wallet, 
  TrendingUp,
  Shield,
  Clock,
  CheckCircle,
  AlertCircle,
  Copy,
  QrCode,
  Euro,
  Zap,
  Building,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../../lib/supabase';
import { toast } from 'react-hot-toast';

interface CryptoBalance {
  symbol: string;
  name: string;
  balance: number;
  value_eur: number;
  price_eur: number;
  change_24h: number;
  icon: string;
}

interface Transaction {
  id: string;
  type: 'buy' | 'sell' | 'send' | 'receive';
  crypto: string;
  amount: number;
  value_eur: number;
  status: 'pending' | 'completed' | 'failed';
  timestamp: string;
  payment_method?: string;
  address?: string;
}

export const CryptoWallet: React.FC = () => {
  const { user, userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'wallet' | 'buy' | 'send' | 'receive'>('wallet');
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [amount, setAmount] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('sepa');
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Mock crypto balances
  const [cryptoBalances] = useState<CryptoBalance[]>([
    {
      symbol: 'BTC',
      name: 'Bitcoin',
      balance: 0.15432,
      value_eur: 6890.45,
      price_eur: 44650,
      change_24h: 5.2,
      icon: '₿'
    },
    {
      symbol: 'ETH',
      name: 'Ethereum',
      balance: 2.8456,
      value_eur: 7540.20,
      price_eur: 2650,
      change_24h: -1.8,
      icon: 'Ξ'
    },
    {
      symbol: 'USDT',
      name: 'Tether',
      balance: 5000,
      value_eur: 4990.50,
      price_eur: 0.998,
      change_24h: 0.1,
      icon: '₮'
    },
    {
      symbol: 'BNB',
      name: 'Binance Coin',
      balance: 12.5,
      value_eur: 3937.50,
      price_eur: 315,
      change_24h: 3.4,
      icon: 'B'
    }
  ]);

  const totalPortfolioValue = cryptoBalances.reduce((sum, crypto) => sum + crypto.value_eur, 0);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    // Mock transactions for demo
    setTransactions([
      {
        id: '1',
        type: 'buy',
        crypto: 'BTC',
        amount: 0.05,
        value_eur: 2232.50,
        status: 'completed',
        timestamp: '2025-01-15 14:30',
        payment_method: 'SEPA Transfer'
      },
      {
        id: '2',
        type: 'send',
        crypto: 'ETH',
        amount: 0.5,
        value_eur: 1325.00,
        status: 'pending',
        timestamp: '2025-01-15 13:15',
        address: '0x742d35Cc6634C0532925a3b8D'
      },
      {
        id: '3',
        type: 'buy',
        crypto: 'USDT',
        amount: 1000,
        value_eur: 998.00,
        status: 'completed',
        timestamp: '2025-01-15 12:00',
        payment_method: 'Golden Key Card'
      }
    ]);
  };

  const handleBuyCrypto = async () => {
    if (!amount || !selectedCrypto) {
      toast.error('Inserisci tutti i campi richiesti');
      return;
    }

    setLoading(true);
    try {
      const selectedCryptoData = cryptoBalances.find(c => c.symbol === selectedCrypto);
      if (!selectedCryptoData) return;

      const cryptoAmount = parseFloat(amount) / selectedCryptoData.price_eur;
      
      // Simulate purchase
      const newTransaction: Transaction = {
        id: Date.now().toString(),
        type: 'buy',
        crypto: selectedCrypto,
        amount: cryptoAmount,
        value_eur: parseFloat(amount),
        status: 'pending',
        timestamp: new Date().toISOString(),
        payment_method: paymentMethod === 'sepa' ? 'SEPA Transfer' : 
                       paymentMethod === 'sepa_instant' ? 'SEPA Instant' : 'Golden Key Card'
      };

      setTransactions(prev => [newTransaction, ...prev]);
      
      toast.success(`Acquisto di ${cryptoAmount.toFixed(6)} ${selectedCrypto} in elaborazione!`);
      setAmount('');
      
      // Simulate processing time
      setTimeout(() => {
        setTransactions(prev => 
          prev.map(tx => 
            tx.id === newTransaction.id 
              ? { ...tx, status: 'completed' as const }
              : tx
          )
        );
        toast.success('Acquisto completato con successo!');
      }, 3000);

    } catch (error) {
      console.error('Error buying crypto:', error);
      toast.error('Errore durante l\'acquisto');
    } finally {
      setLoading(false);
    }
  };

  const handleSendCrypto = async () => {
    if (!amount || !recipientAddress || !selectedCrypto) {
      toast.error('Inserisci tutti i campi richiesti');
      return;
    }

    setLoading(true);
    try {
      const newTransaction: Transaction = {
        id: Date.now().toString(),
        type: 'send',
        crypto: selectedCrypto,
        amount: parseFloat(amount),
        value_eur: parseFloat(amount) * (cryptoBalances.find(c => c.symbol === selectedCrypto)?.price_eur || 0),
        status: 'pending',
        timestamp: new Date().toISOString(),
        address: recipientAddress
      };

      setTransactions(prev => [newTransaction, ...prev]);
      
      toast.success(`Invio di ${amount} ${selectedCrypto} in elaborazione!`);
      setAmount('');
      setRecipientAddress('');

    } catch (error) {
      console.error('Error sending crypto:', error);
      toast.error('Errore durante l\'invio');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'buy':
        return <ArrowDownLeft className="w-5 h-5 text-green-400" />;
      case 'sell':
        return <ArrowUpRight className="w-5 h-5 text-red-400" />;
      case 'send':
        return <Send className="w-5 h-5 text-blue-400" />;
      case 'receive':
        return <Download className="w-5 h-5 text-purple-400" />;
      default:
        return <ArrowDownLeft className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-r from-orange-500 to-yellow-600 rounded-xl">
            <Bitcoin className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Crypto Wallet Golden Key
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Gestisci le tue criptovalute con pagamenti SEPA e carte Golden Key
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500 dark:text-slate-400">Portfolio Totale</p>
          <p className="text-3xl font-bold text-green-600">€{totalPortfolioValue.toLocaleString()}</p>
        </div>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
        {[
          { id: 'wallet', label: 'Portafoglio', icon: Wallet },
          { id: 'buy', label: 'Acquista', icon: TrendingUp },
          { id: 'send', label: 'Invia', icon: Send },
          { id: 'receive', label: 'Ricevi', icon: Download }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              activeTab === tab.id
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Wallet Overview */}
      {activeTab === 'wallet' && (
        <div className="space-y-6">
          {/* Crypto Balances */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Le Tue Criptovalute
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cryptoBalances.map((crypto, index) => (
                <motion.div
                  key={crypto.symbol}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold">
                        {crypto.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white">{crypto.symbol}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{crypto.name}</p>
                      </div>
                    </div>
                    <div className={`flex items-center space-x-1 ${
                      crypto.change_24h >= 0 ? 'text-green-500' : 'text-red-500'
                    }`}>
                      <TrendingUp className={`w-4 h-4 ${crypto.change_24h < 0 ? 'rotate-180' : ''}`} />
                      <span className="text-sm font-medium">
                        {crypto.change_24h >= 0 ? '+' : ''}{crypto.change_24h}%
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Saldo:</span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {crypto.balance} {crypto.symbol}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Valore:</span>
                      <span className="font-bold text-green-600">€{crypto.value_eur.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Prezzo:</span>
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        €{crypto.price_eur.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Transazioni Recenti
            </h2>

            <div className="space-y-3">
              {transactions.slice(0, 5).map((tx, index) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    {getTransactionIcon(tx.type)}
                    <div>
                      <h3 className="font-medium text-slate-900 dark:text-white">
                        {tx.type === 'buy' ? 'Acquisto' : 
                         tx.type === 'sell' ? 'Vendita' :
                         tx.type === 'send' ? 'Invio' : 'Ricezione'} {tx.crypto}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {new Date(tx.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(tx.status)}
                      <span className="font-bold text-slate-900 dark:text-white">
                        {tx.amount} {tx.crypto}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      €{tx.value_eur.toLocaleString()}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Buy Crypto */}
      {activeTab === 'buy' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Acquista Criptovalute
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Purchase Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Criptovaluta
                </label>
                <select
                  value={selectedCrypto}
                  onChange={(e) => setSelectedCrypto(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {cryptoBalances.map((crypto) => (
                    <option key={crypto.symbol} value={crypto.symbol}>
                      {crypto.icon} {crypto.name} ({crypto.symbol})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Importo in Euro (€)
                </label>
                <div className="relative">
                  <Euro className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="100.00"
                    min="10"
                    step="0.01"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                {amount && selectedCrypto && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    ≈ {(parseFloat(amount) / (cryptoBalances.find(c => c.symbol === selectedCrypto)?.price_eur || 1)).toFixed(6)} {selectedCrypto}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Metodo di Pagamento
                </label>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 p-3 border border-slate-200 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="sepa"
                      checked={paymentMethod === 'sepa'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-orange-500"
                    />
                    <Building className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Bonifico SEPA</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">1-2 giorni lavorativi • Commissione: €0.50</p>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3 p-3 border border-slate-200 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="sepa_instant"
                      checked={paymentMethod === 'sepa_instant'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-orange-500"
                    />
                    <Zap className="w-5 h-5 text-yellow-500" />
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Bonifico SEPA Istantaneo</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Immediato • Commissione: €1.50</p>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3 p-3 border border-slate-200 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="golden_card"
                      checked={paymentMethod === 'golden_card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-orange-500"
                    />
                    <CreditCard className="w-5 h-5 text-amber-500" />
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Carta Golden Key</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Immediato • Commissione: 2.5%</p>
                    </div>
                  </label>
                </div>
              </div>

              <motion.button
                onClick={handleBuyCrypto}
                disabled={loading || !amount || !selectedCrypto}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-orange-500 to-yellow-600 text-white py-3 rounded-lg font-bold hover:from-orange-600 hover:to-yellow-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <TrendingUp className="w-5 h-5" />
                    <span>Acquista {selectedCrypto}</span>
                  </>
                )}
              </motion.button>
            </div>

            {/* Purchase Summary */}
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Riepilogo Acquisto
              </h3>

              {amount && selectedCrypto && (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Importo:</span>
                    <span className="font-bold text-slate-900 dark:text-white">€{amount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Riceverai:</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {(parseFloat(amount) / (cryptoBalances.find(c => c.symbol === selectedCrypto)?.price_eur || 1)).toFixed(6)} {selectedCrypto}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Commissione:</span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {paymentMethod === 'sepa' ? '€0.50' :
                       paymentMethod === 'sepa_instant' ? '€1.50' :
                       `€${(parseFloat(amount) * 0.025).toFixed(2)}`}
                    </span>
                  </div>
                  <div className="border-t border-slate-200 dark:border-slate-600 pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">Totale:</span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        €{paymentMethod === 'sepa' ? (parseFloat(amount) + 0.50).toFixed(2) :
                           paymentMethod === 'sepa_instant' ? (parseFloat(amount) + 1.50).toFixed(2) :
                           (parseFloat(amount) * 1.025).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span className="font-medium text-blue-700 dark:text-blue-300">Sicurezza</span>
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  Tutti gli acquisti sono protetti da crittografia bancaria e conformi alle normative europee.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Send Crypto */}
      {activeTab === 'send' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Invia Criptovalute
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Criptovaluta
                </label>
                <select
                  value={selectedCrypto}
                  onChange={(e) => setSelectedCrypto(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {cryptoBalances.map((crypto) => (
                    <option key={crypto.symbol} value={crypto.symbol}>
                      {crypto.icon} {crypto.name} - Saldo: {crypto.balance}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Indirizzo Destinatario
                </label>
                <input
                  type="text"
                  value={recipientAddress}
                  onChange={(e) => setRecipientAddress(e.target.value)}
                  placeholder="bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Importo
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.001"
                  step="0.000001"
                  max={cryptoBalances.find(c => c.symbol === selectedCrypto)?.balance || 0}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                {amount && selectedCrypto && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    ≈ €{(parseFloat(amount) * (cryptoBalances.find(c => c.symbol === selectedCrypto)?.price_eur || 0)).toLocaleString()}
                  </p>
                )}
              </div>

              <motion.button
                onClick={handleSendCrypto}
                disabled={loading || !amount || !recipientAddress || !selectedCrypto}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-3 rounded-lg font-bold hover:from-blue-600 hover:to-cyan-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Invia {selectedCrypto}</span>
                  </>
                )}
              </motion.button>
            </div>

            {/* Send Summary */}
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Dettagli Invio
              </h3>

              {amount && selectedCrypto && recipientAddress && (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Importo:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{amount} {selectedCrypto}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Valore:</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      €{(parseFloat(amount) * (cryptoBalances.find(c => c.symbol === selectedCrypto)?.price_eur || 0)).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Commissione rete:</span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {selectedCrypto === 'BTC' ? '0.00001 BTC' :
                       selectedCrypto === 'ETH' ? '0.002 ETH' :
                       selectedCrypto === 'USDT' ? '1 USDT' : '0.001 ' + selectedCrypto}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Destinatario:</span>
                    <span className="text-slate-700 dark:text-slate-300 text-sm font-mono">
                      {recipientAddress.substring(0, 10)}...{recipientAddress.substring(recipientAddress.length - 6)}
                    </span>
                  </div>
                </div>
              )}

              <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="w-4 h-4 text-yellow-600" />
                  <span className="font-medium text-yellow-700 dark:text-yellow-300">Attenzione</span>
                </div>
                <p className="text-sm text-yellow-600 dark:text-yellow-400">
                  Verifica attentamente l'indirizzo. Le transazioni crypto sono irreversibili.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Receive Crypto */}
      {activeTab === 'receive' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Ricevi Criptovalute
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Seleziona Criptovaluta
                </label>
                <select
                  value={selectedCrypto}
                  onChange={(e) => setSelectedCrypto(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {cryptoBalances.map((crypto) => (
                    <option key={crypto.symbol} value={crypto.symbol}>
                      {crypto.icon} {crypto.name} ({crypto.symbol})
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-center">
                <div className="bg-white p-6 rounded-xl inline-block mb-4">
                  <QrCode className="w-32 h-32 text-black" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Scansiona il QR code per ricevere {selectedCrypto}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Il tuo indirizzo {selectedCrypto}
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={`${selectedCrypto.toLowerCase()}1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh`}
                    readOnly
                    className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-mono"
                  />
                  <motion.button
                    onClick={() => {
                      navigator.clipboard.writeText(`${selectedCrypto.toLowerCase()}1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh`);
                      toast.success('Indirizzo copiato!');
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Importo richiesto (opzionale)
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.001"
                  step="0.000001"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Receive Info */}
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Informazioni Ricezione
              </h3>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <div>
                    <p className="font-medium text-green-700 dark:text-green-300">Indirizzo Verificato</p>
                    <p className="text-sm text-green-600 dark:text-green-400">Sicuro per ricevere {selectedCrypto}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Network:</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {selectedCrypto === 'BTC' ? 'Bitcoin' :
                       selectedCrypto === 'ETH' ? 'Ethereum' :
                       selectedCrypto === 'USDT' ? 'Ethereum (ERC-20)' : 'Binance Smart Chain'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Conferme richieste:</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {selectedCrypto === 'BTC' ? '3' :
                       selectedCrypto === 'ETH' ? '12' :
                       selectedCrypto === 'USDT' ? '12' : '6'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Tempo stimato:</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {selectedCrypto === 'BTC' ? '30-60 min' :
                       selectedCrypto === 'ETH' ? '5-15 min' :
                       selectedCrypto === 'USDT' ? '5-15 min' : '3-10 min'}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Shield className="w-4 h-4 text-blue-500" />
                    <span className="font-medium text-blue-700 dark:text-blue-300">Sicurezza</span>
                  </div>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    Usa solo questo indirizzo per ricevere {selectedCrypto}. Altri token potrebbero essere persi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};