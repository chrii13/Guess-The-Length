'use client'

import { useState } from 'react'
import { formatLength } from '@/lib/game'

// Condivide il punteggio della partita: su telefono apre il menu di condivisione,
// altrimenti copia il messaggio negli appunti
export function CondividiPunteggio({ punteggio }: { punteggio: number }) {
  const [copiato, setCopiato] = useState(false)

  const condividi = async () => {
    const url = window.location.origin
    const testo = `A Guess the Length ho sbagliato di ${formatLength(punteggio)} cm in tutto. Riesci a fare meglio?`

    if (navigator.share) {
      try {
        await navigator.share({ title: 'Guess the Length', text: testo, url })
      } catch {
        // Condivisione annullata: non serve fare niente
      }
      return
    }

    try {
      await navigator.clipboard.writeText(`${testo} ${url}`)
      setCopiato(true)
      setTimeout(() => setCopiato(false), 2500)
    } catch {
      // Appunti non disponibili: il bottone resta com'è
    }
  }

  return (
    <button onClick={condividi} className="btn btn-linea" aria-live="polite">
      {copiato ? 'Copiato, incollalo dove vuoi' : 'Condividi il punteggio'}
    </button>
  )
}
