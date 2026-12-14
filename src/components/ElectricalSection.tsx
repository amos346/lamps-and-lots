import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { ELECTRICAL_CAPABILITIES, ELECTRICAL_PROFILES, SITE_IMAGES } from '../data/lightingData';

export function ElectricalSection() {
  const [selectedProfileId, setSelectedProfileId] = useState<
    'residential' | 'hospitality' | 'commercial'
  >('residential');
  const [smartImageFailed, setSmartImageFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeProfile =
    ELECTRICAL_PROFILES.find((profile) => profile.id === selectedProfileId) ||
    ELECTRICAL_PROFILES[0];

  return (
    <section
      id="electrical"
      className="py-24 md:py-28 bg-[#141413] text-[#FAFAF8] border-b border-[#2A2824]"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E6C78B] mb-3">
              02. Electrical Engineering &amp; Smart Controls
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#FAFAF8] text-balance">
              Precision power behind every architectural fixture.
            </h2>
          </div>

          <p className="lg:col-span-5 text-sm md:text-base leading-relaxed text-[#C7C2B6]">
            Great chandeliers fail when paired with unstable wiring or harsh switches. Our
            licensed electrical division executes full conduit rough-in, inverter isolation, and
            quiet dimming architecture under one accountable contract.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
          {/* Marquee Feature Visual (2 columns) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 border border-[#2D2B27] bg-[#1A1917]"
          >
            <div className="aspect-[4/3] md:aspect-auto overflow-hidden bg-[#22201D]">
              {!smartImageFailed ? (
                <img
                  src={SITE_IMAGES.electricalSmartPanel}
                  alt="Matte charcoal and brushed brass four-scene smart dimmer keypad beside recessed ceiling spotlights"
                  referrerPolicy="no-referrer"
                  onError={() => setSmartImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 bg-[#1E1D1A]">
                  <span className="font-display text-2xl text-[#E6C78B]">
                    Scene &amp; Load Architecture
                  </span>
                </div>
              )}
            </div>

            <div className="p-7 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono text-xs text-[#E6C78B] mb-2 tabular-nums">
                  {ELECTRICAL_CAPABILITIES[1].index}. Smart Control Systems
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-[#FAFAF8] mb-3">
                  {ELECTRICAL_CAPABILITIES[1].title}
                </h3>
                <p className="text-sm leading-relaxed text-[#C7C2B6]">
                  {ELECTRICAL_CAPABILITIES[1].summary}
                </p>
              </div>
              <p className="font-mono text-xs text-[#9C978C] pt-4 border-t border-[#2D2B27]">
                {ELECTRICAL_CAPABILITIES[1].specs}
              </p>
            </div>
          </motion.div>

          {/* Capability 01 */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[#2D2B27] bg-[#1A1917] p-7 md:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <p className="font-mono text-xs text-[#E6C78B] mb-2 tabular-nums">
                {ELECTRICAL_CAPABILITIES[0].index}. Power Infrastructure
              </p>
              <h3 className="font-display text-2xl text-[#FAFAF8] mb-3">
                {ELECTRICAL_CAPABILITIES[0].title}
              </h3>
              <p className="text-sm leading-relaxed text-[#C7C2B6]">
                {ELECTRICAL_CAPABILITIES[0].summary}
              </p>
            </div>
            <p className="font-mono text-xs text-[#9C978C] pt-4 border-t border-[#2D2B27]">
              {ELECTRICAL_CAPABILITIES[0].specs}
            </p>
          </motion.div>

          {/* Capability 03 */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[#2D2B27] bg-[#1A1917] p-7 md:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <p className="font-mono text-xs text-[#E6C78B] mb-2 tabular-nums">
                {ELECTRICAL_CAPABILITIES[2].index}. Clean Backup &amp; Surge Defense
              </p>
              <h3 className="font-display text-2xl text-[#FAFAF8] mb-3">
                {ELECTRICAL_CAPABILITIES[2].title}
              </h3>
              <p className="text-sm leading-relaxed text-[#C7C2B6]">
                {ELECTRICAL_CAPABILITIES[2].summary}
              </p>
            </div>
            <p className="font-mono text-xs text-[#9C978C] pt-4 border-t border-[#2D2B27]">
              {ELECTRICAL_CAPABILITIES[2].specs}
            </p>
          </motion.div>

          {/* Capability 04 (2 columns) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 border border-[#2D2B27] bg-[#1A1917] p-7 md:p-8 flex flex-col justify-between gap-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7">
                <p className="font-mono text-xs text-[#E6C78B] mb-2 tabular-nums">
                  {ELECTRICAL_CAPABILITIES[3].index}. Structural Chandelier Engineering
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-[#FAFAF8] mb-3">
                  {ELECTRICAL_CAPABILITIES[3].title}
                </h3>
                <p className="text-sm leading-relaxed text-[#C7C2B6]">
                  {ELECTRICAL_CAPABILITIES[3].summary}
                </p>
              </div>
              <div className="md:col-span-5 border border-[#2D2B27] bg-[#141413] p-5 space-y-2.5 text-xs">
                <div className="flex justify-between gap-3">
                  <span className="text-[#9C978C]">Static Anchor Rating</span>
                  <span className="font-mono text-[#FAFAF8] tabular-nums">250 kg Tested</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#9C978C]">Drop Precision</span>
                  <span className="font-mono text-[#FAFAF8] tabular-nums">±2 mm Laser Level</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#9C978C]">Maintenance Winch</span>
                  <span className="font-mono text-[#FAFAF8] tabular-nums">Optional Recessed</span>
                </div>
              </div>
            </div>
            <p className="font-mono text-xs text-[#9C978C] pt-4 border-t border-[#2D2B27]">
              {ELECTRICAL_CAPABILITIES[3].specs}
            </p>
          </motion.div>
        </div>

        {/* Interactive Sector Electrical Matrix — fixed tab bar stays motionless on click */}
        <div className="border border-[#2D2B27] bg-[#1A1917] p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#2D2B27]">
            <div>
              <p className="text-xs font-medium text-[#E6C78B] mb-1">
                Technical Load Matrix by Space Type
              </p>
              <p className="text-sm text-[#C7C2B6]">
                Inspect our standard electrical deliverables for your building classification.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Space electrical profile"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#141413] border border-[#2D2B27] self-start md:self-auto"
            >
              {ELECTRICAL_PROFILES.map((profile) => {
                const isSelected = profile.id === selectedProfileId;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedProfileId(profile.id)}
                    className={`px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border ${
                      isSelected
                        ? 'bg-[#B58438] text-[#FAFAF8] border-[#B58438]'
                        : 'bg-transparent text-[#C7C2B6] border-transparent hover:text-[#FAFAF8]'
                    }`}
                  >
                    {profile.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-6 min-h-[168px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProfile.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5">
                  <h3 className="font-display text-2xl text-[#FAFAF8] mb-2">
                    {activeProfile.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#C7C2B6]">
                    {activeProfile.description}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeProfile.deliverables.map((item) => (
                    <div
                      key={item.label}
                      className="border border-[#2D2B27] bg-[#141413] px-4 py-3.5"
                    >
                      <p className="text-xs text-[#9C978C] mb-1">{item.label}</p>
                      <p className="font-mono text-sm text-[#FAFAF8] tabular-nums">{item.value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
