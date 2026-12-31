import { PROFILE } from '@/lib/profile-data';

export function Footer() {
  return (
    <footer className="border-t border-grey-rule bg-dark-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
        <span className="font-label text-xs text-grey-score">
          {PROFILE.name} · {PROFILE.location}
        </span>

        <div className="flex flex-wrap items-center gap-6 font-label text-xs text-grey-score">
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-dark-primary transition-colors duration-150"
          >
            {PROFILE.email}
          </a>
          <a
            href={`tel:${PROFILE.phone.replace(/-/g, '')}`}
            className="hover:text-dark-primary transition-colors duration-150 tabular-nums"
          >
            {PROFILE.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
