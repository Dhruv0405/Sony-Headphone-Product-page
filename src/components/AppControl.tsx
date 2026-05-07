'use client';

import { FadeIn } from './FadeIn';

export default function AppControl() {
  return (
    <section className="section-padding" style={{ background: '#000', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <FadeIn direction="right">
            <h2 style={{ fontSize: '3rem' }}>Control everything from your palm.</h2>
            <p style={{ margin: '2rem 0', fontSize: '1.2rem' }}>
              Customize your sound environment, manage multi-point connections, and keep your WH-1000XM6 updated with the Headphones Connect app.
            </p>
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ padding: '12px 24px', border: '1px solid var(--border-glass)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <span style={{ fontSize: '1.5rem' }}>🍎</span>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Download on the</div>
                  <div style={{ fontWeight: '600' }}>App Store</div>
                </div>
              </div>
              <div style={{ padding: '12px 24px', border: '1px solid var(--border-glass)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <span style={{ fontSize: '1.5rem' }}>🤖</span>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Get it on</div>
                  <div style={{ fontWeight: '600' }}>Google Play</div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" className="relative">
            <div style={{ 
              background: 'radial-gradient(circle at center, var(--accent-blue) 0%, transparent 70%)',
              position: 'absolute',
              width: '100%',
              height: '100%',
              opacity: 0.2,
              filter: 'blur(60px)',
              zIndex: 0
            }} />
            <img 
              src="/Headphones_on_black_background_202605072003.jpeg" 
              alt="App Interface" 
              style={{ width: '100%', borderRadius: '40px', position: 'relative', zIndex: 1, border: '1px solid var(--border-glass)' }}
            />
          </FadeIn>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 968px) {
          .container > div {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            text-align: center;
          }
          .container > div > div {
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
}
