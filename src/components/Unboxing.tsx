'use client';

import { FadeIn } from './FadeIn';

const items = [
  {
    title: "Collapsible Carrying Case",
    description: "Custom-molded interior with dedicated room for cables and plug adapter.",
    icon: "👜"
  },
  {
    title: "USB-C Cable",
    description: "High-speed charging cable for power on the go.",
    icon: "🔌"
  },
  {
    title: "Headphone Cable",
    description: "A 1.2m OFC strand with gold-plated stereo mini-plug.",
    icon: "🎧"
  },
  {
    title: "Plug Adapter",
    description: "Standard in-flight adapter for high-altitude audio.",
    icon: "✈️"
  },
  {
    title: "Manuals",
    description: "Reference guide and warranty information.",
    icon: "📄"
  }
];

export default function Unboxing() {
  return (
    <section className="section-padding" style={{ background: 'var(--bg-tertiary)' }}>
      <div className="container">
        <FadeIn>
          <h2 className="section-title">Unboxing Experience</h2>
        </FadeIn>

        <div className="feature-grid">
          {items.map((item, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="feature-card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>{item.title}</h3>
                <p style={{ fontSize: '1rem' }}>{item.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
