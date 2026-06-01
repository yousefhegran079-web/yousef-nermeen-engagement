/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Calendar, 
  Clock, 
  MapPin, 
  Globe, 
  Sparkles, 
  Music, 
  Map,
  MessageCircle,
  ExternalLink
} from 'lucide-react';

import { Language } from './types';
import { translations } from './translations';
import FloatingPetals from './components/FloatingPetals';
import AudioPlayer from './components/AudioPlayer';
import CountdownTimer from './components/CountdownTimer';
import RsvpForm from './components/RsvpForm';
import WishesGuestbook from './components/WishesGuestbook';
import { WatercolorRose, ElegantDivider, LuxuryGoldFrame } from './components/FloralDecorations';

export default function App() {
  const [language, setLanguage] = useState<Language>('AR');
  const [showIntro, setShowIntro] = useState(true);

  // Read language and intro state from local sessions
  useEffect(() => {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang === 'AR' || savedLang === 'EN') {
      setLanguage(savedLang);
    }
    
    // Auto transition intro screen to main landing page after 3.2 seconds
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('wedding_lang', lang);
  };

  const isRtl = language === 'AR';
  const t = translations[language];

  // Dynamic Font Families matching luxury guidelines
  const headingFont = isRtl ? 'font-alexandria' : 'font-playfair font-semibold';
  const bodyFont = isRtl ? 'font-arabic-body text-right' : 'font-poppins text-left';

  return (
    <div 
      className={`min-h-screen bg-brand-bg relative selection:bg-brand-rose selection:text-brand-text`} 
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Falling Flower Petals Floating Background Effect */}
      <FloatingPetals />

      {/* Intro Entrance Overlay Screen (Shows for 3 seconds) */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            id="intro-overlay-screen"
            className="fixed inset-0 z-50 bg-brand-bg flex flex-col items-center justify-center p-6 text-center select-none"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            {/* Elegant luxury delicate container border */}
            <div className="absolute inset-4 border border-brand-soft rounded-[2.5rem] pointer-events-none" />
            <div className="absolute inset-5 border border-dashed border-brand-accent/20 rounded-[2.25rem] pointer-events-none" />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="max-w-xl space-y-8 px-4"
            >
              {/* Watercolor decorative rose */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="w-20 h-20 mx-auto"
              >
                <WatercolorRose className="w-full h-full" />
              </motion.div>

              {/* Dynamic Bilingual Quote Text */}
              <div className="space-y-4">
                <motion.p
                  className="text-lg md:text-2xl text-brand-text font-alexandria leading-relaxed font-light"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 1 }}
                >
                  "أنت مدعو لمشاركة أجمل لحظات حياتنا"
                </motion.p>
                <motion.p
                  className="text-sm md:text-lg text-brand-accent font-playfair italic leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.0, duration: 1 }}
                >
                  "You are invited to share the most beautiful moments of our lives"
                </motion.p>
              </div>

              {/* Little golden pulsing heart */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="text-brand-accent/40 text-xl"
              >
                ♥
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Wedding Invitation Page */}
      {!showIntro && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-20 flex flex-col min-h-screen"
        >
          {/* Top Fixed Control Bar (Language Switcher) */}
          <header className="w-full max-w-7xl mx-auto px-5 py-4 flex items-center justify-between sticky top-0 z-40 bg-brand-bg/60 backdrop-blur-md border-b border-brand-soft/20">
            {/* Custom Interactive Language Switcher */}
            <div className="flex items-center gap-1 bg-white/80 border border-brand-soft/80 p-1.5 rounded-full shadow-sm">
              <button
                id="lang-sw-ar"
                onClick={() => changeLanguage('AR')}
                className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${language === 'AR' ? 'bg-brand-text text-white shadow-sm' : 'text-brand-text/60 hover:text-brand-text'}`}
                aria-label="Switch to Arabic Language"
              >
                AR
              </button>
              <span className="text-brand-soft select-none font-light text-sm">|</span>
              <button
                id="lang-sw-en"
                onClick={() => changeLanguage('EN')}
                className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${language === 'EN' ? 'bg-brand-text text-white shadow-sm' : 'text-brand-text/60 hover:text-brand-text'}`}
                aria-label="Switch to English Language"
              >
                EN
              </button>
            </div>

            {/* Event Name Accent logo at top center */}
            <span className={`text-[#8C6D82] text-sm md:text-base font-bold hidden sm:inline-block ${isRtl ? 'font-alexandria' : 'font-playfair'}`}>
              {t.coupleNames}
            </span>

            {/* Procedural Wedding Ambient Music Button */}
            <AudioPlayer isRtl={isRtl} />
          </header>

          {/* SECTION 1: HERO CONTAINER (Breathtaking Luxury First Impression) */}
          <section id="wedding-hero-section" className="py-16 md:py-24 px-4 text-center max-w-3xl mx-auto relative overflow-hidden flex flex-col items-center justify-center">
            {/* Background watercolor corner decorations */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-20 pointer-events-none select-none">
              <WatercolorRose className="w-full h-full" />
            </div>
            <div className="absolute bottom-0 left-0 w-32 h-32 opacity-20 pointer-events-none select-none">
              <WatercolorRose className="w-full h-full" />
            </div>

            {/* Elegant Event Type Label instead of plain Sparkles */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-soft bg-white/50 backdrop-blur-sm text-xs md:text-sm tracking-[0.15em] text-brand-accent uppercase font-bold mb-6 shadow-sm leading-[16px] ${isRtl ? 'font-alexandria font-semibold' : 'font-poppins'}`}
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
              <span className="text-[16px] leading-[14px]">{isRtl ? 'حفل خطوبة' : 'Engagement Invitation'}</span>
              <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
            </motion.div>

             {/* Breathtaking Calligraphy Core Heading: Couple Names */}
            <motion.div
              className="space-y-4 mb-8 relative"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
            >
              <h1 className={`text-[40px] sm:text-6xl md:text-7xl text-brand-text leading-tight tracking-tight premium-shimmer font-bold ${isRtl ? 'font-alexandria' : 'font-playfair'}`}>
                {isRtl ? 'يوسف' : 'Yousef'}
              </h1>
              <div className="text-brand-accent p-2 scale-150 relative">
                <Heart className="w-8 h-8 mx-auto text-brand-accent fill-brand-soft/60 animate-pulse relative z-10" />
                <span className="absolute inset-0 m-auto w-12 h-12 bg-brand-soft rounded-full filter blur-xl opacity-50 z-0" />
              </div>
              <h1 className={`text-[40px] sm:text-6xl md:text-7xl text-[#5C4B58] leading-[50px] md:leading-tight tracking-tight premium-shimmer font-bold ${isRtl ? 'font-alexandria' : 'font-playfair'}`}>
                {isRtl ? 'نرمين' : 'Nermeen'}
              </h1>
            </motion.div>

            {/* Subtitle Message */}
            <motion.p
              className={`text-lg md:text-2xl text-[#846A7E] italic leading-relaxed max-w-lg mx-auto ${isRtl ? 'font-alexandria' : 'font-playfair'}`}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              "{t.heroSubtitle}"
            </motion.p>

            <ElegantDivider className="w-52" />
          </section>

          {/* SECTION 2: LIVE COUNTDOWN GRID */}
          <section id="wedding-countdown-section" className="py-12 px-4 max-w-4xl mx-auto w-full">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-white/9w to-white/70 border border-brand-soft shadow-xl backdrop-blur-md relative overflow-hidden"
            >
              {/* Inner vintage card lines */}
              <div className="absolute top-3 left-3 right-3 bottom-3 border border-brand-soft/40 rounded-[2rem] pointer-events-none" />
              
              <CountdownTimer t={t} isRtl={isRtl} />
            </motion.div>
          </section>

          {/* SECTION 3: DECORATIVE QUOTE */}
          <section id="wedding-quote-section" className="py-12 px-4 max-w-2xl mx-auto text-center relative">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 md:p-10 rounded-2xl bg-brand-soft/20 border border-brand-rose/30 grid grid-cols-1 items-center relative"
            >
              {/* Floating quote watermarks */}
              <span className="absolute top-4 left-6 text-5xl font-serif text-brand-accent/20 select-nonepointer-events-none">“</span>
              <span className="absolute bottom-1 right-6 text-5xl font-serif text-brand-accent/20 select-nonepointer-events-none">”</span>

              <p className={`text-base md:text-lg text-brand-text leading-loose font-light px-4 ${isRtl ? 'font-arabic-body text-center' : 'font-poppins text-center italic'}`}>
                {t.romanticQuote}
              </p>
              
              <span className={`text-xs font-semibold tracking-wider text-brand-accent mt-4 ${isRtl ? 'font-alexandria' : 'font-poppins'}`}>
                — {t.romanticAuthor} —
              </span>
            </motion.div>
          </section>

          {/* SECTION 4: DETAILED EVENTS CARD */}
          <section id="wedding-details-section" className="py-12 px-4 max-w-4xl mx-auto w-full">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <LuxuryGoldFrame>
                <div className="text-center mb-8 relative">
                  <h3 className={`text-2xl md:text-3xl text-brand-text ${headingFont}`}>
                    {t.eventTitle}
                  </h3>
                  <p className={`text-xs text-brand-text/70 mt-1 uppercase tracking-widest ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
                    {isRtl ? 'تفاصيل الميعاد والمكان ومخطط الحفل' : 'Timings, Venues, and Celebrations'}
                  </p>
                </div>

                {/* Event Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                  {/* CARD 1: DATE */}
                  <div className="p-6 rounded-2xl bg-white border border-brand-soft/70 shadow-[0_4px_15px_rgba(217,139,179,0.04)] text-center hover:scale-[1.02] hover:border-brand-rose transition-all flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-brand-soft/40 flex items-center justify-center text-brand-accent mb-4">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] uppercase font-bold tracking-widest text-brand-text/60 mb-1 ${isRtl ? 'font-alexandria' : 'font-poppins'}`}>
                      {t.eventDateLabel}
                    </span>
                    <p className={`text-sm font-semibold text-brand-text ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
                      {t.eventDateValue}
                    </p>
                    <span className="text-[10px] font-mono text-brand-accent mt-1 tracking-wider">
                      {isRtl ? 'يوم الجمعة السعيد' : 'Happy Friday'}
                    </span>
                  </div>

                  {/* CARD 2: TIME */}
                  <div className="p-6 rounded-2xl bg-white border border-brand-soft/70 shadow-[0_4px_15px_rgba(217,139,179,0.04)] text-center hover:scale-[1.02] hover:border-brand-rose transition-all flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-brand-soft/40 flex items-center justify-center text-brand-accent mb-4">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] uppercase font-bold tracking-widest text-brand-text/60 mb-1 ${isRtl ? 'font-alexandria' : 'font-poppins'}`}>
                      {t.eventTimeLabel}
                    </span>
                    <p className={`text-sm font-semibold text-brand-text ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
                      {t.eventTimeValue}
                    </p>
                    <span className="text-[10px] font-mono text-brand-accent mt-1 tracking-wider">
                      {isRtl ? 'في المساء المبهج' : 'In the evening'}
                    </span>
                  </div>

                  {/* CARD 3: VENUE */}
                  <div className="p-6 rounded-2xl bg-white border border-brand-soft/70 shadow-[0_4px_15px_rgba(217,139,179,0.04)] text-center hover:scale-[1.02] hover:border-brand-rose transition-all flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-brand-soft/40 flex items-center justify-center text-brand-accent mb-4">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] uppercase font-bold tracking-widest text-brand-text/60 mb-1 ${isRtl ? 'font-alexandria' : 'font-poppins'}`}>
                      {t.eventVenueLabel}
                    </span>
                    <p className={`text-sm font-semibold text-brand-text ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
                      {t.eventVenueValue}
                    </p>
                    <span className="text-[10px] font-mono text-brand-accent mt-1 tracking-wider">
                      {isRtl ? 'أشمون، المنوفية، مصر' : 'Ashmoun, Menofia, Egypt'}
                    </span>
                  </div>
                </div>
              </LuxuryGoldFrame>
            </motion.div>
          </section>

          {/* SECTION 5: INTERACTIVE MAP & DETAILS */}
          <section id="wedding-map-section" className="py-12 px-4 max-w-4xl mx-auto w-full">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-6 md:p-8 rounded-[2rem] bg-white border border-brand-soft shadow-lg relative overflow-hidden"
            >
              <div className="text-center mb-6">
                <h4 className={`text-xl md:text-2xl text-brand-text mb-1 ${headingFont}`}>
                  {t.mapTitle}
                </h4>
                <p className={`text-xs text-brand-text/60 max-w-md mx-auto ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
                  {t.mapSubtitle}
                </p>
              </div>

              {/* Standard embedded map for high rendering performance, styled elegantly with rounded corners */}
              <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden border border-brand-soft shadow-inner relative z-10 group bg-brand-soft/20 text-center flex items-center justify-center">
                <iframe
                  id="google-map-iframe"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3434.1953257885747!2d31.024531476317498!3d30.298418074797086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458be5b078a9c2b%3A0xc3b5eddc5136894c!2z2YLYp9i52Kkg2KfZhNmC2LXYgQ!5e0!3m2!1sen!2seg!4v1717277170000!5m2!1sen!2seg"
                  className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Al Qasr Hall venue position"
                ></iframe>
              </div>

              {/* Large CTA Map Button as requested */}
              <div className="mt-8 text-center relative z-20">
                <motion.a
                  id="view-on-maps-cta-button"
                  href="https://maps.app.goo.gl/KAqyYzi5mBNUHdtR6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-white font-medium text-sm shadow-md cursor-pointer hover:shadow-lg hover:brightness-105 transition-all text-center gold-gradient-bg animate-soft-pulse shrink-0"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Map className="w-4 h-4 shrink-0" />
                  <span className={`${isRtl ? 'font-alexandria' : 'font-poppins text-xs font-semibold'}`}>
                    {t.viewOnMapButton}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                </motion.a>
              </div>
            </motion.div>
          </section>

          {/* SECTION 6: RSVP FORM */}
          <section id="wedding-rsvp-section" className="py-12 px-4 max-w-4xl mx-auto w-full">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <RsvpForm t={t} isRtl={isRtl} />
            </motion.div>
          </section>

          {/* SECTION 7: WISHES GUESTBOOK */}
          <section id="wedding-guestbook-section" className="py-12 px-4 max-w-5xl mx-auto w-full">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <WishesGuestbook t={t} isRtl={isRtl} />
            </motion.div>
          </section>

          {/* SECTION 8: FINAL SECTION FOOTER */}
          <section id="wedding-footer-section" className="py-20 px-4 mt-12 bg-gradient-to-t from-brand-soft/40 to-brand-bg/0 border-t border-brand-soft/30 text-center relative overflow-hidden flex flex-col items-center">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-5 pointer-events-none select-none">
              <svg viewBox="0 0 100 100" fill="currentColor" className="text-brand-accent">
                <path d="M50 0C68 13 90 28 95 48C100 68 88 95 50 100C11 95 0 68 5 48C10 28 31 13 50 0Z" />
              </svg>
            </div>

            {/* Giant Rotating Floral Heart Motif inside golden circular frame */}
            <motion.div
              className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 relative flex items-center justify-center cursor-pointer"
              whileHover={{ scale: 1.05 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            >
              <span className="absolute inset-0 rounded-full border border-dashed border-brand-accent/30 animate-[spin_20s_linear_infinite]" />
              <WatercolorRose className="w-24 h-24 md:w-32 md:h-32" />
            </motion.div>

            {/* Custom wedding names calligraphy headings */}
            <h4 className={`text-3xl sm:text-4xl md:text-5xl text-brand-text mb-4 tracking-wide font-bold ${isRtl ? 'font-alexandria' : 'font-playfair'}`}>
              {t.coupleNames}
            </h4>

            {/* Floral Divider line */}
            <ElegantDivider className="w-40" />

            <div className="space-y-2 max-w-sm mx-auto relative z-20">
              <p className={`text-base font-semibold text-brand-text ${isRtl ? 'font-alexandria' : 'font-playfair'}`}>
                {t.footerGreeting}
              </p>
              
              <p className={`text-xs text-brand-text/75 uppercase tracking-widest ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
                {t.footerQuote}
              </p>
            </div>

            {/* Elegant luxury designer credit block as footer mark */}
            <div className="mt-16 text-[10px] font-mono tracking-widest text-[#B29EB0]/80">
              © 2026 {isRtl ? 'يوسف ♥ نرمين' : 'YOUSEF & NERMEEN'}. {isRtl ? 'صنع بكل حب لتخليد الذكرى' : 'MADE WITH LOVE FOR A LIFETIME'}
            </div>
          </section>
        </motion.div>
      )}
    </div>
  );
}
