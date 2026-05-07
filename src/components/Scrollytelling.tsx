'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const TOTAL_FRAMES = 240;

export default function Scrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 30,
    damping: 20,
    mass: 0.5,
    restDelta: 0.0001
  });

  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      const promises = [];

      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        const frameNum = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
        promises.push(new Promise((resolve) => {
          img.onload = resolve;
        }));
        loadedImages.push(img);
      }

      await Promise.all(promises);
      setImages(loadedImages);
      setIsLoaded(true);
    };

    loadImages();
  }, []);

  useEffect(() => {
    if (!isLoaded || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const render = (progress: number) => {
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(progress * TOTAL_FRAMES)
      );

      const img = images[frameIndex];
      if (!img) return;

      context.clearRect(0, 0, canvas.width, canvas.height);
      
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      
      let drawWidth, drawHeight, x, y;

      if (canvasRatio > imgRatio) {
        drawHeight = canvas.height;
        drawWidth = img.width * (canvas.height / img.height);
        x = (canvas.width - drawWidth) / 2;
        y = 0;
      } else {
        drawWidth = canvas.width;
        drawHeight = img.height * (canvas.width / img.width);
        x = 0;
        y = (canvas.height - drawHeight) / 2;
      }

      context.drawImage(img, x, y, drawWidth, drawHeight);
    };

    const unsubscribe = smoothProgress.on("change", (latest) => {
      render(latest);
    });

    render(0);

    const handleResize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      render(smoothProgress.get());
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoaded, images, smoothProgress]);

  // Storytelling Beats Logic
  const heroOpacity = useTransform(smoothProgress, [0, 0.08, 0.12], [1, 1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.12], [0, -20]);

  const engineeringOpacity = useTransform(smoothProgress, [0.15, 0.22, 0.35, 0.42], [0, 1, 1, 0]);
  const engineeringX = useTransform(smoothProgress, [0.15, 0.22, 0.35, 0.42], [-30, 0, 0, -30]);

  const ncOpacity = useTransform(smoothProgress, [0.45, 0.52, 0.65, 0.72], [0, 1, 1, 0]);
  const ncX = useTransform(smoothProgress, [0.45, 0.52, 0.65, 0.72], [30, 0, 0, 30]);

  const soundOpacity = useTransform(smoothProgress, [0.75, 0.82, 0.88, 0.94], [0, 1, 1, 0]);
  const soundY = useTransform(smoothProgress, [0.75, 0.82, 0.88, 0.94], [20, 0, 0, 20]);

  const finalOpacity = useTransform(smoothProgress, [0.94, 0.98, 1], [0, 1, 1]);
  const finalScale = useTransform(smoothProgress, [0.94, 1], [0.95, 1]);

  return (
    <div ref={containerRef} className="scrollytelling-container">
      {!isLoaded && (
        <div className="loading-screen">
          <div className="loading-indicator" />
          <motion.div 
            animate={{ opacity: [0.4, 1, 0.4] }} 
            transition={{ duration: 1.5, repeat: Infinity }}
            className="loading-text"
          >
            Engineering silence...
          </motion.div>
        </div>
      )}
      <div className="sticky-wrapper" style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 1.2s ease' }}>
        <div className="background-glow" />
        <canvas ref={canvasRef} className="product-canvas" />
        
        {/* Dynamic Dimmer for Text Readability */}
        <motion.div 
          style={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.4)',
            zIndex: 5,
            opacity: useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0.3, 0.5, 0.5, 0.3])
          }} 
        />
        
        <div className="overlays">
          {/* HERO SECTION */}
          <motion.div style={{ opacity: heroOpacity, y: heroY }} className="overlay overlay-hero">
            <h1 className="gradient-text" style={{ textShadow: '0 0 50px rgba(0, 80, 255, 0.4)' }}>Sony WH‑1000XM6</h1>
            <p className="subtitle" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.9)' }}>Silence, perfected.</p>
            <p className="desc" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.9)' }}>Flagship wireless noise cancelling, re‑engineered for a world that never stops.</p>
          </motion.div>

          {/* ENGINEERING SECTION */}
          <motion.div style={{ opacity: engineeringOpacity, x: engineeringX }} className="overlay overlay-left">
            <h2>Precision-engineered<br />for silence.</h2>
            <div className="desc-group">
              <p className="desc">Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.</p>
              <p className="desc" style={{ marginTop: '1rem' }}>Every component is tuned for balance, power, and comfort—hour after hour.</p>
            </div>
          </motion.div>

          {/* NOISE CANCELLING SECTION */}
          <motion.div style={{ opacity: ncOpacity, x: ncX }} className="overlay overlay-right">
            <h2>Adaptive noise cancelling,<br />redefined.</h2>
            <div className="points">
              <p>• Multi-microphone array listens in every direction.</p>
              <p>• Real-time noise analysis adjusts to your environment.</p>
              <p>• Your music stays pure—planes, trains, and crowds fade away.</p>
            </div>
          </motion.div>

          {/* SOUND QUALITY SECTION */}
          <motion.div style={{ opacity: soundOpacity, y: soundY }} className="overlay overlay-left">
            <h2>Immersive,<br />lifelike sound.</h2>
            <p className="desc">High-performance drivers unlock detail, depth, and texture in every track.</p>
            <p className="desc" style={{ marginTop: '1rem' }}>AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.</p>
          </motion.div>

          {/* FINAL CTA SECTION */}
          <motion.div style={{ opacity: finalOpacity, scale: finalScale }} className="overlay overlay-hero">
            <h2>Hear everything.<br />Feel nothing else.</h2>
            <p className="subtitle">WH‑1000XM6. Designed for focus, crafted for comfort.</p>
            <div className="cta-group">
              <button className="btn-primary">Experience WH‑1000XM6</button>
              <button className="btn-secondary">See full specs</button>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .loading-indicator {
          width: 40px;
          height: 2px;
          background: var(--accent-cyan);
          position: relative;
          overflow: hidden;
        }
        .loading-indicator::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: white;
          animation: loading 1.5s infinite;
        }
        @keyframes loading {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        .desc-group {
          max-width: 440px;
        }
      `}</style>
    </div>
  );
}
