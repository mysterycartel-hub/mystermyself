import Image from 'next/image'
import Link from 'next/link'
import { TCU_CHARACTERS } from '@/data/tcu-character-canon'

// Verified character sheets staged in public/characters/sheets/
const CHARACTER_SHEETS: Record<string, string> = {
  'trading-chef':   '/characters/sheets/trading-chef-sheet.png',
  'grandma-market': '/characters/sheets/grandma-market-sheet.png',
  'melissa-mayhem': '/characters/sheets/melissa-mayhem-sheet.png',
  'chef-goldie':    '/characters/sheets/chef-goldie-sheet.png',
}

export const metadata = {
  title: 'Characters | MysterMyself',
  description: 'Meet the 10 characters of the Trading Chef Universe. Ten characters. One trading kitchen.',
}

export default function CharactersPage() {
  return (
    <main style={{ background: '#060608', minHeight: '100vh', color: '#F5F0E8' }}>

      {/* Header */}
      <section style={{
        borderBottom: '1px solid rgba(201,168,76,0.1)',
        padding: '80px 24px 48px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 600, height: 300,
          background: '#C9A84C', opacity: 0.04,
          borderRadius: '50%', filter: 'blur(80px)',
          pointerEvents: 'none',
        }} />
        <div style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.25em', color: '#C9A84C', textTransform: 'uppercase', marginBottom: 16 }}>
          Trading Chef Universe
        </div>
        <h1 style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 'clamp(2.5rem,6vw,5rem)', letterSpacing: '0.04em', margin: '0 0 16px', color: '#F5F0E8' }}>
          Ten Characters.<br />
          <span style={{ color: '#C9A84C' }}>One Trading Kitchen.</span>
        </h1>
        <p style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(245,240,232,0.4)', textTransform: 'uppercase' }}>
          No Sweep. No Shift. No Trade.
        </p>
      </section>

      {/* Character grid */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 2 }}>
          {TCU_CHARACTERS.map((char) => {
            const sheetPath = CHARACTER_SHEETS[char.id]
            return (
              <div key={char.id} style={{ background: '#0A0A0C', border: '1px solid rgba(201,168,76,0.08)', overflow: 'hidden' }}>
                {/* Sheet image */}
                <div style={{ background: '#060608', aspectRatio: '3/4', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  {sheetPath ? (
                    <Image
                      src={sheetPath}
                      alt={`${char.name} character sheet`}
                      fill
                      sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                      style={{ objectFit: 'cover', objectPosition: 'top' }}
                      loading="lazy"
                    />
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                      <div style={{
                        width: 80, height: 80, borderRadius: '50%',
                        background: `${char.color}22`, border: `2px solid ${char.color}44`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem',
                      }}>
                        {char.emoji}
                      </div>
                      <div style={{ fontFamily: '"Space Mono",monospace', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'rgba(245,240,232,0.2)', textTransform: 'uppercase' }}>
                        Art incoming
                      </div>
                    </div>
                  )}
                </div>
                {/* Info */}
                <div style={{ padding: '20px 20px 24px' }}>
                  <div style={{ fontFamily: '"Space Mono",monospace', fontSize: '0.55rem', letterSpacing: '0.2em', color: char.color, textTransform: 'uppercase', marginBottom: 6 }}>
                    {char.role.split('·')[0].trim()}
                  </div>
                  <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '1.6rem', letterSpacing: '0.04em', color: '#F5F0E8', margin: '0 0 10px' }}>
                    {char.name}
                  </h2>
                  <p style={{ fontFamily: 'system-ui,sans-serif', fontSize: '0.8rem', color: 'rgba(245,240,232,0.5)', lineHeight: 1.6, margin: '0 0 14px' }}>
                    {char.marketLesson}
                  </p>
                  <p style={{ fontFamily: '"Space Mono",monospace', fontSize: '0.65rem', color: char.color, fontStyle: 'italic', margin: 0, lineHeight: 1.5 }}>
                    {char.shortQuote}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0A0A0C', borderTop: '1px solid rgba(201,168,76,0.1)', padding: '64px 24px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(1.8rem,4vw,3rem)', letterSpacing: '0.04em', color: '#F5F0E8', marginBottom: 16 }}>
          Ready to learn from them?
        </h2>
        <p style={{ fontFamily: 'system-ui,sans-serif', fontSize: '0.9rem', color: 'rgba(245,240,232,0.5)', marginBottom: 32 }}>
          Join The Opportunity List for weekly drops from the Coast.
        </p>
        <Link href="/opportunity-list" style={{ display: 'inline-block', background: '#C9A84C', color: '#060608', fontFamily: '"Bebas Neue",sans-serif', fontSize: '1rem', letterSpacing: '0.1em', padding: '14px 40px', textDecoration: 'none', borderRadius: 2 }}>
          JOIN THE OPPORTUNITY LIST
        </Link>
      </section>
    </main>
  )
}
