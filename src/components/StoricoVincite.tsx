// 📁 src/components/StoricoVincite.tsx
import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

type SaldoRecord = {
  id: string;
  created_at: string;
  vincita: number;
  tipo: string;
};

const StoricoVincite = ({ userId }: { userId: string }) => {
  const [records, setRecords] = useState<SaldoRecord[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('saldi')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Errore nel caricamento dello storico:', error.message);
      } else {
        setRecords(data || []);
      }
    };

    fetchData();
  }, [userId]);

  return (
    <div>
      <h2>📜 Storico Vincite</h2>
      <ul>
        {records.map((r) => (
          <li key={r.id}>
            {new Date(r.created_at).toLocaleString()} — {r.tipo}: {r.vincita}€
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StoricoVincite;