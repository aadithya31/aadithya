import { MARQUEE_ITEMS } from '@/lib/profile-data';

export function TechMarquee() {
  const sequence = MARQUEE_ITEMS.join('   ·   ');

  return (
    <div
      className="border-b border-grey-rule bg-dark-surface-container-lowest py-3 overflow-hidden"
      aria-hidden="true"
    >
      <div className="kinetic-marquee-track font-label text-xs text-grey-score tracking-widest">
        <span className="px-6 whitespace-nowrap">{sequence}   ·</span>
        <span className="px-6 whitespace-nowrap">{sequence}   ·</span>
        <span className="px-6 whitespace-nowrap">{sequence}   ·</span>
        <span className="px-6 whitespace-nowrap">{sequence}   ·</span>
      </div>
    </div>
  );
}
