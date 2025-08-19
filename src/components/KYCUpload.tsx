// src/components/KYCUpload.tsx
import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../contexts/AuthContext";

export default function KYCUpload() {
  const { user } = useAuth();
  const [front, setFront] = useState<File | null>(null);
  const [back, setBack] = useState<File | null>(null);
  const [selfie, setSelfie] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!user) return;
    if (!front || !back || !selfie) {
      setMessage("Tutti i file sono obbligatori.");
      return;
    }

    setLoading(true);
    const files = [
      { file: front, name: "front" },
      { file: back, name: "back" },
      { file: selfie, name: "selfie" },
    ];

    for (const { file, name } of files) {
      const { error } = await supabase.storage
        .from("kyc_documents")
        .upload(`${user.id}/${name}.jpg`, file, {
          upsert: true,
        });

      if (error) {
        setMessage(`Errore nel caricamento ${name}`);
        setLoading(false);
        return;
      }
    }

    const { error: updateError } = await supabase
      .from("users")
      .update({ kyc_status: "in_revisione" })
      .eq("id", user.id);

    if (updateError) {
      setMessage("Errore aggiornamento stato KYC.");
    } else {
      setMessage("✅ Documenti caricati. KYC in revisione.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-xl mt-6">
      <h2 className="text-lg font-semibold mb-2">📑 Verifica la tua identità</h2>

      <div className="space-y-2">
        <input type="file" accept="image/*" onChange={(e) => setFront(e.target.files?.[0] || null)} />
        <label>Fronte documento</label>

        <input type="file" accept="image/*" onChange={(e) => setBack(e.target.files?.[0] || null)} />
        <label>Retro documento</label>

        <input type="file" accept="image/*" onChange={(e) => setSelfie(e.target.files?.[0] || null)} />
        <label>Selfie con documento</label>

        <button
          onClick={handleUpload}
          disabled={loading}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md mt-2"
        >
          {loading ? "Caricamento..." : "Invia documenti"}
        </button>

        {message && <p className="mt-2 text-sm">{message}</p>}
      </div>
    </div>
  );
}