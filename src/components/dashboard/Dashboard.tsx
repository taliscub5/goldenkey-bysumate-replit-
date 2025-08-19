import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../../lib/supabase';

const Dashboard = () => {
  const { user } = useAuth();
  const [userInfo, setUserInfo] = useState<any>(null);

  useEffect(() => {
    const fetchUserInfo = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from('users')
        .select('full_name, user_type, kyc_status')
        .eq('email', user.email)
        .single();

      if (error) {
        console.error('Errore nel recupero dati utente:', error);
      } else {
        setUserInfo(data);
      }
    };

    fetchUserInfo();
  }, [user]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Benvenuto nella tua Dashboard</h1>

      {userInfo && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-3 rounded relative mb-4">
          👑 {userInfo.user_type === 'vip' ? 'Accesso VIP' : 'Utente Standard'} — Stato KYC: <strong>{userInfo.kyc_status || 'Non disponibile'}</strong>
        </div>
      )}

      {/* Altri componenti della dashboard */}
    </div>
  );
};

export default Dashboard;
