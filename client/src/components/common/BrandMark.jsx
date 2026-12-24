export function BrandMark({ tone = 'light', compact = false }) {
  const isLight = tone === 'light';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        aria-hidden="true"
        className={`flex h-8 w-8 shrink-0 items-center justify-center border ${
          isLight
            ? 'border-gold/55 text-ivory'
            : 'border-charcoal/25 text-charcoal'
        }`}
      >
        <span className="font-display text-lg leading-none tracking-tight">A</span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.35rem] tracking-[0.01em] ${
            isLight ? 'text-ivory' : 'text-charcoal'
          }`}
        >
          Anu&apos;s Designers
        </span>
        {!compact && (
          <span
            className={`mt-1 font-sans text-[0.62rem] tracking-[0.22em] uppercase ${
              isLight ? 'text-ivory/65' : 'text-charcoal/58'
            }`}
          >
            Salem · Tamil Nadu
          </span>
        )}
      </span>
    </span>
  );
}
