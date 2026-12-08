import type { Metadata } from 'next';
import JsonLd from '@/components/shared/JsonLd';
import { buildBreadcrumbSchema, buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import { Suspense } from 'react';
// import ContactChannels from '@/components/sections/contact/ContactChannels';
import ContactHero from '@/components/sections/contact/ContactHero';
import FindUs from '@/components/sections/contact/FindUs';
import ScrollProgressBar from '@/components/shared/ScrollProgressBar';
import ContactForm from '@/components/sections/contact/ContactForm';
// import JobTicketForm from '@/components/sections/contact/JobTicketForm';
// import QuoteChecklist from '@/components/sections/contact/QuoteChecklist';
import Reveal from '@/components/shared/Reveal';
import { enquiryIntro } from '@/data/contactData';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Design N Prints | Design & Printing Services in Naroda, Ahmedabad',
  description:
    'Get a quote or visit us in Naroda, Ahmedabad. Call, WhatsApp or send an enquiry — we reply the same day.',
  path: '/contact',
  keywords: ['printing services Naroda contact', 'printing quote Ahmedabad', 'Design N Prints phone', 'printing services near me'],
});

/**
 * Contact — "the studio desk":
 * hero with live open/closed desk → four channels → job-ticket form with a live printed ticket →
 * what to have ready → how to find us.
 */
export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            name: 'Contact Design N Prints',
            description: 'Design, printing and packaging services in Ahmedabad, since 2008.',
            path: '/contact',
            pageType: 'ContactPage',
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <ContactHero />
      {/* <ContactChannels /> — "Pick your channel" (hidden: repeated the numbers, email and address) */}

      <section id="job-ticket" className="scroll-mt-24 bg-paper-deep/60 py-16 sm:py-24" aria-labelledby="ticket-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          {/* Job-ticket version — hidden for now (uncomment to restore, and swap the import above)
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Start a job ticket</p>
            <h2 id="ticket-heading" className="mt-3 text-balance font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
              Fill it in. Watch it print.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/70">
              Four quick steps. Your answers appear on the ticket as you go — then it opens in WhatsApp, ready to send.
            </p>
          </Reveal>

          <div className="mt-12">
            <Suspense fallback={<p className="text-sm text-muted">Loading the ticket…</p>}>
              <JobTicketForm />
            </Suspense>
          </div>
          */}

          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Send an enquiry</p>
              <h2 id="ticket-heading" className="mt-3 text-balance font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
                Tell us what you need.
              </h2>
              <div className="mt-5 max-w-lg space-y-4 text-base leading-relaxed text-ink/70">
                {enquiryIntro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Suspense fallback={<p className="text-center text-sm text-muted">Loading the form…</p>}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      {/* <QuoteChecklist /> — "Before you send" (hidden for now) */}
      <FindUs />
      {/* fixed-position pieces stay last: Next.js scrolls to the first element of a page on navigation */}
      <ScrollProgressBar />
    </>
  );
}
