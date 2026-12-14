import Link from 'next/link';
import { ArrowDown, ChevronRight, MessageCircle } from 'lucide-react';
import LinkButton from '@/components/shared/LinkButton';
import Reveal from '@/components/shared/Reveal';
import ProductFan from '@/components/sections/Services/ProductFan';
import { productCatalog, totalTypeCount } from '@/data/productCatalog';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';
import type { ProductCardData } from '@/lib/productCards';

interface ServicesHeroProps {
  /** five product covers for the fan */
  fanProducts: ProductCardData[];
}

/** /services hero — big count, the intro line, and a hand of covers that fans out. */
export default function ServicesHero({ fanProducts }: ServicesHeroProps) {
  const heroStats = [
    { id: 'types', value: `${totalTypeCount}+`, label: 'types to choose from' },
    { id: 'express', value: siteConfig.expressDispatch, label: 'express dispatch' },
  ];

  return (
    <section className="bg-studio relative overflow-hidden" aria-labelledby="services-heading">
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-10 sm:px-10 sm:pb-16 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <li className="flex items-center gap-1.5">
                <Link
                  href="/"
                  className="inline-flex min-h-8 items-center rounded transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </li>
              <li className="text-ink" aria-current="page">
                Services
              </li>
            </ol>
          </nav>

          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-muted">
              <span className="cmyk-strip h-1.5 w-8 rounded-full" aria-hidden="true" />
              The full range
            </p>
            <h1
              id="services-heading"
              className="mt-3 font-display text-5xl font-bold leading-[1.02] tracking-tight text-ink sm:text-7xl"
            >
              {productCatalog.length} products.
              <br />
              One studio.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
              Whatever your business hands out, ships in or puts on a wall — we design it, print it and finish it. Pick
              a product to see more.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-7">
            <div className="flex flex-wrap gap-3">
              <LinkButton href="#range" variant="solid">
                Browse the range <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href={buildWhatsAppLink('Hi Design N Prints, I would like a quote.')} isExternal variant="whatsapp">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Get a quote
              </LinkButton>
            </div>

            <dl className="mt-8 grid max-w-md grid-cols-2 gap-3 border-t border-ink/10 pt-5 sm:gap-4">
              {heroStats.map((stat) => (
                <div key={stat.id} className="flex flex-col-reverse">
                  <dt className="text-xs leading-tight text-muted">{stat.label}</dt>
                  <dd className="whitespace-nowrap font-display text-xl font-bold text-ink tabular-nums sm:text-3xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div>
          <ProductFan products={fanProducts} />
        </div>
      </div>
    </section>
  );
}
