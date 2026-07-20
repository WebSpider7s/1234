import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function AnimatedBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Smoke particles
  const smokeParticles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    delay: i * 0.3,
    duration: 8 + Math.random() * 4,
    startX: Math.random() * 100,
    startY: Math.random() * 100,
    size: 200 + Math.random() * 200,
  }));

  // Lightning bolts
  const lightningBolts = Array.from({ length: 4 }, (_, i) => ({
    id: i,
    delay: i * 2 + Math.random() * 3,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <div className="fixed inset-0 w-full h-full bg-black overflow-hidden pointer-events-none">
      {/* Base glow */}
      <div className="absolute inset-0 bg-gradient-radial from-red-950/20 via-black to-black opacity-60" />

      {/* Animated red smoke particles */}
      {smokeParticles.map((particle) => (
        <motion.div
          key={`smoke-${particle.id}`}
          className="absolute rounded-full blur-3xl opacity-0"
          style={{
            background: `radial-gradient(circle, rgba(220, 38, 38, 0.4) 0%, rgba(220, 38, 38, 0.1) 50%, transparent 70%)`,
            width: particle.size,
            height: particle.size,
            left: `${particle.startX}%`,
            top: `${particle.startY}%`,
            x: mousePos.x * 0.02,
            y: mousePos.y * 0.02,
          }}
          animate={{
            y: [0, -300, 600],
            x: [0, Math.random() * 200 - 100, Math.random() * 200 - 100],
            opacity: [0, 0.3, 0.1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Lightning bolts */}
      {lightningBolts.map((bolt) => (
        <motion.div key={`lightning-${bolt.id}`} className="absolute pointer-events-none">
          {/* Main lightning line */}
          <motion.svg
            width="400"
            height="600"
            viewBox="0 0 400 600"
            style={{
              position: 'absolute',
              left: `${bolt.x}%`,
              top: `${bolt.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{ opacity: [0, 0, 0, 1, 0.3, 0] }}
            transition={{
              duration: 0.15,
              delay: bolt.delay,
              repeat: Infinity,
              repeatDelay: 4 + Math.random() * 3,
              times: [0, 0.1, 0.4, 0.5, 0.7, 1],
            }}
          >
            <path
              d="M 200 0 L 180 80 L 220 160 L 160 240 L 200 320 L 170 400 L 210 480 L 190 600"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              className="text-red-500 drop-shadow-lg"
              strokeLinecap="round"
            />
          </motion.svg>

          {/* Lightning glow */}
          <motion.svg
            width="400"
            height="600"
            viewBox="0 0 400 600"
            style={{
              position: 'absolute',
              left: `${bolt.x}%`,
              top: `${bolt.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{ opacity: [0, 0, 0, 0.6, 0.2, 0] }}
            transition={{
              duration: 0.15,
              delay: bolt.delay,
              repeat: Infinity,
              repeatDelay: 4 + Math.random() * 3,
              times: [0, 0.1, 0.4, 0.5, 0.7, 1],
            }}
          >
            <path
              d="M 200 0 L 180 80 L 220 160 L 160 240 L 200 320 L 170 400 L 210 480 L 190 600"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              className="text-red-600 blur-lg"
              strokeLinecap="round"
              opacity="0.4"
            />
          </motion.svg>
        </motion.div>
      ))}

      {/* Ambient red glow pulses */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-red-950/10 via-transparent to-red-950/5"
        animate={{
          opacity: [0.1, 0.25, 0.1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Center energy glow */}
      <motion.div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600 rounded-full blur-3xl"
        style={{
          opacity: 0.05,
        }}
        animate={{
          opacity: [0.05, 0.15, 0.05],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
