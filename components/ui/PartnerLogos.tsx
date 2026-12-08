export function PartnerLogos() {
  return (
    <div className="grid grid-cols-2 items-center gap-8 sm:grid-cols-3 md:grid-cols-5">
      {/* Northstar */}
      <div className="flex items-center justify-center gap-2 text-muted/80 transition-colors hover:text-ink">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
        </svg>
        <span className="text-lg font-bold tracking-tight">northstar</span>
      </div>

      {/* Timberline */}
      <div className="flex items-center justify-center gap-2 text-muted/80 transition-colors hover:text-ink">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3L4 19H20L12 3ZM12 8.5L16.2 17H7.8L12 8.5Z" />
        </svg>
        <span className="text-lg font-bold tracking-tight">Timberline</span>
      </div>

      {/* Clearwater */}
      <div className="flex items-center justify-center gap-2 text-muted/80 transition-colors hover:text-ink">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M3 12C5.5 8.5 8.5 8.5 11 12C13.5 15.5 16.5 15.5 19 12" strokeLinecap="round" />
          <path d="M5 17C7.5 14 10.5 14 13 17C15.5 20 18.5 20 21 17" strokeLinecap="round" />
        </svg>
        <span className="text-lg font-bold tracking-tight">Clearwater</span>
      </div>

      {/* Fieldwork */}
      <div className="flex items-center justify-center gap-2 text-muted/80 transition-colors hover:text-ink">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="2" />
          <rect x="13" y="3" width="8" height="8" rx="2" opacity="0.55" />
          <rect x="3" y="13" width="8" height="8" rx="2" opacity="0.55" />
          <rect x="13" y="13" width="8" height="8" rx="2" />
        </svg>
        <span className="text-lg font-bold tracking-tight">Fieldwork</span>
      </div>

      {/* Harborline */}
      <div className="col-span-2 flex items-center justify-center gap-2 text-muted/80 transition-colors hover:text-ink sm:col-span-1">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fillOpacity="0.2" />
          <circle cx="12" cy="12" r="4.5" />
        </svg>
        <span className="text-lg font-bold tracking-tight">Harborline</span>
      </div>
    </div>
  );
}
