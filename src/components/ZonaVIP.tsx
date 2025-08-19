// Percorso: src/components/ZonaVIP.tsx

'use client';
import { useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';

export default function ZonaVIP() {
  const navigate = useNavigate();

  useEffect(() => {
    const registraAccesso = async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        navigate('/login');
        return;
      }

      const { error } = await supabase.from('registro_accesso_vip').insert({
        user_id: user.id,
      });

      if (error) {
        console.error('Errore durante il tracciamento VIP:', error.message);
      }
    };

    registraAccesso();
  }, []);

  return (
    <div className="p-4 text-center">
      <h1 className="text-2xl font-bold">Benvenuto nella Zona VIP</h1>
      <p className="mt-2 text-gray-600">Il tuo accesso è stato registrato.</p>
    </div>
  );
}
