import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Plane, 
  Briefcase, 
  Smartphone, 
  ShoppingCart,
  Globe,
  CheckCircle,
  Star,
  Euro,
  Clock,
  FileText,
  Phone,
  AlertCircle
} from 'lucide-react';

interface InsuranceProduct {
  id: string;
  name: string;
  description: string;
  coverage: string;
  premium: string;
  features: string[];
  icon: React.ReactNode;
  color: string;
  popular?: boolean;
}

export const InsuranceServices: React.FC = () => {
  const [selectedInsurance, setSelectedInsurance] = useState<string>('');

  const insuranceProducts: InsuranceProduct[] = [
    {
      id: 'travel',
      name: 'Assicurazione Viaggio',
      description: 'Protezione completa per i tuoi viaggi in tutto il mondo',
      coverage: 'Fino a €100,000',
      premium: 'Da €15/viaggio',
      features: [
        'Spese mediche all\'estero',
        'Rimpatrio sanitario',
        'Annullamento viaggio',
        'Ritardo voli',
        'Responsabilità civile',
        'Assistenza 24/7'
      ],
      icon: <Plane className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-600',
      popular: true
    },
    {
      id: 'baggage',
      name: 'Assicurazione Bagaglio',
      description: 'Proteggi i tuoi bagagli da smarrimento, furto e danni',
      coverage: 'Fino a €3,000',
      premium: 'Da €8/viaggio',
      features: [
        'Smarrimento bagaglio',
        'Furto e rapina',
        'Danni durante trasporto',
        'Ritardo consegna',
        'Beni personali',
        'Rimborso immediato'
      ],
      icon: <Briefcase className="w-8 h-8" />,
      color: 'from-purple-500 to-indigo-600'
    },
    {
      id: 'gadgets',
      name: 'Assicurazione Beni Personali',
      description: 'Proteggi telefono, laptop, valigie e altri beni di valore',
      coverage: 'Fino a €2,500',
      premium: 'Da €12/mese',
      features: [
        'Smartphone e tablet',
        'Laptop e computer',
        'Valigie premium',
        'Gioielli e orologi',
        'Fotocamere',
        'Copertura mondiale'
      ],
      icon: <Smartphone className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 'shopping',
      name: 'Assicurazione Acquisti Online',
      description: 'Protezione per tutti i tuoi acquisti online fino a €5,000',
      coverage: 'Fino a €5,000',
      premium: 'Da €5/mese',
      features: [
        'Acquisti e-commerce',
        'Mancata consegna',
        'Prodotti difettosi',
        'Frodi online',
        'Rimborso garantito',
        'Supporto legale'
      ],
      icon: <ShoppingCart className="w-8 h-8" />,
      color: 'from-orange-500 to-red-600',
      popular: true
    }
  ];

  const handleSubscribe = (insuranceId: string) => {
    setSelectedInsurance(insuranceId);
    // Qui andrà la logica per sottoscrivere l'assicurazione
    console.log('Subscribing to insurance:', insuranceId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Shield className="w-10 h-10 text-blue-500" />
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Assicurazioni Premium
          </h1>
        </div>
        <p className="text-slate-600 dark:text-slate-400">
          Protezione completa per la tua vita digitale e i tuoi viaggi
        </p>
      </motion.div>

      {/* Insurance Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insuranceProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl relative overflow-hidden"
          >
            {/* Popular Badge */}
            {product.popular && (
              <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">
                ⭐ Popolare
              </div>
            )}

            {/* Header */}
            <div className="flex items-center space-x-4 mb-4">
              <div className={`p-3 bg-gradient-to-r ${product.color} rounded-xl text-white`}>
                {product.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {product.name}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {product.description}
                </p>
              </div>
            </div>

            {/* Coverage and Premium */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3 text-center">
                <p className="text-sm text-slate-600 dark:text-slate-400">Copertura</p>
                <p className="font-bold text-slate-900 dark:text-white">{product.coverage}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3 text-center">
                <p className="text-sm text-slate-600 dark:text-slate-400">Premio</p>
                <p className="font-bold text-green-600">{product.premium}</p>
              </div>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h4 className="font-bold text-slate-900 dark:text-white mb-3">Cosa Include:</h4>
              <div className="grid grid-cols-1 gap-2">
                {product.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-slate-600 dark:text-slate-400">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subscribe Button */}
            <motion.button
              onClick={() => handleSubscribe(product.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full bg-gradient-to-r ${product.color} text-white py-3 rounded-lg font-bold hover:opacity-90 transition-opacity`}
            >
              Sottoscrivi Ora
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Why Choose Our Insurance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-200/50 dark:border-blue-700/50"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
          <Star className="w-6 h-6 text-blue-500 mr-2" />
          Perché Scegliere le Nostre Assicurazioni
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="inline-flex p-3 bg-blue-500/20 rounded-full mb-3">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-2">Attivazione Immediata</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Copertura attiva entro 5 minuti dalla sottoscrizione
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex p-3 bg-green-500/20 rounded-full mb-3">
              <Phone className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-2">Assistenza 24/7</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Supporto telefonico sempre disponibile in tutto il mondo
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex p-3 bg-purple-500/20 rounded-full mb-3">
              <Euro className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-2">Rimborsi Veloci</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Liquidazione sinistri entro 48 ore dalla richiesta
            </p>
          </div>
        </div>
      </motion.div>

      {/* Insurance Calculator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Calcolatore Premio Assicurativo
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Tipo Assicurazione
            </label>
            <select className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Seleziona tipo</option>
              <option value="travel">Viaggio</option>
              <option value="baggage">Bagaglio</option>
              <option value="gadgets">Beni Personali</option>
              <option value="shopping">Acquisti Online</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Valore da Assicurare (€)
            </label>
            <input
              type="number"
              placeholder="1000"
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Durata Copertura
            </label>
            <select className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Seleziona durata</option>
              <option value="1">1 mese</option>
              <option value="3">3 mesi</option>
              <option value="6">6 mesi</option>
              <option value="12">1 anno</option>
            </select>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-lg font-bold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200"
        >
          Calcola Premio
        </motion.button>
      </motion.div>

      {/* Contact Support */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-2xl p-6 border border-amber-200/50 dark:border-amber-700/50"
      >
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-amber-500/20 rounded-lg">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Hai Bisogno di Aiuto?
          </h3>
        </div>
        
        <p className="text-slate-600 dark:text-slate-400 mb-4">
          I nostri esperti assicurativi sono disponibili per consigliarti la copertura più adatta alle tue esigenze.
        </p>
        
        <div className="flex flex-wrap gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Chiama Ora</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Richiedi Preventivo</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};