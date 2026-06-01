/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Users, CheckCircle, Heart, X } from 'lucide-react';
import { TranslationSet, RSVP } from '../types';

interface RsvpFormProps {
  t: TranslationSet;
  isRtl: boolean;
}

export default function RsvpForm({ t, isRtl }: RsvpFormProps) {
  const [name, setName] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [hasRsvped, setHasRsvped] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [totalGuests, setTotalGuests] = useState(87); // Generous prefilled luxury starting number
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // Load previously backed up RSVPs and current statistics
    const saved = localStorage.getItem('wedding_rsvp_status');
    const savedTotal = localStorage.getItem('wedding_rsvp_total_count');
    
    if (saved) {
      setHasRsvped(true);
      setSubmittedName(saved);
    }
    if (savedTotal) {
      setTotalGuests(parseInt(savedTotal, 10));
    } else {
      // Initialize with a high-end number representing engagement guests confirmed
      localStorage.setItem('wedding_rsvp_total_count', '87');
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg(isRtl ? 'الرجاء إدخال اسمك الكريم لتأكيد الحضور' : 'Please enter your name to confirm attendance');
      return;
    }
    
    setErrorMsg('');
    const newTotal = totalGuests + guestCount;
    setTotalGuests(newTotal);
    setSubmittedName(name);
    setHasRsvped(true);

    // Save info in client persistence
    localStorage.setItem('wedding_rsvp_status', name);
    localStorage.setItem('wedding_rsvp_total_count', newTotal.toString());
  };

  const handleReset = () => {
    // Allows testing RSVP multiple times
    localStorage.removeItem('wedding_rsvp_status');
    setHasRsvped(false);
    setName('');
    setGuestCount(1);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* RSVP Main form Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-white/80 border border-brand-soft shadow-lg relative overflow-hidden backdrop-blur-md">
        {/* Flower watermark in corner */}
        <div className="absolute -bottom-8 -right-8 w-28 h-28 opacity-10 rotate-45 select-none pointer-events-none">
          <svg viewBox="0 0 100 100" fill="currentColor" className="text-brand-accent">
            <path d="M50 0C68 13 90 28 95 48C100 68 88 95 50 100C11 95 0 68 5 48C10 28 31 13 50 0Z" />
          </svg>
        </div>

        <div className="text-center mb-6">
          <Heart className="w-8 h-8 text-brand-accent mx-auto mb-2 animate-bounce" />
          <h3 className={`text-xl md:text-2xl text-brand-text ${isRtl ? 'font-alexandria' : 'font-playfair font-semibold'}`}>
            {t.rsvpTitle}
          </h3>
          <p className={`text-xs text-brand-text/75 mt-1.5 leading-relaxed max-w-xs mx-auto ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
            {t.rsvpSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div>
            <label className={`block text-xs uppercase tracking-wider text-brand-text/80 mb-2 font-medium ${isRtl ? 'font-alexandria text-right' : 'font-poppins text-left'}`}>
              {t.nameLabel} <span className="text-brand-accent">*</span>
            </label>
            <div className="relative">
              <input
                id="guest-name-input"
                type="text"
                placeholder={t.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-4 py-3 placeholder:text-brand-text/40 bg-brand-bg/50 border border-brand-soft rounded-xl text-brand-text text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent transition-all ${isRtl ? 'text-right pr-11' : 'text-left pl-11'}`}
              />
              <div className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-4' : 'left-4'}`}>
                <User className="w-4 h-4 text-brand-accent" />
              </div>
            </div>
            {errorMsg && (
              <p className={`mt-1.5 text-xs text-rose-600 ${isRtl ? 'text-right font-arabic-body' : 'text-left font-poppins'}`}>
                {errorMsg}
              </p>
            )}
          </div>

          <div>
            <label className={`block text-xs uppercase tracking-wider text-brand-text/80 mb-2 font-medium ${isRtl ? 'font-alexandria text-right' : 'font-poppins text-left'}`}>
              {t.guestsLabel}
            </label>
            <div className="relative">
              <select
                id="guests-count-select"
                value={guestCount}
                onChange={(e) => setGuestCount(parseInt(e.target.value))}
                className={`w-full px-4 py-3 bg-brand-bg/50 border border-brand-soft rounded-xl text-brand-text text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent transition-all cursor-pointer appearance-none ${isRtl ? 'text-right pr-11 pl-4' : 'text-left pl-11 pr-4'}`}
              >
                <option value={1}>{isRtl ? '1 مرسِل (أنا فقط)' : '1 Person (Just Me)'}</option>
                <option value={2}>{isRtl ? '2 مرافقين (شخصين)' : '2 Guests (Couple)'}</option>
                <option value={3}>{isRtl ? '3 مرافقين' : '3 Guests'}</option>
                <option value={4}>{isRtl ? '4 مرافقين' : '4 Guests'}</option>
              </select>
              <div className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-4' : 'left-4'}`}>
                <Users className="w-4 h-4 text-brand-accent" />
              </div>
              
              {/* Custom arrow down */}
              <div className={`absolute top-1/2 -translate-y-1/2 pointer-events-none ${isRtl ? 'left-4' : 'right-4'}`}>
                <svg className="w-4 h-4 text-brand-text/60" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <motion.button
            id="rsvp-submit-button"
            type="submit"
            className="w-full py-3.5 rounded-xl text-white font-medium text-sm border-0 gold-gradient-bg animate-soft-pulse cursor-pointer shadow-md hover:brightness-105 transition-all text-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {t.submitRsvpButton}
          </motion.button>
        </form>

        {/* Live Guest count monitor */}
        <div className="mt-6 pt-5 border-t border-brand-soft/70 text-center relative z-10">
          <p className={`text-xs text-brand-text/75 uppercase tracking-wider flex items-center justify-center gap-1.5 ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
            <span>{t.totalGuestsConfirmed}</span>
            <span className="font-mono text-base font-semibold text-brand-accent bg-brand-soft/60 px-2.5 py-0.5 rounded-full">
              {totalGuests}
            </span>
          </p>
        </div>
      </div>

      {/* Luxury Popup Dialog */}
      <AnimatePresence>
        {hasRsvped && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Ambient Backdrop */}
            <motion.div
              className="absolute inset-0 bg-brand-text/40 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setHasRsvped(false)}
            />

            {/* Popup Container */}
            <motion.div
              id="rsvp-luxury-popup"
              className="relative w-full max-w-sm p-8 rounded-3xl bg-white border border-brand-soft shadow-2xl text-center z-10 overflow-hidden"
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 20, stiffness: 260 }}
            >
              {/* Golden line details */}
              <div className="absolute top-2 inset-x-2 bottom-2 border border-dashed border-brand-accent/20 rounded-2xl pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setHasRsvped(false)}
                className="absolute top-4 right-4 p-1 rounded-full text-brand-text/50 hover:text-brand-text hover:bg-brand-bg transition-colors z-20 focus:outline-none"
                aria-label="Close popup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10">
                {/* Checkmark animation inside ring */}
                <div className="w-16 h-16 rounded-full bg-brand-soft/50 flex items-center justifycenter mx-auto mb-4 border border-brand-rose/40 relative">
                  <CheckCircle className="w-8 h-8 text-brand-accent m-auto" />
                  <span className="absolute inset-x-0 inset-y-0 rounded-full border-2 border-brand-accent/30 animate-ping pointer-events-none" />
                </div>

                <h4 className={`text-xl text-brand-text mb-3 ${isRtl ? 'font-alexandria' : 'font-playfair font-semibold'}`}>
                  {t.popupGreeting} {submittedName}
                </h4>

                <p className={`text-sm text-brand-text/90 mb-2 font-medium ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
                  {t.popupMessage1}
                </p>

                <p className={`text-xs text-brand-accent font-semibold px-4 py-2 mt-4 rounded-full bg-brand-bg border border-brand-soft/70 inline-block ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
                  {t.popupMessage2}
                </p>

                <div className="mt-8 flex justify-center gap-3">
                  <motion.button
                    onClick={() => setHasRsvped(false)}
                    className="px-6 py-2 rounded-xl text-xs font-semibold text-white border-0 gold-gradient-bg shadow-sm cursor-pointer hover:brightness-105"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {t.popupCloseButton}
                  </motion.button>
                  
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 bg-transparent text-brand-text/60 border border-brand-soft hover:bg-brand-bg hover:text-brand-text transition-colors text-xs rounded-xl"
                  >
                    {isRtl ? 'تعديل الحضور' : 'Edit RSVP'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
