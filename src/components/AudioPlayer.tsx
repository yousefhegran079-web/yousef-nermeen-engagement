/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';

interface AudioPlayerProps {
  isRtl: boolean;
}

export default function AudioPlayer({ isRtl }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nextNoteTimeRef = useRef<number>(0);
  const timerIdRef = useRef<number | null>(null);
  const currentChordIdxRef = useRef<number>(0);
  const noteIdxRef = useRef<number>(0);

  const chords = [
    [52, 55, 59, 62, 64, 67, 71],
    [57, 60, 64, 67, 69, 72, 76],
    [53, 57, 60, 64, 65, 69, 72],
    [55, 59, 62, 65, 67, 71, 74],
  ];

  const midoToFreq = (midi: number) => {
    return 440 * Math.pow(2, (midi - 69) / 12);
  };

  const playChimeNode = (freq: number, time: number, duration = 1.8) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 1.003, time);

    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.06, time + 0.12);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, time);

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(filter);
    filter.connect(ctx.destination);

    osc1.start(time);
    osc2.start(time);

    osc1.stop(time + duration);
    osc2.stop(time + duration);
  };

  const scheduleNextNotes = () => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;

    while (nextNoteTimeRef.current < ctx.currentTime + 0.25) {
      const chord = chords[currentChordIdxRef.current];
      const arpeggioPattern = [0, 2, 4, 1, 3, 5, 2, 4, 6];
      const noteOffset = arpeggioPattern[noteIdxRef.current % arpeggioPattern.length];
      const midiNote = chord[noteOffset];
      const freq = midoToFreq(midiNote);

      playChimeNode(freq, nextNoteTimeRef.current);

      nextNoteTimeRef.current += 0.38;
      noteIdxRef.current++;

      if (noteIdxRef.current % arpeggioPattern.length === 0) {
        currentChordIdxRef.current = (currentChordIdxRef.current + 1) % chords.length;
      }
    }

    timerIdRef.current = window.setTimeout(scheduleNextNotes, 120);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      if (timerIdRef.current) {
        clearTimeout(timerIdRef.current);
        timerIdRef.current = null;
      }
      setIsPlaying(false);
    } else {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      nextNoteTimeRef.current = audioCtxRef.current.currentTime + 0.05;
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      scheduleNextNotes();
    }
    return () => {
      if (timerIdRef.current) {
        clearTimeout(timerIdRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <div className={`fixed top-5 ${isRtl ? 'left-5' : 'right-5'} z-50 flex items-center gap-3`}>
      {isPlaying && (
        <div className="flex gap-1 items-center bg-white/70 backdrop-blur-md border border-brand-soft px-3 py-1.5 rounded-full text-xs text-brand-text/80 shadow-sm animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-ping" />
          <span className="font-sans text-[10px] tracking-wide uppercase">
            {isRtl ? 'موسيقى هادئة تعزف' : 'Romantic Chimes Playing'}
          </span>
        </div>
      )}

      <motion.button
        id="luxury-music-button"
        onClick={toggleMusic}
        className="w-11 h-11 flex items-center justify-center rounded-full bg-white text-brand-text border border-brand-soft shadow-md hover:bg-brand-bg transition-colors relative focus:outline-none cursor-pointer"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        title={isRtl ? 'تشغيل / إيقاف الموسيقى' : 'Play / Mute Music'}
        aria-label="Toggle background wedding music"
      >
        {isPlaying && (
          <span className="absolute inset-0 rounded-full border-2 border-brand-accent/50 animate-ping pointer-events-none" />
        )}

        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-brand-accent animate-[bounce_1.5s_infinite]" />
        ) : (
          <VolumeX className="w-5 h-5 text-brand-text/60" />
        )}
      </motion.button>
    </div>
  );
}
