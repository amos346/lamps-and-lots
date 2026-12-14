import { motion, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS, TESTIMONIALS } from '../data/lightingData';

export function ProcessTestimonialsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="process" className="py-24 md:py-28 bg-[#F2EFE9] border-b border-[#E2DED5]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: 4-Stage Turnkey Process */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10"
            >
              <p className="text-xs font-medium tracking-[0.14em] text-[#966B28] mb-3">
                05. From Blueprint to Illumination
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#181715] text-balance">
                A four-stage schedule with zero contractor guesswork.
              </h2>
            </motion.div>

            <div className="divide-y divide-[#D5D0C5] border-y border-[#D5D0C5]">
              {PROCESS_STEPS.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-6 grid grid-cols-12 gap-4 items-start"
                >
                  <div className="col-span-3 sm:col-span-2">
                    <span className="font-mono text-sm font-medium text-[#966B28] tabular-nums">
                      {step.number}.
                    </span>
                    <p className="font-mono text-[11px] text-[#5D5A53] mt-1 tabular-nums">
                      {step.duration}
                    </p>
                  </div>

                  <div className="col-span-9 sm:col-span-10">
                    <h3 className="font-display text-2xl text-[#181715] font-medium mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5D5A53]">{step.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Attributable Client Testimonials */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10"
            >
              <p className="text-xs font-medium tracking-[0.14em] text-[#966B28] mb-3">
                06. Client &amp; Architect Perspectives
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#181715] text-balance">
                Trusted by architects, developers, and private estates.
              </h2>
            </motion.div>

            <div className="space-y-5">
              {TESTIMONIALS.map((item, idx) => (
                <motion.blockquote
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.48,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-[#FAFAF8] border border-[#E2DED5] p-6 md:p-7"
                >
                  <p className="text-sm md:text-[15px] leading-relaxed text-[#181715] mb-5">
                    “{item.quote}”
                  </p>

                  <footer className="pt-4 border-t border-[#E2DED5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-[#181715]">{item.author}</p>
                      <p className="text-xs text-[#5D5A53]">
                        {item.role} · {item.organization}
                      </p>
                    </div>
                    <p className="font-mono text-[11px] text-[#966B28] sm:text-right">
                      {item.outcome}
                    </p>
                  </footer>
                </motion.blockquote>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
