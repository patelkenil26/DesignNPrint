'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import LinkButton from '@/components/shared/LinkButton';
import RegisteredImage from '@/components/shared/RegisteredImage';
import WordRise from '@/components/shared/WordRise';
import { heroCopy, heroProofs, type HeroProofLayout } from '@/data/homeData';
import { productCatalog } from '@/data/productCatalog';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';
import { useHydratedReducedMotion } from '@/lib/useHydratedReducedMotion';

interface HeroProofProps {
  layout: HeroProofLayout;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  isMotionAllowed: boolean;
}

/** One printed proof: drops in, snaps into register, links to its service page, and leans gently toward the pointer. */
function HeroProof({ layout, pointerX, pointerY, isMotionAllowed }: HeroProofProps) {
  const [hasRegistered, setIsRegistered] = useState(false);
  const isRegistered = hasRegistered || !isMotionAllowed;
  const offsetX = useTransform(pointerX, (value) => value * layout.depth);
  const offsetY = useTransform(pointerY, (value) => value * layout.depth);

  useEffect(() => {
    if (!isMotionAllowed) return;
    const registerTimer = window.setTimeout(() => setIsRegistered(true), (layout.delay + 0.9) * 1000);
    return () => window.clearTimeout(registerTimer);
  }, [isMotionAllowed, layout.delay]);

  const cardInner = (
    <div className="animate-float-slow" style={{ animationDelay: `${layout.delay * 2}s` }}>
      <div className={layout.aspectClass}>
        <RegisteredImage
          src={layout.image}
          alt={layout.alt}
          sizes="(min-width: 1024px) 26vw, 50vw"
          isRegistered={isRegistered}
          priority={layout.delay < 0.5}
        />
      </div>
      <span className="mt-2 inline-block whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-white transition-colors group-hover/proof:bg-ink-soft">
        {layout.label}
      </span>
    </div>
  );

  return (
    <motion.div className={`absolute ${layout.className}`} style={{ x: offsetX, y: offsetY }}>
      <motion.div
        initial={isMotionAllowed ? { opacity: 0, y: 48, scale: 0.94, rotate: layout.rotate * 2 } : false}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: layout.rotate }}
        transition={{ duration: 0.8, delay: layout.delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {layout.href ? (
          <Link
            href={layout.href}
            aria-label={`Explore ${layout.label}`}
            className="group/proof block rounded-xl transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
          >
            {cardInner}
          </Link>
        ) : (
          cardInner
        )}
      </motion.div>
    </motion.div>
  );
}

/** Home hero — headline and conversion actions stay above the fold on every viewport, beside interactive printed proofs. */
export default function HeroPrintDrop() {
  const prefersReducedMotion = useHydratedReducedMotion();
  const isMotionAllowed = !prefersReducedMotion;
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, { stiffness: 70, damping: 18 });
  const pointerY = useSpring(rawPointerY, { stiffness: 70, damping: 18 });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!isMotionAllowed) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rawPointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    rawPointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  return (
    <section
      className="bg-studio relative overflow-hidden"
      aria-label="Design N Prints — printing and packaging in Ahmedabad"
      onPointerMove={handlePointerMove}
    >
      {/* registration target slowly turning behind everything */}
      <svg
        viewBox="0 0 200 200"
        className="animate-spin-slow pointer-events-none absolute -right-24 top-10 h-[28rem] w-[28rem] text-ink/10 sm:h-[40rem] sm:w-[40rem]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="60" />
        <circle cx="100" cy="100" r="36" />
        <path d="M100 6v188M6 100h188" />
      </svg>

      <div className="relative mx-auto grid min-h-[calc(100svh-var(--nav-height))] max-w-7xl items-center gap-8 px-5 pb-14 pt-8 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-12">
        {/* Copy & primary CTAs stay first in visual order on mobile and tablet */}
        <div className="relative z-10 order-1 max-w-xl lg:order-none">
          <p className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
            <span className="cmyk-strip h-1.5 w-7 rounded-full" aria-hidden="true" />
            Since {siteConfig.foundedYear} · {siteConfig.location}
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            <WordRise text={heroCopy.title} delay={0.05} />
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/75 sm:text-lg">{heroCopy.body}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <LinkButton href={buildWhatsAppLink('Hi Design N Prints, I would like a quote.')} isExternal variant="whatsapp">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Get a quote on WhatsApp
            </LinkButton>
            <LinkButton href="/services" variant="outline">
              Explore services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>

          <dl className="mt-7 grid max-w-md grid-cols-2 gap-4 border-t border-ink/15 pt-5">
            <div>
              <dt className="text-xs font-medium text-muted">Products</dt>
              <dd className="font-display text-2xl font-bold tabular-nums text-ink">{productCatalog.length}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Express dispatch</dt>
              <dd className="font-display text-2xl font-bold tabular-nums text-ink">{siteConfig.expressDispatch}</dd>
            </div>
          </dl>
        </div>

        <div className="relative order-2 mx-auto mt-2 aspect-[1/1.05] w-full max-w-[26rem] sm:max-w-[30rem] lg:order-none lg:mx-0 lg:mt-0 lg:aspect-auto lg:h-[38rem] lg:max-w-none">
          {heroProofs.map((layout) => (
            <HeroProof
              key={layout.id}
              layout={layout}
              pointerX={pointerX}
              pointerY={pointerY}
              isMotionAllowed={isMotionAllowed}
            />
          ))}
        </div>
      </div>

      <span className="cmyk-strip absolute inset-x-0 bottom-0 h-1.5" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted lg:flex" aria-hidden="true">
        Scroll
        <ChevronDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
      </div>
    </section>
  );
}
