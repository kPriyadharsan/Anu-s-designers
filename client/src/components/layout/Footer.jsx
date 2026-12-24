import { Link } from 'react-router-dom';
import { BrandMark } from '../common/BrandMark.jsx';
import { FOOTER_NAV_ITEMS } from '../../data/navigation.js';
import { ENQUIRY_CTA_CONTENT, SITE_META } from '../../data/siteContent.js';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/30 bg-peacock-deep text-ivory">
      <div className="editorial-container py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <BrandMark tone="light" />
            <p className="type-body mt-6 max-w-[38ch] text-sage/90">
              {SITE_META.category}.
              <br />
              {SITE_META.locationFull}.
            </p>
            <p className="editorial-eyebrow mt-6 max-w-[42ch] text-gold-on-dark">
              {SITE_META.conceptNotice}
            </p>
            <p className="type-caption mt-4 max-w-[42ch] text-sage/80">
              Official social links will appear here once verified by the studio.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="editorial-eyebrow text-gold-on-dark">Pages</h2>
            <ul className="mt-5 flex flex-col gap-2">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[36px] items-center text-[0.95rem] text-ivory/88 transition-colors hover:text-gold-on-dark"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="editorial-eyebrow text-gold-on-dark">Studio Info</h2>
            <dl className="mt-5 flex flex-col gap-4">
              {ENQUIRY_CTA_CONTENT.contactPlaceholders.map((item) => (
                <div key={item.label} className="border-b border-border/20 pb-3.5">
                  <dt className="editorial-eyebrow text-sage/80">
                    {item.label}
                  </dt>
                  <dd className="type-body mt-1 text-ivory/90">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="type-caption mt-16 flex flex-col gap-3 border-t border-border/20 pt-8 text-sage/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {SITE_META.businessName}. All rights reserved.
          </p>
          <p>
            Photos shown are real tailoring and embroidery work supplied for this site.
          </p>
        </div>
      </div>
    </footer>
  );
}
