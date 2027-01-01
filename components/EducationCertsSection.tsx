'use client';

import { motion } from 'motion/react';
import { CERTIFICATION_ITEM, EDUCATION_ITEM } from '@/lib/profile-data';

export function EducationCertsSection() {
  return (
    <section id="education" className="border-b border-grey-rule scroll-mt-16 md:scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 sm:py-12 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
        {/* Education Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 sm:gap-6"
        >
          <div className="pb-4 border-b border-grey-rule">
            <span className="font-label text-xs text-dark-primary">
              Academic Foundation
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-dark-on-surface mt-1 tracking-tight text-balance">
              Education
            </h2>
          </div>

          <article className="flex-1 p-4 sm:p-6 rounded-md bg-dark-surface-container border border-grey-rule flex flex-col gap-3">
            <header className="flex flex-col gap-1 pb-3 border-b border-grey-rule">
              <span className="font-label text-xs text-dark-primary tabular-nums">
                {EDUCATION_ITEM.dateLabel}
              </span>
              <h3 className="font-title text-lg sm:text-xl font-semibold text-dark-on-surface text-balance">
                {EDUCATION_ITEM.title}
              </h3>
            </header>
            <div className="flex flex-col gap-2">
              <p className="font-body text-[15px] leading-relaxed text-dark-on-surface-variant text-pretty">
                {EDUCATION_ITEM.institution}
              </p>
              <p className="font-label text-xs leading-relaxed text-grey-score text-pretty">
                {EDUCATION_ITEM.details}
              </p>
            </div>
          </article>
        </motion.div>

        {/* Certifications Column */}
        <motion.div
          id="certifications"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 sm:gap-6 scroll-mt-16 md:scroll-mt-20"
        >
          <div className="pb-4 border-b border-grey-rule">
            <span className="font-label text-xs text-dark-primary">
              Verified Credentials
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-dark-on-surface mt-1 tracking-tight text-balance">
              Certifications
            </h2>
          </div>

          <article className="flex-1 p-4 sm:p-6 rounded-md bg-dark-surface-container border border-grey-rule flex flex-col gap-3">
            <header className="flex flex-col gap-1 pb-3 border-b border-grey-rule">
              <span className="font-label text-xs text-dark-primary tabular-nums">
                {CERTIFICATION_ITEM.dateLabel}
              </span>
              <h3 className="font-title text-lg sm:text-xl font-semibold text-dark-on-surface text-balance">
                {CERTIFICATION_ITEM.title}
              </h3>
            </header>
            <div className="flex flex-col gap-2">
              <p className="font-body text-[15px] leading-relaxed text-dark-on-surface-variant text-pretty">
                {CERTIFICATION_ITEM.institution}
              </p>
              <p className="font-label text-xs leading-relaxed text-grey-score text-pretty">
                {CERTIFICATION_ITEM.details}
              </p>
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
