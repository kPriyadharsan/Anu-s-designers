import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { HairlineLink } from '../components/common/HairlineLink.jsx';

export function NotFoundPage() {
  useDocumentTitle(
    "Page Not Found — Anu's Designers",
    "The page you requested could not be found on Anu's Designers."
  );

  return (
    <section className="editorial-section min-h-[72vh] bg-ivory pt-36 text-ink sm:pt-44">
      <div className="editorial-container">
        <p className="editorial-eyebrow mb-5 text-wine">404</p>
        <h1 className="type-page text-ink">
          We couldn&apos;t find this page.
        </h1>
        <p className="type-body-lg mt-6 max-w-[46ch] text-ink-secondary">
          That link doesn&apos;t seem to exist. Head back home to see our work.
        </p>
        <div className="mt-10">
          <HairlineLink to="/" tone="peacock">
            Go Back Home
          </HairlineLink>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
