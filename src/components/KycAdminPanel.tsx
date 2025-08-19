import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function KycAdminPanel() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from('utenti')
        .select('*')
        .eq('kyc_status', 'in_revisione');
      if (error) {
        console.error(error);
      } else {
        setUsers(data);
      }
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const updateKycStatus = async (userId: string, status: string) => {
    const { error } = await supabase
      .from('utenti')
      .update({ kyc_status: status })
      .eq('user_id', userId);

    if (error) {
      alert('Errore nell\'aggiornamento dello stato KYC');
    } else {
      setUsers(users.filter((u) => u.user_id !== userId));
      alert(`Utente aggiornato: ${status}`);
    }
  };

  if (loading) return <p className="text-white">Caricamento utenti in revisione...</p>;

  return (
    <div className="max-w-4xl mx-auto text-white p-6">
      <h2 className="text-2xl font-bold mb-4">Pannello Admin - KYC</h2>
      {users.length === 0 ? (
        <p>Nessun utente con KYC in revisione.</p>
      ) : (
        <ul className="space-y-6">
          {users.map((user) => (
            <li key={user.id} className="p-4 border border-gray-700 rounded">
              <p><strong>Nome:</strong> {user.full_name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Tipo:</strong> {user.user_type}</p>
              <div className="flex gap-4 mt-2">
                <a
                  href={`https://your-project.supabase.co/storage/v1/object/public/kyc_documents/${user.user_id}/front.jpg`}
                  target="_blank" rel="noopener noreferrer"
                  className="underline text-blue-400"
                >Documento Fronte</a>
                <a
                  href={`https://your-project.supabase.co/storage/v1/object/public/kyc_documents/${user.user_id}/back.jpg`}
                  target="_blank" rel="noopener noreferrer"
                  className="underline text-blue-400"
                >Documento Retro</a>
                <a
                  href={`https://your-project.supabase.co/storage/v1/object/public/kyc_documents/${user.user_id}/selfie.jpg`}
                  target="_blank" rel="noopener noreferrer"
                  className="underline text-blue-400"
                >Selfie</a>
              </div>
              <div className="flex gap-4 mt-4">
                <button
                  onClick={() => updateKycStatus(user.user_id, 'accettato')}
                  className="bg-green-500 px-4 py-2 rounded"
                >Accetta</button>
                <button
                  onClick={() => updateKycStatus(user.user_id, 'rifiutato')}
                  className="bg-red-500 px-4 py-2 rounded"
                >Rifiuta</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}