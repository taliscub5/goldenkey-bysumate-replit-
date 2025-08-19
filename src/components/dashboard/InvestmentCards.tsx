import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, PieChart, Target, Zap } from 'lucide-react';

interface InvestmentCardProps {
  title: string;
  amount: string;
  return: string;
  returnType: 'positive' | 'negative';
  risk: 'low' | 'medium' | 'high';
  icon: React.ReactNode;
  gradient: string;
  index: number;
}

const InvestmentCard: React.FC<InvestmentCardProps> = ({ 
  title, 
  amount, 
  return: returnValue, 
  returnType, 
  risk, 
  icon, 
  gradient, 
  index 
}) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-400 bg-green-400/20';
      case 'medium': return 'text-yellow-400 bg-yellow-400/20';
      case 'high': return 'text-red-400 bg-red-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  const getRiskLabel = (risk: string) => {
    switch (risk) {
      case 'low': return 'Basso Rischio';
      case 'medium': return 'Medio Rischio';
      case 'high': return 'Alto Rischio';
      default: return 'Rischio';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className={`${gradient} rounded-2xl p-6 text-white relative overflow-hidden shadow-2xl`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white bg-opacity-5 rounded-full -ml-12 -mb-12"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            {icon}
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskColor(risk)}`}>
            {getRiskLabel(risk)}
          </span>
        </div>
        
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <p className="text-3xl font-bold mb-3">{amount}</p>
        
        <div className="flex items-center justify-between">
          <div className={`flex items-center space-x-1 ${returnType === 'positive' ? 'text-green-200' : 'text-red-200'}`}>
            {returnType === 'positive' ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span className="font-semibold">{returnValue}</span>
          </div>
          <span className="text-sm opacity-75">Rendimento annuo</span>
        </div>
      </div>
    </motion.div>
  );
};

export const InvestmentCards = () => {
  const investments = [
    {
      title: 'Portfolio Bilanciato',
      amount: '€12,450',
      return: '+8.2%',
      returnType: 'positive' as const,
      risk: 'medium' as const,
      icon: <PieChart className="w-6 h-6" />,
      gradient: 'bg-gradient-to-br from-blue-500 to-indigo-600'
    },
    {
      title: 'Crypto Diversificato',
      amount: '€8,750',
      return: '+15.7%',
      returnType: 'positive' as const,
      risk: 'high' as const,
      icon: <Zap className="w-6 h-6" />,
      gradient: 'bg-gradient-to-br from-purple-500 to-pink-600'
    },
    {
      title: 'Obbligazioni Sicure',
      amount: '€25,300',
      return: '+3.5%',
      returnType: 'positive' as const,
      risk: 'low' as const,
      icon: <Target className="w-6 h-6" />,
      gradient: 'bg-gradient-to-br from-green-500 to-emerald-600'
    },
    {
      title: 'Fondi Azionari',
      amount: '€18,920',
      return: '+11.3%',
      returnType: 'positive' as const,
      risk: 'medium' as const,
      icon: <TrendingUp className="w-6 h-6" />,
      gradient: 'bg-gradient-to-br from-orange-500 to-red-600'
    }
  ];

  const totalInvestment = investments.reduce((sum, inv) => {
    const amount = parseFloat(inv.amount.replace('€', '').replace(',', ''));
    return sum + amount;
  }, 0);

  const averageReturn = investments.reduce((sum, inv) => {
    const returnValue = parseFloat(inv.return.replace('%', '').replace('+', ''));
    return sum + returnValue;
  }, 0) / investments.length;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            I Tuoi Investimenti
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Portfolio diversificato per massimizzare i rendimenti
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500 dark:text-gray-400">Totale Investito</p>
          <p className="text-2xl font-bold text-green-600">€{totalInvestment.toLocaleString()}</p>
          <p className="text-sm text-green-500">+{averageReturn.toFixed(1)}% medio</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {investments.map((investment, index) => (
          <InvestmentCard key={index} {...investment} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-amber-500/20 rounded-xl">
              <DollarSign className="w-8 h-8 text-amber-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Nuovo Investimento</h3>
              <p className="text-gray-300">Esplora nuove opportunità</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-amber-500 text-black px-6 py-3 rounded-xl font-bold hover:bg-amber-400 transition-colors"
          >
            Investi Ora
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};