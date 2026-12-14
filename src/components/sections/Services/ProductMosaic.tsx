'use client';

import { useMemo, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { MessageCircle, RotateCcw, Search, X } from 'lucide-react';
import ProductSwatchCard from '@/components/sections/Services/ProductSwatchCard';
import { productCategories } from '@/data/categories';
import { buildWhatsAppLink } from '@/data/siteConfig';
import type { ProductCardData } from '@/lib/productCards';
import { searchExamples, searchProducts } from '@/lib/productSearch';

interface ProductMosaicProps {
  products: ProductCardData[];
}

/** Readable chip labels for the filter strip so multi-word families stay recognisable. */
const chipDisplayNames: Record<string, string> = {
  'stickers-labels': 'Stickers & Labels',
  'cards-stationery': 'Cards & Stationery',
  'brochures-flyers': 'Brochures & Catalogues',
  'boxes-packaging': 'Boxes & Packaging',
  'files-folders': 'Files & Folders',
  'pouches-display': 'Pouches & Display',
};

/** All products in one grid with URL-synced family filter and instant search across product names and their types. */
export default function ProductMosaic({ products }: ProductMosaicProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const urlQuery = searchParams.get('q') ?? '';
  const urlCategory = searchParams.get('category') ?? 'all';
  const activeCategoryId = productCategories.some((category) => category.id === urlCategory) ? urlCategory : 'all';

  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setSearchTerm(urlQuery);
  }

  const trimmedTerm = searchTerm.trim();

  const updateUrlParams = (nextCategory: string, nextQuery: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextCategory && nextCategory !== 'all') params.set('category', nextCategory);
    else params.delete('category');
    const cleanQuery = nextQuery.trim();
    if (cleanQuery) params.set('q', cleanQuery);
    else params.delete('q');
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    updateUrlParams(value.trim() ? 'all' : activeCategoryId, value);
  };

  const handleSelectCategory = (categoryId: string) => {
    setSearchTerm('');
    updateUrlParams(categoryId, '');
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    updateUrlParams('all', '');
    searchInputRef.current?.focus();
  };

  /** Search looks across every product (a typo should never hide behind a family filter); otherwise the chosen family. */
  const { visibleProducts, isApproximate } = useMemo(() => {
    if (trimmedTerm) {
      const outcome = searchProducts(trimmedTerm, products.length);
      const bySlug = new Map(products.map((product) => [product.slug, product]));
      const ranked = outcome.hits.flatMap((hit) => {
        const product = bySlug.get(hit.slug);
        return product ? [product] : [];
      });
      return { visibleProducts: ranked, isApproximate: outcome.isApproximate };
    }
    const activeCategory = productCategories.find((category) => category.id === activeCategoryId);
    const inFamily = activeCategory ? products.filter((product) => activeCategory.productSlugs.includes(product.slug)) : products;
    return { visibleProducts: inFamily, isApproximate: false };
  }, [products, trimmedTerm, activeCategoryId]);

  const hasNoResults = visibleProducts.length === 0;
  const familyChips = [
    { id: 'all', name: 'All', accent: 'yellow', count: products.length },
    ...productCategories.map((category) => ({
      id: category.id,
      name: chipDisplayNames[category.id] ?? category.name,
      accent: category.accent,
      count: category.productSlugs.length,
    })),
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-md">
          <span className="sr-only">Search products and types</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="search"
            value={searchTerm}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search — e.g. visiting card, dabba, challan…"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            className="w-full rounded-full border border-ink/15 bg-white py-3 pl-11 pr-12 text-base text-ink placeholder:text-muted transition-colors focus:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:text-sm"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                handleSearchChange('');
                searchInputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-paper-deep hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </label>
        <p className="text-sm font-medium text-muted" aria-live="polite">
          {trimmedTerm && visibleProducts.length === 0 ? (
            <>No match for “{trimmedTerm}”</>
          ) : isApproximate ? (
            <>Closest matches for “{trimmedTerm}”</>
          ) : trimmedTerm ? (
            <>
              Showing <span className="font-semibold text-ink tabular-nums">{visibleProducts.length}</span> results across all products
            </>
          ) : (
            <>
              Showing <span className="font-semibold text-ink tabular-nums">{visibleProducts.length}</span> of {products.length} products
            </>
          )}
        </p>
      </div>

      {!trimmedTerm && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-muted">
          <span>Try:</span>
          {searchExamples.slice(0, 4).map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => handleSearchChange(example)}
              className="inline-flex min-h-8 items-center rounded-full border border-ink/10 bg-white px-2.5 py-1 text-xs font-medium text-ink/80 transition-colors hover:border-ink/30 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              {example}
            </button>
          ))}
        </div>
      )}

      {/* product families — tapping a chip clears active search so the selected family filter is unambiguous */}
      <nav
        aria-label="Filter by product family"
        className="sticky top-[var(--nav-height)] z-20 -mx-5 mt-5 border-y border-ink/10 bg-paper/95 backdrop-blur-md sm:-mx-10 lg:mx-0 lg:rounded-2xl lg:border"
      >
        <ul className="no-scrollbar flex gap-2 overflow-x-auto px-5 py-2.5 sm:px-10 sm:py-3 lg:px-3">
          {familyChips.map((chip) => {
            const isActive = !trimmedTerm && chip.id === activeCategoryId;
            return (
              <li key={chip.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => handleSelectCategory(chip.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                    isActive ? 'bg-ink text-white shadow-md' : 'bg-white text-ink/75 ring-1 ring-ink/10 hover:text-ink hover:ring-ink/30'
                  }`}
                >
                  {chip.id !== 'all' && (
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: `var(--color-brand-${chip.accent})` }} aria-hidden="true" />
                  )}
                  {chip.name}
                  <span className={`tabular-nums ${isActive ? 'text-white/75' : 'text-ink/60'}`}>{chip.count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-3">
        {visibleProducts.map((product, index) => (
          <li key={product.slug}>
            <ProductSwatchCard product={product} revealDelay={(index % 3) * 0.08} />
          </li>
        ))}

        <li className={hasNoResults ? 'col-span-2 lg:col-span-3' : ''}>
          <div className="flex h-full min-h-[14rem] flex-col justify-between rounded-3xl bg-ink p-5 text-white sm:p-7">
            <span className="cmyk-strip block h-1.5 w-14 rounded-full" aria-hidden="true" />
            <div className="mt-6">
              <h3 className="font-display text-xl font-bold leading-tight sm:text-2xl">
                {hasNoResults ? 'We could not find that — but we may still help.' : 'Don’t see what you need?'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {hasNoResults
                  ? 'Try resetting your search or tell us what you are looking for — if it can be printed, we will find a way.'
                  : 'If it can be printed, we can help. Tell us what you have in mind.'}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppLink(
                    trimmedTerm
                      ? `Hi Design N Prints, I am looking for: ${trimmedTerm}.`
                      : 'Hi Design N Prints, I need something that is not on your website.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 hover:shadow-lg active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:px-5"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="sm:hidden">WhatsApp</span>
                  <span className="hidden sm:inline">Ask on WhatsApp</span>
                </a>
                {hasNoResults && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" /> Show all {products.length} products
                  </button>
                )}
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  );
}
