// src/components/VipAccess.tsx
import React, { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

interface Props {
  userId: string
}

const VipAccess: React.FC<Props> = ({ userId }) => {
  const [hasAccess, setHasAccess] = useState<boolean | null>(null)

  useEffect(() => {
    const checkVipAccess = async () => {
      const { data, error } = await supabase
        .from('vip_access_log')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle()

      if (error) {
        console.error('Errore durante il controllo VIP:', error.message)
        setHasAccess(false)
      } else {
        setHasAccess(!!data)
      }
    }

    if (userId) {
      checkVipAccess()
    }
  }, [userId])

  if (hasAccess === null) return <p>Verifica accesso VIP in corso...</p>

  if (!hasAccess) {
    return <p>🔒 Accesso riservato. Diventa un membro VIP per sbloccare i contenuti.</p>
  }

  return (
    <div>
      <h2>🎖️ Benvenuto nella Zona VIP</h2>
      <p>Hai accesso a premi esclusivi, bonus e giochi speciali!</p>
      {/* Inserisci qui i contenuti speciali come giochi, NFT, premi */}
    </div>
  )
}

export default VipAccess