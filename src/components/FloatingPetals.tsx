/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Petal {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  rotation: number;
  swaySpeed: number;
}

export default function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate static list of randomized petals once to prevent re-generation flashes
    const generatedPetals = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // percentage from left
      size: Math.random() * 14 + 10, // 10px to 24px
      delay: Math.random() * 8, // starting stagger delay
      duration: Math.random() * 12 + 10, // 10s to 22s for smooth landing speed
      rotation: Math.random() * 360,
      swaySpeed: Math.random() * 3 + 2, // cycle duration
    }));
    setPetals(generatedPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10 select-none">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          style={{
            position: 'absolute',
            left: `${petal.left}%`,
            width: petal.size,
            height: petal.size,
            top: -30,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(petal.id) * 45, 0, Math.sin(petal.id + 1) * 45, 0],
            rotate: [petal.rotation, petal.rotation + 360],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {/* Beautiful organic SVG petal design using requested color palette */}
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ filter: 'drop-shadow(0px 2px 4px rgba(217, 139, 179, 0.15))' }}
            referrerPolicy="no-referrer"
          >
            <path
              d="M50 0C68.3333 13.3333 90 28.3333 95 48.3333C100 68.3333 88.3333 95 50 100C11.6667 95 0 68.3333 5 48.3333C10 28.3333 31.6667 13.3333 50 0Z"
              fill={petal.id % 2 === 0 ? '#E9A9C2' : '#F8DCE8'}
              opacity={petal.id % 3 === 0 ? 0.75 : 0.85}
            />
            {/* Soft internal gradient lines to convey watercolor petal vein texturing */}
            <path
              d="M50 15 Q55 50 50 90"
              stroke="#D98BB3"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.3"
            />
            <path
              d="M48 25 Q35 55 20 65"
              stroke="#D98BB3"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.2"
            />
          </svg>
        </motion.div>
      ))}

      {/* Floating light golden sparkles/fairy dust for additional luxury feel */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute rounded-full bg-brand-accent/30"
          style={{
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.1, 0.7, 0.1],
            scale: [0.8, 1.3, 0.8],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
}
