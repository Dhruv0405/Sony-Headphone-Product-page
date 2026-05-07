'use client';

import { FadeIn } from './FadeIn';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '60px' }}>
          <div>
            <h4 style={{ color: '#fff', marginBottom: '20px' }}>Sony</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Defining the future of audio through innovation and precision engineering.
            </p>
          </div>
          <div>
            <h4 style={{ color: '#fff', marginBottom: '20px' }}>Product</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {['Overview', 'Technology', 'Design', 'Reviews'].map(item => (
                <li key={item} style={{ marginBottom: '10px' }}>
                  <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#fff', marginBottom: '20px' }}>Support</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {['Manuals', 'Firmware', 'Warranty', 'Contact'].map(item => (
                <li key={item} style={{ marginBottom: '10px' }}>
                  <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#fff', marginBottom: '20px' }}>Connect</h4>
            <div style={{ display: 'flex', gap: '15px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '1.2rem', cursor: 'pointer' }}>𝕏</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '1.2rem', cursor: 'pointer' }}>📸</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '1.2rem', cursor: 'pointer' }}>▶️</span>
            </div>
          </div>
        </div>
        
        <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            © 2026 Sony Corporation. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '30px' }}>
            <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'none' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
