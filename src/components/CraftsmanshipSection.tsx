import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { CRAFT_MATERIALS, SITE_IMAGES } from '../data/lightingData';

export function CraftsmanshipSection() {
  const [activeMaterialId, setActiveMaterialId] = useState(CRAFT_MATERIALS[0].id);
  const [imageError, setImageError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const selectedMaterial =
    CRAFT_MATERIALS.find((mat) => mat.id === activeMaterialId) || CRAFT_MATERIALS[0];

  return (
    <section id="craftsmanship" className="py-24 md:py-28 bg-[#F2EFE9] border-b border-[#E2DED5]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Image */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-[#E6E1D6] border border-[#E2DED5] overflow-hidden min-h-[360px]"
          >
            {!imageError ? (
              <img
                src={SITE_IMAGES.craftMaterials}
                alt="Machined solid brass rods, frosted glass globe, anodized aluminum heat sink, and optical lens on travertine"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-10">
                <span className="font-display text-2xl text-[#181715]">
                  Solid Brass · Alabaster · Optical Glass
                </span>
              </div>
            )}
          </motion.div>

          {/* Right Prose & Interactive Material Inspector */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-8"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#966B28] mb-3">
                03. Material Provenance &amp; Optics
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#181715] text-balance mb-5">
                Built from honest stone, solid brass, and serviceable drivers.
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-[#5D5A53]">
                Coastal humidity and voltage swings expose hollow plated fixtures within months.
                Every Lamps &amp; Lot piece is machined from solid alloy, hand-finished stone, and
                modular constant-current electronics that can be serviced effortlessly years after
                installation.
              </p>
            </div>

            {/* Material Selector Tabs — fixed position on click */}
            <div className="bg-[#FAFAF8] border border-[#E2DED5] p-6">
              <div
                role="tablist"
                aria-label="Inspect craftsmanship materials"
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-6"
              >
                {CRAFT_MATERIALS.map((mat) => {
                  const isActive = mat.id === activeMaterialId;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveMaterialId(mat.id)}
                      className={`px-3 py-2 text-xs font-medium text-center transition-colors duration-150 border cursor-pointer truncate ${
                        isActive
                          ? 'bg-[#181715] text-[#FAFAF8] border-[#181715]'
                          : 'bg-[#F2EFE9] text-[#5D5A53] border-[#E2DED5] hover:text-[#181715]'
                      }`}
                    >
                      {mat.name.split(' ')[0]} {mat.name.split(' ')[1]}
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[155px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedMaterial.id}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl text-[#181715]">
                        {selectedMaterial.name}
                      </h3>
                      <span className="font-mono text-xs text-[#966B28]">
                        {selectedMaterial.origin}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#5D5A53]">
                      {selectedMaterial.description}
                    </p>
                    <div className="pt-3 border-t border-[#E2DED5] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <span className="text-[#181715] font-medium">
                        {selectedMaterial.finishDetail}
                      </span>
                      <span className="font-mono text-[#5D5A53]">
                        {selectedMaterial.thermalRating}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-[#E2DED5] bg-[#FAFAF8] divide-y lg:divide-y-0 lg:divide-x divide-[#E2DED5]"
        >
          <div className="p-6 md:p-7">
            <p className="font-display text-4xl text-[#181715] tabular-nums">240+</p>
            <p className="text-xs font-medium text-[#181715] mt-1.5">Completed Commissions</p>
            <p className="text-xs text-[#5D5A53] mt-0.5">Residences, hotels &amp; towers since 2018</p>
          </div>
          <div className="p-6 md:p-7">
            <p className="font-display text-4xl text-[#181715] tabular-nums">95+ CRI</p>
            <p className="text-xs font-medium text-[#181715] mt-1.5">True-Color Fidelity</p>
            <p className="text-xs text-[#5D5A53] mt-0.5">Verified across stone, art &amp; textiles</p>
          </div>
          <div className="p-6 md:p-7">
            <p className="font-display text-4xl text-[#181715] tabular-nums">50,000 hrs</p>
            <p className="text-xs font-medium text-[#181715] mt-1.5">Driver L80 Longevity</p>
            <p className="text-xs text-[#5D5A53] mt-0.5">4 kV surge-hardened power modules</p>
          </div>
          <div className="p-6 md:p-7">
            <p className="font-display text-4xl text-[#181715] tabular-nums">3 Years</p>
            <p className="text-xs font-medium text-[#181715] mt-1.5">Turnkey Installation Warranty</p>
            <p className="text-xs text-[#5D5A53] mt-0.5">Covers both luminaires &amp; wiring</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
