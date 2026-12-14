import { ArrowUpRight, CheckCircle2, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../data/lightingData';

interface ConsultationSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function ConsultationSection({ onNavigate }: ConsultationSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [spaceType, setSpaceType] = useState('Private Residence / Duplex');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setErrorMsg('Please enter both your name and a phone number or email address.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const whatsappBrief = buildWhatsAppUrl(
    `Hello Lamps & Lot, my name is ${name || 'a prospective client'}. Space: ${spaceType}. Contact: ${contact || 'via WhatsApp'}. Project notes: ${notes || 'Requesting chandelier & electrical consultation.'}`
  );

  return (
    <>
      {/* Section 7: Showroom Consultation & Direct Lead Capture */}
      <section id="consultation" className="py-24 md:py-28 bg-[#FAFAF8] border-b border-[#E2DED5]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Studio Info */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-8"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#966B28] mb-3">
                  07. Studio Consultation &amp; Dispatch
                </p>
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#181715] text-balance mb-4">
                  Bring your floor plan or ceiling measurements.
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-[#5D5A53]">
                  Whether you need a single sculptural chandelier installed safely or a full
                  architectural wiring and luminaire schedule for a new build, our engineering desk
                  responds within one business day.
                </p>
              </div>

              <div className="border-t border-[#E2DED5] pt-6 space-y-5 text-sm">
                <div>
                  <p className="text-xs text-[#5D5A53] mb-1">Direct Studio &amp; WhatsApp Desk</p>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Lamps & Lot, I would like to schedule a lighting or electrical consultation.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-lg font-medium text-[#181715] hover:text-[#966B28] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#966B28]" />
                    <span>{WHATSAPP_NUMBER_DISPLAY}</span>
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div>
                    <p className="text-xs text-[#5D5A53] mb-1">Consultation Hours</p>
                    <p className="text-sm text-[#181715]">Mon – Sat · 09:00 – 18:00</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#5D5A53] mb-1">Installation Coverage</p>
                    <p className="text-sm text-[#181715]">Lagos · Abuja · Nationwide</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Consultation Form — button stays exact same position */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 bg-[#F2EFE9] border border-[#E2DED5] p-7 md:p-10"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="consult-name"
                      className="block text-xs font-medium text-[#181715] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="e.g. Chinedu Okafor"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#E2DED5] text-[#181715] placeholder:text-[#8E8A80] focus:outline-none focus:border-[#B58438]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-contact"
                      className="block text-xs font-medium text-[#181715] mb-1.5"
                    >
                      Phone Number or Email
                    </label>
                    <input
                      id="consult-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="e.g. 0803 304 3089"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#E2DED5] text-[#181715] placeholder:text-[#8E8A80] focus:outline-none focus:border-[#B58438]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="consult-space"
                    className="block text-xs font-medium text-[#181715] mb-1.5"
                  >
                    Project Classification
                  </label>
                  <select
                    id="consult-space"
                    value={spaceType}
                    onChange={(e) => {
                      setSpaceType(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#E2DED5] text-[#181715] focus:outline-none focus:border-[#B58438]"
                  >
                    <option value="Private Residence / Duplex">Private Residence / Duplex</option>
                    <option value="Double-Volume Chandelier Installation">
                      Double-Volume Chandelier Installation
                    </option>
                    <option value="Hospitality / Restaurant / Lounge">
                      Hospitality / Restaurant / Lounge
                    </option>
                    <option value="Corporate Office / Retail Fit-Out">
                      Corporate Office / Retail Fit-Out
                    </option>
                    <option value="Full House Electrical & Smart Dimming">
                      Full House Electrical &amp; Smart Dimming
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="consult-notes"
                    className="block text-xs font-medium text-[#181715] mb-1.5"
                  >
                    Ceiling Height, Room Count, or Timeline
                  </label>
                  <textarea
                    id="consult-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Share approximate ceiling height, chandelier style preferences, or electrical rewiring needs..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#E2DED5] text-[#181715] placeholder:text-[#8E8A80] focus:outline-none focus:border-[#B58438] resize-none"
                  />
                </div>

                {/* Fixed-height validation / status slot so action buttons below remain stationary */}
                <div className="min-h-[24px] flex items-center">
                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-[#9B2C2C]">
                      {errorMsg}
                    </p>
                  )}
                  {submitted && !errorMsg && (
                    <p
                      role="status"
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#1B5E3A]"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        Brief recorded for {name}. You may also send it straight to WhatsApp below.
                      </span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="px-6 py-3.5 text-xs font-medium bg-[#181715] text-[#FAFAF8] hover:bg-[#B58438] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {submitted ? 'Consultation Logged' : 'Submit Project Brief'}
                  </button>

                  <a
                    href={whatsappBrief}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium border border-[#181715] bg-[#FAFAF8] text-[#181715] hover:bg-[#1B5E3A] hover:text-[#FAFAF8] hover:border-[#1B5E3A] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Send Brief via WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#141413] text-[#C7C2B6] py-12">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl text-[#FAFAF8]">Lamps &amp; Lot</p>
            <p className="text-xs text-[#9C978C] mt-1">
              Architectural Chandeliers · Certified Electrical Contracting · {WHATSAPP_NUMBER_DISPLAY}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs">
            {[
              { label: 'Collections', id: 'collections' },
              { label: 'Electrical', id: 'electrical' },
              { label: 'Craftsmanship', id: 'craftsmanship' },
              { label: 'Projects', id: 'projects' },
              { label: 'Process', id: 'process' },
              { label: 'Consultation', id: 'consultation' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="hover:text-[#FAFAF8] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-[#9C978C] whitespace-nowrap">
            © {new Date().getFullYear()} Lamps &amp; Lot. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
