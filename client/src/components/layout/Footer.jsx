import { Link } from 'react-router-dom';
import { BrandMark } from '../common/BrandMark.jsx';
import { FOOTER_NAV_ITEMS } from '../../data/navigation.js';
import { ENQUIRY_CTA_CONTENT, SITE_META } from '../../data/siteContent.js';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory border-t border-ivory/10">
      <div className="editorial-container py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <BrandMark tone="light" />
            <p className="mt-6 max-w-[36ch] text-[0.95rem] leading-[1.7] text-ivory/70">
              {SITE_META.category}.
              <br />
              {SITE_META.locationFull}.
            </p>
            <p className="mt-5 max-w-[40ch] font-sans text-[0.72rem] tracking-[0.14em] uppercase text-gold/80">
              {SITE_META.milestoneNote}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="editorial-eyebrow text-gold">Navigation</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[0.92rem] text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="editorial-eyebrow text-gold">Studio Details (Pending)</h2>
            <dl className="mt-5 flex flex-col gap-4 text-[0.9rem]">
              {ENQUIRY_CTA_CONTENT.contactPlaceholders.map((item) => (
                <div key={item.label} className="border-b border-ivory/10 pb-3">
                  <dt className="font-sans text-[0.68rem] tracking-[0.18em] uppercase text-ivory/48">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-ivory/72">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/12 pt-8 text-[0.78rem] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {SITE_META.businessName}. All rights reserved.
          </p>
          <p>
            Visuals displayed in M01 are temporary editorial placeholders.
          </p>
        </div>
      </div>
    </footer>
  );
}
