'use client';

import { motion } from 'motion/react';
import { CERTIFICATION_ITEM, EDUCATION_ITEM } from '@/lib/profile-data';

export function EducationCertsSection() {
  return (
    <section id="education" className="border-b border-grey-rule scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Education Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          <div className="pb-4 border-b border-grey-rule">
            <span className="font-label text-xs text-dark-primary">
              Academic Foundation
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-semibold text-dark-on-surface mt-1 tracking-tight">
              Education
            </h2>
          </div>

          <article className="flex-1 p-6 rounded-md bg-dark-surface-container border border-grey-rule flex flex-col gap-3">
            <header className="flex flex-col gap-1 pb-3 border-b border-grey-rule">
              <span className="font-label text-xs text-dark-primary tabular-nums">
                {EDUCATION_ITEM.dateLabel}
              </span>
              <h3 className="font-title text-xl font-semibold text-dark-on-surface">
                {EDUCATION_ITEM.title}
              </h3>
            </header>
            <div className="flex flex-col gap-2">
              <p className="font-body text-[15px] leading-relaxed text-dark-on-surface-variant">
                {EDUCATION_ITEM.institution}
              </p>
              <p className="font-label text-xs leading-relaxed text-grey-score">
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
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 scroll-mt-20"
        >
          <div className="pb-4 border-b border-grey-rule">
            <span className="font-label text-xs text-dark-primary">
              Verified Credentials
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-semibold text-dark-on-surface mt-1 tracking-tight">
              Certifications
            </h2>
          </div>

          <article className="flex-1 p-6 rounded-md bg-dark-surface-container border border-grey-rule flex flex-col gap-3">
            <header className="flex flex-col gap-1 pb-3 border-b border-grey-rule">
              <span className="font-label text-xs text-dark-primary tabular-nums">
                {CERTIFICATION_ITEM.dateLabel}
              </span>
              <h3 className="font-title text-xl font-semibold text-dark-on-surface">
                {CERTIFICATION_ITEM.title}
              </h3>
            </header>
            <div className="flex flex-col gap-2">
              <p className="font-body text-[15px] leading-relaxed text-dark-on-surface-variant">
                {CERTIFICATION_ITEM.institution}
              </p>
              <p className="font-label text-xs leading-relaxed text-grey-score">
                {CERTIFICATION_ITEM.details}
              </p>
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
