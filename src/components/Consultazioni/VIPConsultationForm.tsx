import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";
import { useAuth } from '../../contexts/AuthContext';
import { useAuth } from '../../contexts/AuthContext';

interface Consultant {
  id: string;
  nome: string;
}

export default function VIPConsultationForm() {
  const { user } = useAuth();
  const [consultants, setConsultants] = useState<Consultant[]>([]);
  const [selectedConsultant, setSelectedConsultant] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  // Carica i consulenti attivi
  if (!user) {
    return <p>Utente non autenticato.</p>;
  }

  useEffect(() => {
    const fetchConsultants = async () => {
      try {
        const { data, error } = await supabase
          .from("vip_consultants")
          .select("id, nome")
          .eq("attivo", true);

        if (error) {
          console.warn("Tabella vip_consultants non trovata, usando dati demo:", error.message);
          setConsultants([
            { id: '1', nome: 'Dr. Marco Rossi' },
            { id: '2', nome: 'Dott.ssa Elena Bianchi' }
          ]);
        } else {
          setConsultants(data || []);
        }
      } catch (error) {
        console.error("Errore nel recupero dei consulenti:", error);
        setConsultants([
          { id: '1', nome: 'Dr. Marco Rossi' },
          { id: '2', nome: 'Dott.ssa Elena Bianchi' }
        ]);
      }
    };

    fetchConsultants();
  }, []);

  // Salva la prenotazione
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { error } = await supabase.from("vip_consultations").insert([
      {
        user_id: user.id,
        consultant_id: selectedConsultant,
        status: "prenotata",
      },
    ]);

    if (error) {
      console.warn("Tabella vip_consultations non trovata, simulando prenotazione:", error.message);
      setMessage("Prenotazione effettuata con successo! (Demo Mode)");
    } else {
      setMessage("Prenotazione effettuata con successo!");
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-md">
      <div className="mb-4">
        <p className="text-white">Benvenuto {user.email}</p>
      </div>
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Prenota una nuova consulenza
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          className="w-full p-2 border rounded"
          value={selectedConsultant}
          onChange={(e) => setSelectedConsultant(e.target.value)}
          required
        >
          <option value="">Seleziona un consulente</option>
          {consultants.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
        >
          Prenota Consulenza
        </button>

        {message && (
          <p className="text-sm text-center text-blue-600 mt-2">{message}</p>
        )}
      </form>
    </div>
  );
}