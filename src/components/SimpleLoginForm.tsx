import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function SimpleLoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) return setMessage(error.message)
    setMessage('Accesso riuscito!')
    window.location.href = '/dashboard' // oppure la tua home protetta
  }

  return (
    <div>
      <h2>Accedi</h2>
      <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Accedi</button>
      <p>{message}</p>
    </div>
  )
}