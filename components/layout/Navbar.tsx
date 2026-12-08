"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X, ArrowUpRight, FileText, Layers } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { PillButton } from "@/components/ui/PillButton";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

export interface SearchEntry {
  type: "service" | "blog";
  title: string;
  description: string;
  href: string;
}

interface NavbarProps {
  searchEntries?: SearchEntry[];
}

export function Navbar({ searchEntries = [] }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const defaultEntries: SearchEntry[] = useMemo(() => {
    if (searchEntries.length > 0) return searchEntries;
    return siteConfig.services.map((service) => ({
      type: "service",
      title: service.title,
      description: service.shortDescription,
      href: `/services/${service.slug}`,
    }));
  }, [searchEntries]);

  const filteredEntries = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return defaultEntries.slice(0, 6);
    return defaultEntries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.description.toLowerCase().includes(trimmed)
      )
      .slice(0, 8);
  }, [defaultEntries, query]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-semibold transition-colors hover:text-brand-ink",
                    isActive ? "text-brand-ink" : "text-ink"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search services and blog posts"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-brand-ink hover:bg-surface"
            >
              <Search className="h-4 w-4" />
            </button>

            <div className="hidden sm:block">
              <PillButton href="/contact" variant="primary">
                Free Consultation
              </PillButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-card text-ink lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="border-t border-line bg-card px-4 py-5 lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {siteConfig.navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-lg px-3 py-2 text-base font-semibold transition-colors",
                      isActive
                        ? "bg-brand-soft text-brand-ink"
                        : "text-ink hover:bg-surface"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-2">
                <PillButton href="/contact" variant="primary" className="w-full justify-between">
                  Free Consultation
                </PillButton>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-ink/45 px-4 pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Search site"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-card border border-line bg-card shadow-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search className="h-5 w-5 text-muted" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search services, SEO guides, or topics..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-md p-1 text-muted hover:bg-surface hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filteredEntries.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-muted">
                  No matching services or articles found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="divide-y divide-line/60">
                  {filteredEntries.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-start justify-between gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-surface"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-ink">
                            {item.type === "service" ? (
                              <Layers className="h-4 w-4" />
                            ) : (
                              <FileText className="h-4 w-4" />
                            )}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-ink">
                              {item.title}
                            </p>
                            <p className="line-clamp-1 text-xs text-muted">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
