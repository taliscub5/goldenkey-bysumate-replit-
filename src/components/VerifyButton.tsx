import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function VerifyButton({ userId }: { userId: string }) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleVerify = async () => {
    setLoading(true)
    setSuccess(false)
    setError(null)

    const { error } = await supabase
      .from('users')
      .update({ verified_at: new Date().toISOString() })
      .eq('id', userId)

    if (error) {
      setError(error.message)
    } else {
      setSuccess(true)
    }

    setLoading(false)
  }

  return (
    <div className="p-4 border rounded-xl w-fit">
      <button
        onClick={handleVerify}
        disabled={loading}
        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
      >
        {loading ? 'Verifica in corso...' : 'Verifica Utente'}
      </button>

      {success && <p className="text-green-500 mt-2">✅ Utente verificato!</p>}
      {error && <p className="text-red-500 mt-2">Errore: {error}</p>}
    </div>
  )
}