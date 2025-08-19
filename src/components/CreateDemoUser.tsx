import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function CreateDemoUser() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const createUser = async () => {
    setLoading(true)
    setMessage('')

    const { data, error } = await supabase.auth.signUp({
      email: 'demo@goldenkey.com',
      password: 'demo123'
    })

    if (error) {
      setMessage('❌ Errore: ' + error.message)
    } else {
      setMessage('✅ Utente demo creato con successo!')
    }

    setLoading(false)
  }

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Crea utente demo</h2>
      <button
        onClick={createUser}
        disabled={loading}
        style={{
          padding: '10px 20px',
          backgroundColor: '#000',
          color: '#fff',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        {loading ? 'Creazione in corso...' : 'Crea Utente Demo'}
      </button>
      <p style={{ marginTop: '10px', color: 'red' }}>{message}</p>
    </div>
  )
}