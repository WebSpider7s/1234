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

  // Smoke particles - increased count for denser effect
  const smokeParticles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: i * 0.2,
    duration: 6 + Math.random() * 6,
    startX: Math.random() * 100,
    startY: Math.random() * 100,
    size: 150 + Math.random() * 300,
    color: ['rgba(220, 38, 38, 0.5)', 'rgba(185, 28, 28, 0.4)', 'rgba(153, 27, 27, 0.3)'][Math.floor(Math.random() * 3)],
  }));

  // Lightning bolts - more frequent and varied
  const lightningBolts = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    delay: i * 1.5 + Math.random() * 2,
    x: Math.random() * 100,
    y: Math.random() * 50 + 20,
    variation: Math.random() * 100,
  }));

  // Secondary floating orbs for additional atmosphere
  const floatingOrbs = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    startX: Math.random() * 100,
    startY: Math.random() * 100,
    duration: 10 + Math.random() * 8,
    size: 80 + Math.random() * 150,
  }));

  return (
    <div className="fixed inset-0 w-full h-full bg-black overflow-hidden pointer-events-none">
      {/* Deep base glow - darker red undertone */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/25 via-black via-50% to-black opacity-70" />

      {/* Pulsing top glow layer */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-red-950/15 via-transparent to-transparent"
        animate={{
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Secondary floating smoke orbs - creates depth */}
      {floatingOrbs.map((orb) => (
        <motion.div
          key={`orb-${orb.id}`}
          className="absolute rounded-full blur-3xl opacity-0"
          style={{
            background: `radial-gradient(circle, rgba(239, 68, 68, 0.25) 0%, rgba(220, 38, 38, 0.1) 40%, transparent 70%)`,
            width: orb.size,
            height: orb.size,
            left: `${orb.startX}%`,
            top: `${orb.startY}%`,
          }}
          animate={{
            y: [0, -200, 400, -100],
            x: [0, Math.random() * 150 - 75, Math.random() * 150 - 75, 0],
            opacity: [0.1, 0.25, 0.08, 0.15, 0.05],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Animated red smoke particles - main effect */}
      {smokeParticles.map((particle) => (
        <motion.div
          key={`smoke-${particle.id}`}
          className="absolute rounded-full blur-3xl opacity-0"
          style={{
            background: `radial-gradient(circle, ${particle.color} 0%, ${particle.color.replace('0.5', '0.2').replace('0.4', '0.15').replace('0.3', '0.1')} 50%, transparent 70%)`,
            width: particle.size,
            height: particle.size,
            left: `${particle.startX}%`,
            top: `${particle.startY}%`,
          }}
          animate={{
            y: [0, -400, 800],
            x: [0, Math.sin(particle.id) * 250, Math.cos(particle.id) * 250],
            opacity: [0, 0.4, 0.2, 0.05, 0],
            scale: [0.8, 1.2, 1.5, 0.9],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Enhanced Lightning bolts with double strike effect */}
      {lightningBolts.map((bolt) => (
        <motion.div key={`lightning-${bolt.id}`} className="absolute pointer-events-none">
          {/* First lightning strike */}
          <motion.svg
            width="300"
            height="800"
            viewBox="0 0 300 800"
            style={{
              position: 'absolute',
              left: `${bolt.x}%`,
              top: `${bolt.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{ opacity: [0, 0, 1, 0.5, 0] }}
            transition={{
              duration: 0.2,
              delay: bolt.delay,
              repeat: Infinity,
              repeatDelay: 5 + Math.random() * 4,
              times: [0, 0.15, 0.4, 0.65, 1],
            }}
          >
            <path
              d="M 150 0 L 130 120 L 170 240 L 110 360 L 150 480 L 120 600 L 160 720 L 140 800"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              className="text-red-400 drop-shadow-lg"
              strokeLinecap="round"
            />
            <path
              d="M 170 240 L 210 300 M 150 480 L 190 540 M 160 720 L 200 780"
              stroke="currentColor"
              strokeWidth="2"
              className="text-red-300 opacity-75"
              strokeLinecap="round"
            />
          </motion.svg>

          {/* Intense glow layer */}
          <motion.svg
            width="300"
            height="800"
            viewBox="0 0 300 800"
            style={{
              position: 'absolute',
              left: `${bolt.x}%`,
              top: `${bolt.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{ opacity: [0, 0, 0.7, 0.3, 0] }}
            transition={{
              duration: 0.2,
              delay: bolt.delay,
              repeat: Infinity,
              repeatDelay: 5 + Math.random() * 4,
              times: [0, 0.15, 0.4, 0.65, 1],
            }}
          >
            <path
              d="M 150 0 L 130 120 L 170 240 L 110 360 L 150 480 L 120 600 L 160 720 L 140 800"
              stroke="currentColor"
              strokeWidth="16"
              fill="none"
              className="text-red-600 blur-xl"
              strokeLinecap="round"
              opacity="0.5"
            />
          </motion.svg>

          {/* Wide ambient glow */}
          <motion.svg
            width="400"
            height="900"
            viewBox="0 0 400 900"
            style={{
              position: 'absolute',
              left: `${bolt.x}%`,
              top: `${bolt.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{ opacity: [0, 0, 0.4, 0.1, 0] }}
            transition={{
              duration: 0.2,
              delay: bolt.delay,
              repeat: Infinity,
              repeatDelay: 5 + Math.random() * 4,
              times: [0, 0.15, 0.4, 0.65, 1],
            }}
          >
            <path
              d="M 200 0 L 180 150 L 220 300 L 150 450 L 200 600 L 170 750 L 210 900"
              stroke="currentColor"
              strokeWidth="24"
              fill="none"
              className="text-red-700 blur-3xl"
              strokeLinecap="round"
              opacity="0.25"
            />
          </motion.svg>
        </motion.div>
      ))}

      {/* Ambient red glow pulses - more dramatic */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-transparent to-red-900/10"
        animate={{
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Center energy glow - more prominent */}
      <motion.div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600 rounded-full blur-3xl"
        style={{
          opacity: 0.08,
        }}
        animate={{
          opacity: [0.08, 0.2, 0.08],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Secondary pulsing glow - upper right */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-80 h-80 bg-red-500 rounded-full blur-3xl"
        style={{
          opacity: 0.04,
        }}
        animate={{
          opacity: [0.04, 0.12, 0.04],
          scale: [0.9, 1.1, 0.9],
        }}
        transition={{
          duration: 6,
          delay: 1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Swirling vortex effect - bottom center */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/3 bg-gradient-to-t from-red-950/15 via-transparent to-transparent"
        animate={{
          opacity: [0.1, 0.25, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
