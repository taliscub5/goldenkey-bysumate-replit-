import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Eye, EyeOff, Plus, Settings, Lock, Zap, Shield } from 'lucide-react';

interface VirtualCard {
  id: string;
  name: string;
  number: string;
  expiry: string;
  cvv: string;
  balance: number;
  limit: number;
  type: 'standard' | 'premium' | 'platinum';
  color: string;
  gradient: string;
}

const CardComponent: React.FC<{
  card: VirtualCard;
  showDetails: boolean;
  onToggleDetails: () => void;
  index: number;
}> = ({ card, showDetails, onToggleDetails, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const getCardIcon = (type: string) => {
    switch (type) {
      case 'platinum': return <Shield className="w-6 h-6" />;
      case 'premium': return <Zap className="w-6 h-6" />;
      default: return <CreditCard className="w-6 h-6" />;
    }
  };

  const getCardLabel = (type: string) => {
    switch (type) {
      case 'platinum': return 'Platinum';
      case 'premium': return 'Premium';
      default: return 'Standard';
    }
  };

  return (
    <div className="relative perspective-1000">
      <motion.div
        initial={{ opacity: 0, y: 30, rotateX: 15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ 
          duration: 0.6, 
          delay: index * 0.15,
          type: "spring",
          stiffness: 100
        }}
        whileHover={{ 
          scale: 1.05, 
          rotateY: 8,
          rotateX: -3,
          z: 50
        }}
        onClick={() => setIsFlipped(!isFlipped)}
        className="relative w-full aspect-[1.6/1] min-h-[200px] cursor-pointer"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Card Front */}
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className={`absolute inset-0 ${card.gradient} rounded-2xl p-4 text-white overflow-hidden shadow-2xl border border-white/20 backface-hidden`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Chip Card Effect */}
          <div className="absolute top-3 left-3 w-6 h-4 bg-gradient-to-br from-yellow-200 to-yellow-400 rounded opacity-90 shadow-lg"></div>
          
          {/* Contactless Symbol */}
          <div className="absolute top-3 right-10 flex space-x-0.5">
            {[1,2,3,4].map((i) => (
              <div key={i} className={`w-0.5 h-2 bg-white/60 rounded-full transform rotate-45 ${i > 2 ? 'opacity-40' : ''}`}></div>
            ))}
          </div>
          
          {/* Card Pattern */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-white bg-opacity-8 rounded-full -mr-8 -mt-8"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 bg-white bg-opacity-5 rounded-full -ml-6 -mb-6"></div>
          
          {/* Holographic Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 rounded-2xl"
            animate={{
              background: [
                'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)',
                'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)',
                'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)'
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <div className="relative z-10 h-full flex flex-col justify-between">
            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-2">
                <motion.div 
                  className="p-1.5 bg-white/25 rounded backdrop-blur-sm border border-white/30"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-4 h-4">
                    {React.cloneElement(getCardIcon(card.type) as React.ReactElement, { className: "w-4 h-4" })}
                  </div>
                </motion.div>
                <div>
                  <h3 className="font-bold text-sm tracking-wide">{card.name}</h3>
                  <p className="text-xs opacity-80 font-medium">{getCardLabel(card.type)}</p>
                </div>
              </div>
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleDetails();
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-1.5 bg-white/20 rounded hover:bg-white/30 transition-all duration-200 backdrop-blur-sm border border-white/20"
              >
                {showDetails ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              </motion.button>
            </div>

            {/* Card Number */}
            <div className="my-2">
              <motion.p 
                className="text-sm font-mono tracking-[0.15em] font-bold"
                animate={{ scale: showDetails ? 1 : 0.95 }}
                transition={{ duration: 0.3 }}
              >
                {card.number}
              </motion.p>
            </div>

            {/* Card Details */}
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <p className="text-xs opacity-70 tracking-wider">SCADENZA</p>
                <p className="font-mono font-bold text-xs">{card.expiry}</p>
              </div>
              <div className="text-right space-y-1">
                <p className="text-xs opacity-70 tracking-wider">SALDO</p>
                <p className="font-bold text-lg">€{card.balance.toLocaleString()}</p>
              </div>
            </div>

            {/* Card Brand */}
            <div className="absolute bottom-3 right-4 text-right">
              <div className="text-xs opacity-80 font-bold tracking-wider mb-1">GOLDEN KEY</div>
              <div className="flex space-x-1 justify-end">
                <div className="w-3 h-1.5 bg-white/90 rounded-sm"></div>
                <div className="w-3 h-1.5 bg-white/70 rounded-sm"></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card Back */}
        <motion.div
          animate={{ rotateY: isFlipped ? 0 : -180 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className={`absolute inset-0 ${card.gradient} rounded-2xl p-4 text-white overflow-hidden shadow-2xl border border-white/20 backface-hidden`}
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          {/* Magnetic Stripe */}
          <div className="absolute top-8 left-0 right-0 h-8 bg-black/60 backdrop-blur-sm"></div>
          
          {/* CVV Area */}
          <div className="absolute top-20 right-4 bg-white/90 rounded p-2 text-black">
            <div className="text-xs font-bold mb-1">CVV</div>
            <div className="font-mono font-bold text-lg">{card.cvv}</div>
          </div>
          
          {/* Card Info */}
          <div className="absolute bottom-16 left-4 right-4">
            <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
              <h4 className="font-bold text-sm mb-2">Dettagli Carta</h4>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>Limite:</span>
                  <span className="font-bold">€{card.limit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Disponibile:</span>
                  <span className="font-bold text-green-200">€{card.balance.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Utilizzato:</span>
                  <span className="font-bold text-orange-200">€{(card.limit - card.balance).toLocaleString()}</span>
                </div>
              </div>
              
              {/* Usage Bar */}
              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1 opacity-80">
                  <span>Utilizzo</span>
                  <span>{Math.round(((card.limit - card.balance) / card.limit) * 100)}%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-1.5 backdrop-blur-sm">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((card.limit - card.balance) / card.limit) * 100}%` }}
                    transition={{ duration: 1.2, delay: index * 0.1 + 0.5, ease: "easeOut" }}
                    className="bg-white rounded-full h-1.5 shadow-sm"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Security Features */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="text-center">
              <div className="text-xs opacity-80 mb-1">GOLDEN KEY INVESTMENT</div>
              <div className="text-xs opacity-60">Carta Virtuale Sicura</div>
            </div>
          </div>
          
          {/* Security Hologram */}
          <motion.div
            className="absolute bottom-4 right-4 w-8 h-6 bg-gradient-to-r from-silver-400 to-silver-600 rounded opacity-60"
            animate={{
              background: [
                'linear-gradient(45deg, #c0c0c0, #e6e6e6)',
                'linear-gradient(135deg, #e6e6e6, #c0c0c0)',
                'linear-gradient(45deg, #c0c0c0, #e6e6e6)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export const VirtualCards = () => {
  const [showDetails, setShowDetails] = useState<{ [key: string]: boolean }>({});

  const virtualCards: VirtualCard[] = [
    {
      id: '1',
      name: 'Carta Shopping',
      number: '4532 1234 5678 9012',
      expiry: '12/27',
      cvv: '123',
      balance: 1250,
      limit: 1500,
      type: 'standard',
      color: 'blue',
      gradient: 'bg-gradient-to-br from-blue-500 to-indigo-600'
    },
    {
      id: '2',
      name: 'Carta Business',
      number: '5555 4444 3333 2222',
      expiry: '08/26',
      cvv: '456',
      balance: 3200,
      limit: 5000,
      type: 'premium',
      color: 'purple',
      gradient: 'bg-gradient-to-br from-purple-500 to-pink-600'
    },
    {
      id: '3',
      name: 'Carta VIP',
      number: '3782 8224 6310 005',
      expiry: '03/28',
      cvv: '789',
      balance: 8500,
      limit: 10000,
      type: 'platinum',
      color: 'gold',
      gradient: 'bg-gradient-to-br from-amber-500 to-yellow-600'
    }
  ];

  const toggleCardDetails = (cardId: string) => {
    setShowDetails(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const totalBalance = virtualCards.reduce((sum, card) => sum + card.balance, 0);
  const totalLimit = virtualCards.reduce((sum, card) => sum + card.limit, 0);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Carte Virtuali
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Gestisci le tue carte per pagamenti online sicuri
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500 dark:text-gray-400">Saldo Totale</p>
          <p className="text-2xl font-bold text-green-600">€{totalBalance.toLocaleString()}</p>
          <p className="text-sm text-gray-500">di €{totalLimit.toLocaleString()}</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {virtualCards.map((card, index) => (
          <CardComponent
            key={card.id}
            card={card}
            showDetails={showDetails[card.id] || false}
            onToggleDetails={() => toggleCardDetails(card.id)}
            index={index}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center space-x-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-xl shadow-lg"
        >
          <Plus className="w-6 h-6" />
          <span className="font-semibold">Nuova Carta</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center space-x-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-4 rounded-xl shadow-lg"
        >
          <Settings className="w-6 h-6" />
          <span className="font-semibold">Gestisci Limiti</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center space-x-3 bg-gradient-to-r from-red-500 to-pink-600 text-white p-4 rounded-xl shadow-lg"
        >
          <Lock className="w-6 h-6" />
          <span className="font-semibold">Blocca Carte</span>
        </motion.button>
      </motion.div>
    </div>
  );
};