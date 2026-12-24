export function BrandMark({ tone = 'light', compact = false }) {
  const isLight = tone === 'light';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center border ${
          isLight
            ? 'border-gold/65 text-ivory'
            : 'border-charcoal/28 text-charcoal'
        }`}
      >
        <span className="font-display text-[1.1rem] font-bold leading-none">A</span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.15rem] font-semibold leading-none tracking-[-0.02em] ${
            isLight ? 'text-ivory' : 'text-charcoal'
          }`}
        >
          Anu&apos;s Designers
        </span>
        {!compact && (
          <span
            className={`mt-1.5 font-sans text-[0.75rem] font-medium leading-none tracking-[0.04em] ${
              isLight ? 'text-ivory/80' : 'text-charcoal/70'
            }`}
          >
            Salem · Tamil Nadu
          </span>
        )}
      </span>
    </span>
  );
}
