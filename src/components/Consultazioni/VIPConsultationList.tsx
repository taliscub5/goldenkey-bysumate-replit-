import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

interface Consultation {
  id: string;
  created_at: string;
  status: string;
  consultant_name: string;
}

export default function VIPConsultationList() {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchConsultations();
  }, []);

  const fetchConsultations = async () => {
    try {
      setLoading(true);
      const {
        data: {
          user
        }
      } = await supabase.auth.getUser();

      if (!user) {
        setError("Utente non autenticato.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("vip_consultations")
        .select("id, created_at, status, consultant_name")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.warn("Tabella vip_consultations non trovata:", error.message);
        setConsultations([]);
        return;
      }

      setConsultations(data || []);
    } catch (err: any) {
      console.warn("Errore durante il caricamento consulenze:", err.message);
      setConsultations([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 mt-4 shadow">
      <h2 className="text-xl font-semibold mb-2">🗂️ Tutte le Consulenze</h2>

      {loading && <p>Caricamento in corso...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && consultations.length === 0 && <p>Nessuna consulenza trovata.</p>}

      <ul className="divide-y divide-gray-200">
        {consultations.map((c) => (
          <li key={c.id} className="py-2">
            <p><strong>📅 Data:</strong> {new Date(c.created_at).toLocaleString()}</p>
            <p><strong>👤 Consulente:</strong> {c.consultant_name}</p>
            <p><strong>📌 Stato:</strong> {c.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}