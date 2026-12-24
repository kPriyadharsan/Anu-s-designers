import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { HairlineLink } from '../components/common/HairlineLink.jsx';

export function NotFoundPage() {
  useDocumentTitle("Page Not Found — Anu's Designers");

  return (
    <section className="editorial-section min-h-[72vh] bg-ivory pt-36 text-charcoal sm:pt-44">
      <div className="editorial-container">
        <p className="editorial-eyebrow mb-5 text-burgundy">404</p>
        <h1 className="font-display text-[clamp(2.8rem,6vw,5rem)] font-normal leading-[1.04]">
          This page could not be found.
        </h1>
        <p className="mt-6 max-w-[46ch] text-[1.05rem] leading-[1.7] text-charcoal/72">
          The route you requested is not part of the Anu&apos;s Designers website.
        </p>
        <div className="mt-10">
          <HairlineLink to="/" tone="dark">
            Return to Homepage
          </HairlineLink>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
