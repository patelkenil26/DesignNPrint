import { MessageCircle } from 'lucide-react';
import Reveal from '@/components/shared/Reveal';
import type { Product } from '@/data/productCatalog';
import { getProductSpecs } from '@/data/productSpecs';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';

interface ProductQuickAnswerProps {
  product: Product;
}

/**
 * Answer-first summary right under the hero: one citable paragraph + the key facts in a definition list.
 * Search snippets, voice assistants and AI answers all prefer a direct answer near the top of the page.
 */
export default function ProductQuickAnswer({ product }: ProductQuickAnswerProps) {
  const name = product.name.toLowerCase();
  const specs = getProductSpecs(product.slug);

  return (
    <section className="bg-paper pt-12 sm:pt-16" aria-labelledby="quick-answer-heading">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:p-8">
          <span className="cmyk-strip absolute inset-x-0 top-0 block h-1.5" aria-hidden="true" />
          <h2 id="quick-answer-heading" className="font-display text-xl font-bold text-ink sm:text-2xl">
            Where can I get {name} printed in Ahmedabad?
          </h2>
          <p data-speakable className="mt-3 max-w-3xl text-base leading-relaxed text-ink/75">
            {siteConfig.name}, a design and printing service in {siteConfig.location} since {siteConfig.foundedYear}, designs and
            prints {name} in {product.types.length} types.
          </p>
          {specs ? (
            <div className="mt-6 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-[9rem_1fr]">
              <p className="font-semibold text-ink">Sizes</p>
              <ul className="flex flex-wrap gap-1.5">
                {specs.sizes.map((size) => (
                  <li key={size} className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium text-ink/80">
                    {size}
                  </li>
                ))}
              </ul>
              <p className="font-semibold text-ink">Materials</p>
              <ul className="flex flex-wrap gap-1.5">
                {specs.materials.map((material) => (
                  <li key={material} className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium text-ink/80">
                    {material}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <dl className="mt-5 grid items-center gap-x-8 gap-y-3 border-t border-ink/10 pt-4 text-sm sm:grid-cols-[9rem_1fr]">
            <dt className="font-semibold text-ink">Get a price</dt>
            <dd className="flex flex-wrap items-center gap-3 text-ink/75">
              <span>Message us on WhatsApp with type, size, quantity and finish</span>
              <a
                href={buildWhatsAppLink(`Hi Design N Prints, I would like pricing for ${product.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-whatsapp px-3.5 py-1.5 text-xs font-semibold text-ink transition-transform hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> Ask on WhatsApp
              </a>
            </dd>
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
