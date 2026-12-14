import { MessageCircle, Send, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../data/lightingData';

const QUICK_TOPICS = [
  'Chandelier pricing & sizing',
  'Full house electrical wiring',
  'Book a site lighting audit',
];

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0]);
  const [customNote, setCustomNote] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const composedMessage = customNote.trim()
    ? `Hello Lamps & Lot (${selectedTopic}) — ${customNote.trim()}`
    : `Hello Lamps & Lot, I would like to inquire about ${selectedTopic.toLowerCase()}.`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="WhatsApp Concierge"
            className="mb-3 w-[320px] sm:w-[348px] bg-[#FAFAF8] border border-[#E2DED5] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#141413] text-[#FAFAF8] px-5 py-4 flex items-center justify-between">
              <div>
                <p className="font-display text-lg font-medium leading-tight">Lamps &amp; Lot Desk</p>
                <p className="font-mono text-xs text-[#E6C78B] mt-0.5 tabular-nums">
                  WhatsApp · {WHATSAPP_NUMBER_DISPLAY}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close WhatsApp widget"
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 inline-flex items-center justify-center text-[#D5D0C5] hover:text-[#FAFAF8] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4">
              <p className="text-xs leading-relaxed text-[#5D5A53]">
                Speak directly with our lighting specialists and electrical team for quotes, ceiling
                sizing, or site inspections.
              </p>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#181715]">Select inquiry focus</p>
                <div className="flex flex-col gap-1.5">
                  {QUICK_TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`text-left px-3 py-2 text-xs border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#181715] bg-[#F2EFE9] text-[#181715] font-medium'
                            : 'border-[#E2DED5] bg-[#FAFAF8] text-[#5D5A53] hover:border-[#B58438]'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="wa-note" className="block text-xs font-medium text-[#181715] mb-1.5">
                  Project note (optional)
                </label>
                <textarea
                  id="wa-note"
                  rows={2}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="e.g. 5m ceiling height in Lekki Phase 1..."
                  className="w-full px-3 py-2 text-xs bg-[#FAFAF8] border border-[#E2DED5] text-[#181715] placeholder:text-[#8E8A80] focus:outline-none focus:border-[#B58438] resize-none"
                />
              </div>

              <a
                href={buildWhatsAppUrl(composedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium bg-[#1B5E3A] text-[#FAFAF8] hover:bg-[#14472B] transition-colors whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Trigger — the only widget allowed to animate/expand on click */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        animate={
          isOpen || prefersReducedMotion
            ? { y: 0 }
            : { y: [0, -3, 0] }
        }
        transition={
          isOpen
            ? { duration: 0.18 }
            : { repeat: Infinity, repeatDelay: 4.5, duration: 1.4, ease: 'easeInOut' }
        }
        aria-label={isOpen ? 'Close WhatsApp chat widget' : 'Open WhatsApp chat widget'}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#1B5E3A] text-[#FAFAF8] shadow-xl hover:bg-[#14472B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181715]"
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        <span className="text-xs font-medium tracking-wide whitespace-nowrap">
          {isOpen ? 'Close Chat' : `WhatsApp · ${WHATSAPP_NUMBER_DISPLAY}`}
        </span>
      </motion.button>
    </div>
  );
}
