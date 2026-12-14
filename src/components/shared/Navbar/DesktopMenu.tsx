'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import ServicesMegaMenu from '@/components/shared/Navbar/ServicesMegaMenu';
import { invitationsCopy } from '@/data/invitationsData';
import type { ProductCardData } from '@/lib/productCards';

interface DesktopMenuProps {
  pathname: string;
  products: ProductCardData[];
}

const linksBeforeServices = [{ label: 'Home', href: '/' }];
const linksAfterServices = [
  { label: invitationsCopy.navLabel, href: invitationsCopy.path },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const linkClasses =
  'group relative whitespace-nowrap py-2 text-[14px] xl:text-[15px] font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow';

/** Active or hovered yellow underline that slides in below a link. */
function Underline({ isActive }: { isActive: boolean }) {
  return (
    <span
      className={`cmyk-strip absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${
        isActive ? 'w-full' : 'w-0 group-hover:w-full'
      }`}
      aria-hidden="true"
    />
  );
}

const isCurrentPage = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

/** Desktop navigation with a services mega menu (opens on hover or explicit toggle button, not raw link focus). */
export default function DesktopMenu({ pathname, products }: DesktopMenuProps) {
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMegaOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMegaOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isMegaOpen]);

  return (
    <ul className="hidden items-center gap-5 xl:gap-8 lg:flex">
      {linksBeforeServices.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={`${linkClasses} ${isCurrentPage(pathname, item.href) ? 'text-white' : ''}`} aria-current={isCurrentPage(pathname, item.href) ? 'page' : undefined}>
            {item.label}
            <Underline isActive={isCurrentPage(pathname, item.href)} />
          </Link>
        </li>
      ))}

      <li
        className="flex items-center gap-0.5"
        onMouseEnter={() => setIsMegaOpen(true)}
        onMouseLeave={() => setIsMegaOpen(false)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsMegaOpen(false);
        }}
      >
        <Link
          href="/services"
          onClick={() => setIsMegaOpen(false)}
          className={`${linkClasses} inline-flex items-center ${isCurrentPage(pathname, '/services') ? 'text-white' : ''}`}
          aria-current={pathname === '/services' ? 'page' : undefined}
        >
          Services
          <Underline isActive={isCurrentPage(pathname, '/services')} />
        </Link>
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsMegaOpen((open) => !open)}
          aria-expanded={isMegaOpen}
          aria-controls="desktop-services-mega-menu"
          aria-label={isMegaOpen ? 'Close services menu' : 'Open services menu'}
          className="inline-flex h-8 w-7 items-center justify-center rounded-md text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
        >
          <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isMegaOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>

        <AnimatePresence>
          {isMegaOpen && <ServicesMegaMenu products={products} pathname={pathname} onNavigate={() => setIsMegaOpen(false)} />}
        </AnimatePresence>
      </li>

      {linksAfterServices.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={`${linkClasses} ${isCurrentPage(pathname, item.href) ? 'text-white' : ''}`} aria-current={isCurrentPage(pathname, item.href) ? 'page' : undefined}>
            {item.label}
            <Underline isActive={isCurrentPage(pathname, item.href)} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
