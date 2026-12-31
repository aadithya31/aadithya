'use client';

import { motion } from 'motion/react';
import { SKILL_GROUPS } from '@/lib/profile-data';

interface SkillsSectionProps {
  onAskPreset: (question: string) => void;
}

export function SkillsSection({ onAskPreset }: SkillsSectionProps) {
  return (
    <section id="skills" className="border-b border-grey-rule scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16 flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-grey-rule">
          <div>
            <span className="font-label text-xs text-dark-primary">
              Capabilities Matrix
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-semibold text-dark-on-surface mt-1 tracking-tight text-balance">
              Technical Stack
            </h2>
          </div>
          <span className="font-label text-xs text-grey-score">
            Click any skill to ask the AI assistant
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="p-6 rounded-md bg-dark-surface-container-low border border-grey-rule flex flex-col gap-4"
            >
              <h3 className="font-title text-xl font-semibold text-dark-on-surface pb-3 border-b border-grey-rule">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() =>
                      onAskPreset(
                        `How has Aadithya used ${skill} in his engineering work?`
                      )
                    }
                    className="px-3 py-1.5 rounded-sm bg-dark-surface-container-high text-dark-on-surface border border-grey-rule font-label text-xs transition-colors duration-150 hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary cursor-pointer"
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
