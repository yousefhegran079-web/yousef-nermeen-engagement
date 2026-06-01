/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { TranslationSet } from '../types';

interface CountdownTimerProps {
  t: TranslationSet;
  isRtl: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
}

export default function CountdownTimer({ t, isRtl }: CountdownTimerProps) {
  // Target date: August 28, 2026 at 9:00 PM (local or specified time)
  const targetDateStr = '2026-08-28T21:00:00';
  
  const calculateTimeLeft = (): TimeLeft => {
    const difference = +new Date(targetDateStr) - +new Date();
    let timeLeft: TimeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isCompleted: false,
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isCompleted: false,
      };
    } else {
      timeLeft.isCompleted = true;
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Soft formatting to pad zeros beautifully
  const formatNum = (num: number) => {
    return num.toString().padStart(2, '0');
  };

  const cards = [
    { value: timeLeft.days, label: t.days },
    { value: timeLeft.hours, label: t.hours },
    { value: timeLeft.minutes, label: t.minutes },
    { value: timeLeft.seconds, label: t.seconds },
  ];

  return (
    <div className="flex flex-col items-center">
      <h3 className={`text-2xl md:text-3xl text-brand-text mb-8 ${isRtl ? 'font-alexandria' : 'font-playfair font-semibold'} tracking-wide text-center relative`}>
        {t.countdownTitle}
        <span className="block w-12 h-0.5 bg-brand-accent/50 mx-auto mt-2 rounded" />
      </h3>

      {timeLeft.isCompleted ? (
        <div className="text-xl md:text-2xl font-semibold text-brand-accent animate-pulse px-6 py-3 rounded-full border border-brand-rose/40 bg-white/60">
          {t.countdownCompleted}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 w-full max-w-lg">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center w-24 h-28 md:w-28 md:h-32 rounded-2xl bg-white border border-brand-soft shadow-[0_4px_20px_rgba(217,139,179,0.08)] relative overflow-hidden group transition-all duration-300 hover:shadow-[0_8px_30px_rgba(217,139,179,0.15)] hover:-translate-y-1"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-rose to-brand-accent" />
              
              {/* Luxury gold floral ornament behind the count inside the card */}
              <div className="absolute inset-x-0 bottom-1 flex justify-center opacity-10 pointer-events-none">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm1 14.5h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
                </svg>
              </div>

              <div className="flex-1 flex items-center justify-center mt-2.5">
                <span className={`text-4xl md:text-5xl text-brand-text font-bold select-all font-mono tracking-tight`}>
                  {formatNum(card.value)}
                </span>
              </div>
              
              <div className="w-full bg-brand-bg py-2 border-t border-brand-soft text-center">
                <span className={`text-sm font-bold leading-[21px] text-brand-text/70 uppercase tracking-widest ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
                  {card.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
