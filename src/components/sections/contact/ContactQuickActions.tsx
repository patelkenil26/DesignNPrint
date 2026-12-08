'use client';

import { MessageCircle, Phone } from 'lucide-react';
import LinkButton from '@/components/shared/LinkButton';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';

/**
 * Thumb-reach actions for phones, right under the headline: the lowest-effort ways to reach us come first, before
 * anyone has to read or scroll.
 */
export default function ContactQuickActions() {
  return (
    <div className="mt-7 lg:hidden">
      <div className="flex flex-col gap-3 min-[420px]:flex-row">
        <LinkButton
          href={buildWhatsAppLink('Hi Design N Prints, I would like a quote.')}
          isExternal
          variant="whatsapp"
          className="animate-ring-pulse flex-1"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp us
        </LinkButton>
        <LinkButton href={`tel:+${siteConfig.whatsappNumber}`} variant="outline" className="flex-1">
          <Phone className="h-4 w-4" /> Call now
        </LinkButton>
      </div>
    </div>
  );
}
