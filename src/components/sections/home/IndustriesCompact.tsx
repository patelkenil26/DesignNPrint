'use client';

import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Megaphone,
  MessageCircle,
  Pill,
  Sparkles,
  Sprout,
  SquareStack,
  type LucideIcon,
} from 'lucide-react';
import LinkButton from '@/components/shared/LinkButton';
import { industries, type IndustryIconName } from '@/data/homeData';
import { buildWhatsAppLink } from '@/data/siteConfig';

const industryIcons: Record<IndustryIconName, LucideIcon> = {
  pharma: Pill,
  ceramic: SquareStack,
  cosmetics: Sparkles,
  agro: Sprout,
  corporate: Building2,
  events: Megaphone,
};

/** How far one arrow press scrolls the row, in pixels (about one card). */
const SCROLL_STEP_PX = 400;

/**
 * "Built for your industry" as a swipeable row of cards: the page stays short, the cards ease in as they
 * arrive and lift a little on hover. (The tall scroll-stacking version is still in IndustriesSection.tsx, unused.)
 */
export default function IndustriesCompact() {
  const railRef = useRef<HTMLUListElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const scrollRail = (direction: 1 | -1) => {
    railRef.current?.scrollBy({ left: direction * SCROLL_STEP_PX, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section className="bg-paper py-12 text-ink sm:py-16" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Built for your industry</p>
            <h2 id="industries-heading" className="mt-2 font-display text-2xl font-bold leading-tight sm:text-4xl">
              We know what your customers expect.
            </h2>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Previous industries"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Next industries"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={railRef}
        className="mx-auto mt-6 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-4 sm:mt-8 sm:px-10"
        aria-label="Industries we print for"
      >
        {industries.map((industry, index) => {
          const Icon = industryIcons[industry.icon];
          const accentColor = `var(--color-brand-${industry.accent})`;
          return (
            <motion.li
              key={industry.id}
              className="w-[82vw] shrink-0 snap-start sm:w-[24rem]"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px -10% 0px 0px' }}
              transition={{ duration: 0.5, delay: Math.min(index, 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="flex h-full flex-col rounded-3xl p-6 text-ink shadow-lg"
                style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 26%, white)` }}
                aria-labelledby={`industry-${industry.id}`}
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl" style={{ backgroundColor: accentColor }}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 id={`industry-${industry.id}`} className="mt-4 font-display text-2xl font-bold leading-tight">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{industry.line}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${industry.name} products`}>
                  {industry.products.slice(0, 4).map((product) => (
                    <li key={product} className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium shadow-sm">
                      {product}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                  <LinkButton href={industry.href} variant="primary" size="sm" className="group">
                    See products
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </LinkButton>
                  <LinkButton
                    href={buildWhatsAppLink(`Hi Design N Prints, I need a quote for ${industry.name} printing.`)}
                    isExternal
                    variant="outline"
                    size="sm"
                  >
                    <MessageCircle className="h-4 w-4" /> Get a quote
                  </LinkButton>
                </div>
              </motion.article>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
