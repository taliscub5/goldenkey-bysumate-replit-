import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Gift, 
  Copy, 
  Share2, 
  Mail, 
  MessageCircle, 
  Star,
  Crown,
  Euro,
  CheckCircle,
  TrendingUp,
  Award,
  Zap,
  Shield,
  Plane
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { InsuranceServices } from '../components/insurance/InsuranceServices';
import { generateReferralCode } from '../utils/referralUtils';

export const ReferralPage: React.FC = () => {
  const { user, userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'referral' | 'insurance'>('referral');
  const [copied, setCopied] = useState(false);

  const referralCode = user ? generateReferralCode(user.id) : 'LOADING';
  const referralLink = `https://goldenkey.app/register?ref=${referralCode}`;

  const copyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      alert('Errore durante la copia del codice');
    }
  };

  const shareOnSocial = (platform: string) => {
    const text = encodeURIComponent(`🎁 Unisciti a Golden Key Investment con il mio codice: ${referralCode} e ricevi €25 di bonus!`);
    const url = encodeURIComponent(referralLink);
    
    const shareUrls = {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      telegram: `https://t.me/share/url?url=${url}&text=${text}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      email: `mailto:?subject=Invito%20Golden%20Key%20Investment&body=Ciao!%0A%0ATi%20invito%20a%20unirti%20alla%20piattaforma%20Golden%20Key%20Investment,%20la%20migliore%20per%20servizi%20finanziari%20premium.%0A%0A🎁%20Usa%20il%20mio%20codice%20referral:%20${referralCode}%0A%0A✅%20Riceverai%20€25%20di%20bonus%20di%20benvenuto%0A✅%20Accesso%20a%20servizi%20VIP%0A✅%20Carte%20virtuali%20premium%0A✅%20Investimenti%20esclusivi%0A%0ARegistrati%20qui:%20${url}%0A%0AGrazie!`
    };

    window.open(shareUrls[platform as keyof typeof shareUrls], '_blank');
  };

  const referralStats = [
    { label: 'Amici Invitati', value: '12', icon: Users, color: 'text-blue-500' },
    { label: 'Registrazioni', value: '8', icon: CheckCircle, color: 'text-green-500' },
    { label: 'Bonus Guadagnati', value: '€200', icon: Euro, color: 'text-amber-500' },
    { label: 'Livello Referral', value: 'Gold', icon: Crown, color: 'text-yellow-500' },
  ];

  const rewardTiers = [
    {
      tier: 'Bronze',
      referrals: '1-5',
      bonus: '€25',
      perks: ['Bonus base per referral', 'Accesso prioritario'],
      color: 'from-orange-400 to-orange-600',
      current: false
    },
    {
      tier: 'Silver',
      referrals: '6-15',
      bonus: '€35',
      perks: ['Bonus aumentato', 'Carte premium gratis', 'Supporto VIP'],
      color: 'from-gray-400 to-gray-600',
      current: false
    },
    {
      tier: 'Gold',
      referrals: '16-30',
      bonus: '€50',
      perks: ['Bonus massimo', 'Consulenza gratuita', 'Assicurazioni incluse'],
      color: 'from-yellow-400 to-yellow-600',
      current: true
    },
    {
      tier: 'Platinum',
      referrals: '31+',
      bonus: '€75',
      perks: ['Bonus premium', 'Account manager dedicato', 'Investimenti esclusivi'],
      color: 'from-purple-400 to-purple-600',
      current: false
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Users className="w-10 h-10 text-blue-500" />
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Presenta un Amico
          </h1>
          <Gift className="w-10 h-10 text-green-500" />
        </div>
        <p className="text-slate-600 dark:text-slate-400">
          Invita i tuoi amici e guadagna fino a €75 per ogni registrazione
        </p>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('referral')}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
            activeTab === 'referral'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          👥 Programma Referral
        </button>
        <button
          onClick={() => setActiveTab('insurance')}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
            activeTab === 'insurance'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          🛡️ Assicurazioni Premium
        </button>
      </div>

      {activeTab === 'referral' && (
        <div className="space-y-6">
          {/* Referral Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {referralStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50 shadow-xl text-center"
              >
                <div className={`inline-flex p-2 rounded-lg bg-slate-100 dark:bg-slate-700 mb-2`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Referral Code Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-fuchsia-50 to-blue-50 dark:from-fuchsia-900/20 dark:to-blue-900/20 rounded-xl p-4 border border-fuchsia-200/50 dark:border-fuchsia-700/50"
          >
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center">
              <Gift className="w-5 h-5 text-fuchsia-500 mr-2" />
              Il Tuo Codice Invito
            </h2>

            <div className="space-y-3">
              {/* Referral Code */}
              <div className="space-y-2">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Codice Referral
                </label>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/30 dark:to-yellow-900/30 border-2 border-amber-300 dark:border-amber-600 rounded-lg px-3 py-2">
                    <span className="text-xl font-bold text-amber-600 dark:text-amber-400 font-mono tracking-wider">
                      {referralCode}
                    </span>
                  </div>
                  <motion.button
                    onClick={copyReferralCode}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 text-sm ${
                      copied
                        ? 'bg-green-500 text-white'
                        : 'bg-fuchsia-500 text-white hover:bg-fuchsia-600'
                    }`}
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="w-3 h-3 mr-1 inline" />
                        Copiato!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1 inline" />
                        Copia
                      </>
                    )}
                  </motion.button>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="space-y-2">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Condividi su
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { platform: 'whatsapp', icon: '💬', color: 'bg-green-500', label: 'WhatsApp' },
                    { platform: 'telegram', icon: '✈️', color: 'bg-blue-500', label: 'Telegram' },
                    { platform: 'email', icon: '📧', color: 'bg-red-500', label: 'Email' },
                    { platform: 'facebook', icon: '📘', color: 'bg-blue-600', label: 'Facebook' },
                  ].map((social) => (
                    <motion.button
                      key={social.platform}
                      onClick={() => shareOnSocial(social.platform)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`${social.color} text-white p-2 rounded-lg hover:opacity-90 transition-opacity flex flex-col items-center justify-center space-y-1`}
                    >
                      <span className="text-sm">{social.icon}</span>
                      <span className="text-xs font-medium">{social.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-white/50 dark:bg-slate-800/50 rounded-lg">
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-sm">Come Funziona</h3>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 bg-fuchsia-500 text-white rounded-full flex items-center justify-center font-bold text-xs">1</div>
                  <span className="text-slate-700 dark:text-slate-300">Condividi il tuo codice</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-xs">2</div>
                  <span className="text-slate-700 dark:text-slate-300">L'amico si registra</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold text-xs">3</div>
                  <span className="text-slate-700 dark:text-slate-300">Entrambi ricevete bonus</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Reward Tiers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
              <Award className="w-6 h-6 text-amber-500 mr-2" />
              Livelli Referral
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {rewardTiers.map((tier, index) => (
                <motion.div
                  key={tier.tier}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative rounded-xl p-4 text-white ${
                    tier.current 
                      ? `bg-gradient-to-br ${tier.color} ring-2 ring-yellow-400 ring-offset-2 ring-offset-white dark:ring-offset-slate-800` 
                      : `bg-gradient-to-br ${tier.color} opacity-75`
                  }`}
                >
                  {tier.current && (
                    <div className="absolute -top-2 -right-2 bg-yellow-400 text-black rounded-full p-1">
                      <Crown className="w-4 h-4" />
                    </div>
                  )}
                  
                  <div className="text-center mb-3">
                    <h3 className="font-bold text-lg">{tier.tier}</h3>
                    <p className="text-sm opacity-90">{tier.referrals} referral</p>
                    <p className="text-xl font-bold mt-1">{tier.bonus}</p>
                    <p className="text-xs opacity-75">per referral</p>
                  </div>

                  <ul className="space-y-1 text-xs">
                    {tier.perks.map((perk, perkIndex) => (
                      <li key={perkIndex} className="flex items-center space-x-1">
                        <CheckCircle className="w-3 h-3" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Referrals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Referral Recenti
            </h2>

            <div className="space-y-3">
              {[
                { name: 'Marco R.', date: '15 Gen 2025', status: 'Registrato', bonus: '€50' },
                { name: 'Elena B.', date: '12 Gen 2025', status: 'KYC Completato', bonus: '€50' },
                { name: 'Alessandro V.', date: '10 Gen 2025', status: 'Primo Deposito', bonus: '€50' },
                { name: 'Sofia M.', date: '08 Gen 2025', status: 'In Attesa', bonus: 'Pending' },
              ].map((referral, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                      {referral.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900 dark:text-white">{referral.name}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{referral.date}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      referral.status === 'Registrato' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                      referral.status === 'KYC Completato' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                      referral.status === 'Primo Deposito' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400' :
                      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                    }`}>
                      {referral.status}
                    </span>
                    <p className="text-sm font-bold text-green-600 mt-1">{referral.bonus}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {activeTab === 'insurance' && <InsuranceServices />}
    </div>
  );
};