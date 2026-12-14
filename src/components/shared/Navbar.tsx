"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import Logo from "./Navbar/Logo";
import DesktopMenu from "./Navbar/DesktopMenu";
import MobileMenu from "./Navbar/MobileMenu";
import SearchBox from "./Navbar/SearchBox";
import LinkButton from "@/components/shared/LinkButton";
import type { ProductCardData } from "@/lib/productCards";
import { buildWhatsAppLink } from "@/data/siteConfig";

interface NavbarProps {
  /** product cards (with cover photos) shown in the Services mega menu */
  menuProducts: ProductCardData[];
}

const Navbar = ({ menuProducts }: NavbarProps) => {
  const pathname = usePathname();
  // The menu remembers the page it was opened on, so navigating anywhere closes it automatically.
  const [menuOpenedOn, setMenuOpenedOn] = useState<string | null>(null);
  const isMobileMenuOpen = menuOpenedOn === pathname;

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpenedOn(null);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  return (
    <nav className="sticky top-0 z-50 bg-ink text-white font-poppins shadow-md" aria-label="Main navigation">
      <div className="mx-auto flex h-[var(--nav-height)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <Logo />
        <DesktopMenu pathname={pathname} products={menuProducts} />
        <div className="flex items-center gap-3">
          <SearchBox />
          <LinkButton
            href={buildWhatsAppLink("Hi Design N Prints, I would like a quote.")}
            isExternal
            variant="accent"
            size="sm"
            className="max-lg:hidden"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Get a quote
          </LinkButton>
          <button
            type="button"
            className="rounded-lg p-1.5 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-brand-yellow lg:hidden"
            onClick={() => setMenuOpenedOn(isMobileMenuOpen ? null : pathname)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <MobileMenu isOpen={isMobileMenuOpen} pathname={pathname} onNavigate={() => setMenuOpenedOn(null)} />
    </nav>
  );
};

export default Navbar;
