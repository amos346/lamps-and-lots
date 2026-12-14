import { ArrowUpRight, LampCeiling, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import {
  buildWhatsAppUrl,
  CollectionCategory,
  LIGHTING_COLLECTION,
  LightingPiece,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/lightingData';

const FILTER_OPTIONS: { id: CollectionCategory; label: string }[] = [
  { id: 'all', label: 'All Pieces' },
  { id: 'chandeliers', label: 'Chandeliers' },
  { id: 'pendants', label: 'Pendants & Sconces' },
  { id: 'electrical', label: 'Electrical Systems' },
];

export function CollectionsSection() {
  const [activeFilter, setActiveFilter] = useState<CollectionCategory>('all');
  const [selectedPiece, setSelectedPiece] = useState<LightingPiece | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const visiblePieces =
    activeFilter === 'all'
      ? LIGHTING_COLLECTION
      : LIGHTING_COLLECTION.filter((item) => item.category === activeFilter);

  return (
    <section id="collections" className="py-24 md:py-28 bg-[#FAFAF8] border-b border-[#E2DED5]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Header + Stable Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-medium tracking-[0.14em] text-[#966B28] mb-3">
              01. Curated Lighting &amp; Control Catalogue
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#181715] text-balance">
              Architectural luminaires engineered for clean proportion.
            </h2>
          </motion.div>

          {/* Interactive Filter Tabs — fixed border/padding so buttons never shift position on click */}
          <div
            role="tablist"
            aria-label="Filter lighting collection"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE9] border border-[#E2DED5] self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#FAFAF8] text-[#181715] border-[#D5D0C5]'
                      : 'bg-transparent text-[#5D5A53] border-transparent hover:text-[#181715]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Uniform Product Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visiblePieces.map((piece, idx) => {
              const hasFailed = !piece.image || failedImages[piece.id];
              return (
                <motion.article
                  key={piece.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col bg-[#FAFAF8] border border-[#E2DED5]"
                >
                  {/* Uniform 4:3 Image Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EFE9]">
                    {!hasFailed ? (
                      <img
                        src={piece.image}
                        alt={piece.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [piece.id]: true }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#F2EFE9] to-[#E6E1D6] text-center">
                        <LampCeiling className="w-8 h-8 text-[#966B28] mb-3" strokeWidth={1.5} />
                        <span className="font-display text-lg text-[#181715]">{piece.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5D5A53] mb-2">
                        <span>{piece.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{piece.kelvin}</span>
                      </div>

                      <h3 className="font-display text-2xl leading-snug text-[#181715] font-medium mb-2.5">
                        {piece.name}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#5D5A53] mb-4">{piece.summary}</p>
                    </div>

                    <div className="pt-4 border-t border-[#E2DED5] space-y-4">
                      <div className="flex items-center justify-between gap-4 text-xs">
                        <span className="text-[#5D5A53] truncate">{piece.material}</span>
                        <span className="font-mono text-[#181715] tabular-nums whitespace-nowrap shrink-0">
                          {piece.lumens}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedPiece(piece)}
                          className="px-4 py-2 text-xs font-medium bg-[#181715] text-[#FAFAF8] hover:bg-[#B58438] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          View Specifications
                        </button>

                        <a
                          href={buildWhatsAppUrl(
                            `Hello Lamps & Lot, please share pricing and availability for the ${piece.name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#181715] hover:text-[#966B28] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Inquire</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Architectural Specification Modal */}
      <AnimatePresence>
        {selectedPiece && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#141413]/75 backdrop-blur-xs flex items-center justify-center p-4 md:p-6"
            onClick={() => setSelectedPiece(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-piece-title"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#FAFAF8] border border-[#E2DED5] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
            >
              {/* Left Image */}
              <div className="md:w-5/12 bg-[#F2EFE9] aspect-[4/3] md:aspect-auto shrink-0">
                {selectedPiece.image && !failedImages[selectedPiece.id] ? (
                  <img
                    src={selectedPiece.image}
                    alt={selectedPiece.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8">
                    <LampCeiling className="w-12 h-12 text-[#966B28]" strokeWidth={1.25} />
                  </div>
                )}
              </div>

              {/* Right Technical Sheet */}
              <div className="md:w-7/12 p-6 md:p-8 overflow-y-auto flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <p className="text-xs text-[#966B28] font-medium">
                        {selectedPiece.categoryLabel} · {selectedPiece.leadTime}
                      </p>
                      <h3
                        id="modal-piece-title"
                        className="font-display text-3xl text-[#181715] mt-1"
                      >
                        {selectedPiece.name}
                      </h3>
                    </div>

                    <button
                      type="button"
                      aria-label="Close specifications modal"
                      onClick={() => setSelectedPiece(null)}
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#E2DED5] text-[#181715] hover:bg-[#F2EFE9] transition-colors shrink-0 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed text-[#5D5A53] mb-6">
                    {selectedPiece.summary}
                  </p>

                  <dl className="divide-y divide-[#E2DED5] border-y border-[#E2DED5] text-xs">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5D5A53]">Materials</dt>
                      <dd className="text-[#181715] font-medium text-right">
                        {selectedPiece.material}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5D5A53]">Dimensions</dt>
                      <dd className="font-mono text-[#181715] tabular-nums text-right">
                        {selectedPiece.dimensions}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5D5A53]">Color &amp; Output</dt>
                      <dd className="font-mono text-[#181715] tabular-nums text-right">
                        {selectedPiece.kelvin} · {selectedPiece.lumens} · {selectedPiece.cri}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5D5A53]">Electrical Rating</dt>
                      <dd className="font-mono text-[#181715] tabular-nums text-right">
                        {selectedPiece.powerRating}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5">
                    <p className="text-xs font-medium text-[#181715] mb-1.5">
                      Recommended Applications
                    </p>
                    <p className="text-xs text-[#5D5A53]">
                      {selectedPiece.applications.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Lamps & Lot, I would like a quote and rigging details for the ${selectedPiece.name} (${selectedPiece.dimensions}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium bg-[#1B5E3A] text-[#FAFAF8] hover:bg-[#14472B] transition-colors whitespace-nowrap"
                  >
                    <span>Request Quote via WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
