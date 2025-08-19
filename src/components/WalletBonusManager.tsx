import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Gift, 
  Coins, 
  CreditCard, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Zap,
  Star,
  Crown
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

interface WalletBonus {
  id: string;
  bonus_type: string;
  amount: number;
  currency: string;
  status: string;
  description: string;
  expires_at: string | null;
  distributed_at: string | null;
  created_at: string;
}

export const WalletBonusManager: React.FC = () => {
  const { user, userProfile } = useAuth();
  const [bonuses, setBonuses] = useState<WalletBonus[]>([]);
  const [loading, setLoading] = useState(false);
  const [claimingBonus, setClaimingBonus] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchBonuses();
    }
  }, [user]);

  const fetchBonuses = async () => {
    try {
      const { data, error } = await supabase
        .from('wallet_bonuses')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBonuses(data || []);
    } catch (error) {
      console.error('Error fetching bonuses:', error);
      // Demo bonuses for testing
      setBonuses([
        {
          id: '1',
          bonus_type: 'vip_reward',
          amount: 20,
          currency: 'EUR',
          status: 'approved',
          description: '€20 Wallet Bonus - Ricompensa VIP',
          expires_at: null,
          distributed_at: null,
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          bonus_type: 'game_achievement',
          amount: 10,
          currency: 'EUR',
          status: 'approved',
          description: '€10 Wallet Bonus - Achievement Gioco',
          expires_at: null,
          distributed_at: null,
          created_at: new Date().toISOString()
        }
      ]);
    }
  };

  const claimBonus = async (bonusId: string, amount: number, description: string) => {
    setClaimingBonus(bonusId);
    setLoading(true);

    try {
      // Call the distribute_wallet_bonus function
      const { data, error } = await supabase.rpc('distribute_wallet_bonus', {
        p_user_id: user?.id,
        p_bonus_type: 'manual_claim',
        p_amount: amount,
        p_description: description
      });

      if (error) throw error;

      toast.success(`€${amount} aggiunti al tuo wallet!`);
      
      // Update bonus status locally
      setBonuses(prev => prev.map(bonus => 
        bonus.id === bonusId 
          ? { ...bonus, status: 'distributed', distributed_at: new Date().toISOString() }
          : bonus
      ));

    } catch (error: any) {
      console.error('Error claiming bonus:', error);
      toast.error(error.message || 'Errore durante il riscatto del bonus');
    } finally {
      setLoading(false);
      setClaimingBonus(null);
    }
  };

  const createTestBonuses = async () => {
    if (!user) return;

    setLoading(true);
    try {
      // Create €20 VIP bonus
      await supabase.from('wallet_bonuses').insert({
        user_id: user.id,
        bonus_type: 'vip_reward',
        amount: 20,
        description: '€20 Wallet Bonus - Ricompensa VIP Esclusiva',
        status: 'approved'
      });

      // Create €10 game bonus
      await supabase.from('wallet_bonuses').insert({
        user_id: user.id,
        bonus_type: 'game_achievement',
        amount: 10,
        description: '€10 Wallet Bonus - Achievement Golden Games',
        status: 'approved'
      });

      toast.success('Bonus creati con successo!');
      fetchBonuses();
    } catch (error: any) {
      console.error('Error creating bonuses:', error);
      toast.error('Errore durante la creazione dei bonus');
    } finally {
      setLoading(false);
    }
  };

  const getBonusIcon = (type: string) => {
    switch (type) {
      case 'vip_reward': return <Crown className="w-6 h-6 text-amber-500" />;
      case 'game_achievement': return <Coins className="w-6 h-6 text-yellow-500" />;
      case 'consultation_bonus': return <Star className="w-6 h-6 text-blue-500" />;
      case 'referral': return <Gift className="w-6 h-6 text-green-500" />;
      default: return <Gift className="w-6 h-6 text-purple-500" />;
    }
  };

  const getBonusColor = (type: string) => {
    switch (type) {
      case 'vip_reward': return 'from-amber-500 to-yellow-600';
      case 'game_achievement': return 'from-yellow-500 to-orange-600';
      case 'consultation_bonus': return 'from-blue-500 to-indigo-600';
      case 'referral': return 'from-green-500 to-emerald-600';
      default: return 'from-purple-500 to-pink-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'distributed': return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case 'pending': return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'expired': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <Clock className="w-5 h-5 text-slate-500" />;
    }
  };

  const availableBonuses = bonuses.filter(bonus => bonus.status === 'approved');
  const claimedBonuses = bonuses.filter(bonus => bonus.status === 'distributed');

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl">
            <Gift className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Wallet Bonus
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Riscatta i tuoi bonus e aggiungi fondi al wallet
            </p>
          </div>
        </div>

        {/* Test Button for Development */}
        <motion.button
          onClick={createTestBonuses}
          disabled={loading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-600 hover:to-pink-700 transition-all duration-200 disabled:opacity-50"
        >
          <Zap className="w-4 h-4 mr-2 inline" />
          Crea Bonus Test
        </motion.button>
      </motion.div>

      {/* Available Bonuses */}
      {availableBonuses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
            <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
            Bonus Disponibili
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableBonuses.map((bonus, index) => (
              <motion.div
                key={bonus.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${getBonusColor(bonus.bonus_type)} rounded-2xl p-6 text-white relative overflow-hidden`}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-white/20 rounded-lg">
                      {getBonusIcon(bonus.bonus_type)}
                    </div>
                    <span className="text-3xl font-bold">€{bonus.amount}</span>
                  </div>

                  <h3 className="font-bold text-lg mb-2">{bonus.description}</h3>
                  
                  <motion.button
                    onClick={() => claimBonus(bonus.id, bonus.amount, bonus.description)}
                    disabled={claimingBonus === bonus.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-white/20 hover:bg-white/30 text-white py-3 rounded-lg font-bold transition-all duration-200 disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    {claimingBonus === bonus.id ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Gift className="w-5 h-5" />
                        <span>Riscatta Bonus</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Bonus History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Cronologia Bonus
        </h2>

        {bonuses.length === 0 ? (
          <div className="text-center py-8">
            <Gift className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 dark:text-slate-400">
              Nessun bonus disponibile al momento
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">
              Completa attività VIP per guadagnare bonus wallet
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {bonuses.map((bonus, index) => (
              <motion.div
                key={bonus.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  {getBonusIcon(bonus.bonus_type)}
                  <div>
                    <h3 className="font-medium text-slate-900 dark:text-white">
                      {bonus.description}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {new Date(bonus.created_at).toLocaleDateString()} • €{bonus.amount}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {getStatusIcon(bonus.status)}
                  <span className={`text-sm font-medium ${
                    bonus.status === 'distributed' ? 'text-blue-600 dark:text-blue-400' :
                    bonus.status === 'approved' ? 'text-green-600 dark:text-green-400' :
                    'text-slate-600 dark:text-slate-400'
                  }`}>
                    {bonus.status === 'distributed' ? 'Riscattato' :
                     bonus.status === 'approved' ? 'Disponibile' :
                     bonus.status === 'pending' ? 'In Attesa' : bonus.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* How to Earn Bonuses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-200/50 dark:border-blue-700/50"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
          <Star className="w-6 h-6 text-blue-500 mr-2" />
          Come Guadagnare Bonus
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">1</span>
              </div>
              <div>
                <h3 className="font-medium text-slate-900 dark:text-white">Completa Consulenze VIP</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">€5 per ogni consulenza completata</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-sm">2</span>
              </div>
              <div>
                <h3 className="font-medium text-slate-900 dark:text-white">Vinci ai Golden Games</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">Bonus variabili fino a €50</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">3</span>
              </div>
              <div>
                <h3 className="font-medium text-slate-900 dark:text-white">Invita Amici</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">€25 per ogni referral verificato</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">4</span>
              </div>
              <div>
                <h3 className="font-medium text-slate-900 dark:text-white">Attività VIP</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">Bonus esclusivi per clienti VIP</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};