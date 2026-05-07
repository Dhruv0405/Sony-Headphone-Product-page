import Navbar from "@/components/Navbar";
import Scrollytelling from "@/components/Scrollytelling";
import Features from "@/components/Features";
import Unboxing from "@/components/Unboxing";
import Specs from "@/components/Specs";
import AppControl from "@/components/AppControl";
import Footer from "@/components/Footer";
import { FadeIn } from "@/components/FadeIn";

export default function Home() {
  return (
    <main>
      <Navbar />
      
      {/* 1. Scrollytelling Section (Hero & Core features) */}
      <Scrollytelling />
      
      {/* 2. Features Grid Section */}
      <Features />

      {/* 3. Unboxing Experience */}
      <Unboxing />

      {/* 4. App Control Section */}
      <AppControl />

      {/* 5. Support CTA Section */}
      <section id="support" className="section-padding" style={{ background: 'var(--bg-tertiary)' }}>
        <div className="container">
          <FadeIn className="text-center" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Need direct assistance?</h2>
            <p style={{ marginBottom: '2.5rem' }}>
              Our technical support specialists are available 24/7 to help you optimize your listening experience.
            </p>
            <button className="btn-secondary" style={{ padding: '14px 40px' }}>
              Contact Sony Support
            </button>
          </FadeIn>
        </div>
      </section>

      {/* 6. Specifications Table */}
      <Specs />

      {/* 7. Footer */}
      <Footer />
    </main>
  );
}
