// src/components/AdminDashboard.tsx

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminDashboard() {
  const [kycCount, setKycCount] = useState(0);

  useEffect(() => {
    async function fetchKycPending() {
      const { count, error } = await supabase
        .from('utenti')
        .select('*', { count: 'exact', head: true })
        .eq('kyc_status', 'in_revisione');

      if (error) {
        console.error('Errore conteggio KYC:', error);
      } else {
        setKycCount(count || 0);
      }
    }

    fetchKycPending();
  }, []);

  return (
    <div className="p-4 text-white">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <div className="flex items-center gap-2">
        <span className="text-lg">Richieste KYC in revisione:</span>
        <span className="bg-gray-700 px-2 py-1 rounded text-sm">{kycCount}</span>
      </div>

      {/* Altri contenuti admin qui... */}
    </div>
  );
}