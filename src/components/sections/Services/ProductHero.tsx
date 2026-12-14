import Link from 'next/link';
import { ArrowDown, ChevronRight, Layers, MessageCircle, Sparkles } from 'lucide-react';
import InkReveal from '@/components/shared/InkReveal';
import ViewerTrigger from '@/components/shared/ImageViewer/ViewerTrigger';
import LinkButton from '@/components/shared/LinkButton';
import ProductArt from '@/components/shared/ProductArt';
import Reveal from '@/components/shared/Reveal';
import SafeImage from '@/components/shared/SafeImage';
import TiltCard from '@/components/shared/TiltCard';
import { productCatalog, type Product } from '@/data/productCatalog';
import { buildWhatsAppLink } from '@/data/siteConfig';

interface ProductHeroProps {
  product: Product;
  number: number;
  coverImage: string | null;
}

const formatNumber = (value: number) => String(value).padStart(2, '0');

/** Product page hero — accent-tinted, with the cover framed like a printed proof. */
export default function ProductHero({ product, number, coverImage }: ProductHeroProps) {
  const accentColor = `var(--color-brand-${product.accent})`;

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 18%, var(--color-paper))` }}
      aria-labelledby="product-heading"
    >
      <div className="bg-halftone pointer-events-none absolute inset-0 opacity-40 [--art-accent:var(--color-ink)] [mask-image:radial-gradient(ellipse_50%_70%_at_95%_20%,black,transparent_70%)]" />
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -bottom-10 right-4 select-none font-display text-[14rem] font-black leading-none opacity-[0.12] sm:text-[22rem]"
      >
        {formatNumber(number)}
      </span>

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 sm:gap-10 sm:px-10 sm:py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink/75">
              <li className="flex items-center gap-1.5">
                <Link
                  href="/"
                  className="inline-flex min-h-8 items-center rounded transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </li>
              <li className="flex items-center gap-1.5">
                <Link
                  href="/services"
                  className="inline-flex min-h-8 items-center rounded transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  Services
                </Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </li>
              <li className="font-semibold text-ink" aria-current="page">
                {product.name}
              </li>
            </ol>
          </nav>

          <Reveal>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.2em] text-ink/75 sm:tracking-[0.25em]">
              <span className="whitespace-nowrap font-display text-ink tabular-nums">
                {formatNumber(number)} / {formatNumber(productCatalog.length)}
              </span>
              <span className="hidden h-px w-8 bg-ink/30 sm:block" aria-hidden="true" />
              <span>{product.tagline}</span>
            </p>
            <h1
              id="product-heading"
              className="mt-3 text-balance font-display text-[clamp(2.5rem,11.5vw,3.4rem)] font-bold leading-[1.02] tracking-tight text-ink sm:text-7xl"
            >
              {product.name}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">{product.intro}</p>
          </Reveal>

          <Reveal delay={0.15} className="mt-7">
            <div className="flex flex-wrap gap-3">
              <LinkButton
                href={buildWhatsAppLink(`Hi Design N Prints, I would like a quote for ${product.name}.`)}
                isExternal
                variant="whatsapp"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Get a quote
              </LinkButton>
              <LinkButton href="#types" variant="outline">
                See all {product.types.length} types <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <TiltCard>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-ink/10">
                <InkReveal className="h-full w-full" delay={0.15}>
                  {coverImage ? (
                    <SafeImage
                      src={coverImage}
                      alt={product.coverAlt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <ProductArt accent={product.accent} mark={formatNumber(number)} caption={product.name} />
                  )}
                </InkReveal>
                <span className="crop-marks crop-marks-always absolute inset-0" aria-hidden="true" />
                {coverImage && <ViewerTrigger itemId="cover" label={product.name} />}
                <span className="absolute inset-x-0 top-0 z-10 h-1.5" style={{ backgroundColor: accentColor }} aria-hidden="true" />
              </div>

              <span className="pointer-events-none absolute bottom-3 left-3 z-10 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-lg backdrop-blur sm:-left-4 sm:bottom-6 sm:px-4 sm:py-2">
                <Layers className="h-3.5 w-3.5 text-ink/80" aria-hidden="true" />
                {product.types.length} types
              </span>
              <span className="pointer-events-none absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg sm:-right-4 sm:top-6 sm:px-4 sm:py-2">
                <Sparkles className="h-3.5 w-3.5 text-brand-yellow" aria-hidden="true" />
                Design + print
              </span>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
