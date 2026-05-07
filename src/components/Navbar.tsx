'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll } from 'framer-motion';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setHasScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        backgroundColor: hasScrolled ? 'rgba(0, 0, 0, 0.95)' : 'rgba(5, 5, 5, 0)',
        borderBottom: hasScrolled ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid rgba(255, 255, 255, 0)',
        backdropFilter: hasScrolled ? 'blur(25px)' : 'blur(0px)',
      }}
      className="navbar"
    >
      {/* Left: Logo */}
      <Link href="/" className="logo">
        Sony
      </Link>

      {/* Center: Navigation Links */}
      <div className="nav-links">
        {[
          { name: 'Features', href: '#features' },
          { name: 'Technology', href: '#technology' },
          { name: 'Sound', href: '#sound' },
          { name: 'Specs', href: '#specs' }
        ].map((item) => (
          <Link
            key={item.name}
            href={item.href}
          >
            {item.name}
          </Link>
        ))}
      </div>

      {/* Right: CTA Buttons */}
      <div className="navbar-cta-section">
        <Link href="#buy" className="buy-link">
          Buy
        </Link>
        <button className="btn-primary">
          PRE-ORDER
        </button>
      </div>
    </motion.nav>
  );
}
