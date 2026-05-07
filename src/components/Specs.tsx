'use client';

import { FadeIn } from './FadeIn';

const specs = [
  { category: "Audio", feature: "Driver Unit", detail: "30mm carbon fiber dome" },
  { category: "Battery", feature: "Playtime", detail: "40 hours (ANC ON), 60 hours (ANC OFF)" },
  { category: "Connectivity", feature: "Bluetooth", detail: "Version 5.4, Multipoint" },
  { category: "Design", feature: "Weight", detail: "245g (Ultra-lightweight)" },
  { category: "Charging", feature: "Interface", detail: "USB-C, Power Delivery support" },
  { category: "AI", feature: "Voice Assistant", detail: "Google Assistant, Alexa, Siri" }
];

export default function Specs() {
  return (
    <section id="specs" className="section-padding">
      <div className="container" style={{ maxWidth: '800px' }}>
        <FadeIn>
          <h2 className="section-title">Specifications</h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <table className="specs-table">
            <tbody>
              {specs.map((spec, index) => (
                <tr key={index}>
                  <td>{spec.category}</td>
                  <td style={{ fontWeight: '500' }}>{spec.feature}</td>
                  <td>{spec.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </FadeIn>

        <FadeIn delay={0.4} className="mt-12 text-center" style={{ marginTop: '60px', textAlign: 'center' }}>
          <p style={{ marginBottom: '2rem' }}>Engineered for your ears.</p>
          <button className="btn-primary" style={{ padding: '16px 48px', fontSize: '1.1rem' }}>
            Pre-order Now
          </button>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Ships October 2026
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
