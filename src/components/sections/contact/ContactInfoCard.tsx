'use client';

import { Mail, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';
import { useBusinessStatus } from '@/lib/useBusinessStatus';

const phoneNumbers = [
  { number: siteConfig.whatsappNumber, display: siteConfig.phoneDisplay },
  { number: siteConfig.secondaryPhoneNumber, display: siteConfig.secondaryPhoneDisplay },
];

const linkClasses =
  'inline-flex items-center gap-3 py-1.5 text-sm font-semibold transition-colors [overflow-wrap:anywhere] hover:text-brand-blue active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue';

/** Plain contact details: open / closed right now, phone numbers, WhatsApp, email and the weekly timings. */
export default function ContactInfoCard() {
  const status = useBusinessStatus();

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl bg-white p-6 text-ink shadow-lg ring-1 ring-ink/10 sm:p-8">
      <h2 className="font-display text-xl font-bold">Contact details</h2>

      <p className="mt-3 flex min-h-6 items-center gap-2 text-sm font-medium" role="status">
        <span
          className={`h-2.5 w-2.5 shrink-0 rounded-full ${status?.isOpen ? 'bg-whatsapp' : 'bg-ink/30'}`}
          aria-hidden="true"
        />
        {status ? status.statusText : 'Checking timings…'}
      </p>

      <ul className="mt-5 space-y-1 border-t border-ink/10 pt-4">
        {phoneNumbers.map((phone) => (
          <li key={phone.number}>
            <a
              href={`tel:+${phone.number}`}
              className="inline-flex items-center gap-3 py-1.5 font-display text-lg font-bold transition-colors hover:text-brand-blue active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {phone.display}
            </a>
          </li>
        ))}
        <li>
          <a
            href={buildWhatsAppLink('Hi Design N Print, I would like a quote.')}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClasses}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Message us on WhatsApp
          </a>
        </li>
        <li>
          <a href={`mailto:${siteConfig.email}`} className={linkClasses}>
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            {siteConfig.email}
          </a>
        </li>
      </ul>

      <dl className="mt-4 space-y-2 border-t border-ink/10 pt-4 text-sm">
        {siteConfig.workingHours.map((slot) => (
          <div key={slot.label} className="flex justify-between gap-4">
            <dt className="text-muted">{slot.label}</dt>
            <dd className="font-semibold">{slot.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
