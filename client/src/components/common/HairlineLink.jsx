import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function HairlineLink({
  to,
  children,
  tone = 'dark',
  className = '',
  showArrow = true,
  onClick,
}) {
  const colorClasses =
    tone === 'light'
      ? 'text-ivory hover:text-gold-on-dark'
      : tone === 'wine'
        ? 'text-wine hover:text-ink'
        : tone === 'peacock'
          ? 'text-peacock hover:text-peacock-deep'
          : 'text-ink hover:text-peacock';

  return (
    <Link
      to={to || '/'}
      onClick={onClick}
      className={`group hairline-underline type-ui text-[0.75rem] ${colorClasses} ${className}`}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
