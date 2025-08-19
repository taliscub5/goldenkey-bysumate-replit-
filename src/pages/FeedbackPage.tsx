import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageCircle, Send, ThumbsUp, Heart } from 'lucide-react';

export const FeedbackPage: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [category, setCategory] = useState('');

  const feedbackCategories = [
    { value: 'app', label: 'App e Interfaccia', icon: '📱' },
    { value: 'support', label: 'Supporto Clienti', icon: '🎧' },
    { value: 'features', label: 'Funzionalità', icon: '⚡' },
    { value: 'payments', label: 'Pagamenti', icon: '💳' },
    { value: 'security', label: 'Sicurezza', icon: '🔒' },
    { value: 'other', label: 'Altro', icon: '💬' }
  ];

  const testimonials = [
    {
      name: 'Marco R.',
      rating: 5,
      text: 'Servizio eccellente! Il supporto VIP è fantastico.',
      date: '15 Gen 2025'
    },
    {
      name: 'Elena B.',
      rating: 5,
      text: 'App intuitiva e pagamenti velocissimi. Consigliata!',
      date: '12 Gen 2025'
    },
    {
      name: 'Alessandro V.',
      rating: 4,
      text: 'Ottima piattaforma per investimenti. Molto professionale.',
      date: '10 Gen 2025'
    }
  ];

  const handleSubmit = () => {
    console.log('Feedback submitted:', { rating, feedback, category });
    // Reset form
    setRating(0);
    setFeedback('');
    setCategory('');
    alert('Grazie per il tuo feedback!');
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
          <Heart className="w-10 h-10 text-red-500" />
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Feedback Clienti
          </h1>
        </div>
        <p className="text-slate-600 dark:text-slate-400">
          La tua opinione è importante per migliorare i nostri servizi
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Feedback Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Lascia il tuo Feedback
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Valutazione
              </label>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= rating
                          ? 'text-yellow-500 fill-current'
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Categoria
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Seleziona categoria</option>
                {feedbackCategories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.icon} {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Il tuo Feedback
              </label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={4}
                placeholder="Condividi la tua esperienza con Golden Key..."
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            <motion.button
              onClick={handleSubmit}
              disabled={!rating || !feedback || !category}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Invia Feedback</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Cosa dicono i nostri clienti
          </h2>

          <div className="space-y-4">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-slate-900 dark:text-white">
                    {testimonial.name}
                  </span>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                  "{testimonial.text}"
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-500">
                  {testimonial.date}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <div className="flex items-center justify-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <ThumbsUp className="w-4 h-4 text-green-500" />
                <span className="text-slate-600 dark:text-slate-400">98% Soddisfazione</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="text-slate-600 dark:text-slate-400">4.9/5 Rating</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};