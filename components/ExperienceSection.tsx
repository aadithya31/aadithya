'use client';

import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { EXPERIENCE_ROLES, PROFILE } from '@/lib/profile-data';

interface ExperienceSectionProps {
  onAskPreset: (question: string) => void;
}

export function ExperienceSection({ onAskPreset }: ExperienceSectionProps) {
  const [featuredRole, ...otherRoles] = EXPERIENCE_ROLES;

  return (
    <section id="experience" className="border-b border-grey-rule scroll-mt-16 md:scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 sm:py-12 md:py-16 flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4 pb-4 border-b border-grey-rule">
          <div className="min-w-0">
            <span className="font-label text-xs text-dark-primary">
              {PROFILE.company} · {PROFILE.location}
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-dark-on-surface mt-1 tracking-tight text-balance">
              Engineering Experience
            </h2>
          </div>
          <span className="font-label text-xs text-grey-score tabular-nums">
            {PROFILE.companyTenure}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6">
          {/* Featured Senior Software Engineer Role */}
          {featuredRole && (
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 sm:p-6 md:p-8 rounded-md bg-dark-surface-container-low border border-grey-rule flex flex-col gap-4 sm:gap-5"
            >
              <header className="flex flex-wrap items-baseline justify-between gap-2 pb-3 sm:pb-4 border-b border-grey-rule">
                <div className="min-w-0">
                  <span className="font-label text-xs text-dark-primary tabular-nums">
                    {featuredRole.period}
                  </span>
                  <h3 className="font-title text-lg sm:text-xl font-semibold text-dark-on-surface mt-1 text-balance">
                    {featuredRole.title}
                  </h3>
                </div>
                {featuredRole.meta && (
                  <span className="font-label text-xs text-grey-score">
                    {featuredRole.meta}
                  </span>
                )}
              </header>

              {featuredRole.highlights && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                  {featuredRole.highlights.map((block) => (
                    <div
                      key={block.title}
                      className="p-3.5 sm:p-4 rounded bg-dark-surface-container border border-grey-rule"
                    >
                      <p className="font-label text-xs font-bold text-dark-primary mb-1.5">
                        {block.title}
                      </p>
                      <p className="font-body text-[15px] leading-relaxed text-dark-on-surface-variant text-pretty">
                        {block.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <footer className="pt-2 sm:pt-3 border-t border-grey-rule flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => onAskPreset(featuredRole.presetQuestion)}
                  className="inline-flex items-center gap-1.5 min-h-11 py-2 font-label text-sm font-bold text-dark-primary hover:underline underline-offset-4 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ask me about this role</span>
                </button>
              </footer>
            </motion.article>
          )}

          {/* Secondary Roles in 2-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {otherRoles.map((role, index) => (
              <motion.article
                key={role.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full p-4 sm:p-6 rounded-md bg-dark-surface-container-low border border-grey-rule flex flex-col justify-between gap-4 sm:gap-5"
              >
                <div className="flex flex-col gap-3.5 sm:gap-4">
                  <header className="pb-3 border-b border-grey-rule">
                    <span className="font-label text-xs text-grey-score tabular-nums">
                      {role.period}
                    </span>
                    <h3 className="font-title text-lg sm:text-xl font-semibold text-dark-on-surface mt-1 text-balance">
                      {role.title}
                    </h3>
                  </header>

                  {role.bullets && (
                    <ul className="flex flex-col gap-2.5 font-body text-[15px] leading-relaxed text-dark-on-surface-variant text-pretty">
                      {role.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="text-accent-crimson shrink-0" aria-hidden="true">
                            ·
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <footer className="pt-2 sm:pt-3 border-t border-grey-rule flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => onAskPreset(role.presetQuestion)}
                    className="inline-flex items-center gap-1.5 min-h-11 py-2 font-label text-sm font-bold text-dark-primary hover:underline underline-offset-4 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Ask me about this role</span>
                  </button>
                </footer>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
