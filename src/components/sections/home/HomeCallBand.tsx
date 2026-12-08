import { MessageCircle, Phone } from 'lucide-react';
import LinkButton from '@/components/shared/LinkButton';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';

/** Closing band of the home page: one line, and the two quickest ways to reach us. */
export default function HomeCallBand() {
  return (
    <section className="bg-brand-yellow py-12 text-ink sm:py-16" aria-labelledby="home-call-heading">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 sm:px-10">
        <div className="max-w-xl">
          <h2 id="home-call-heading" className="text-balance font-display text-3xl font-bold leading-tight sm:text-4xl">
            Have a printing job in mind?
          </h2>
          <p className="mt-2 text-base text-ink/75">Call or message us — we reply the same day.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <LinkButton href={`tel:+${siteConfig.whatsappNumber}`} variant="primary" isExternal>
            <Phone className="h-4 w-4" aria-hidden="true" /> Call {siteConfig.phoneDisplay}
          </LinkButton>
          <LinkButton href={buildWhatsAppLink('Hi Design N Prints, I would like a quote.')} variant="whatsapp" isExternal>
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
