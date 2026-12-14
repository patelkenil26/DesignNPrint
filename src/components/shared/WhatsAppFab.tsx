'use client';

import { usePathname } from 'next/navigation';
import { FaWhatsapp } from 'react-icons/fa';
import { buildWhatsAppLink } from '@/data/siteConfig';

/** Always-reachable WhatsApp button (bottom-left) with a GPU-composited label chip on hover / focus. */
export default function WhatsAppFab() {
  const pathname = usePathname();
  // On mobile product detail pages, ProductStickyCta already provides a dedicated bottom WhatsApp bar.
  const hideBelowLg = pathname.startsWith('/services/') && pathname !== '/services';

  return (
    <a
      href={buildWhatsAppLink('Hi Design N Prints, I would like to know more.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Design N Prints on WhatsApp"
      className={`group fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-ink shadow-xl transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-2xl active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:bottom-5 sm:left-5 sm:h-14 sm:w-14 ${
        hideBelowLg ? 'max-lg:hidden' : ''
      }`}
    >
      <span className="absolute inset-2 animate-ping rounded-full bg-whatsapp opacity-40 motion-reduce:hidden" aria-hidden="true" />
      <FaWhatsapp size={26} className="relative" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-white shadow-lg opacity-0 -translate-x-2 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block"
      >
        Chat with us
      </span>
    </a>
  );
}
