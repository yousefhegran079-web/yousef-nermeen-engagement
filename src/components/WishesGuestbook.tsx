/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Calendar, Heart, Feather } from 'lucide-react';
import { TranslationSet, Wish } from '../types';

interface WishesGuestbookProps {
  t: TranslationSet;
  isRtl: boolean;
}

// Pre-seeded high quality wishes to make the guest book beautiful and lived-in initially
const INITIAL_WISHES_AR: Wish[] = [
  {
    id: 'seed-1',
    name: 'عمرو ودينا',
    message: 'ألف مبروك لأجمل وأرق عرسان بالدنيا! يوسف ونرمين تليقوا ببعض جداً، ربنا يتمم لكم على خير ويسعد قلوبكم الطيبة ويجعل حياتكم الجاية كلها رضا وحب وتفاهم 💖.',
    date: 'منذ ساعتين',
    avatarColor: 'bg-brand-rose'
  },
  {
    id: 'seed-2',
    name: 'هالة السعيد',
    message: 'ما شاء الله تبارك الرحمن! فرحتي بيكم ما تتوصفش يا نرمين يا حبيبة قلبي، ربنا يجعل أيامكم الجاية أجمل من توقعاتكم ويرزقكم السعادة الدائمة والذرية الصالحة.',
    date: 'منذ 5 ساعات',
    avatarColor: 'bg-brand-accent'
  },
  {
    id: 'seed-3',
    name: 'أحمد كمال (صديق العريس)',
    message: 'مبروك يا يوسف يا غالي! فرحتلك من جوة قلبي يا صاحبي، أخيراً هنشوفك في الكوشة مع شريكة عمرك نرمين، ربنا يهنيكم ويسعدكم وعقبال ليلة الفرحة الكبرى اللي هتنور الدنيا.',
    date: 'أمس',
    avatarColor: 'bg-brand-soft'
  }
];

const INITIAL_WISHES_EN: Wish[] = [
  {
    id: 'seed-4',
    name: 'Sophia & Michael',
    message: 'Congratulations to the most beautiful couple! Wishing you a lifetime of love, radiant laughter, and endless adventures together. You both look absolutely perfect!',
    date: '2 hours ago',
    avatarColor: 'bg-brand-rose'
  },
  {
    id: 'seed-5',
    name: 'David K. (Yousef\'s Friend)',
    message: 'So thrilled to witness your gorgeous love story begin this breathtaking new chapter! Get ready for the best journey of your lives together. Look forward to celebrating on Aug 28!',
    date: '5 hours ago',
    avatarColor: 'bg-brand-accent'
  },
  {
    id: 'seed-6',
    name: 'Sarah J.',
    message: 'Warmest congratulations to Nermeen and Yousef! May your path be lined with patience, respect, and deep romance forever. Sending you all my love and blessings from afar.',
    date: 'Yesterday',
    avatarColor: 'bg-brand-soft'
  }
];

export default function WishesGuestbook({ t, isRtl }: WishesGuestbookProps) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    // Load existing dynamically posted wishes from localStorage
    const saved = localStorage.getItem('wedding_guestbook_wishes');
    if (saved) {
      setWishes(JSON.parse(saved));
    } else {
      // Use pre-seeded arrays depending on default context
      const defaultWishes = [...INITIAL_WISHES_AR, ...INITIAL_WISHES_EN];
      setWishes(defaultWishes);
      localStorage.setItem('wedding_guestbook_wishes', JSON.stringify(defaultWishes));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setStatusMsg(isRtl ? 'الرجاء ملء حقل الاسم والرسالة معاً' : 'Please complete both Name and Message fields');
      return;
    }

    const newWish: Wish = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      message: message.trim(),
      date: isRtl ? 'الآن' : 'Just now',
      avatarColor: ['bg-brand-rose', 'bg-brand-accent', 'bg-brand-soft'][Math.floor(Math.random() * 3)]
    };

    const updatedWishes = [newWish, ...wishes];
    setWishes(updatedWishes);
    localStorage.setItem('wedding_guestbook_wishes', JSON.stringify(updatedWishes));
    
    // Clear state
    setName('');
    setMessage('');
    setStatusMsg(isRtl ? 'تم إرسال أمنيتك الجميلة بنجاح! شكراً لك 💖' : 'Your loving wish has been submitted! Thank you 💖');

    setTimeout(() => {
      setStatusMsg('');
    }, 4000);
  };

  // Filter based on language selection to keep the experience local, but show everything as fallback if users post
  const filteredWishes = wishes;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Form Container (5 Cols) */}
        <div className="md:col-span-5 bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-brand-soft shadow-md relative overflow-hidden">
          {/* Subtle gold divider border on top */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-soft to-brand-accent/50" />
          
          <div className="flex items-center gap-2 mb-4">
            <Feather className="w-5 h-5 text-brand-accent" />
            <h4 className={`text-lg text-brand-text font-semibold ${isRtl ? 'font-alexandria' : 'font-playfair'}`}>
              {t.guestbookTitle}
            </h4>
          </div>
          <p className={`text-xs text-brand-text/75 mb-6 leading-relaxed ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
            {t.guestbookSubtitle}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className={`block text-[11px] font-medium uppercase tracking-wider text-brand-text/80 mb-1.5 ${isRtl ? 'font-alexandria text-right' : 'font-poppins text-left'}`}>
                {t.guestbookNameLabel}
              </label>
              <input
                id="wish-name-input"
                type="text"
                placeholder={t.guestbookNamePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-4 py-2.5 bg-brand-bg/60 border border-brand-soft rounded-xl text-brand-text text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent transition-all ${isRtl ? 'text-right' : 'text-left'}`}
              />
            </div>

            <div>
              <label className={`block text-[11px] font-medium uppercase tracking-wider text-brand-text/80 mb-1.5 ${isRtl ? 'font-alexandria text-right' : 'font-poppins text-left'}`}>
                {t.guestbookMessageLabel}
              </label>
              <textarea
                id="wish-msg-input"
                rows={4}
                placeholder={t.guestbookMessagePlaceholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`w-full px-4 py-2.5 bg-brand-bg/60 border border-brand-soft rounded-xl text-brand-text text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent transition-all ${isRtl ? 'text-right' : 'text-left'}`}
              />
            </div>

            <motion.button
              id="wish-submit-button"
              type="submit"
              className="w-full py-3 bg-brand-text text-white hover:bg-brand-text/90 rounded-xl font-medium text-xs tracking-wider cursor-pointer shadow-sm transition-all flex items-center justify-center gap-2 uppercase"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Send className="w-3.5 h-3.5" />
              <span>{t.submitWishButton}</span>
            </motion.button>
          </form>

          {statusMsg && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-4 p-3 rounded-xl text-center text-xs border bg-brand-bg/70 ${statusMsg.includes('نجاح') || statusMsg.includes('submitted') ? 'text-brand-accent border-brand-rose' : 'text-rose-600 border-rose-200'} ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}
            >
              {statusMsg}
            </motion.div>
          )}
        </div>

        {/* Wishes Cards Grid (7 Cols) */}
        <div className="md:col-span-7 h-[420px] overflow-y-auto pr-2 space-y-4">
          <div className="border-b border-brand-soft pb-2 mb-4 flex items-center justify-between">
            <span className={`text-xs uppercase tracking-widest text-[#9C8295] font-semibold ${isRtl ? 'font-alexandria' : 'font-poppins'}`}>
              {t.wishesAccent}
            </span>
            <span className="text-[10px] font-mono text-brand-accent bg-brand-soft/50 px-2 py-0.5 rounded-full font-bold">
              {filteredWishes.length} {isRtl ? 'رسالة مباركة' : 'Blessings'}
            </span>
          </div>

          {filteredWishes.length === 0 ? (
            <p className={`text-xs text-brand-text/60 italic text-center py-12 ${isRtl ? 'font-arabic-body' : 'font-poppins'}`}>
              {t.emptyGuestbook}
            </p>
          ) : (
            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {filteredWishes.map((wish, index) => (
                  <motion.div
                    key={wish.id}
                    layoutId={wish.id}
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="p-4 rounded-2xl bg-white border border-brand-soft/70 shadow-[0_3px_12px_rgba(217,139,179,0.05)] hover:shadow-[0_4px_18px_rgba(217,139,179,0.08)] transition-shadow relative group"
                  >
                    <div className="flex items-start gap-3">
                      {/* Generates a romantic letter avatar or placeholder */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-xs shrink-0 shadow-sm ${wish.avatarColor}`}>
                        {wish.name.charAt(0).toUpperCase()}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                          <h5 className={`text-xs font-semibold text-brand-text ${isRtl ? 'font-alexandria' : 'font-poppins'}`}>
                            {wish.name}
                          </h5>
                          <span className="text-[9px] font-mono text-brand-text/50 flex items-center gap-1 shrink-0">
                            <Calendar className="w-2.5 h-2.5 text-brand-accent/65" />
                            {wish.date}
                          </span>
                        </div>
                        
                        <p className={`text-xs text-brand-text/90 leading-relaxed whitespace-pre-wrap ${isRtl ? 'font-arabic-body text-right' : 'font-poppins text-left'}`}>
                          {wish.message}
                        </p>
                      </div>
                    </div>

                    {/* Cute decorative small gold heart accent on hover */}
                    <div className="absolute right-3 bottom-2.5 opacity-0 group-hover:opacity-60 transition-opacity pointer-events-none">
                      <Heart className="w-3 h-3 text-brand-accent fill-brand-accent" />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
