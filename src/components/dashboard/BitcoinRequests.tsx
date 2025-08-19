import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bitcoin, 
  Send, 
  Download, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Copy,
  QrCode,
  Wallet,
  TrendingUp,
  Shield,
  Zap
} from 'lucide-react';

interface BitcoinRequest {
  id: string;
  type: 'send' | 'receive';
  amount: number;
  address: string;
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: string;
  txHash?: string;
  confirmations?: number;
}

export const BitcoinRequests = () => {
  const [activeTab, setActiveTab] = useState<'send' | 'receive'>('send');
  const [sendAmount, setSendAmount] = useState('');
  const [sendAddress, setSendAddress] = useState('');
  const [receiveAmount, setReceiveAmount] = useState('');

  const bitcoinRequests: BitcoinRequest[] = [
    {
      id: '1',
      type: 'send',
      amount: 0.025,
      address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
      status: 'confirmed',
      timestamp: '2025-01-15 14:30',
      txHash: 'a1b2c3d4e5f6...',
      confirmations: 6
    },
    {
      id: '2',
      type: 'receive',
      amount: 0.1,
      address: '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy',
      status: 'pending',
      timestamp: '2025-01-15 13:15',
      confirmations: 2
    },
    {
      id: '3',
      type: 'send',
      amount: 0.05,
      address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
      status: 'failed',
      timestamp: '2025-01-15 12:00'
    }
  ];

  const walletAddress = 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh';
  const currentBTCPrice = 44750;
  const walletBalance = 0.15;

  const handleSendBitcoin = () => {
    // Qui andrà la logica per inviare Bitcoin
    console.log('Sending Bitcoin:', { amount: sendAmount, address: sendAddress });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-400 bg-green-400/20';
      case 'pending':
        return 'text-yellow-400 bg-yellow-400/20';
      case 'failed':
        return 'text-red-400 bg-red-400/20';
      default:
        return 'text-gray-400 bg-gray-400/20';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-yellow-600 bg-clip-text text-transparent">
          Bitcoin Wallet
        </h1>
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Bitcoin className="w-8 h-8 text-orange-500" />
        </motion.div>
      </div>

      {/* Wallet Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-orange-900 to-yellow-900 rounded-3xl p-6 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-4">
              <Wallet className="w-8 h-8 text-orange-300" />
              <div>
                <h3 className="text-lg font-bold">Saldo Bitcoin</h3>
                <p className="text-orange-200 text-sm">Wallet principale</p>
              </div>
            </div>
            <p className="text-3xl font-bold mb-2">{walletBalance} BTC</p>
            <p className="text-orange-200">≈ €{(walletBalance * currentBTCPrice).toLocaleString()}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-green-900 to-emerald-900 rounded-3xl p-6 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-4">
              <TrendingUp className="w-8 h-8 text-green-300" />
              <div>
                <h3 className="text-lg font-bold">Prezzo BTC</h3>
                <p className="text-green-200 text-sm">Tempo reale</p>
              </div>
            </div>
            <p className="text-3xl font-bold mb-2">€{currentBTCPrice.toLocaleString()}</p>
            <p className="text-green-300 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              +5.2% (24h)
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-3xl p-6 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-8 h-8 text-purple-300" />
              <div>
                <h3 className="text-lg font-bold">Sicurezza</h3>
                <p className="text-purple-200 text-sm">Wallet protetto</p>
              </div>
            </div>
            <p className="text-2xl font-bold mb-2">Multi-Sig</p>
            <p className="text-purple-300">Crittografia avanzata</p>
          </div>
        </motion.div>
      </div>

      {/* Send/Receive Tabs */}
      <div className="bg-gray-900 rounded-3xl p-8 border border-gray-700">
        <div className="flex space-x-1 bg-gray-800 rounded-lg p-1 mb-8">
          <button
            onClick={() => setActiveTab('send')}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
              activeTab === 'send'
                ? 'bg-orange-500 text-black'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Send className="w-5 h-5" />
            <span>Invia Bitcoin</span>
          </button>
          <button
            onClick={() => setActiveTab('receive')}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
              activeTab === 'receive'
                ? 'bg-green-500 text-black'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Download className="w-5 h-5" />
            <span>Ricevi Bitcoin</span>
          </button>
        </div>

        {activeTab === 'send' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-white font-medium mb-2">
                Indirizzo destinatario
              </label>
              <input
                type="text"
                value={sendAddress}
                onChange={(e) => setSendAddress(e.target.value)}
                placeholder="bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-2">
                Importo (BTC)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={sendAmount}
                  onChange={(e) => setSendAmount(e.target.value)}
                  placeholder="0.00000000"
                  step="0.00000001"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <Bitcoin className="w-5 h-5 text-orange-500" />
                </div>
              </div>
              {sendAmount && (
                <p className="text-gray-400 text-sm mt-1">
                  ≈ €{(parseFloat(sendAmount) * currentBTCPrice).toLocaleString()}
                </p>
              )}
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Commissione di rete:</span>
                <span className="text-white">0.00001 BTC</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Tempo stimato:</span>
                <span className="text-white">10-30 minuti</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-gray-300">Totale:</span>
                <span className="text-white">
                  {sendAmount ? (parseFloat(sendAmount) + 0.00001).toFixed(8) : '0.00000000'} BTC
                </span>
              </div>
            </div>

            <motion.button
              onClick={handleSendBitcoin}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-orange-500 to-yellow-600 text-black py-4 rounded-lg font-bold hover:from-orange-600 hover:to-yellow-700 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span>Invia Bitcoin</span>
            </motion.button>
          </motion.div>
        )}

        {activeTab === 'receive' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="bg-white p-6 rounded-2xl inline-block mb-6">
                <QrCode className="w-32 h-32 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Il tuo indirizzo Bitcoin</h3>
              <p className="text-gray-400 mb-4">Condividi questo indirizzo per ricevere Bitcoin</p>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-white font-mono text-sm break-all mr-4">
                  {walletAddress}
                </span>
                <motion.button
                  onClick={() => copyToClipboard(walletAddress)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  <Copy className="w-4 h-4 text-gray-300" />
                </motion.button>
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">
                Importo richiesto (opzionale)
              </label>
              <input
                type="number"
                value={receiveAmount}
                onChange={(e) => setReceiveAmount(e.target.value)}
                placeholder="0.00000000"
                step="0.00000001"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <QrCode className="w-5 h-5" />
                <span>Mostra QR</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Copy className="w-5 h-5" />
                <span>Copia Indirizzo</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Transaction History */}
      <div className="bg-gray-900 rounded-3xl p-8 border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-6">Cronologia Transazioni</h2>
        
        <div className="space-y-4">
          {bitcoinRequests.map((request, index) => (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${
                    request.type === 'send' 
                      ? 'bg-red-500/20 text-red-400' 
                      : 'bg-green-500/20 text-green-400'
                  }`}>
                    {request.type === 'send' ? (
                      <Send className="w-6 h-6" />
                    ) : (
                      <Download className="w-6 h-6" />
                    )}
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-white font-semibold">
                        {request.type === 'send' ? 'Invio' : 'Ricezione'} Bitcoin
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      {request.address.substring(0, 20)}...
                    </p>
                    <p className="text-gray-500 text-xs">{request.timestamp}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(request.status)}
                    <span className={`text-lg font-bold ${
                      request.type === 'send' ? 'text-red-400' : 'text-green-400'
                    }`}>
                      {request.type === 'send' ? '-' : '+'}{request.amount} BTC
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm">
                    ≈ €{(request.amount * currentBTCPrice).toLocaleString()}
                  </p>
                  {request.confirmations && (
                    <p className="text-gray-500 text-xs">
                      {request.confirmations}/6 conferme
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};