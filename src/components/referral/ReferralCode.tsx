import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function ReferralCode() {
  const [referralCode, setReferralCode] = useState("");

  useEffect(() => {
    const fetchReferral = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("users")
        .select("referral_code")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error("Errore nel recupero del referral code:", error);
      } else {
        setReferralCode(data.referral_code);
      }
    };

    fetchReferral();
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralCode);
    alert("Codice copiato negli appunti!");
  };

  return (
    <div className="p-4 rounded-2xl shadow bg-white text-black">
      <h2 className="text-xl font-bold mb-2">🎁 Il tuo Codice Invito</h2>
      <div className="flex items-center justify-between bg-gray-100 p-2 rounded">
        <span className="font-mono">{referralCode}</span>
        <button
          onClick={copyToClipboard}
          className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
        >
          Copia
        </button>
      </div>
      <p className="text-sm mt-2 text-gray-500">
        Invita un amico con questo codice e ricevi premi in Bitcoin, Amazon, o bonus VIP!
      </p>
    </div>
  );
}