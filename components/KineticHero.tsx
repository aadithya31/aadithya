'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, Terminal } from 'lucide-react';
import { IMPACT_METRICS, KINETIC_LETTERS, PROFILE } from '@/lib/profile-data';

interface KineticHeroProps {
  onOpenChat: () => void;
}

export function KineticHero({ onOpenChat }: KineticHeroProps) {
  const [readout, setReadout] = useState('Glyph: A · Ready');
  const [waveTick, setWaveTick] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [proximity, setProximity] = useState<number[]>(() =>
    KINETIC_LETTERS.map(() => 0)
  );
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const waveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // const triggerLetterWave = useCallback(() => {
  //   setWaveTick((prev) => prev + 1);
  //   if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
  //   waveTimerRef.current = setTimeout(() => {
  //     setWaveTick(0);
  //   }, 1450);
  // }, []);

  useEffect(() => {
    return () => {
      if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    };
  }, []);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const mouseX = e.clientX;
    const next = letterRefs.current.map((el) => {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const dist = Math.abs(mouseX - centerX);
      if (dist < 140) {
        return (140 - dist) / 140;
      }
      return 0;
    });
    setProximity(next);
  };

  const handleStageMouseLeave = () => {
    setProximity(KINETIC_LETTERS.map(() => 0));
    setActiveIndex(null);
  };

  const handleLetterHover = (idx: number) => {
    setActiveIndex(idx);
    setReadout(KINETIC_LETTERS[idx].story);
  };

  // const handleLetterClick = (idx: number) => {
  //   setActiveIndex(idx);
  //   setReadout(KINETIC_LETTERS[idx].story);
  //   triggerLetterWave();
  // };

  const isWaving = waveTick > 0;

  return (
    <section className="border-b border-grey-rule">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 sm:py-12 md:py-16 flex flex-col gap-6 md:gap-8">
        {/* Top info bar */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-3 sm:pb-4 border-b border-grey-rule">
          <div className="flex items-center gap-2 min-w-0">
            <Terminal className="w-4 h-4 text-accent-crimson shrink-0" aria-hidden="true" />
            <span className="font-label text-xs text-grey-score">{PROFILE.roleLine}</span>
          </div>
          {/* <button
            type="button"
            onClick={triggerLetterWave}
            className="inline-flex items-center gap-1.5 min-h-10 sm:min-h-0 py-1 font-label text-xs text-dark-primary hover:text-dark-on-surface transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Replay Letter Wave</span>
          </button> */}
        </div>

        {/* Monumental Kinetic Name Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="py-5 sm:py-8 md:py-10 border-b border-grey-rule"
        >
          <p className="font-label text-xs text-grey-score mb-3">
            Interactive Type Stage · Hover or tap any letter
          </p>

          <h1
            aria-label="AADITHYA AMAN"
            className="font-display font-bold text-[clamp(2rem,1.1rem+5.2vw,5rem)] text-dark-on-surface flex flex-wrap items-baseline gap-x-4 sm:gap-x-8 md:gap-x-10 gap-y-2 leading-none tracking-[-0.04em]"
          >
            {[
              { start: 0, end: 8 },
              { start: 8, end: KINETIC_LETTERS.length },
            ].map((word) => (
              <span
                key={word.start}
                className="inline-flex items-baseline gap-0.5 sm:gap-1.5 md:gap-3"
              >
                {KINETIC_LETTERS.slice(word.start, word.end).map((item, offset) => {
                  const idx = word.start + offset;
                  const factor = proximity[idx] ?? 0;
                  const isHovered = activeIndex === idx;
                  const liftY = isHovered ? -16 : factor * -14;
                  const scaleVal = isHovered ? 1.12 : 1 + factor * 0.1;
                  const rotateVal = isHovered ? -2 : 0;

                  const colorClass =
                    item.accent === 'crimson'
                      ? 'text-accent-crimson'
                      : item.accent === 'primary'
                      ? 'text-dark-primary'
                      : 'text-dark-on-surface';

                  return (
                    <motion.span
                      key={`${item.glyph}-${idx}-${waveTick}`}
                      ref={(el) => {
                        letterRefs.current[idx] = el;
                      }}
                      role="button"
                      tabIndex={0}
                      onMouseEnter={() => handleLetterHover(idx)}
                      onFocus={() => handleLetterHover(idx)}
                      onClick={() => handleLetterClick(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleLetterClick(idx);
                        }
                      }}
                      initial={
                        isWaving
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 36, scale: 0.92 }
                      }
                      animate={
                        isWaving
                          ? {
                              y: [0, -20, 0],
                              scale: [1, 1.09, 1],
                              transition: {
                                duration: 0.62,
                                delay: idx * 0.06,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            }
                          : {
                              opacity: 1,
                              y: liftY,
                              scale: scaleVal,
                              rotate: rotateVal,
                              transition: {
                                opacity: { duration: 0.55, delay: idx * 0.055 },
                                y: { type: 'spring', stiffness: 360, damping: 24 },
                                scale: { type: 'spring', stiffness: 360, damping: 24 },
                                rotate: { type: 'spring', stiffness: 360, damping: 24 },
                              },
                            }
                      }
                      className={`inline-block cursor-pointer select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary rounded-sm ${colorClass}`}
                    >
                      {item.glyph}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>

          <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-4">
            <p className="font-headline text-lg sm:text-xl md:text-2xl font-semibold text-dark-on-surface-variant leading-snug tracking-[-0.015em] text-balance">
              {PROFILE.subtitle}
            </p>
            <span
              className="font-label text-xs text-grey-score transition-colors duration-150 break-words"
              aria-live="polite"
            >
              {readout}
            </span>
          </div>
        </div>

        {/* Summary, Dual CTAs & Grey-Scored Impact Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <p className="font-body text-base md:text-lg leading-relaxed text-dark-on-surface-variant max-w-prose text-pretty">
              {PROFILE.summary}
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onOpenChat}
                className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-bold border border-accent-crimson transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ask AI About Me</span>
              </button>

              <a
                href="#experience"
                className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-dark-surface-container text-dark-on-surface font-label text-sm font-bold border border-grey-rule transition-colors duration-150 ease-out hover:border-dark-primary hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary whitespace-nowrap shrink-0"
              >
                <span>View Experience</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 border border-grey-rule rounded-md bg-dark-surface-container-low overflow-hidden">
            {IMPACT_METRICS.map((metric, idx) => {
              const borderClasses =
                idx === 0
                  ? 'border-r border-b border-grey-rule'
                  : idx === 1
                  ? 'border-b border-grey-rule'
                  : idx === 2
                  ? 'border-r border-grey-rule'
                  : '';

              return (
                <div
                  key={metric.label}
                  className={`p-4 sm:p-5 md:p-6 flex flex-col gap-1 min-w-0 ${borderClasses}`}
                >
                  <span
                    className={`font-display font-bold text-xl sm:text-2xl md:text-4xl tracking-tight tabular-nums ${
                      metric.highlight ? 'text-dark-primary' : 'text-dark-on-surface'
                    }`}
                  >
                    {metric.value}
                  </span>
                  <span className="font-label text-xs text-grey-score leading-snug">
                    {metric.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
