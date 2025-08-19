import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings,
  Bell,
  Shield,
  Palette,
  Globe,
  Smartphone,
  Lock,
  Eye,
  EyeOff,
  Save,
  Moon,
  Sun,
  Monitor
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export const SettingsPage: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    transactions: true,
    marketing: false,
  });
  
  const [security, setSecurity] = useState({
    twoFactor: false,
    biometric: true,
    sessionTimeout: 30,
  });

  const [showPassword, setShowPassword] = useState(false);

  const SettingCard: React.FC<{
    title: string;
    description: string;
    icon: React.ElementType;
    children: React.ReactNode;
  }> = ({ title, description, icon: Icon, children }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
    >
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
      </div>
      {children}
    </motion.div>
  );

  const Toggle: React.FC<{
    enabled: boolean;
    onChange: (enabled: boolean) => void;
    label: string;
    description?: string;
  }> = ({ enabled, onChange, label, description }) => (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="font-medium text-slate-900 dark:text-white">{label}</p>
        {description && (
          <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
        )}
      </div>
      <motion.button
        onClick={() => onChange(!enabled)}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          enabled ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'
        }`}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
          animate={{ x: enabled ? 26 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </motion.button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Impostazioni
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Personalizza la tua esperienza Golden Key
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tema e Aspetto */}
        <SettingCard
          title="Tema e Aspetto"
          description="Personalizza l'interfaccia dell'app"
          icon={Palette}
        >
          <div className="space-y-4">
            <div>
              <p className="font-medium text-slate-900 dark:text-white mb-3">Tema</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'light', icon: Sun, label: 'Chiaro' },
                  { value: 'dark', icon: Moon, label: 'Scuro' },
                  { value: 'system', icon: Monitor, label: 'Sistema' },
                ].map((themeOption) => (
                  <motion.button
                    key={themeOption.value}
                    onClick={() => setTheme(themeOption.value as any)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex flex-col items-center p-3 rounded-xl border transition-all ${
                      theme === themeOption.value
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500'
                    }`}
                  >
                    <themeOption.icon className="w-5 h-5 mb-1" />
                    <span className="text-xs font-medium">{themeOption.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </SettingCard>

        {/* Notifiche */}
        <SettingCard
          title="Notifiche"
          description="Gestisci come ricevi gli aggiornamenti"
          icon={Bell}
        >
          <div className="space-y-2">
            <Toggle
              enabled={notifications.email}
              onChange={(enabled) => setNotifications({ ...notifications, email: enabled })}
              label="Email"
              description="Ricevi notifiche via email"
            />
            <Toggle
              enabled={notifications.push}
              onChange={(enabled) => setNotifications({ ...notifications, push: enabled })}
              label="Push"
              description="Notifiche push sul dispositivo"
            />
            <Toggle
              enabled={notifications.sms}
              onChange={(enabled) => setNotifications({ ...notifications, sms: enabled })}
              label="SMS"
              description="Messaggi di testo per eventi importanti"
            />
            <Toggle
              enabled={notifications.transactions}
              onChange={(enabled) => setNotifications({ ...notifications, transactions: enabled })}
              label="Transazioni"
              description="Notifiche per ogni transazione"
            />
          </div>
        </SettingCard>

        {/* Sicurezza */}
        <SettingCard
          title="Sicurezza"
          description="Proteggi il tuo account"
          icon={Shield}
        >
          <div className="space-y-4">
            <Toggle
              enabled={security.twoFactor}
              onChange={(enabled) => setSecurity({ ...security, twoFactor: enabled })}
              label="Autenticazione a Due Fattori"
              description="Aggiungi un livello extra di sicurezza"
            />
            <Toggle
              enabled={security.biometric}
              onChange={(enabled) => setSecurity({ ...security, biometric: enabled })}
              label="Accesso Biometrico"
              description="Usa impronta digitale o Face ID"
            />
            
            <div>
              <p className="font-medium text-slate-900 dark:text-white mb-2">
                Timeout Sessione
              </p>
              <select
                value={security.sessionTimeout}
                onChange={(e) => setSecurity({ ...security, sessionTimeout: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={15}>15 minuti</option>
                <option value={30}>30 minuti</option>
                <option value={60}>1 ora</option>
                <option value={120}>2 ore</option>
              </select>
            </div>
          </div>
        </SettingCard>

        {/* Cambia Password */}
        <SettingCard
          title="Password"
          description="Aggiorna la tua password"
          icon={Lock}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Password Attuale
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Nuova Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Conferma Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-blue-500 text-white py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Aggiorna Password</span>
            </motion.button>
          </div>
        </SettingCard>

        {/* Lingua e Regione */}
        <SettingCard
          title="Lingua e Regione"
          description="Personalizza lingua e formato"
          icon={Globe}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Lingua
              </label>
              <select className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="it">Italiano</option>
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="es">Español</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Valuta
              </label>
              <select className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="EUR">Euro (€)</option>
                <option value="USD">US Dollar ($)</option>
                <option value="GBP">British Pound (£)</option>
                <option value="CHF">Swiss Franc (CHF)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Fuso Orario
              </label>
              <select className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="Europe/Rome">Europa/Roma (GMT+1)</option>
                <option value="Europe/London">Europa/Londra (GMT+0)</option>
                <option value="America/New_York">America/New York (GMT-5)</option>
                <option value="Asia/Tokyo">Asia/Tokyo (GMT+9)</option>
              </select>
            </div>
          </div>
        </SettingCard>

        {/* Dispositivi */}
        <SettingCard
          title="Dispositivi Collegati"
          description="Gestisci i tuoi dispositivi"
          icon={Smartphone}
        >
          <div className="space-y-3">
            {[
              { name: 'iPhone 15 Pro', location: 'Milano, Italia', current: true },
              { name: 'MacBook Pro', location: 'Milano, Italia', current: false },
              { name: 'iPad Air', location: 'Roma, Italia', current: false },
            ].map((device, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {device.name}
                    {device.current && (
                      <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        Corrente
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{device.location}</p>
                </div>
                {!device.current && (
                  <button className="text-red-500 hover:text-red-700 text-sm font-medium">
                    Rimuovi
                  </button>
                )}
              </div>
            ))}
          </div>
        </SettingCard>
      </div>
    </div>
  );
};