import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, Shield, Crown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Logo } from './Logo';
import VipDemoButton from './VipDemoButton';
import { supabase } from '../../lib/supabase';

export default function LoginForm() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCrown, setShowCrown] = useState(true);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await signIn(email, password);
      
      if (error) {
        setError(error.message);
      } else {
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Errore durante l\'accesso');
    } finally {
      setLoading(false);
    }
  };

  // Crown animation effect
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowCrown(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-light-base via-blue-50 to-indigo-50 dark:from-dark-base dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4 transition-colors duration-300">
      {/* Crown Animation */}
      {showCrown && (
        <motion.div
          initial={{ y: -200, scale: 0.3, opacity: 0, rotate: -45 }}
          animate={{ 
            y: [100, 50, 0, -20, 0],
            scale: [0.5, 1, 1.5, 2, 1.8],
            opacity: [0, 0.8, 1, 1, 0],
            rotate: [-45, 0, 15, -15, 0]
          }}
          transition={{ 
            duration: 3,
            ease: "easeInOut",
            times: [0, 0.2, 0.5, 0.8, 1]
          }}
          className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
        >
          <div className="relative">
            <motion.div
              animate={{ 
                rotateY: [0, 20, -20, 0],
                rotateZ: [0, 10, -10, 0],
                scale: [1, 1.1, 0.9, 1]
              }}
              transition={{ 
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Crown className="w-20 h-20 text-gold-accent drop-shadow-2xl" />
            </motion.div>
            <motion.div
              className="absolute inset-0 bg-gold-accent/30 rounded-full blur-xl"
              animate={{ 
                scale: [1, 2, 1.5, 1],
                opacity: [0.4, 0.8, 0.6, 0.4]
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </motion.div>
      )}

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gold-accent/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-navy-secondary/20 rounded-full blur-2xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showCrown ? 0 : 1, y: showCrown ? 20 : 0 }}
        transition={{ duration: 0.6, delay: showCrown ? 3 : 0 }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Login Card */}
        <div className="bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-glass border border-light-border dark:border-dark-border rounded-xl shadow-glass p-6">
          {/* Logo */}
          <div className="text-center mb-6">
            <Logo size="md" animated={true} />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-light-text-secondary dark:text-dark-text-secondary mt-3 text-sm"
            >
              Accedi alla tua piattaforma di servizi premium
            </motion.p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
            >
              <p className="text-red-600 dark:text-red-400 text-xs">{error}</p>
            </motion.div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-medium text-light-text dark:text-dark-text mb-1">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-light-text-secondary dark:text-dark-text-secondary w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-lg focus:ring-2 focus:ring-gold-accent/50 focus:border-gold-accent/50 transition-all duration-300 text-light-text dark:text-dark-text text-sm"
                  placeholder="inserisci@email.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-medium text-light-text dark:text-dark-text mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-light-text-secondary dark:text-dark-text-secondary w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-lg focus:ring-2 focus:ring-gold-accent/50 focus:border-gold-accent/50 transition-all duration-300 text-light-text dark:text-dark-text text-sm"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-light-text-secondary dark:text-dark-text-secondary hover:text-gold-accent transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-gold-accent to-yellow-600 text-navy-primary py-2.5 rounded-lg font-bold text-base shadow-glow hover:shadow-glow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-navy-primary border-t-transparent rounded-full animate-spin"></div>
                  <span>Accesso in corso...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <LogIn className="w-5 h-5" />
                  <span>Accedi</span>
                </div>
              )}
            </motion.button>
          </form>

          {/* Registration Link */}
          <div className="mt-4 text-center">
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-xs">
              Non hai ancora un account?{' '}
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="text-gold-accent hover:text-yellow-600 font-medium transition-colors"
                onClick={() => navigate('/register')}
              >
                Registrati ora
              </motion.button>
            </p>
          </div>

          {/* Demo Access */}
          <div className="mt-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-light-border dark:border-dark-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-light-surface dark:bg-dark-surface text-light-text-secondary dark:text-dark-text-secondary text-xs">
                  oppure
                </span>
              </div>
            </div>
            
            <div className="mt-4">
              <VipDemoButton />
            </div>
          </div>

          {/* Security Features Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border border-blue-200/50 dark:border-blue-700/50"
          >
            <h3 className="text-xs font-medium text-light-text dark:text-dark-text mb-2 flex items-center">
              <Shield className="w-4 h-4 mr-2 text-blue-500" />
              🔒 Sicurezza Avanzata
            </h3>
            <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span><strong>KYC Verification:</strong> Verifica identità automatica</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span><strong>Face ID & Touch ID:</strong> Accesso biometrico sicuro</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span><strong>2FA:</strong> Autenticazione a due fattori</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                <span><strong>Password Manager:</strong> Salvataggio sicuro credenziali</span>
              </div>
            </div>
          </motion.div>

          {/* Demo Credentials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-3 p-3 bg-light-glass dark:bg-dark-glass rounded-lg border border-light-border dark:border-dark-border"
          >
            <h3 className="text-xs font-medium text-light-text dark:text-dark-text mb-1">
              🧪 Credenziali Demo
            </h3>
            <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary space-y-1">
              <p><strong>Email:</strong> demo@goldenkey.com</p>
              <p><strong>Password:</strong> demo123</p>
              <p className="text-gold-accent">Accesso VIP completo con dati di esempio</p>
            </div>
          </motion.div>

          {/* Footer */}
          <div className="mt-4 text-center">
            <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
              © 2025 Golden Key Investment. Tutti i diritti riservati.
              Accedi alla tua piattaforma di servizi premium Golden Key Investment
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}