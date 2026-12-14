import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { SITE_IMAGES, WHATSAPP_NUMBER_DISPLAY } from '../data/lightingData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [1, 1] : [1, 1.08]);
  const imageY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['0%', '10%']);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full min-h-[88vh] flex items-end overflow-hidden bg-[#141413] text-[#FAFAF8]"
    >
      {/* Full-bleed background hero image with subtle parallax */}
      <div className="absolute inset-0 overflow-hidden">
        {!imageError ? (
          <motion.img
            src={SITE_IMAGES.heroAtrium}
            alt="Sculptural brushed brass and alabaster ring chandelier suspended inside a minimalist double-height stone atrium"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            style={{ scale: imageScale, y: imageY }}
            className="w-full h-full object-cover object-center will-change-transform"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1C1B18] via-[#26231D] to-[#111110]" />
        )}

        {/* Measured multi-stop scrim guaranteeing WCAG AA+ contrast for foreground text */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111110]/90 via-[#111110]/50 to-[#111110]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111110]/80 via-[#111110]/35 to-transparent"
        />
      </div>

      {/* Text positioned directly on top of the hero image */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10 pt-24 pb-14 md:pb-16">
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs md:text-sm font-medium tracking-[0.14em] text-[#E6C78B] mb-5"
          >
            Architectural Lighting Studio · Certified Electrical Engineering
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.03] font-normal tracking-[-0.015em] text-[#FAFAF8] text-balance mb-6"
          >
            Sculptural chandeliers and quiet electrical architecture.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-lg leading-relaxed text-[#E5E2DA] max-w-2xl mb-9"
          >
            Lamps &amp; Lot pairs solid-brass statement chandeliers and hand-blown glass luminaires
            with licensed three-phase wiring, scene dimming, and surge-protected distribution for
            discerning homes and commercial spaces.
          </motion.p>

          {/* Buttons keep exact fixed position on click (no transform shift on active/hover) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#B58438] text-[#FAFAF8] hover:bg-[#9C6F2B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAFAF8]"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('consultation')}
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium border border-[#FAFAF8]/40 bg-[#141413]/45 text-[#FAFAF8] hover:border-[#FAFAF8] hover:bg-[#141413]/75 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAFAF8]"
            >
              Request Site Audit
            </button>
          </motion.div>
        </div>

        {/* Full-width architectural specification strip anchored at bottom of hero */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="mt-12 pt-7 border-t border-[#FAFAF8]/20 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div>
            <p className="font-mono text-xs text-[#E6C78B] tabular-nums">2700K — 3000K</p>
            <p className="text-sm text-[#E5E2DA] mt-1">Warm Architectural Spectrum</p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#E6C78B] tabular-nums">CRI 95+ Optics</p>
            <p className="text-sm text-[#E5E2DA] mt-1">True-Color Stone &amp; Wood Rendering</p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#E6C78B] tabular-nums">IEC 60364 Certified</p>
            <p className="text-sm text-[#E5E2DA] mt-1">Full Concealed Wiring &amp; Dimming</p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#E6C78B] tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</p>
            <p className="text-sm text-[#E5E2DA] mt-1">Direct Studio &amp; Dispatch Line</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
