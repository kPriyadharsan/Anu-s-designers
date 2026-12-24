export function SectionHeader({
  eyebrow,
  heading,
  summary,
  tone = 'dark',
  align = 'left',
  className = '',
}) {
  const isLight = tone === 'light';
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <p
          data-reveal
          className={`editorial-eyebrow mb-5 ${
            isLight ? 'text-gold' : 'text-burgundy'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        data-reveal
        className={`max-w-[18ch] font-display text-[clamp(2.4rem,5.2vw,4.6rem)] font-normal leading-[1.04] tracking-[-0.02em] ${
          isLight ? 'text-ivory' : 'text-charcoal'
        }`}
      >
        {heading}
      </h2>
      {summary && (
        <p
          data-reveal
          className={`mt-6 max-w-[54ch] text-[1rem] leading-[1.7] sm:text-[1.06rem] ${
            isLight ? 'text-ivory/74' : 'text-charcoal/72'
          }`}
        >
          {summary}
        </p>
      )}
    </div>
  );
}
