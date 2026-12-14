import type { Metadata } from 'next';
import ScrollProgressBar from '@/components/shared/ScrollProgressBar';
import SmoothScrollProvider from '@/components/shared/SmoothScrollProvider';
import HeroPrintDrop from '@/components/sections/home/HeroPrintDrop';
import ProofSection from '@/components/sections/home/ProofSection';
import JsonLd from '@/components/shared/JsonLd';
import { productCatalog } from '@/data/productCatalog';
import { siteConfig } from '@/data/siteConfig';
import { buildBreadcrumbSchema, buildItemListSchema, buildPageMetadata, buildWebPageSchema } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.seoTitle,
  description: siteConfig.seoDescription,
  path: '/',
  keywords: [...siteConfig.seoKeywords],
});

/**
 * Home page: focused, non-repetitive journey:
 * 1. HeroPrintDrop (value proposition, WhatsApp + Services CTAs, linked proof cards)
 * 2. ProofSection (business metrics + real Google reviews)
 */
export default function Home() {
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
      <ProofSection />
      <ScrollProgressBar />
    </SmoothScrollProvider>
  );
}
