export function BrandMark({ tone = 'light', compact = false, condensed = false }) {
  const isLight = tone === 'light';

  return (
    <span
      className={`inline-flex origin-left items-center gap-3 select-none transition-transform duration-300 ease-[var(--ease-editorial)] ${
        condensed ? 'scale-[0.94]' : 'scale-100'
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-300 ${
          isLight
            ? 'border-gold-on-dark/70 text-ivory'
            : 'border-peacock/40 text-peacock'
        }`}
      >
        <span className="font-display text-[1.1rem] font-bold leading-none">A</span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-[1.15rem] font-semibold leading-none tracking-[-0.02em] transition-colors duration-300 ${
            isLight ? 'text-ivory' : 'text-ink'
          }`}
        >
          Anu&apos;s Designers
        </span>
        {!compact && (
          <span
            className={`mt-1.5 whitespace-nowrap font-sans text-[0.75rem] font-medium leading-none tracking-[0.04em] transition-colors duration-300 ${
              isLight ? 'text-sage/90' : 'text-ink-secondary'
            }`}
          >
            Salem · Tamil Nadu
          </span>
        )}
      </span>
    </span>
  );
}
