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
      ? 'text-ivory hover:text-gold'
      : tone === 'burgundy'
        ? 'text-burgundy hover:text-charcoal'
        : 'text-charcoal hover:text-burgundy';

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.4}
          aria-hidden="true"
        />
      )}
    </>
  );

  const classes = `group hairline-underline font-sans text-[0.75rem] font-medium tracking-[0.18em] uppercase ${colorClasses} ${className}`;

  if (to?.startsWith('/#')) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <Link to={to || '/'} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
