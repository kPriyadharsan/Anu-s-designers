export function SectionHeader({
  eyebrow,
  heading,
  summary,
  tone = 'dark',
  align = 'left',
  className = '',
}) {
  const isLight = tone === 'light';
  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <p
          data-reveal
          className={`editorial-eyebrow mb-4 ${
            isLight ? 'text-gold-on-dark' : 'text-peacock'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        data-reveal
        className={`type-section max-w-[18ch] ${
          isLight ? 'text-ivory' : 'text-ink'
        }`}
      >
        {heading}
      </h2>
      {summary && (
        <p
          data-reveal
          className={`type-body-lg mt-[var(--gap-heading-body)] max-w-[58ch] ${
            isLight ? 'text-sage/90' : 'text-ink-secondary'
          }`}
        >
          {summary}
        </p>
      )}
    </div>
  );
}
