import type { Metadata } from "next"
import { Geist_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AnalyticsProvider } from "@/components/analytics/analytics-provider"
import { CookieBanner } from "@/components/blog/cookie-banner"
import { HERO_CONFIG, SITE_CONFIG } from "@/config/blog"
import { cn } from "@/lib/utils"

const jakartaHeading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
})

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const siteTitle = SITE_CONFIG.siteName

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${siteTitle} — ${HERO_CONFIG.title}`,
    template: `%s | ${siteTitle}`,
  },
  description: HERO_CONFIG.description,
  keywords: [...SITE_CONFIG.keywords],
  authors: [{ name: SITE_CONFIG.author, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.author,
  publisher: SITE_CONFIG.author,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: siteTitle,
    title: `${siteTitle} — ${HERO_CONFIG.title}`,
    description: HERO_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteTitle} — ${HERO_CONFIG.title}`,
    description: HERO_CONFIG.description,
    creator: SITE_CONFIG.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "CHF7BJ44V7AkjAMrw3j0Yh1TG4m7NJTTBYFgLrxonrA",
    other: {
      "msvalidate.01": "7B99850AC9F1BD3B1EA12890E704D9E3",
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "scroll-smooth antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        jakartaHeading.variable
      )}
    >
      <body>
        <ThemeProvider>
          {children}
          <CookieBanner />
          <AnalyticsProvider />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
