import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Bitcoin, TrendingUp, TrendingDown, DollarSign, Activity, Eye, Zap } from 'lucide-react';

interface CryptoData {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume: string;
  marketCap: string;
  icon: React.ReactNode;
  color: string;
  chartData: Array<{ time: string; price: number }>;
}

export const CryptoMarket = () => {
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [timeframe, setTimeframe] = useState('24h');

  const cryptoData: CryptoData[] = [
    {
      symbol: 'BTC',
      name: 'Bitcoin',
      price: 44750,
      change24h: 5.2,
      volume: '28.5B',
      marketCap: '875B',
      icon: <Bitcoin className="w-6 h-6" />,
      color: '#F7931A',
      chartData: [
        { time: '00:00', price: 42500 },
        { time: '04:00', price: 43200 },
        { time: '08:00', price: 42800 },
        { time: '12:00', price: 44100 },
        { time: '16:00', price: 43900 },
        { time: '20:00', price: 44500 },
        { time: '24:00', price: 44750 }
      ]
    },
    {
      symbol: 'ETH',
      name: 'Ethereum',
      price: 2650,
      change24h: -2.1,
      volume: '15.2B',
      marketCap: '318B',
      icon: <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center text-white text-xs font-bold">Ξ</div>,
      color: '#627EEA',
      chartData: [
        { time: '00:00', price: 2700 },
        { time: '04:00', price: 2680 },
        { time: '08:00', price: 2720 },
        { time: '12:00', price: 2650 },
        { time: '16:00', price: 2640 },
        { time: '20:00', price: 2660 },
        { time: '24:00', price: 2650 }
      ]
    },
    {
      symbol: 'USDT',
      name: 'Tether',
      price: 0.998,
      change24h: 0.1,
      volume: '45.8B',
      marketCap: '95.2B',
      icon: <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">₮</div>,
      color: '#26A17B',
      chartData: [
        { time: '00:00', price: 0.999 },
        { time: '04:00', price: 0.998 },
        { time: '08:00', price: 0.999 },
        { time: '12:00', price: 0.997 },
        { time: '16:00', price: 0.998 },
        { time: '20:00', price: 0.999 },
        { time: '24:00', price: 0.998 }
      ]
    },
    {
      symbol: 'BNB',
      name: 'Binance Coin',
      price: 315,
      change24h: 3.8,
      volume: '1.2B',
      marketCap: '48.5B',
      icon: <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-black text-xs font-bold">B</div>,
      color: '#F3BA2F',
      chartData: [
        { time: '00:00', price: 305 },
        { time: '04:00', price: 308 },
        { time: '08:00', price: 312 },
        { time: '12:00', price: 318 },
        { time: '16:00', price: 315 },
        { time: '20:00', price: 316 },
        { time: '24:00', price: 315 }
      ]
    }
  ];

  const selectedCryptoData = cryptoData.find(crypto => crypto.symbol === selectedCrypto) || cryptoData[0];

  const CryptoCard = ({ crypto, index }: { crypto: CryptoData; index: number }) => {
    const isPositive = crypto.change24h > 0;
    const isSelected = selectedCrypto === crypto.symbol;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        onClick={() => setSelectedCrypto(crypto.symbol)}
        className={`bg-gray-900 rounded-2xl p-6 cursor-pointer transition-all duration-300 border-2 ${
          isSelected 
            ? 'border-amber-500 shadow-2xl shadow-amber-500/20' 
            : 'border-gray-700 hover:border-gray-600'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-800 rounded-lg">
              {crypto.icon}
            </div>
            <div>
              <h3 className="text-white font-bold">{crypto.symbol}</h3>
              <p className="text-gray-400 text-sm">{crypto.name}</p>
            </div>
          </div>
          {isSelected && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-3 h-3 bg-amber-500 rounded-full"
            />
          )}
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">Prezzo</span>
            <span className="text-white font-bold">
              ${crypto.price.toLocaleString()}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">24h</span>
            <div className={`flex items-center space-x-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span className="font-semibold">
                {isPositive ? '+' : ''}{crypto.change24h.toFixed(2)}%
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">Volume</span>
            <span className="text-gray-300 text-sm">${crypto.volume}</span>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent">
            Crypto Market
          </h1>
          <motion.div
            className="flex items-center space-x-2 bg-gray-900 px-3 py-1 rounded-full"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 text-sm font-medium">Live</span>
          </motion.div>
        </div>

        <div className="flex space-x-2">
          {['1h', '24h', '7d', '30d'].map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                timeframe === period
                  ? 'bg-amber-500 text-black'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center space-x-3 mb-4">
            <DollarSign className="w-8 h-8 text-blue-300" />
            <div>
              <h3 className="text-lg font-bold">Market Cap</h3>
              <p className="text-blue-200 text-sm">Totale</p>
            </div>
          </div>
          <p className="text-3xl font-bold">$2.1T</p>
          <p className="text-green-300 text-sm flex items-center mt-2">
            <TrendingUp className="w-4 h-4 mr-1" />
            +2.4% (24h)
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-green-900 to-green-800 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Activity className="w-8 h-8 text-green-300" />
            <div>
              <h3 className="text-lg font-bold">Volume 24h</h3>
              <p className="text-green-200 text-sm">Scambi</p>
            </div>
          </div>
          <p className="text-3xl font-bold">$89.2B</p>
          <p className="text-green-300 text-sm flex items-center mt-2">
            <TrendingUp className="w-4 h-4 mr-1" />
            +15.8% (24h)
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Bitcoin className="w-8 h-8 text-purple-300" />
            <div>
              <h3 className="text-lg font-bold">BTC Dominance</h3>
              <p className="text-purple-200 text-sm">Market Share</p>
            </div>
          </div>
          <p className="text-3xl font-bold">52.3%</p>
          <p className="text-red-300 text-sm flex items-center mt-2">
            <TrendingDown className="w-4 h-4 mr-1" />
            -0.8% (24h)
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-900 to-orange-800 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Zap className="w-8 h-8 text-orange-300" />
            <div>
              <h3 className="text-lg font-bold">Fear & Greed</h3>
              <p className="text-orange-200 text-sm">Index</p>
            </div>
          </div>
          <p className="text-3xl font-bold">74</p>
          <p className="text-orange-300 text-sm">Greed</p>
        </motion.div>
      </div>

      {/* Crypto Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cryptoData.map((crypto, index) => (
          <CryptoCard key={crypto.symbol} crypto={crypto} index={index} />
        ))}
      </div>

      {/* Detailed Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 rounded-3xl p-8 border border-gray-700"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              {selectedCryptoData.icon}
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {selectedCryptoData.name} ({selectedCryptoData.symbol})
                </h2>
                <p className="text-gray-400">Real-time price chart</p>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-3xl font-bold text-white">
              ${selectedCryptoData.price.toLocaleString()}
            </p>
            <div className={`flex items-center text-lg ${
              selectedCryptoData.change24h > 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              {selectedCryptoData.change24h > 0 ? (
                <TrendingUp className="w-5 h-5 mr-1" />
              ) : (
                <TrendingDown className="w-5 h-5 mr-1" />
              )}
              <span>
                {selectedCryptoData.change24h > 0 ? '+' : ''}
                {selectedCryptoData.change24h.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={selectedCryptoData.chartData}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={selectedCryptoData.color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={selectedCryptoData.color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="time" 
                stroke="#9CA3AF"
                fontSize={12}
              />
              <YAxis 
                stroke="#9CA3AF"
                fontSize={12}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip 
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Prezzo']}
                labelStyle={{ color: '#111827' }}
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '12px',
                  color: '#F9FAFB'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="price" 
                stroke={selectedCryptoData.color}
                strokeWidth={3}
                fill="url(#colorPrice)"
                dot={{ fill: selectedCryptoData.color, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: selectedCryptoData.color, strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-6 pt-6 border-t border-gray-700">
          <div className="text-center">
            <p className="text-gray-400 text-sm">24h High</p>
            <p className="text-xl font-bold text-white">
              ${(selectedCryptoData.price * 1.08).toLocaleString()}
            </p>
          </div>
          <div className="text-center">
            <p className="text-gray-400 text-sm">24h Low</p>
            <p className="text-xl font-bold text-white">
              ${(selectedCryptoData.price * 0.94).toLocaleString()}
            </p>
          </div>
          <div className="text-center">
            <p className="text-gray-400 text-sm">Market Cap</p>
            <p className="text-xl font-bold text-white">${selectedCryptoData.marketCap}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};