import type { Metadata } from 'next';
import JsonLd from '@/components/shared/JsonLd';
import { buildBreadcrumbSchema, buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import AboutHero from '@/components/sections/About/AboutHero';
// import AboutManifesto from '@/components/sections/About/AboutManifesto';
// import AboutRange from '@/components/sections/About/AboutRange';
import AboutStats from '@/components/sections/About/AboutStats';
// import AboutStory from '@/components/sections/About/AboutStory';
import AboutTimeline from '@/components/sections/About/AboutTimeline';
// import AboutValues from '@/components/sections/About/AboutValues';
// import AboutVisit from '@/components/sections/About/AboutVisit';
import ProductMarquee from '@/components/sections/Services/ProductMarquee';
// import QuoteBand from '@/components/shared/QuoteBand';
import ScrollProgressBar from '@/components/shared/ScrollProgressBar';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Design N Prints | Design & Printing Services in Ahmedabad Since 2008',
  description:
    'Design N Prints provides design and printing services in Ahmedabad, with fine-quality printing and supporting services for commerce and industry of Gujarat since 2008.',
  path: '/about',
  keywords: ['about Design N Prints', 'design and printing services Ahmedabad', 'printing services since 2008', 'Naroda printing services'],
});

/**
 * About — who we are in the first screen, then:
 * how we work → numbers → a journey line that prints as you scroll → the products.
 */
export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            name: 'About Design N Prints',
            description: 'Design, printing and packaging services in Ahmedabad, since 2008.',
            path: '/about',
            pageType: 'AboutPage',
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
      <AboutHero />
      {/* <AboutManifesto /> — "What we stand for" (hidden: repeated what the hero already says) */}
      {/* <AboutStory /> — "How we work" (hidden: repeated the hero and the timeline) */}
      <AboutStats />
      {/* <AboutValues /> */}
      <AboutTimeline />
      <ProductMarquee />
      {/* <AboutRange /> — "What we do" (hidden for now) */}
      {/* <AboutVisit /> — "Come and see" (hidden for now) */}
      {/* <QuoteBand /> — "Ready to print something remarkable?" (hidden for now) */}
      {/* fixed-position pieces stay last: Next.js scrolls to the first element of a page on navigation */}
      <ScrollProgressBar />
    </>
  );
}
