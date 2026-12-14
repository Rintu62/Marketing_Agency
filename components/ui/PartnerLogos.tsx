export function PartnerLogos() {
  return (
    <div className="grid grid-cols-2 items-center gap-7 sm:grid-cols-3 md:grid-cols-5">
      {/* Razorpay */}
      <div className="flex items-center justify-center gap-2 text-muted transition-colors hover:text-ink">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14.5 2L7.5 14H12.5L9.5 22L17.5 9.5H12.5L14.5 2Z" />
        </svg>
        <span className="text-base font-extrabold tracking-tight sm:text-lg">Razorpay</span>
      </div>

      {/* Mamaearth */}
      <div className="flex items-center justify-center gap-2 text-muted transition-colors hover:text-ink">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M12 20C16.5 20 19.5 16.5 19.5 11.5C19.5 7 16 4 12 4C8 4 4.5 7 4.5 11.5C4.5 16.5 7.5 20 12 20Z" />
          <path d="M12 8C10 10.5 10 14 12 16C14 14 14 10.5 12 8Z" fill="currentColor" stroke="none" />
        </svg>
        <span className="text-base font-extrabold tracking-tight sm:text-lg">mamaearth</span>
      </div>

      {/* boAt */}
      <div className="flex items-center justify-center gap-2 text-muted transition-colors hover:text-ink">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3L4 19H20L12 3ZM12 9.5L15.4 16.5H8.6L12 9.5Z" />
        </svg>
        <span className="text-base font-extrabold tracking-tight sm:text-lg">boAt</span>
      </div>

      {/* CRED */}
      <div className="flex items-center justify-center gap-2 text-muted transition-colors hover:text-ink">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M4 5H20V13C20 17.5 16.5 20 12 21C7.5 20 4 17.5 4 13V5Z" />
          <path d="M9 10.5H15M9 14H13" strokeLinecap="round" />
        </svg>
        <span className="text-base font-extrabold tracking-widest sm:text-lg">CRED</span>
      </div>

      {/* Zepto */}
      <div className="col-span-2 flex items-center justify-center gap-2 text-muted transition-colors hover:text-ink sm:col-span-1">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M5 7H19L6 17H19" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-base font-extrabold tracking-tight sm:text-lg">zepto</span>
      </div>
    </div>
  );
}
