import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { buildWhatsAppUrl, CASE_STUDIES } from '../data/lightingData';

function ArchitecturalSchematic({ variant }: { variant: number }) {
  if (variant === 0) {
    return (
      <svg
        viewBox="0 0 360 160"
        aria-hidden="true"
        className="w-full h-36 bg-[#F2EFE9] border-b border-[#E2DED5]"
      >
        <line x1="180" y1="0" x2="180" y2="38" stroke="#966B28" strokeWidth="1.2" />
        <ellipse cx="180" cy="52" rx="74" ry="18" fill="none" stroke="#181715" strokeWidth="1.4" />
        <ellipse cx="180" cy="78" rx="52" ry="13" fill="none" stroke="#B58438" strokeWidth="1.4" />
        <ellipse cx="180" cy="102" rx="30" ry="8" fill="none" stroke="#181715" strokeWidth="1.2" />
        <line x1="40" y1="138" x2="320" y2="138" stroke="#D5D0C5" strokeWidth="1" />
        <text x="20" y="24" fill="#5D5A53" fontSize="9" fontFamily="JetBrains Mono, monospace">
          6.8M VOID ELEVATION
        </text>
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg
        viewBox="0 0 360 160"
        aria-hidden="true"
        className="w-full h-36 bg-[#F2EFE9] border-b border-[#E2DED5]"
      >
        <line x1="60" y1="16" x2="300" y2="16" stroke="#181715" strokeWidth="1.4" />
        {[110, 140, 170, 200, 230, 250].map((x, i) => {
          const drop = 45 + (i % 3) * 28;
          return (
            <g key={x}>
              <line x1={x} y1="16" x2={x} y2={16 + drop} stroke="#966B28" strokeWidth="1" />
              <rect
                x={x - 5}
                y={16 + drop}
                width="10"
                height="24"
                fill="none"
                stroke="#181715"
                strokeWidth="1.2"
              />
            </g>
          );
        })}
        <text x="20" y="142" fill="#5D5A53" fontSize="9" fontFamily="JetBrains Mono, monospace">
          DALI-2 · 12 ZONE SCENE BUS
        </text>
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 360 160"
      aria-hidden="true"
      className="w-full h-36 bg-[#F2EFE9] border-b border-[#E2DED5]"
    >
      <line x1="90" y1="0" x2="90" y2="54" stroke="#5D5A53" strokeWidth="1" />
      <line x1="270" y1="0" x2="270" y2="54" stroke="#5D5A53" strokeWidth="1" />
      <line x1="70" y1="54" x2="290" y2="54" stroke="#181715" strokeWidth="2.5" />
      <circle cx="115" cy="64" r="9" fill="#FAFAF8" stroke="#B58438" strokeWidth="1.3" />
      <circle cx="160" cy="64" r="9" fill="#FAFAF8" stroke="#B58438" strokeWidth="1.3" />
      <circle cx="205" cy="64" r="9" fill="#FAFAF8" stroke="#B58438" strokeWidth="1.3" />
      <circle cx="250" cy="64" r="9" fill="#FAFAF8" stroke="#B58438" strokeWidth="1.3" />
      <line x1="60" y1="115" x2="300" y2="115" stroke="#D5D0C5" strokeWidth="1.4" />
      <text x="20" y="142" fill="#5D5A53" fontSize="9" fontFamily="JetBrains Mono, monospace">
        UGR &lt; 16 LINEAR OPTICS
      </text>
    </svg>
  );
}

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="py-24 md:py-28 bg-[#FAFAF8] border-b border-[#E2DED5]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#966B28] mb-3">
              04. Signature Architectural Commissions
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#181715] text-balance">
              Documented lighting and power performance across real spaces.
            </h2>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Hello Lamps & Lot, I would like to discuss a residential or commercial project similar to your portfolio.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#181715] border-b border-[#181715] pb-1 hover:text-[#966B28] hover:border-[#966B28] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Request Project Portfolio PDF</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CASE_STUDIES.map((study, index) => (
            <motion.article
              key={study.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border border-[#E2DED5] bg-[#FAFAF8] flex flex-col justify-between"
            >
              <div>
                <ArchitecturalSchematic variant={index} />

                <div className="p-6 md:p-7">
                  <div className="flex items-center gap-2 text-xs text-[#5D5A53] mb-2.5">
                    <span>{study.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.sector}</span>
                  </div>

                  <h3 className="font-display text-2xl leading-snug text-[#181715] font-medium mb-3">
                    {study.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#5D5A53] mb-4">{study.scope}</p>

                  <p className="text-xs leading-relaxed text-[#181715] bg-[#F2EFE9] p-4 border border-[#E2DED5]">
                    {study.notes}
                  </p>
                </div>
              </div>

              <div className="px-6 md:px-7 py-5 border-t border-[#E2DED5] grid grid-cols-3 gap-3 bg-[#FAFAF8]">
                {study.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-base font-medium text-[#181715] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-[11px] leading-tight text-[#5D5A53] mt-1">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
