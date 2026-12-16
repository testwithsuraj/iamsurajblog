import Link from "next/link"

import { FOOTER_CONFIG, SITE_CONFIG } from "@/config/blog"
import { Separator } from "@/components/ui/separator"
import { Reveal } from "@/components/blog/reveal"

export function Footer() {
  return (
    <footer id="footer" className="mt-16 pb-10 sm:mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Separator className="mb-8" />
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
              <span>{FOOTER_CONFIG.copyright}</span>
              <span className="hidden text-border sm:inline">•</span>
              <span className="font-mono text-[11px]">
                {SITE_CONFIG.themeHint}
              </span>
            </div>

            <div className="flex items-center gap-5">
              {FOOTER_CONFIG.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="transition-colors duration-200 hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
