import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Bitcoin, TrendingUp, TrendingDown } from 'lucide-react';

const bitcoinData = [
  { time: '00:00', price: 42500 },
  { time: '04:00', price: 43200 },
  { time: '08:00', price: 42800 },
  { time: '12:00', price: 44100 },
  { time: '16:00', price: 43900 },
  { time: '20:00', price: 44500 },
  { time: '24:00', price: 44750 }
];

export const CryptoChart = () => {
  const currentPrice = 44750;
  const previousPrice = 42500;
  const change = currentPrice - previousPrice;
  const changePercent = ((change / previousPrice) * 100).toFixed(2);
  const isPositive = change > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-black via-gray-900 to-black rounded-2xl shadow-2xl border border-gray-800 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-orange-500/20 rounded-lg">
            <Bitcoin className="w-6 h-6 text-orange-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Bitcoin</h3>
            <p className="text-sm text-gray-400">BTC/EUR</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">€{currentPrice.toLocaleString()}</p>
          <div className={`flex items-center text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
            <span>{isPositive ? '+' : ''}€{Math.abs(change).toLocaleString()} ({isPositive ? '+' : ''}{changePercent}%)</span>
          </div>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={bitcoinData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis 
              dataKey="time" 
              stroke="#666"
              fontSize={12}
            />
            <YAxis 
              stroke="#666"
              fontSize={12}
              tickFormatter={(value) => `€${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip 
              formatter={(value: number) => [`€${value.toLocaleString()}`, 'Prezzo']}
              labelStyle={{ color: '#fff' }}
              contentStyle={{ 
                backgroundColor: '#000', 
                border: '1px solid #333',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
                color: '#fff'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="#f59e0b" 
              strokeWidth={3}
              dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#f59e0b', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-800">
        <div className="text-center">
          <p className="text-sm text-gray-400">24h High</p>
          <p className="text-lg font-semibold text-white">€45,200</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-400">24h Low</p>
          <p className="text-lg font-semibold text-white">€42,100</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-400">Volume</p>
          <p className="text-lg font-semibold text-white">€2.1B</p>
        </div>
      </div>
    </motion.div>
  );
};