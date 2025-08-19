import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Camera, 
  Edit3, 
  Save, 
  X,
  Shield,
  Crown,
  Star,
  Upload,
  QrCode,
  Copy,
  Share2,
  Users
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const ProfilePage: React.FC = () => {
  const { userProfile } = useAuth();
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [showPhotoUpload, setShowPhotoUpload] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    full_name: userProfile?.full_name || '',
    email: userProfile?.email || '',
    phone: userProfile?.phone || '',
    date_of_birth: '',
    address: '',
  });

  // Load profile photo on component mount
  useEffect(() => {
    if (user?.id) {
      const savedPhoto = localStorage.getItem(`profile_photo_${user.id}`);
      if (savedPhoto) {
        setProfilePhoto(savedPhoto);
      }
    }
  }, [user?.id]);

  const handleSave = () => {
    // TODO: Implement profile update
    console.log('Saving profile:', formData);
    setIsEditing(false);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        alert('Formato file non supportato. Usa JPG, PNG o WebP.');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File troppo grande. Massimo 5MB.');
        return;
      }

      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        
        // Update user profile with new photo
        // For now, we'll store it locally - in production this would upload to Supabase Storage
        localStorage.setItem(`profile_photo_${user?.id}`, imageUrl);
        
        // Force re-render by updating a state
        setShowPhotoUpload(false);
        
        // Show success message
        alert('Foto profilo aggiornata con successo!');
        
        // Refresh the page to show the new photo
        window.location.reload();
      };
      
      reader.readAsDataURL(file);
    }
  };

  // Money sharing code and QR functionality
  const moneyShareCode = "demo@12";
  const shareLink = `https://goldenkey.app/send-money?code=${moneyShareCode}`;

  const copyShareCode = async () => {
    try {
      await navigator.clipboard.writeText(moneyShareCode);
      alert('Codice condivisione copiato negli appunti!');
    } catch (err) {
      console.error('Errore durante la copia:', err);
      alert('Errore durante la copia del codice');
    }
  };

  const shareMoneyLink = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Golden Key - Condividi Denaro',
          text: `Usa il mio codice ${moneyShareCode} per inviarmi denaro su Golden Key!`,
          url: shareLink
        });
      } else {
        await navigator.clipboard.writeText(shareLink);
        alert('Link di condivisione copiato negli appunti!');
      }
    } catch (err) {
      console.error('Errore durante la condivisione:', err);
      // Always try clipboard as fallback when share fails
      try {
        await navigator.clipboard.writeText(shareLink);
        alert('Link di condivisione copiato negli appunti!');
      } catch (clipboardErr) {
        console.error('Errore durante la copia:', clipboardErr);
        alert('Errore durante la condivisione del link');
      }
    }
  };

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
            Il Mio Profilo
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Gestisci le tue informazioni personali e preferenze
          </p>
        </div>
        
        <motion.button
          onClick={() => setIsEditing(!isEditing)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all ${
            isEditing
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
          <span>{isEditing ? 'Annulla' : 'Modifica'}</span>
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-1"
        >
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
            {/* Profile Photo */}
            <div className="text-center mb-6">
              <div className="relative inline-block">
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover shadow-xl border-4 border-white dark:border-slate-700"
                  />
                ) : user?.user_metadata?.avatar_url ? (
                  <img 
                    src={user.user_metadata.avatar_url} 
                    alt="Foto profilo" 
                    className="w-24 h-24 rounded-full object-cover shadow-xl border-4 border-white dark:border-slate-700" 
                  />
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-xl">
                    <span className="text-white font-bold text-2xl">
                      {userProfile?.full_name?.charAt(0) || 'U'}
                    </span>
                  </div>
                )}
                
                <motion.button
                  onClick={() => setShowPhotoUpload(true)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-colors"
                >
                  <Camera className="w-4 h-4" />
                </motion.button>
              </div>
              
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-4">
                {userProfile?.full_name || 'Nome Utente'}
              </h2>
              
              {/* Money Sharing Code */}
              <div className="mt-3 p-2 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 rounded-lg border border-green-200/50 dark:border-green-700/50">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <QrCode className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <span className="text-xs font-medium text-green-700 dark:text-green-300">
                    Condivisione Denaro
                  </span>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-green-800 dark:text-green-200 font-mono tracking-wide">
                    {moneyShareCode}
                  </p>
                </div>
                
                <div className="flex space-x-1 mt-2">
                  <motion.button
                    onClick={copyShareCode}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center space-x-1 bg-green-500 text-white py-1.5 px-2 rounded-md text-xs font-medium hover:bg-green-600 transition-colors"
                  >
                    <Copy className="w-3 h-3" />
                    <span className="hidden sm:inline">Copia</span>
                  </motion.button>
                  
                  <motion.button
                    onClick={() => setShowQRCode(true)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center space-x-1 bg-blue-500 text-white py-1.5 px-2 rounded-md text-xs font-medium hover:bg-blue-600 transition-colors"
                  >
                    <QrCode className="w-3 h-3" />
                    <span className="hidden sm:inline">QR</span>
                  </motion.button>
                  
                  <motion.button
                    onClick={shareMoneyLink}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center space-x-1 bg-purple-500 text-white py-1.5 px-2 rounded-md text-xs font-medium hover:bg-purple-600 transition-colors"
                  >
                    <Share2 className="w-3 h-3" />
                    <span className="hidden sm:inline">Share</span>
                  </motion.button>
                </div>
              </div>

              {/* Email Invite Button */}
              <div className="mt-2">
                <motion.a
                  href={`mailto:?subject=Invito%20su%20Golden%20Key&body=Entra%20nella%20piattaforma%20Golden%20Key%20e%20ricevi%20un%20bonus%20con%20questo%20codice:%20${encodeURIComponent(moneyShareCode)}%0A%0ALink%20di%20registrazione:%20https://goldenkey.app/register`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center space-x-1 w-full bg-blue-500 text-white py-1.5 px-2 rounded-md text-xs font-medium hover:bg-blue-600 transition-colors"
                >
                  <Mail className="w-3 h-3" />
                  <span>📧 Invita via Email</span>
                </motion.a>
              </div>
              
              {/* VIP Status */}
              {userProfile?.vip_tier === 'platinum' && (
                <div className="flex items-center justify-center space-x-2 mt-2">
                  <Crown className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
                    VIP Platinum
                  </span>
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">KYC Status</span>
                </div>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  Verificato
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">Membro dal</span>
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Gen 2024
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">Rating</span>
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  5.0 ⭐
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Profile Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2"
        >
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Informazioni Personali
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nome Completo */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Nome Completo
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    disabled={!isEditing}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    disabled={!isEditing}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  />
                </div>
              </div>

              {/* Telefono */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Telefono
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    disabled={!isEditing}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  />
                </div>
              </div>

              {/* Data di Nascita */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Data di Nascita
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="date"
                    value={formData.date_of_birth}
                    onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                    disabled={!isEditing}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  />
                </div>
              </div>

              {/* Indirizzo */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Indirizzo
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    disabled={!isEditing}
                    rows={3}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all resize-none"
                    placeholder="Via, Città, CAP, Paese"
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            {isEditing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex justify-end"
              >
                <motion.button
                  onClick={handleSave}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-600 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Salva Modifiche</span>
                </motion.button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      {/* QR Code Modal */}
      {showQRCode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 rounded-xl p-4 max-w-xs w-full"
          >
            <div className="text-center">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                QR Condivisione
              </h3>
              
              {/* QR Code Display */}
              <div className="bg-white p-4 rounded-lg mb-3 inline-block">
                <div className="w-32 h-32 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <QrCode className="w-16 h-16 text-green-600 mx-auto mb-1" />
                    <p className="text-xs font-mono text-green-800">{moneyShareCode}</p>
                  </div>
                </div>
              </div>
              
              <p className="text-slate-600 dark:text-slate-400 text-xs mb-3">
                Scansiona per inviare denaro
              </p>
              
              <div className="flex space-x-2">
                <motion.button
                  onClick={shareMoneyLink}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 bg-green-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors flex items-center justify-center space-x-1"
                >
                  <Share2 className="w-3 h-3" />
                  <span>Condividi</span>
                </motion.button>
                
                <motion.button
                  onClick={() => setShowQRCode(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 bg-slate-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-slate-600 transition-colors"
                >
                  Chiudi
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Photo Upload Modal */}
      {showPhotoUpload && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Carica Foto Profilo
            </h3>
            
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Trascina un'immagine qui o clicca per selezionare<br/>
                <span className="text-sm">Formati supportati: JPG, PNG, WebP (max 5MB)</span>
              </p>
              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handlePhotoUpload}
                className="hidden"
                id="photo-upload"
              />
              <label
                htmlFor="photo-upload"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-lg cursor-pointer hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 font-medium"
              >
                <Camera className="w-4 h-4" />
                <span>Seleziona Foto</span>
              </label>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowPhotoUpload(false)}
                className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
              >
                Annulla
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};