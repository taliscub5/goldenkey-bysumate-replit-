import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Banknote, Shield, FileText, Clock, CheckCircle, AlertCircle, Bitcoin, Calculator, Users, TrendingUp, Lock, FileSignature as Signature, Download } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';

interface LoanOffer {
  id: string;
  lender: {
    name: string;
    rating: number;
    loans_completed: number;
    verified: boolean;
  };
  amount_btc: number;
  amount_eur: number;
  interest_rate: number;
  duration_days: number;
  collateral_required: number;
  status: 'available' | 'pending' | 'active' | 'completed';
  created_at: string;
}

interface LoanRequest {
  id: string;
  borrower_id: string;
  amount_btc: number;
  amount_eur: number;
  interest_rate: number;
  duration_days: number;
  collateral_btc: number;
  purpose: string;
  status: 'pending' | 'approved' | 'active' | 'completed' | 'defaulted';
  contract_hash: string;
  created_at: string;
}

export const BitcoinFinancing: React.FC = () => {
  const { user, userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'browse' | 'request' | 'my_loans' | 'contracts'>('browse');
  const [loanOffers, setLoanOffers] = useState<LoanOffer[]>([]);
  const [myLoans, setMyLoans] = useState<LoanRequest[]>([]);
  const [loanAmount, setLoanAmount] = useState('');
  const [loanDuration, setLoanDuration] = useState('30');
  const [loanPurpose, setLoanPurpose] = useState('');
  const [collateralAmount, setCollateralAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const btcPrice = 44750; // Current BTC price in EUR

  useEffect(() => {
    fetchLoanOffers();
    fetchMyLoans();
  }, []);

  const fetchLoanOffers = () => {
    // Mock loan offers
    setLoanOffers([
      {
        id: '1',
        lender: {
          name: 'CryptoLender_Pro',
          rating: 4.9,
          loans_completed: 45,
          verified: true
        },
        amount_btc: 0.5,
        amount_eur: 22375,
        interest_rate: 8.5,
        duration_days: 30,
        collateral_required: 120, // 120% collateral
        status: 'available',
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        lender: {
          name: 'BitcoinBank_IT',
          rating: 4.8,
          loans_completed: 128,
          verified: true
        },
        amount_btc: 1.0,
        amount_eur: 44750,
        interest_rate: 7.2,
        duration_days: 60,
        collateral_required: 150,
        status: 'available',
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        lender: {
          name: 'DeFi_Loans',
          rating: 4.7,
          loans_completed: 89,
          verified: true
        },
        amount_btc: 0.25,
        amount_eur: 11187.5,
        interest_rate: 9.8,
        duration_days: 14,
        collateral_required: 110,
        status: 'available',
        created_at: new Date().toISOString()
      }
    ]);
  };

  const fetchMyLoans = () => {
    // Mock user loans
    setMyLoans([
      {
        id: '1',
        borrower_id: user?.id || 'demo',
        amount_btc: 0.1,
        amount_eur: 4475,
        interest_rate: 8.0,
        duration_days: 30,
        collateral_btc: 0.12,
        purpose: 'Investimento trading',
        status: 'active',
        contract_hash: 'GK_CONTRACT_' + Date.now(),
        created_at: new Date(Date.now() - 86400000 * 5).toISOString()
      }
    ]);
  };

  const calculateLoanDetails = () => {
    if (!loanAmount || !loanDuration) return null;

    const amountBTC = parseFloat(loanAmount);
    const amountEUR = amountBTC * btcPrice;
    const days = parseInt(loanDuration);
    const interestRate = days <= 14 ? 9.8 : days <= 30 ? 8.5 : 7.2;
    const collateralBTC = amountBTC * 1.2; // 120% collateral
    const interestAmount = (amountEUR * interestRate / 100) * (days / 365);
    const totalRepayment = amountEUR + interestAmount;

    return {
      amountBTC,
      amountEUR,
      interestRate,
      interestAmount,
      totalRepayment,
      collateralBTC,
      collateralEUR: collateralBTC * btcPrice
    };
  };

  const requestLoan = async () => {
    const details = calculateLoanDetails();
    if (!details || !loanPurpose) {
      toast.error('Compila tutti i campi richiesti');
      return;
    }

    setLoading(true);
    try {
      const newLoanRequest: LoanRequest = {
        id: Date.now().toString(),
        borrower_id: user?.id || 'demo',
        amount_btc: details.amountBTC,
        amount_eur: details.amountEUR,
        interest_rate: details.interestRate,
        duration_days: parseInt(loanDuration),
        collateral_btc: details.collateralBTC,
        purpose: loanPurpose,
        status: 'pending',
        contract_hash: 'GK_CONTRACT_' + Date.now(),
        created_at: new Date().toISOString()
      };

      setMyLoans(prev => [newLoanRequest, ...prev]);
      toast.success('Richiesta di prestito inviata con successo!');
      
      // Reset form
      setLoanAmount('');
      setLoanPurpose('');
      setActiveTab('my_loans');
    } catch (error) {
      toast.error('Errore durante la richiesta del prestito');
    } finally {
      setLoading(false);
    }
  };

  const acceptLoanOffer = async (offerId: string) => {
    const offer = loanOffers.find(o => o.id === offerId);
    if (!offer) return;

    // Simulate contract creation
    const contractHash = 'GK_CONTRACT_' + Date.now();
    
    toast.success('Contratto generato! Firma digitale richiesta...');
    
    // Simulate signing process
    setTimeout(() => {
      const newLoan: LoanRequest = {
        id: Date.now().toString(),
        borrower_id: user?.id || 'demo',
        amount_btc: offer.amount_btc,
        amount_eur: offer.amount_eur,
        interest_rate: offer.interest_rate,
        duration_days: offer.duration_days,
        collateral_btc: offer.amount_btc * (offer.collateral_required / 100),
        purpose: 'Prestito accettato da marketplace',
        status: 'active',
        contract_hash: contractHash,
        created_at: new Date().toISOString()
      };

      setMyLoans(prev => [newLoan, ...prev]);
      setLoanOffers(prev => prev.filter(o => o.id !== offerId));
      toast.success('Prestito attivato! Contratto firmato digitalmente.');
    }, 2000);
  };

  const generateContract = (loan: LoanRequest) => {
    const contractText = `
CONTRATTO DI PRESTITO BITCOIN - GOLDEN KEY INVESTMENT

Numero Contratto: ${loan.contract_hash}
Data: ${new Date(loan.created_at).toLocaleDateString()}

PRESTATORE: Golden Key Investment Platform
MUTUATARIO: ${userProfile?.full_name || 'Utente'}

TERMINI DEL PRESTITO:
- Importo: ${loan.amount_btc} BTC (€${loan.amount_eur.toLocaleString()})
- Tasso di interesse: ${loan.interest_rate}% annuo
- Durata: ${loan.duration_days} giorni
- Garanzia: ${loan.collateral_btc} BTC

CONDIZIONI:
1. Il mutuatario si impegna a restituire l'importo più gli interessi
2. La garanzia viene bloccata fino al rimborso completo
3. In caso di inadempienza, la garanzia viene escussa
4. Tutte le transazioni sono registrate su blockchain

Firma digitale: ${loan.contract_hash}
Hash blockchain: 0x${Date.now().toString(16)}
    `;

    const blob = new Blob([contractText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contratto_${loan.contract_hash}.txt`;
    a.click();
    URL.revokeObjectURL(url);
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
          <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl">
            <Banknote className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Finanziamenti Bitcoin P2P
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Prestiti garantiti tra privati con contratti smart
            </p>
          </div>
        </div>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
        {[
          { id: 'browse', label: 'Sfoglia Offerte', icon: TrendingUp },
          { id: 'request', label: 'Richiedi Prestito', icon: Calculator },
          { id: 'my_loans', label: 'I Miei Prestiti', icon: Bitcoin },
          { id: 'contracts', label: 'Contratti', icon: FileText }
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

      {/* Browse Offers */}
      {activeTab === 'browse' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Offerte di Prestito Disponibili
          </h2>

          <div className="space-y-4">
            {loanOffers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-slate-200 dark:border-slate-600 rounded-xl p-6 hover:border-slate-300 dark:hover:border-slate-500 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold text-slate-900 dark:text-white">
                          {offer.lender.name}
                        </h3>
                        {offer.lender.verified && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                      <div className="flex items-center space-x-3 text-sm text-slate-600 dark:text-slate-400">
                        <span>⭐ {offer.lender.rating}</span>
                        <span>{offer.lender.loans_completed} prestiti</span>
                        <span className="flex items-center space-x-1">
                          <Shield className="w-4 h-4 text-blue-500" />
                          <span>Verificato</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                      {offer.amount_btc} BTC
                    </p>
                    <p className="text-lg text-green-600">
                      €{offer.amount_eur.toLocaleString()}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {offer.interest_rate}% annuo
                    </p>
                  </div>

                  <div className="text-right space-y-2">
                    <div className="space-y-1">
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Durata: {offer.duration_days} giorni
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Garanzia: {offer.collateral_required}%
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Collaterale: {(offer.amount_btc * offer.collateral_required / 100).toFixed(6)} BTC
                      </p>
                    </div>
                    
                    <motion.button
                      onClick={() => acceptLoanOffer(offer.id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
                    >
                      Accetta Prestito
                    </motion.button>
                  </div>
                </div>

                {/* Loan Details */}
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-600">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Interessi totali:</span>
                      <p className="font-bold text-slate-900 dark:text-white">
                        €{((offer.amount_eur * offer.interest_rate / 100) * (offer.duration_days / 365)).toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Rimborso totale:</span>
                      <p className="font-bold text-orange-600">
                        €{(offer.amount_eur + (offer.amount_eur * offer.interest_rate / 100) * (offer.duration_days / 365)).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Rata giornaliera:</span>
                      <p className="font-bold text-slate-900 dark:text-white">
                        €{((offer.amount_eur + (offer.amount_eur * offer.interest_rate / 100) * (offer.duration_days / 365)) / offer.duration_days).toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Scadenza:</span>
                      <p className="font-bold text-slate-900 dark:text-white">
                        {new Date(Date.now() + offer.duration_days * 86400000).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Request Loan */}
      {activeTab === 'request' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Richiedi Prestito Bitcoin
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Request Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Importo Richiesto (BTC)
                </label>
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  placeholder="0.1"
                  step="0.001"
                  min="0.01"
                  max="10"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                {loanAmount && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    ≈ €{(parseFloat(loanAmount) * btcPrice).toLocaleString()}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Durata Prestito
                </label>
                <select
                  value={loanDuration}
                  onChange={(e) => setLoanDuration(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="7">7 giorni (10% annuo)</option>
                  <option value="14">14 giorni (9.8% annuo)</option>
                  <option value="30">30 giorni (8.5% annuo)</option>
                  <option value="60">60 giorni (7.2% annuo)</option>
                  <option value="90">90 giorni (6.8% annuo)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Scopo del Prestito
                </label>
                <textarea
                  value={loanPurpose}
                  onChange={(e) => setLoanPurpose(e.target.value)}
                  placeholder="Descrivi brevemente l'uso del prestito..."
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                />
              </div>

              <motion.button
                onClick={requestLoan}
                disabled={loading || !loanAmount || !loanPurpose}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-lg font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Invio Richiesta...' : 'Richiedi Prestito'}
              </motion.button>
            </div>

            {/* Loan Calculator */}
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <Calculator className="w-5 h-5 mr-2" />
                Calcolatore Prestito
              </h3>

              {calculateLoanDetails() && (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Importo:</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {calculateLoanDetails()?.amountBTC} BTC
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Valore EUR:</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      €{calculateLoanDetails()?.amountEUR.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Tasso interesse:</span>
                    <span className="font-bold text-orange-600">
                      {calculateLoanDetails()?.interestRate}% annuo
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Interessi totali:</span>
                    <span className="font-bold text-red-600">
                      €{calculateLoanDetails()?.interestAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Rimborso totale:</span>
                    <span className="font-bold text-green-600">
                      €{calculateLoanDetails()?.totalRepayment.toLocaleString()}
                    </span>
                  </div>
                  <div className="border-t border-slate-200 dark:border-slate-600 pt-3">
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Garanzia richiesta:</span>
                      <span className="font-bold text-blue-600">
                        {calculateLoanDetails()?.collateralBTC.toFixed(6)} BTC
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Valore garanzia:</span>
                      <span className="font-bold text-blue-600">
                        €{calculateLoanDetails()?.collateralEUR.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span className="font-medium text-blue-700 dark:text-blue-300">
                    Garanzie di Sicurezza
                  </span>
                </div>
                <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                  <li>✅ Contratto smart su blockchain</li>
                  <li>✅ Garanzia bloccata automaticamente</li>
                  <li>✅ Escrow gestito da Golden Key</li>
                  <li>✅ Assicurazione contro default</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* My Loans */}
      {activeTab === 'my_loans' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            I Miei Prestiti Bitcoin
          </h2>

          <div className="space-y-4">
            {myLoans.map((loan, index) => (
              <motion.div
                key={loan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-slate-200 dark:border-slate-600 rounded-xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${
                      loan.status === 'active' ? 'bg-green-500/20' :
                      loan.status === 'pending' ? 'bg-yellow-500/20' :
                      loan.status === 'completed' ? 'bg-blue-500/20' : 'bg-red-500/20'
                    }`}>
                      <Bitcoin className={`w-6 h-6 ${
                        loan.status === 'active' ? 'text-green-500' :
                        loan.status === 'pending' ? 'text-yellow-500' :
                        loan.status === 'completed' ? 'text-blue-500' : 'text-red-500'
                      }`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">
                        Prestito {loan.amount_btc} BTC
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        {loan.purpose}
                      </p>
                      <p className="text-sm text-slate-500">
                        Creato: {new Date(loan.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      loan.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                      loan.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                      loan.status === 'completed' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                    }`}>
                      {loan.status === 'active' ? 'Attivo' :
                       loan.status === 'pending' ? 'In Attesa' :
                       loan.status === 'completed' ? 'Completato' : 'Default'}
                    </span>
                    <p className="text-lg font-bold text-slate-900 dark:text-white mt-2">
                      €{loan.amount_eur.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-slate-600 dark:text-slate-400">Tasso:</span>
                    <p className="font-bold text-orange-600">{loan.interest_rate}%</p>
                  </div>
                  <div>
                    <span className="text-slate-600 dark:text-slate-400">Durata:</span>
                    <p className="font-bold text-slate-900 dark:text-white">{loan.duration_days} giorni</p>
                  </div>
                  <div>
                    <span className="text-slate-600 dark:text-slate-400">Garanzia:</span>
                    <p className="font-bold text-blue-600">{loan.collateral_btc.toFixed(6)} BTC</p>
                  </div>
                  <div>
                    <span className="text-slate-600 dark:text-slate-400">Contratto:</span>
                    <p className="font-bold text-purple-600 font-mono text-xs">
                      {loan.contract_hash.substring(0, 12)}...
                    </p>
                  </div>
                </div>

                {loan.status === 'active' && (
                  <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-green-700 dark:text-green-300">
                          Prestito Attivo
                        </p>
                        <p className="text-sm text-green-600 dark:text-green-400">
                          Scadenza: {new Date(Date.now() + loan.duration_days * 86400000).toLocaleDateString()}
                        </p>
                      </div>
                      <motion.button
                        onClick={() => generateContract(loan)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center space-x-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>Scarica Contratto</span>
                      </motion.button>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Contracts */}
      {activeTab === 'contracts' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Contratti e Garanzie
          </h2>

          <div className="space-y-6">
            {/* Contract Template */}
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Template Contratto Standard
              </h3>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-600">
                <div className="font-mono text-sm text-slate-700 dark:text-slate-300 space-y-2">
                  <p className="font-bold">CONTRATTO DI PRESTITO BITCOIN - GOLDEN KEY INVESTMENT</p>
                  <p>Numero Contratto: [HASH_CONTRATTO]</p>
                  <p>Data: [DATA_CREAZIONE]</p>
                  <br />
                  <p>PRESTATORE: [NOME_PRESTATORE]</p>
                  <p>MUTUATARIO: [NOME_MUTUATARIO]</p>
                  <br />
                  <p className="font-bold">TERMINI DEL PRESTITO:</p>
                  <p>- Importo: [IMPORTO_BTC] BTC (€[IMPORTO_EUR])</p>
                  <p>- Tasso di interesse: [TASSO]% annuo</p>
                  <p>- Durata: [DURATA] giorni</p>
                  <p>- Garanzia: [GARANZIA_BTC] BTC</p>
                  <br />
                  <p className="font-bold">CONDIZIONI:</p>
                  <p>1. Il mutuatario si impegna a restituire l'importo più gli interessi</p>
                  <p>2. La garanzia viene bloccata fino al rimborso completo</p>
                  <p>3. In caso di inadempienza, la garanzia viene escussa</p>
                  <p>4. Tutte le transazioni sono registrate su blockchain</p>
                </div>
              </div>
            </div>

            {/* Security Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Lock className="w-5 h-5 text-blue-500" />
                  <h4 className="font-bold text-blue-700 dark:text-blue-300">
                    Escrow Automatico
                  </h4>
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  I fondi vengono bloccati automaticamente in un wallet sicuro fino al completamento del prestito.
                </p>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Signature className="w-5 h-5 text-green-500" />
                  <h4 className="font-bold text-green-700 dark:text-green-300">
                    Firma Digitale
                  </h4>
                </div>
                <p className="text-sm text-green-600 dark:text-green-400">
                  Tutti i contratti sono firmati digitalmente e registrati su blockchain per massima sicurezza.
                </p>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Shield className="w-5 h-5 text-purple-500" />
                  <h4 className="font-bold text-purple-700 dark:text-purple-300">
                    Protezione Legale
                  </h4>
                </div>
                <p className="text-sm text-purple-600 dark:text-purple-400">
                  Contratti conformi alla normativa europea con supporto legale in caso di dispute.
                </p>
              </div>
            </div>

            {/* Risk Warning */}
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                <span className="font-medium text-yellow-700 dark:text-yellow-300">
                  Avvertenze sui Rischi
                </span>
              </div>
              <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                <li>• I prestiti in Bitcoin comportano rischi di volatilità del prezzo</li>
                <li>• La garanzia può essere escussa in caso di inadempienza</li>
                <li>• Tutti i prestiti sono soggetti a verifica KYC</li>
                <li>• I tassi di interesse possono variare in base al mercato</li>
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};