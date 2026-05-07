'use client';

import { FadeIn } from './FadeIn';
import Image from 'next/image';

const features = [
  {
    title: "Speak-to-Chat",
    description: "Advanced AI recognizes your voice and automatically pauses music when you start a conversation.",
    image: "/Headphones_on_black_background_202605072003.jpeg", // Placeholder image from existing assets
    category: "AI"
  },
  {
    title: "Dual Connectivity",
    description: "Switch effortlessly between your laptop and smartphone with seamless multi-point connection.",
    image: "/Sony_WH-1000XM5_Launch_1.jpg",
    category: "Connectivity"
  },
  {
    title: "40H Battery Life",
    description: "Go further. A single charge provides 40 hours of playback with ANC enabled. Quick charge 3 min for 3 hours.",
    image: "/Headphones_on_black_background_202605072003.jpeg",
    category: "Power"
  },
  {
    title: "Ergonomic Weightlessness",
    description: "A precision-engineered frame reduces weight by 15% without compromising structural integrity.",
    image: "/Exploded_headphones_technical_di…_202605072013.jpeg",
    category: "Design"
  }
];

export default function Features() {
  return (
    <section id="technology" className="section-padding">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">Silence, Refined.</h2>
        </FadeIn>
        
        <div className="feature-grid">
          {features.map((feature, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="feature-card">
                <div className="text-muted mb-4" style={{ fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                  {feature.category}
                </div>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ fontSize: '1.1rem' }}>{feature.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
