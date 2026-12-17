import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SocialPlatformIcon, type SocialPlatform } from "@/components/ui/SocialIcons";

export function Footer() {
  const primaryEmail = siteConfig.company.emails.find(Boolean) || "abhaybusiness095@gmail.com";

  return (
    <footer className="border-t border-line bg-canvas text-ink">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand + description + social */}
          <div className="lg:col-span-5">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.company.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-brand-ink transition-colors hover:bg-brand hover:text-white"
                >
                  <SocialPlatformIcon platform={social.key as SocialPlatform} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: About Link */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-ink">About Link</h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.footer.aboutLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-brand-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Get in touch */}
          <div className="lg:col-span-4">
            <h3 className="text-base font-bold text-ink">Get in touch</h3>
            <ul className="mt-4 space-y-4 text-sm text-muted">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                <a
                  href={`mailto:${primaryEmail}`}
                  className="transition-colors hover:text-brand-ink"
                >
                  {primaryEmail}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                <span>{siteConfig.company.fullAddress}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                <a
                  href={`tel:${siteConfig.company.phones[0].replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-brand-ink"
                >
                  {siteConfig.company.phones[0]}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <div>
            <p>
              &copy; Copyright {new Date().getFullYear()} {siteConfig.company.legalName}. All rights reserved.
            </p>
            <p className="mt-1">© 2026 | Crafted by RiGu</p>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/terms" className="transition-colors hover:text-brand-ink">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-brand-ink">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
