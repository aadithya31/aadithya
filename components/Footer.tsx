import { PROFILE } from '@/lib/profile-data';

export function Footer() {
  return (
    <footer className="border-t border-grey-rule bg-dark-surface-container-lowest pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4">
        <span className="font-label text-xs text-grey-score">
          {PROFILE.name} · {PROFILE.location}
        </span>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-label text-xs text-grey-score">
          <a
            href={`mailto:${PROFILE.email}`}
            className="min-h-10 sm:min-h-0 inline-flex items-center hover:text-dark-primary transition-colors duration-150"
          >
            {PROFILE.email}
          </a>
          <a
            href={`tel:${PROFILE.phone.replace(/-/g, '')}`}
            className="min-h-10 sm:min-h-0 inline-flex items-center hover:text-dark-primary transition-colors duration-150 tabular-nums"
          >
            {PROFILE.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
