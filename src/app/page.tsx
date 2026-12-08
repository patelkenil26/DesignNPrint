import type { Metadata } from 'next';
import ScrollProgressBar from '@/components/shared/ScrollProgressBar';
import SmoothScrollProvider from '@/components/shared/SmoothScrollProvider';
// import TypeMarquee from '@/components/shared/TypeMarquee'; // hidden for now
import HeroPrintDrop from '@/components/sections/home/HeroPrintDrop';
// import TrustStrip from '@/components/sections/home/TrustStrip'; // hidden for now
import CategoryExplorer from '@/components/sections/home/CategoryExplorer';
import MobileCategoryScroller from '@/components/sections/home/MobileCategoryScroller';
import ClientLogos from '@/components/sections/home/ClientLogos';
// import ProductShowcase from '@/components/sections/home/ProductShowcase';
// import MobileProductShowcase from '@/components/sections/home/MobileProductShowcase';
// import HomeInvitations from '@/components/sections/home/HomeInvitations'; // video invitations (hidden for now)
// import JobTicket from '@/components/sections/home/JobTicket';
import IndustriesSection from '@/components/sections/home/IndustriesSection';
// import IndustriesCompact from '@/components/sections/home/IndustriesCompact'; // swipeable row — replaced by the scroll-stacking cards
import ProofSection from '@/components/sections/home/ProofSection';
// import HomeCallBand from '@/components/sections/home/HomeCallBand'; // the footer now carries this call-to-action
// import StartPaths from '@/components/sections/home/StartPaths';
// import HomeFaq from '@/components/sections/home/HomeFaq';
// import QuoteLaunch from '@/components/sections/home/QuoteLaunch';
// import HomeSeoCopy from '@/components/sections/home/HomeSeoCopy';
import JsonLd from '@/components/shared/JsonLd';
import { productCatalog } from '@/data/productCatalog';
import { siteConfig } from '@/data/siteConfig';
// import { getAllProductCards } from '@/lib/productCards'; // only used by the "full range" showcase
import { buildBreadcrumbSchema, buildItemListSchema, buildPageMetadata, buildWebPageSchema } from '@/lib/seo';

// Title, description and Open Graph come from the root layout; only the canonical is set here.
// (FAQPage schema is emitted by the shared FaqAccordion.)
export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.seoTitle,
  description: siteConfig.seoDescription,
  path: '/',
  keywords: [...siteConfig.seoKeywords],
});

/**
 * Home page — every section answers one question, in the order a buyer asks them, and each one moves differently:
 *  1. Hero print-drop    WOW      — product proofs print in as CMYK ink plates snap into register
 *  2. Trust strip        SAFE?    — five promises pop in, CMYK underlines draw themselves
 *  3. Category explorer  WHAT     — six family panels; the hovered one opens wide
 *  4. Product showcase   WHAT+    — all products, each shown once, dealt like cards in category order
 *  5. Type marquee       —        — oversized "Design · Print · Finish · Pack · Deliver" band
 *  6. Invitations        WOW+     — a swipeable rail of video invitations that play as they reach the centre (hidden for now)
 *  7. Job ticket         HOW      — a job ticket prints out of a slot as you scroll, ticking off each step
 *  8. Industries         FOR ME?  — cards that pile up as you scroll
 *  9. Proof              TRUST    — counting numbers + a review spotlight
 * 10. Start paths        NEXT     — toggle between "I have a design" / "I need a design"
 * 11. FAQ                DOUBTS   — proof, price, turnaround, MOQ, delivery
 * 12. Quote launch       ACT      — pick products, slide to send the quote on WhatsApp
 */
export default function Home() {
  // const productCards = getAllProductCards();
  return (
    <SmoothScrollProvider>
      <JsonLd
        data={[
          buildWebPageSchema({ name: siteConfig.seoTitle, description: siteConfig.seoDescription, path: '/' }),
          buildItemListSchema(
            'Printing and packaging products',
            productCatalog.map((product) => ({ name: `${product.name} printing`, path: `/services/${product.slug}` })),
          ),
          buildBreadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />
      <HeroPrintDrop />
      {/* <TrustStrip /> — promises strip (hidden for now) */}
      {/* <div className="hidden lg:block">
        <CategoryExplorer />
      </div>
      <div className="lg:hidden">
        <MobileCategoryScroller />
      </div> */}
      {/* "The full range" section — hidden from the UI for now (code kept, uncomment to restore)
      <div className="hidden lg:block">
        <ProductShowcase products={productCards} />
      </div>
      <div className="lg:hidden">
        <MobileProductShowcase products={productCards} />
      </div>
      */}
      {/* <TypeMarquee /> — scrolling words band (hidden for now) */}
      {/* <HomeInvitations /> — video invitations (hidden for now) */}
      {/* <JobTicket /> — "How a job moves" (hidden for now) */}
      {/* <IndustriesSection /> */}
      {/* <IndustriesCompact /> — swipeable row of industry cards (hidden for now) */}
      <ProofSection />
      <ClientLogos />
      {/* <HomeCallBand /> — duplicated the footer call-to-action (hidden) */}
      {/* <StartPaths /> — "Start your project" (hidden for now) */}
      {/* <HomeFaq /> — "Before you order" (hidden for now) */}
      {/* <HomeSeoCopy /> — "Printing services in Ahmedabad" (hidden for now) */}
      {/* <QuoteLaunch /> — "Got an idea? Let's put it on paper" (hidden for now) */}
      {/* fixed-position pieces stay last: Next.js scrolls to the first element of a page on navigation */}
      <ScrollProgressBar />
    </SmoothScrollProvider>
  );
}
