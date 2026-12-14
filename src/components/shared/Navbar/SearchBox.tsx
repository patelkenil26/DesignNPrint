'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MessageCircle, Search, X } from 'lucide-react';
import { findProduct, slugifyTypeName } from '@/data/productCatalog';
import { buildWhatsAppLink } from '@/data/siteConfig';
import { searchExamples, searchProducts } from '@/lib/productSearch';

interface SearchBoxProps {
  /** `desktop` is the compact pill in the navbar (lg+); `mobile` is the full-width field inside the menu */
  variant?: 'desktop' | 'mobile';
  onNavigate?: () => void;
}

interface SearchResult {
  slug: string;
  name: string;
  typeCount: number;
  /** a matching type, shown when the product name itself did not match */
  matchedType?: string;
  /** another name the visitor used, e.g. "dabba" */
  matchedAlias?: string;
}

/**
 * Live product search that forgives: misspellings ("vizeting card"), other names ("dabba", "challan", "hoarding"),
 * half-typed words and whole sentences all find the right product.
 */
export default function SearchBox({ variant = 'desktop', onNavigate }: SearchBoxProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const isMobile = variant === 'mobile';
  const trimmedTerm = searchTerm.trim();

  const { results, isApproximate } = useMemo(() => {
    const outcome = searchProducts(searchTerm);
    const mapped = outcome.hits.flatMap<SearchResult>((hit) => {
      const product = findProduct(hit.slug);
      if (!product) return [];
      return [{ slug: product.slug, name: product.name, typeCount: product.types.length, matchedType: hit.matchedType, matchedAlias: hit.matchedAlias }];
    });
    return { results: mapped, isApproximate: outcome.isApproximate };
  }, [searchTerm]);

  const activeOptionIndex = results.length > 0 && highlightedIndex >= 0 && highlightedIndex < results.length ? highlightedIndex : -1;

  useEffect(() => {
    if (!searchTerm) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setSearchTerm('');
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [searchTerm]);

  const hrefFor = (result: SearchResult) =>
    result.matchedType ? `/services/${result.slug}#${slugifyTypeName(result.matchedType)}` : `/services/${result.slug}`;

  const handleResultClick = () => {
    setSearchTerm('');
    setHighlightedIndex(-1);
    onNavigate?.();
  };

  const handleClear = () => {
    setSearchTerm('');
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setSearchTerm('');
      setHighlightedIndex(-1);
      return;
    }
    if (event.key === 'ArrowDown' && results.length > 0) {
      event.preventDefault();
      setHighlightedIndex((current) => (current + 1) % results.length);
      return;
    }
    if (event.key === 'ArrowUp' && results.length > 0) {
      event.preventDefault();
      setHighlightedIndex((current) => (current <= 0 ? results.length - 1 : current - 1));
      return;
    }
    if (event.key === 'Enter') {
      const chosen = activeOptionIndex >= 0 ? results[activeOptionIndex] : results[0];
      if (chosen) {
        event.preventDefault();
        router.push(hrefFor(chosen));
        handleResultClick();
      }
    }
  };

  const isDropdownOpen = Boolean(trimmedTerm);

  return (
    <div ref={containerRef} className={isMobile ? 'relative block w-full' : 'relative hidden lg:block'}>
      <label className="relative block">
        <span className="sr-only">Search products</span>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={isDropdownOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={activeOptionIndex >= 0 ? `${listboxId}-option-${activeOptionIndex}` : undefined}
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
            setHighlightedIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search products…"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          className={`rounded-full border border-white/20 bg-white/5 py-2 pl-10 pr-10 text-white placeholder:text-white/65 transition-colors focus:border-brand-yellow focus:outline-2 focus:outline-offset-2 focus:outline-brand-yellow ${
            isMobile ? 'w-full py-3 text-base' : 'w-44 text-sm xl:w-56'
          }`}
        />
        {searchTerm && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-1 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-yellow"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </label>

      {isDropdownOpen && (
        <div
          id={listboxId}
          className={`z-50 max-h-80 overflow-auto rounded-2xl bg-white py-2 text-ink shadow-2xl ring-1 ring-ink/10 ${
            isMobile ? 'mt-2 w-full' : 'absolute right-0 mt-2 w-80'
          }`}
          aria-live="polite"
        >
          {results.length > 0 ? (
            <>
              {isApproximate && <p className="px-4 pb-1 pt-1.5 text-xs font-semibold text-muted">Closest matches for “{trimmedTerm}”</p>}
              <ul role="listbox" aria-label="Matching products">
                {results.map((result, index) => {
                  const isHighlighted = index === activeOptionIndex;
                  return (
                    <li key={result.slug} id={`${listboxId}-option-${index}`} role="option" aria-selected={isHighlighted}>
                      <Link
                        href={hrefFor(result)}
                        onClick={handleResultClick}
                        className={`block px-4 py-2.5 transition-colors hover:bg-paper focus-visible:bg-paper focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink ${
                          isHighlighted ? 'bg-paper' : ''
                        }`}
                      >
                        <span className="block text-sm font-semibold">{result.name}</span>
                        <span className="block text-xs text-muted">
                          {result.matchedType
                            ? `Type: ${result.matchedType}`
                            : result.matchedAlias
                              ? `Also called “${result.matchedAlias}” · ${result.typeCount} types`
                              : `${result.typeCount} types`}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <div className="px-4 py-3">
              <p className="text-sm font-semibold">We could not find “{trimmedTerm}” — but we may still make it.</p>
              <p className="mt-1 text-xs text-muted">Try one of these, or tell us what you need.</p>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {searchExamples.map((example) => (
                  <li key={example}>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchTerm(example);
                        inputRef.current?.focus();
                      }}
                      className="rounded-full border border-ink/20 px-3 py-1.5 text-xs font-medium transition-colors hover:border-ink hover:bg-paper focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      {example}
                    </button>
                  </li>
                ))}
              </ul>
              <a
                href={buildWhatsAppLink(`Hi Design N Prints, I am looking for: ${trimmedTerm}.`)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleResultClick}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-xs font-semibold text-ink transition-transform hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-ink"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> Ask us on WhatsApp
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
