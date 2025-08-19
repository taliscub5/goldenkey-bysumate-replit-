import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  QrCode, 
  Shield, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Bitcoin,
  Send,
  Download,
  Copy,
  Star,
  MessageCircle,
  Phone,
  Camera,
  Scan
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';

interface P2PUser {
  id: string;
  name: string;
  rating: number;
  trades: number;
  online: boolean;
  verified: boolean;
  avatar: string;
}

interface P2PTrade {
  id: string;
  type: 'buy' | 'sell';
  amount: number;
  price: number;
  user: P2PUser;
  status: 'active' | 'pending' | 'completed';
  created_at: string;
  requires_2fa: boolean;
}

interface QRTradeRequest {
  id: string;
  amount: number;
  price: number;
  qr_code: string;
  expires_at: string;
  status: 'pending' | 'completed' | 'expired';
}

export const P2PBitcoinTrading: React.FC = () => {
  const { user, userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'marketplace' | 'create' | 'qr' | 'my_trades'>('marketplace');
  const [trades, setTrades] = useState<P2PTrade[]>([]);
  const [qrRequests, setQrRequests] = useState<QRTradeRequest[]>([]);
  const [tradeAmount, setTradeAmount] = useState('');
  const [tradePrice, setTradePrice] = useState('');
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [requires2FA, setRequires2FA] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);

  // Mock P2P users
  const p2pUsers: P2PUser[] = [
    {
      id: '1',
      name: 'Marco_BTC',
      rating: 4.9,
      trades: 156,
      online: true,
      verified: true,
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: '2',
      name: 'CryptoElena',
      rating: 4.8,
      trades: 89,
      online: true,
      verified: true,
      avatar: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: '3',
      name: 'BitcoinPro',
      rating: 4.7,
      trades: 234,
      online: false,
      verified: true,
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100'
    }
  ];

  useEffect(() => {
    fetchP2PTrades();
    fetchQRRequests();
  }, []);

  const fetchP2PTrades = () => {
    // Mock P2P trades
    setTrades([
      {
        id: '1',
        type: 'sell',
        amount: 0.1,
        price: 44800,
        user: p2pUsers[0],
        status: 'active',
        created_at: new Date().toISOString(),
        requires_2fa: true
      },
      {
        id: '2',
        type: 'buy',
        amount: 0.05,
        price: 44700,
        user: p2pUsers[1],
        status: 'active',
        created_at: new Date().toISOString(),
        requires_2fa: true
      },
      {
        id: '3',
        type: 'sell',
        amount: 0.25,
        price: 44850,
        user: p2pUsers[2],
        status: 'active',
        created_at: new Date().toISOString(),
        requires_2fa: false
      }
    ]);
  };

  const fetchQRRequests = () => {
    // Mock QR requests
    setQrRequests([
      {
        id: '1',
        amount: 0.01,
        price: 44750,
        qr_code: 'QR_CODE_DATA_1',
        expires_at: new Date(Date.now() + 3600000).toISOString(),
        status: 'pending'
      }
    ]);
  };

  const createP2PTrade = async () => {
    if (!tradeAmount || !tradePrice) {
      toast.error('Inserisci importo e prezzo');
      return;
    }

    setLoading(true);
    try {
      const newTrade: P2PTrade = {
        id: Date.now().toString(),
        type: tradeType,
        amount: parseFloat(tradeAmount),
        price: parseFloat(tradePrice),
        user: {
          id: user?.id || 'current_user',
          name: userProfile?.full_name || 'Tu',
          rating: 5.0,
          trades: 0,
          online: true,
          verified: true,
          avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100'
        },
        status: 'active',
        created_at: new Date().toISOString(),
        requires_2fa: requires2FA
      };

      setTrades(prev => [newTrade, ...prev]);
      toast.success('Offerta P2P creata con successo!');
      
      // Reset form
      setTradeAmount('');
      setTradePrice('');
      setActiveTab('marketplace');
    } catch (error) {
      toast.error('Errore durante la creazione dell\'offerta');
    } finally {
      setLoading(false);
    }
  };

  const createQRRequest = async () => {
    if (!tradeAmount || !tradePrice) {
      toast.error('Inserisci importo e prezzo per il QR');
      return;
    }

    setLoading(true);
    try {
      const newQRRequest: QRTradeRequest = {
        id: Date.now().toString(),
        amount: parseFloat(tradeAmount),
        price: parseFloat(tradePrice),
        qr_code: `GK_BTC_${Date.now()}`,
        expires_at: new Date(Date.now() + 3600000).toISOString(), // 1 hour
        status: 'pending'
      };

      setQrRequests(prev => [newQRRequest, ...prev]);
      toast.success('QR Code per trading creato!');
      
      setTradeAmount('');
      setTradePrice('');
    } catch (error) {
      toast.error('Errore durante la creazione del QR');
    } finally {
      setLoading(false);
    }
  };

  const acceptTrade = async (tradeId: string) => {
    const trade = trades.find(t => t.id === tradeId);
    if (!trade) return;

    if (trade.requires_2fa) {
      // Simulate 2FA verification
      const code = prompt('Inserisci il codice 2FA per confermare la transazione:');
      if (!code || code !== '123456') {
        toast.error('Codice 2FA non valido');
        return;
      }
    }

    setTrades(prev => 
      prev.map(t => 
        t.id === tradeId 
          ? { ...t, status: 'pending' as const }
          : t
      )
    );

    toast.success('Trade accettato! In attesa di conferma...');

    // Simulate completion
    setTimeout(() => {
      setTrades(prev => 
        prev.map(t => 
          t.id === tradeId 
            ? { ...t, status: 'completed' as const }
            : t
        )
      );
      toast.success('Trade completato con successo!');
    }, 3000);
  };

  const scanQRCode = () => {
    setShowQRScanner(true);
    // Simulate QR scan
    setTimeout(() => {
      setShowQRScanner(false);
      toast.success('QR Code scansionato! Trade in elaborazione...');
    }, 2000);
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
          <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
            <Users className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              P2P Bitcoin Trading
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Scambia Bitcoin direttamente con altri utenti verificati
            </p>
          </div>
        </div>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
        {[
          { id: 'marketplace', label: 'Marketplace', icon: Users },
          { id: 'create', label: 'Crea Offerta', icon: Send },
          { id: 'qr', label: 'QR Trading', icon: QrCode },
          { id: 'my_trades', label: 'I Miei Trade', icon: Bitcoin }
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

      {/* Marketplace */}
      {activeTab === 'marketplace' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Offerte P2P Attive
          </h2>

          <div className="space-y-4">
            {trades.filter(t => t.status === 'active').map((trade, index) => (
              <motion.div
                key={trade.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-slate-200 dark:border-slate-600 rounded-xl p-4 hover:border-slate-300 dark:hover:border-slate-500 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={trade.user.avatar}
                      alt={trade.user.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold text-slate-900 dark:text-white">
                          {trade.user.name}
                        </h3>
                        {trade.user.verified && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                        <div className={`w-2 h-2 rounded-full ${
                          trade.user.online ? 'bg-green-500' : 'bg-gray-400'
                        }`} />
                      </div>
                      <div className="flex items-center space-x-3 text-sm text-slate-600 dark:text-slate-400">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span>{trade.user.rating}</span>
                        </div>
                        <span>{trade.user.trades} trade</span>
                        {trade.requires_2fa && (
                          <div className="flex items-center space-x-1">
                            <Shield className="w-4 h-4 text-blue-500" />
                            <span>2FA</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        trade.type === 'buy' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {trade.type === 'buy' ? 'COMPRA' : 'VENDE'}
                      </span>
                    </div>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">
                      {trade.amount} BTC
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      €{trade.price.toLocaleString()} / BTC
                    </p>
                    <p className="text-sm font-medium text-green-600">
                      €{(trade.amount * trade.price).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <motion.button
                      onClick={() => acceptTrade(trade.id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        trade.type === 'buy'
                          ? 'bg-green-500 text-white hover:bg-green-600'
                          : 'bg-red-500 text-white hover:bg-red-600'
                      }`}
                    >
                      {trade.type === 'buy' ? 'Vendi a lui' : 'Compra da lui'}
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center space-x-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Create Offer */}
      {activeTab === 'create' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Crea Nuova Offerta P2P
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Tipo di Operazione
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setTradeType('buy')}
                    className={`py-3 px-4 rounded-lg font-medium transition-all ${
                      tradeType === 'buy'
                        ? 'bg-green-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                  >
                    Voglio Comprare
                  </button>
                  <button
                    onClick={() => setTradeType('sell')}
                    className={`py-3 px-4 rounded-lg font-medium transition-all ${
                      tradeType === 'sell'
                        ? 'bg-red-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                  >
                    Voglio Vendere
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Quantità Bitcoin (BTC)
                </label>
                <input
                  type="number"
                  value={tradeAmount}
                  onChange={(e) => setTradeAmount(e.target.value)}
                  placeholder="0.01"
                  step="0.00000001"
                  min="0.001"
                  max="10"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Prezzo per BTC (€)
                </label>
                <input
                  type="number"
                  value={tradePrice}
                  onChange={(e) => setTradePrice(e.target.value)}
                  placeholder="44750"
                  min="1000"
                  max="100000"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="require2fa"
                  checked={requires2FA}
                  onChange={(e) => setRequires2FA(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="require2fa" className="text-sm text-slate-700 dark:text-slate-300">
                  Richiedi verifica 2FA per maggiore sicurezza
                </label>
              </div>

              <motion.button
                onClick={createP2PTrade}
                disabled={loading || !tradeAmount || !tradePrice}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-bold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creazione...' : 'Crea Offerta P2P'}
              </motion.button>
            </div>

            {/* Preview */}
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Anteprima Offerta
              </h3>

              {tradeAmount && tradePrice && (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Operazione:</span>
                    <span className={`font-bold ${
                      tradeType === 'buy' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {tradeType === 'buy' ? 'COMPRA' : 'VENDI'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Quantità:</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {tradeAmount} BTC
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Prezzo unitario:</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      €{parseFloat(tradePrice).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Valore totale:</span>
                    <span className="font-bold text-green-600">
                      €{(parseFloat(tradeAmount) * parseFloat(tradePrice)).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Sicurezza:</span>
                    <span className="flex items-center space-x-1">
                      <Shield className="w-4 h-4 text-blue-500" />
                      <span className="text-blue-600">
                        {requires2FA ? '2FA Richiesto' : 'Standard'}
                      </span>
                    </span>
                  </div>
                </div>
              )}

              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span className="font-medium text-blue-700 dark:text-blue-300">
                    Garanzie P2P
                  </span>
                </div>
                <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                  <li>✅ Escrow automatico per protezione fondi</li>
                  <li>✅ Verifica identità obbligatoria</li>
                  <li>✅ Sistema di rating e recensioni</li>
                  <li>✅ Supporto 24/7 per dispute</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* QR Trading */}
      {activeTab === 'qr' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* QR Creation */}
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Trading con QR Code
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Create QR */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Crea Richiesta QR
                </h3>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Quantità Bitcoin (BTC)
                  </label>
                  <input
                    type="number"
                    value={tradeAmount}
                    onChange={(e) => setTradeAmount(e.target.value)}
                    placeholder="0.01"
                    step="0.00000001"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Prezzo (€)
                  </label>
                  <input
                    type="number"
                    value={tradePrice}
                    onChange={(e) => setTradePrice(e.target.value)}
                    placeholder="447.50"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <motion.button
                  onClick={createQRRequest}
                  disabled={loading || !tradeAmount || !tradePrice}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-600 text-white py-3 rounded-lg font-bold hover:from-orange-600 hover:to-yellow-700 transition-all duration-200 disabled:opacity-50"
                >
                  Genera QR Code
                </motion.button>
              </div>

              {/* Scan QR */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Scansiona QR
                </h3>

                <div className="text-center">
                  <div className="bg-slate-100 dark:bg-slate-700 rounded-xl p-8 mb-4">
                    {showQRScanner ? (
                      <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className="space-y-4"
                      >
                        <Scan className="w-16 h-16 text-blue-500 mx-auto animate-pulse" />
                        <p className="text-slate-600 dark:text-slate-400">
                          Scansione in corso...
                        </p>
                      </motion.div>
                    ) : (
                      <div className="space-y-4">
                        <Camera className="w-16 h-16 text-slate-400 mx-auto" />
                        <p className="text-slate-600 dark:text-slate-400">
                          Scansiona QR code per trading
                        </p>
                      </div>
                    )}
                  </div>

                  <motion.button
                    onClick={scanQRCode}
                    disabled={showQRScanner}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors disabled:opacity-50"
                  >
                    {showQRScanner ? 'Scansione...' : 'Attiva Camera'}
                  </motion.button>
                </div>
              </div>
            </div>
          </div>

          {/* Active QR Requests */}
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Le Tue Richieste QR
            </h2>

            <div className="space-y-4">
              {qrRequests.map((request, index) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-slate-200 dark:border-slate-600 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-white p-4 rounded-lg">
                        <QrCode className="w-12 h-12 text-black" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white">
                          {request.amount} BTC
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400">
                          €{request.price.toLocaleString()} / BTC
                        </p>
                        <p className="text-sm text-slate-500">
                          Scade: {new Date(request.expires_at).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        request.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        request.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                        'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {request.status === 'pending' ? 'Attivo' :
                         request.status === 'completed' ? 'Completato' : 'Scaduto'}
                      </span>
                      <p className="text-lg font-bold text-green-600 mt-2">
                        €{(request.amount * request.price).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* My Trades */}
      {activeTab === 'my_trades' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            I Miei Trade P2P
          </h2>

          <div className="space-y-4">
            {trades.map((trade, index) => (
              <motion.div
                key={trade.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-slate-200 dark:border-slate-600 rounded-xl p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${
                      trade.type === 'buy' ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}>
                      {trade.type === 'buy' ? (
                        <Download className="w-6 h-6 text-green-500" />
                      ) : (
                        <Send className="w-6 h-6 text-red-500" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">
                        {trade.type === 'buy' ? 'Acquisto' : 'Vendita'} Bitcoin
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        {trade.amount} BTC a €{trade.price.toLocaleString()}
                      </p>
                      <p className="text-sm text-slate-500">
                        {new Date(trade.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      trade.status === 'active' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                      trade.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                      'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    }`}>
                      {trade.status === 'active' ? 'Attivo' :
                       trade.status === 'pending' ? 'In Corso' : 'Completato'}
                    </span>
                    <p className="text-lg font-bold text-slate-900 dark:text-white mt-2">
                      €{(trade.amount * trade.price).toLocaleString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 2FA Modal */}
      <AnimatePresence>
        {showQRScanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full"
            >
              <div className="text-center">
                <Scan className="w-16 h-16 text-blue-500 mx-auto mb-4 animate-pulse" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  Scansione QR Code
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  Posiziona il QR code nel riquadro della camera
                </p>
                <motion.button
                  onClick={() => setShowQRScanner(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Annulla
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};