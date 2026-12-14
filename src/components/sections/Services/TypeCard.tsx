import { MessageCircle } from 'lucide-react';
import InkReveal from '@/components/shared/InkReveal';
import ViewerTrigger from '@/components/shared/ImageViewer/ViewerTrigger';
import ProductArt from '@/components/shared/ProductArt';
import SafeImage from '@/components/shared/SafeImage';
import type { ProductAccent } from '@/data/productCatalog';
import { buildWhatsAppLink } from '@/data/siteConfig';

export interface TypeCardData {
  slug: string;
  name: string;
  line: string;
  number: number;
  /** resolved photo, or null → graphic panel */
  image: string | null;
}

interface TypeCardProps {
  type: TypeCardData;
  productName: string;
  accent: ProductAccent;
  revealDelay?: number;
}

const formatNumber = (value: number) => String(value).padStart(2, '0');

/** One type of a product — photo (or graphic), what makes it different, and a one-tap WhatsApp request. */
export default function TypeCard({ type, productName, accent, revealDelay = 0 }: TypeCardProps) {
  const accentColor = `var(--color-brand-${accent})`;
  const whatsappMessage = `Hi Design N Prints, I would like a quote for ${productName} — ${type.name}.`;

  return (
    <article
      id={type.slug}
      className={`group relative flex h-full scroll-mt-40 flex-col overflow-hidden rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-ink/5 transition-[box-shadow,ring-color] duration-300 target:ring-2 target:ring-ink hover:shadow-md hover:ring-ink/15 sm:rounded-3xl sm:p-3 ${
        type.image ? '' : 'max-sm:flex-row max-sm:items-start max-sm:gap-3.5 max-sm:p-4'
      }`}
    >
      {/* no photo yet: on phones a numbered accent tile replaces the big art panel, so the list stays compact and readable */}
      {!type.image && (
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-lg font-black text-ink sm:hidden"
          style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 35%, var(--color-paper))` }}
          aria-hidden="true"
        >
          {formatNumber(type.number)}
        </span>
      )}
      <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper-deep ${type.image ? '' : 'max-sm:hidden'}`}>
        <InkReveal delay={revealDelay} className="h-full w-full">
          {type.image ? (
            <SafeImage
              src={type.image}
              alt={`${type.name} — ${productName.toLowerCase()} sample`}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <ProductArt accent={accent} mark={formatNumber(type.number)} caption={type.name} />
          )}
        </InkReveal>
        <span className="crop-marks absolute inset-0" aria-hidden="true" />
        {type.image && <ViewerTrigger itemId={type.slug} label={type.name} />}
        <span className="absolute left-2 top-2 z-10 rounded-full bg-white/90 px-2 py-0.5 font-display text-[11px] font-bold text-ink shadow-sm backdrop-blur sm:left-3 sm:top-3 sm:px-2.5 sm:py-1">
          {formatNumber(type.number)}
        </span>
      </div>

      <div className={`flex flex-1 flex-col px-1 pb-1 pt-3 sm:px-2 sm:pb-1.5 sm:pt-4 ${type.image ? '' : 'max-sm:pt-0'}`}>
        <h3 className="font-display text-sm font-bold leading-tight text-ink sm:text-lg">{type.name}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-ink/75 sm:text-sm">{type.line}</p>
        <a
          href={buildWhatsAppLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-10 w-fit items-center gap-1.5 pt-2.5 text-xs font-semibold text-ink underline-offset-4 hover:text-brand-blue-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:pt-3 sm:text-sm"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0 text-brand-green-text sm:h-4 sm:w-4" aria-hidden="true" />
          <span className="sm:hidden">Ask for this</span>
          <span className="hidden sm:inline">Ask for this type</span>
        </a>
      </div>
    </article>
  );
}
