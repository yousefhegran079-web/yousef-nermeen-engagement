/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

// Single luxury detailed watercolor-style rose SVG
export function WatercolorRose({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      referrerPolicy="no-referrer"
    >
      {/* Outer leaves */}
      <path
        d="M25 40C20 48 22 55 28 58C34 61 45 52 45 42C45 32 30 32 25 40Z"
        fill="#A3B899"
        fillOpacity="0.45"
      />
      <path
        d="M75 40C80 48 78 55 72 58C66 61 55 52 55 42C55 32 70 32 75 40Z"
        fill="#A3B899"
        fillOpacity="0.45"
      />
      <path
        d="M48 22C42 12 30 18 35 28C40 38 52 35 52 35C52 35 54 32 48 22Z"
        fill="#B2C2A3"
        fillOpacity="0.4"
      />

      {/* Watercolor Rose Bud Outer Layers */}
      <circle cx="50" cy="50" r="38" fill="#FFF2F8" fillOpacity="0.8" />
      <path
        d="M20 52C20 68 33 80 50 80C67 80 80 68 80 52C80 42 70 32 50 32C30 32 20 42 20 52Z"
        fill="#F8DCE8"
        fillOpacity="0.8"
      />

      {/* Rose Petal Folds */}
      {/* Back petal arcs */}
      <path
        d="M25 55C24 64 35 74 50 74C65 74 76 64 75 55C70 48 30 48 25 55Z"
        fill="#E9A9C2"
        fillOpacity="0.75"
      />
      <path
        d="M22 45C17 55 24 65 35 68C46 71 58 60 55 50C52 40 27 35 22 45Z"
        fill="#E9A9C2"
        fillOpacity="0.85"
      />
      <path
        d="M78 45C83 55 76 65 65 68C54 71 42 60 45 50C48 40 73 35 78 45Z"
        fill="#D98BB3"
        fillOpacity="0.65"
      />

      {/* Core Petal Whirl */}
      <path
        d="M38 48C34 52 34 60 46 64C58 68 64 58 62 50C60 42 42 44 38 48Z"
        fill="#D98BB3"
        fillOpacity="0.85"
      />
      <path
        d="M45 46C42 48 44 54 50 56C56 58 59 54 57 50C55 46 48 44 45 46Z"
        fill="#C77AA1"
        fillOpacity="0.9"
      />
      <path
        d="M48 48C47 49 48 51 50 52C52 53 53 52 53 50C53 48 49 47 48 48Z"
        fill="#A64E7B"
      />

      {/* Hand-sketched lines to give luxury feel */}
      <path
        d="M32 55C38 65 62 65 68 55"
        stroke="#E9A9C2"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M40 45C42 38 58 38 60 45"
        stroke="#D98BB3"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

// Gorgeous floral header corner ornament, suitable for elegant card corners
export function FloralCorner({ className = 'w-24 h-24', flipX = false, flipY = false }: { className?: string; flipX?: boolean; flipY?: boolean }) {
  let transform = '';
  if (flipX) transform += ' scaleX(-1)';
  if (flipY) transform += ' scaleY(-1)';

  return (
    <div className={className} style={{ transform, transformOrigin: 'center' }}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        referrerPolicy="no-referrer"
      >
        {/* Soft Gold Swirl Frame Base */}
        <path
          d="M10 90 L10 10 C10 10 35 15 50 5 C65 -5 90 10 90 10"
          stroke="rgba(217, 139, 179, 0.4)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M0 10 L80 10 M10 0 L10 80"
          stroke="rgba(217, 139, 179, 0.25)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Outer Leaf Sprays */}
        <path d="M12 12 Q25 2 35 10" stroke="#A3B899" strokeWidth="1.5" fill="none" />
        <circle cx="35" cy="10" r="3" fill="#B2C2A3" />
        
        <path d="M12 12 Q2 25 10 35" stroke="#A3B899" strokeWidth="1.5" fill="none" />
        <circle cx="10" cy="35" r="3" fill="#B2C2A3" />

        {/* Small Watercolor Rose right in the corner intersection */}
        <circle cx="15" cy="15" r="10" fill="#F8DCE8" />
        <circle cx="15" cy="15" r="7" fill="#E9A9C2" />
        <circle cx="15" cy="15" r="4" fill="#D98BB3" />
        
        {/* Floating miniature flower */}
        <circle cx="48" cy="12" r="3" fill="#D98BB3" />
        <circle cx="12" cy="48" r="3" fill="#D98BB3" />
      </svg>
    </div>
  );
}

// Elegant vintage Divider with a central gold/rose heart
export function ElegantDivider({ className = 'my-8' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      {/* Left elegant swirly line */}
      <svg className="w-1/3 h-5 max-w-[120px]" viewBox="0 0 100 20" fill="none" xmlns="http://www.w3.org/2000/svg" referrerPolicy="no-referrer">
        <path
          d="M100 10 C80 10 70 18 60 10 C50 2 30 2 10 10"
          stroke="rgba(217, 139, 179, 0.5)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="10" cy="10" r="2" fill="#D98BB3" />
      </svg>

      {/* Central heart floral motif */}
      <div className="flex items-center gap-1">
        <div className="w-1.5 h-1.5 rounded-full bg-brand-rose" />
        <svg className="w-6 h-6 text-brand-accent animate-pulse" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <div className="w-1.5 h-1.5 rounded-full bg-brand-rose" />
      </div>

      {/* Right elegant swirly line */}
      <svg className="w-1/3 h-5 max-w-[120px]" viewBox="0 0 100 20" fill="none" xmlns="http://www.w3.org/2000/svg" referrerPolicy="no-referrer">
        <path
          d="M0 10 C20 10 30 18 40 10 C50 2 70 2 90 10"
          stroke="rgba(217, 139, 179, 0.5)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="90" cy="10" r="2" fill="#D98BB3" />
      </svg>
    </div>
  );
}

// Gorgeous gold frame layout surround that makes simple cards look like luxury cardstock invitations
export function LuxuryGoldFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative p-6 md:p-8 rounded-3xl luxury-glass border border-brand-soft shadow-xl overflow-hidden">
      {/* Delicate vintage frame markers in the 4 corners of the glass container */}
      <FloralCorner className="absolute top-2 left-2 w-16 h-16 md:w-20 md:h-20 opacity-90 select-none pointer-events-none" />
      <FloralCorner className="absolute top-2 right-2 w-16 h-16 md:w-20 md:h-20 opacity-90 select-none pointer-events-none" flipX />
      <FloralCorner className="absolute bottom-2 left-2 w-16 h-16 md:w-20 md:h-20 opacity-90 select-none pointer-events-none" flipY />
      <FloralCorner className="absolute bottom-2 right-2 w-16 h-16 md:w-20 md:h-20 opacity-90 select-none pointer-events-none" flipX flipY />
      
      {/* Internal gold dashed margins */}
      <div className="border border-dashed border-brand-accent/30 rounded-2xl p-4 md:p-6 w-full h-full relative z-20">
        {children}
      </div>
    </div>
  );
}
