import { ImageResponse } from 'next/og'

// Anteprima mostrata quando il link del sito viene condiviso (WhatsApp, Telegram, social)
export const alt = 'Guess the Length: misura a occhio, vince chi sbaglia meno'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
// Generata a richiesta: in fase di build next/og non funziona su Windows
export const runtime = 'edge'

const CARTA = 'rgb(36,33,29)'
const NASTRO = 'rgb(255,196,0)'
const PECE = 'rgb(20,18,15)'
const INCHIOSTRO = 'rgb(241,241,236)'
const GRAFITE = 'rgb(190,186,178)'

// Il carattere dei titoli del sito; se non si riesce a scaricarlo si usa quello predefinito
async function carattereAnton(): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch('https://fonts.googleapis.com/css2?family=Anton')).text()
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
    return url ? await (await fetch(url)).arrayBuffer() : null
  } catch {
    return null
  }
}

// Striscia gialla e nera come quella sotto la barra del sito
function Strisce() {
  return (
    <svg width="1200" height="28" viewBox="0 0 1200 28">
      <rect width="1200" height="28" fill={PECE} />
      {Array.from({ length: 52 }, (_, i) => (
        <polygon key={i} points={`${i * 24 - 28},28 ${i * 24 - 16},28 ${i * 24 + 12},0 ${i * 24},0`} fill={NASTRO} />
      ))}
    </svg>
  )
}

export default async function Image() {
  const anton = await carattereAnton()
  const titoli = anton ? 'Anton' : 'sans-serif'

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: CARTA }}>
        <Strisce />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 80px' }}>
          <div style={{ fontFamily: titoli, fontSize: 36, color: NASTRO, letterSpacing: 2 }}>GUESS THE LENGTH</div>
          <div style={{ fontFamily: titoli, fontSize: 150, lineHeight: 1, color: INCHIOSTRO, marginTop: 12 }}>MISURA A OCCHIO.</div>
          {/* Il metro: nastro giallo con le tacche e il gancio */}
          <div style={{ display: 'flex', alignItems: 'center', marginTop: 40 }}>
            <svg width="760" height="64" viewBox="0 0 760 64">
              <rect x="0" y="10" width="740" height="44" fill={NASTRO} stroke={PECE} strokeWidth="3" />
              {Array.from({ length: 56 }, (_, i) => (
                <rect key={i} x={13 * (i + 1)} y="10" width={i % 7 === 6 ? 3 : 2} height={i % 7 === 6 ? 30 : 16} fill={PECE} />
              ))}
              <rect x="732" y="0" width="22" height="64" rx="4" fill="rgb(160,160,155)" stroke={PECE} strokeWidth="3" />
            </svg>
          </div>
          <div style={{ fontSize: 40, color: GRAFITE, marginTop: 40 }}>Allunga il metro a occhio. Vince chi sbaglia meno.</div>
        </div>
        <Strisce />
      </div>
    ),
    { ...size, fonts: anton ? [{ name: 'Anton', data: anton, weight: 400, style: 'normal' }] : undefined },
  )
}
