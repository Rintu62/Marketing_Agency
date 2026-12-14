"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ArrowLeft, MapPin, Search, Users, Eye, X } from "lucide-react";
import { siteConfig, type CreatorProfile } from "@/lib/site-config";
import { PillButton } from "@/components/ui/PillButton";
import { SocialPlatformIcon, type SocialPlatform } from "@/components/ui/SocialIcons";

interface CreatorDirectoryModalProps {
  isOpen: boolean;
  initialCreator: CreatorProfile | null;
  onClose: () => void;
}

function getCreatorSocialLinks(creator: CreatorProfile): {
  platform: SocialPlatform;
  label: string;
  href: string;
}[] {
  const links: { platform: SocialPlatform; label: string; href: string }[] = [];
  if (creator.youtubeUrl) {
    links.push({ platform: "youtube", label: "YouTube", href: creator.youtubeUrl });
  }
  if (creator.instagramUrl) {
    links.push({ platform: "instagram", label: "Instagram", href: creator.instagramUrl });
  }
  if (creator.facebookUrl) {
    links.push({ platform: "facebook", label: "Facebook", href: creator.facebookUrl });
  }
  if (creator.linkedinUrl) {
    links.push({ platform: "linkedin", label: "LinkedIn", href: creator.linkedinUrl });
  }
  if (creator.quoraUrl) {
    links.push({ platform: "quora", label: "Quora", href: creator.quoraUrl });
  }
  return links;
}

export function CreatorDirectoryModal({
  isOpen,
  initialCreator,
  onClose,
}: CreatorDirectoryModalProps) {
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(
    initialCreator
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    setSelectedCreator(initialCreator);
    setQuery("");
  }, [initialCreator, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const filteredCreators = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return siteConfig.creators;
    return siteConfig.creators.filter(
      (creator) =>
        creator.name.toLowerCase().includes(trimmed) ||
        creator.niche.toLowerCase().includes(trimmed) ||
        creator.location.toLowerCase().includes(trimmed) ||
        creator.role.toLowerCase().includes(trimmed)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={
        selectedCreator ? `${selectedCreator.name} creator profile` : "Creator directory"
      }
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-card border border-line bg-card p-6 shadow-card sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close creator modal"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-brand-ink hover:bg-surface"
        >
          <X className="h-4 w-4" />
        </button>

        {selectedCreator ? (
          <div>
            <button
              type="button"
              onClick={() => setSelectedCreator(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Browse All Creators</span>
            </button>

            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
              <div className="sm:col-span-5">
                <div className="relative mx-auto h-72 w-56 overflow-hidden rounded-full border-2 border-line bg-surface shadow-soft sm:w-full sm:rounded-card">
                  <Image
                    src={selectedCreator.photo}
                    alt={selectedCreator.photoAlt}
                    fill
                    sizes="(max-width: 640px) 224px, 280px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="sm:col-span-7">
                <span className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-ink">
                  {selectedCreator.niche}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">
                  {selectedCreator.name}
                </h3>
                <p className="text-sm font-semibold text-muted">{selectedCreator.role}</p>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-panel border border-line bg-canvas p-3">
                    <div className="flex items-center gap-1 text-[11px] text-muted">
                      <Users className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
                      <span>Audience</span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-ink sm:text-sm">
                      {selectedCreator.subscribers}
                    </p>
                  </div>
                  <div className="rounded-panel border border-line bg-canvas p-3">
                    <div className="flex items-center gap-1 text-[11px] text-muted">
                      <Eye className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
                      <span>Reach</span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-ink sm:text-sm">
                      {selectedCreator.avgViews}
                    </p>
                  </div>
                  <div className="rounded-panel border border-line bg-canvas p-3">
                    <div className="flex items-center gap-1 text-[11px] text-muted">
                      <MapPin className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
                      <span>Base</span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-ink sm:text-sm">
                      {selectedCreator.location}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {selectedCreator.bio}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {getCreatorSocialLinks(selectedCreator).map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand-ink hover:text-brand-ink"
                    >
                      <SocialPlatformIcon platform={social.platform} className="h-3.5 w-3.5" />
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>

                <div className="mt-6">
                  <PillButton href="/contact" onClick={onClose} variant="primary">
                    Collaborate With {selectedCreator.name.split(" ")[0]}
                  </PillButton>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <span className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-ink">
              2,000+ Verified Creators Network
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-ink">
              Featured Creators &amp; Partners
            </h3>
            <p className="mt-1 text-sm text-muted">
              Click any creator to inspect their profile, audience reach, and social links.
            </p>

            <div className="mt-5 flex items-center gap-2.5 rounded-panel border border-line bg-canvas px-3.5 py-2.5 focus-within:border-brand-ink">
              <Search className="h-4 w-4 text-muted" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by creator name, niche, or city..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
            </div>

            {filteredCreators.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted">
                No creators matched &ldquo;{query}&rdquo;. Try another niche or name.
              </p>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {filteredCreators.map((creator) => (
                  <button
                    key={creator.id}
                    type="button"
                    onClick={() => setSelectedCreator(creator)}
                    className="flex items-center gap-3.5 rounded-panel border border-line bg-canvas p-3 text-left transition-all hover:border-brand-ink hover:bg-surface"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-line bg-surface">
                      <Image
                        src={creator.photo}
                        alt={creator.photoAlt}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-ink">
                        {creator.name}
                      </p>
                      <p className="truncate text-xs text-brand-ink">{creator.niche}</p>
                      <p className="mt-0.5 text-[11px] text-muted">
                        {creator.subscribers} &middot; {creator.location}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <p className="text-xs text-muted">
                Need a custom shortlist from our 2,000+ creator database?
              </p>
              <PillButton href="/contact" onClick={onClose} variant="primary">
                Request Full Roster
              </PillButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
