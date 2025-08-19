import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  Phone, 
  UserPlus, 
  Shield,
  Crown,
  CheckCircle,
  Upload,
  Camera
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Logo } from './Logo';
import { supabase } from '../../lib/supabase';

export default function RegisterForm() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  
  // Form state
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [userType, setUserType] = useState('private');
  const [referralCode, setReferralCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // KYC Documents
  const [frontDoc, setFrontDoc] = useState<File | null>(null);
  const [backDoc, setBackDoc] = useState<File | null>(null);
  const [selfieDoc, setSelfieDoc] = useState<File | null>(null);

  const nextStep = () => {
    setError(null);
    setStep(step + 1);
  };
  
  const prevStep = () => {
    setError(null);
    setStep(step - 1);
  };

  const validateStep1 = () => {
    if (!fullName.trim()) {
      setError('Il nome completo è obbligatorio');
      return false;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Inserisci un indirizzo email valido');
      return false;
    }
    if (password.length < 8) {
      setError('La password deve essere di almeno 8 caratteri');
      return false;
    }
    if (password !== confirmPassword) {
      setError('Le password non coincidono');
      return false;
    }
    return true;
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      nextStep();
    }
  };

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await signUp(email, password, fullName, phone, referralCode);
      
      if (error) {
        setError(error.message);
        return;
      }

      if (data?.user) {
        // Genera codice condivisione (es: "mario@email.com" => "mario@12")
        const base = email.split('@')[0];
        const codiceCondivisione = `${base}@12`;

        // Save additional user data
        await supabase.from('users').upsert({
          id: data.user.id,
          email: email.toLowerCase(),
          full_name: fullName,
          phone: phone,
          user_type: userType,
          kyc_status: 'in_revisione',
          codice_condivisione: codiceCondivisione,
        });

        nextStep(); // Go to KYC upload step
      }
    } catch (err: any) {
      setError(err.message || 'Errore durante la registrazione');
    } finally {
      setLoading(false);
    }
  };

  const handleKYCUpload = async () => {
    if (!frontDoc || !backDoc || !selfieDoc) {
      setError('Tutti i documenti sono obbligatori per completare la verifica');
      return;
    }

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setError('Utente non trovato');
        return;
      }

      // Upload documents
      const uploads = [
        { file: frontDoc, name: 'front' },
        { file: backDoc, name: 'back' },
        { file: selfieDoc, name: 'selfie' }
      ];

      for (const { file, name } of uploads) {
        const { error } = await supabase.storage
          .from('kyc_documents')
          .upload(`${user.id}/${name}.jpg`, file, { upsert: true });

        if (error) {
          setError(`Errore nel caricamento del documento: ${name}`);
          return;
        }
      }

      // Update KYC status
      await supabase
        .from('users')
        .update({ kyc_status: 'in_review' })
        .eq('id', user.id);

      nextStep(); // Go to success step
    } catch (err: any) {
      setError(err.message || 'Errore durante il caricamento dei documenti');
    } finally {
      setLoading(false);
    }
  };

  const FileUploadBox: React.FC<{
    file: File | null;
    onFileSelect: (file: File) => void;
    label: string;
    icon: React.ReactNode;
  }> = ({ file, onFileSelect, label, icon }) => (
    <div className="relative">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => e.target.files?.[0] && onFileSelect(e.target.files[0])}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />
      <div className={`border-2 border-dashed rounded-xl p-6 text-center transition-all duration-200 ${
        file 
          ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
          : 'border-slate-300 dark:border-slate-600 hover:border-gold-accent/50 bg-slate-50 dark:bg-slate-800/50'
      }`}>
        <div className="flex flex-col items-center space-y-3">
          <div className={`p-3 rounded-lg ${
            file ? 'bg-green-500/20 text-green-600' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
          }`}>
            {file ? <CheckCircle className="w-6 h-6" /> : icon}
          </div>
          <div>
            <p className={`font-medium ${
              file ? 'text-green-700 dark:text-green-400' : 'text-slate-700 dark:text-slate-300'
            }`}>
              {file ? file.name : label}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {file ? 'File caricato' : 'Clicca per selezionare'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4 transition-colors duration-300">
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
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-2xl"
      >
        {/* Registration Card */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-2xl shadow-xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <Logo size="lg" animated={true} />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-slate-600 dark:text-slate-400 mt-4"
            >
              Unisciti alla piattaforma di servizi premium Golden Key Investment
            </motion.p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((stepNumber) => (
                <React.Fragment key={stepNumber}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                    step >= stepNumber
                      ? 'bg-gradient-to-r from-gold-accent to-yellow-600 text-navy-primary shadow-glow'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                  }`}>
                    {step > stepNumber ? <CheckCircle className="w-5 h-5" /> : stepNumber}
                  </div>
                  {stepNumber < 4 && (
                    <div className={`w-8 h-1 rounded-full transition-all duration-300 ${
                      step > stepNumber ? 'bg-gold-accent' : 'bg-slate-200 dark:bg-slate-700'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl"
            >
              <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
            </motion.div>
          )}

          {/* Step 1: Account Information */}
          {step === 1 && (
            <motion.form
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handleStep1Submit}
              className="space-y-6"
            >
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Informazioni Account
                </h2>
                <p className="text-slate-600 dark:text-slate-400">
                  Crea il tuo account Golden Key premium
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Nome Completo
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-gold-accent/50 focus:border-gold-accent/50 transition-all duration-300 text-slate-900 dark:text-white"
                      placeholder="Mario Rossi"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Telefono
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-gold-accent/50 focus:border-gold-accent/50 transition-all duration-300 text-slate-900 dark:text-white"
                      placeholder="+39 312 345 6789"
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-gold-accent/50 focus:border-gold-accent/50 transition-all duration-300 text-slate-900 dark:text-white"
                    placeholder="mario@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-gold-accent/50 focus:border-gold-accent/50 transition-all duration-300 text-slate-900 dark:text-white"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-gold-accent transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Conferma Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-gold-accent/50 focus:border-gold-accent/50 transition-all duration-300 text-slate-900 dark:text-white"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-gold-accent transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-gold-accent to-yellow-600 text-navy-primary py-3 rounded-xl font-bold text-lg shadow-glow hover:shadow-glow-lg transition-all duration-300"
              >
                Continua
              </motion.button>
            </motion.form>
          )}

          {/* Step 2: Account Type */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Tipo di Account
                </h2>
                <p className="text-slate-600 dark:text-slate-400">
                  Scegli il piano più adatto alle tue esigenze
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    type: 'private',
                    title: 'Private',
                    description: 'Per uso personale',
                    features: ['Wallet base', 'Carte standard', 'Supporto email'],
                    icon: <User className="w-8 h-8" />,
                    gradient: 'from-blue-500 to-indigo-600'
                  },
                  {
                    type: 'business',
                    title: 'Business',
                    description: 'Per aziende',
                    features: ['Wallet business', 'Carte premium', 'Supporto prioritario'],
                    icon: <Shield className="w-8 h-8" />,
                    gradient: 'from-green-500 to-emerald-600'
                  },
                  {
                    type: 'vip',
                    title: 'VIP',
                    description: 'Servizi esclusivi',
                    features: ['Wallet illimitato', 'Carte platinum', 'Consulenza 24/7'],
                    icon: <Crown className="w-8 h-8" />,
                    gradient: 'from-amber-500 to-yellow-600'
                  }
                ].map((plan) => (
                  <motion.div
                    key={plan.type}
                    onClick={() => setUserType(plan.type)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`cursor-pointer rounded-xl p-6 border-2 transition-all duration-300 ${
                      userType === plan.type
                        ? 'border-gold-accent bg-gold-accent/10 shadow-glow'
                        : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500'
                    }`}
                  >
                    <div className={`bg-gradient-to-r ${plan.gradient} rounded-lg p-3 w-fit mb-4`}>
                      <div className="text-white">
                        {plan.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {plan.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {plan.description}
                    </p>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              {/* Referral Code */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Codice Referral (opzionale)
                </label>
                <input
                  type="text"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-gold-accent/50 focus:border-gold-accent/50 transition-all duration-300 text-slate-900 dark:text-white"
                  placeholder="Inserisci codice referral"
                />
              </div>

              <div className="flex space-x-4">
                <motion.button
                  type="button"
                  onClick={prevStep}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 py-3 rounded-xl font-medium hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                >
                  Indietro
                </motion.button>
                <motion.button
                  type="button"
                  onClick={handleRegistration}
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-gradient-to-r from-gold-accent to-yellow-600 text-navy-primary py-3 rounded-xl font-bold shadow-glow hover:shadow-glow-lg transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? 'Registrazione...' : 'Crea Account'}
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 3: KYC Upload */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Verifica Identità
                </h2>
                <p className="text-slate-600 dark:text-slate-400">
                  Carica i tuoi documenti per completare la verifica KYC
                </p>
              </div>

              <div className="space-y-6">
                <FileUploadBox
                  file={frontDoc}
                  onFileSelect={setFrontDoc}
                  label="Fronte Documento"
                  icon={<Upload className="w-6 h-6" />}
                />

                <FileUploadBox
                  file={backDoc}
                  onFileSelect={setBackDoc}
                  label="Retro Documento"
                  icon={<Upload className="w-6 h-6" />}
                />

                <FileUploadBox
                  file={selfieDoc}
                  onFileSelect={setSelfieDoc}
                  label="Selfie con Documento"
                  icon={<Camera className="w-6 h-6" />}
                />
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium text-blue-700 dark:text-blue-300">
                    Sicurezza e Privacy
                  </span>
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  I tuoi documenti sono protetti con crittografia avanzata e utilizzati solo per la verifica dell'identità secondo le normative europee.
                </p>
              </div>

              <div className="flex space-x-4">
                <motion.button
                  type="button"
                  onClick={prevStep}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 py-3 rounded-xl font-medium hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                >
                  Indietro
                </motion.button>
                <motion.button
                  type="button"
                  onClick={handleKYCUpload}
                  disabled={loading || !frontDoc || !backDoc || !selfieDoc}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-gradient-to-r from-gold-accent to-yellow-600 text-navy-primary py-3 rounded-xl font-bold shadow-glow hover:shadow-glow-lg transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? 'Caricamento...' : 'Carica Documenti'}
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto"
              >
                <CheckCircle className="w-10 h-10 text-white" />
              </motion.div>

              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                  Registrazione Completata!
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-lg mb-6">
                  Il tuo account Golden Key è stato creato con successo
                </p>
              </div>

              <div className="bg-gradient-to-r from-gold-accent/10 to-yellow-600/10 border border-gold-accent/30 rounded-xl p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Prossimi Passi
                </h3>
                <div className="space-y-3 text-left">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-slate-700 dark:text-slate-300">Account creato</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">2</span>
                    </div>
                    <span className="text-slate-700 dark:text-slate-300">Documenti in revisione (24-48h)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-slate-300 dark:bg-slate-600 rounded-full flex items-center justify-center">
                      <span className="text-slate-600 dark:text-slate-400 text-xs font-bold">3</span>
                    </div>
                    <span className="text-slate-500 dark:text-slate-400">Attivazione servizi premium</span>
                  </div>
                </div>
              </div>

              <motion.button
                onClick={() => navigate('/')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-gold-accent to-yellow-600 text-navy-primary py-3 rounded-xl font-bold text-lg shadow-glow hover:shadow-glow-lg transition-all duration-300"
              >
                Accedi al Dashboard
              </motion.button>
            </motion.div>
          )}

          {/* Login Link */}
          {step < 4 && (
            <div className="mt-8 text-center">
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Hai già un account?{' '}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="text-gold-accent hover:text-yellow-600 font-medium transition-colors"
                  onClick={() => navigate('/')}
                >
                  Accedi qui
                </motion.button>
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}