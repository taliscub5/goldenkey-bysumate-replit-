import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import PopupVincita from './PopupVincita';

const GiocoForziere = ({ userId }: { userId: string }) => {
  const [message, setMessage] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [importoVinto, setImportoVinto] = useState(0);

  const salvaStorico = async (vincita: number, tipo: string) => {
    const { error } = await supabase.from('saldi').insert([
      {
        user_id: userId,
        vincita,
        tipo,
      },
    ]);
    if (error) console.error('Errore salvataggio:', error.message);
  };

  const handlePlay = async () => {
    const vincita = Math.random() < 0.5 ? 10 : 0; // Esempio semplice
    const tipo = vincita > 0 ? 'vincita' : 'perdita';
    setMessage(`Hai ${vincita > 0 ? 'vinto' : 'perso'} ${vincita}€`);
    await salvaStorico(vincita, tipo);
    setImportoVinto(vincita);
    setShowPopup(true);
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Gioco del Forziere</h2>
      <button
        className="px-4 py-2 bg-gold text-white rounded"
        onClick={handlePlay}
      >
        Apri il forziere
      </button>
      {message && <p className="mt-4 text-lg">{message}</p>}
    </div>
    <PopupVincita
      amount={importoVinto}
      visible={showPopup}
      onClose={() => setShowPopup(false)}
    />
  );
};

export default GiocoForziere;