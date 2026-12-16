export type BlogCategory = "All" | "Engineering" | "Design" | "Systems" | "Essays"

export interface NavItem {
  label: string
  href: string
  active?: boolean
}

export interface BlogPost {
  slug: string
  title: string
  subtitle: string
  excerpt: string
  category: Exclude<BlogCategory, "All">
  section: string
  publishedAt: string
  readTime: string
  coverImage: string
  coverAlt: string
  ctaLabel: string
  featured?: boolean
  content: string[]
}

export interface FooterLink {
  label: string
  href: string
  external?: boolean
}

export interface FooterColumn {
  title: string
  links: readonly FooterLink[]
}

export const SITE_CONFIG = {
  siteName: "Suraj Blog",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://blog.iamsuraj.me",
  author: "Suraj",
  twitterHandle: "@iamsuraj",
  keywords: [
    "Next.js blog",
    "React architecture",
    "Tailwind CSS",
    "UI engineering",
    "Web development notes",
  ],
  brand: {
    name: "Suraj",
    accent: " Blog",
    initials: "S",
    href: "/",
  },
  navLinks: [] as NavItem[],
  cta: {
    label: "Notify me",
    href: "/#newsletter",
  },
  themeHint: "Press d to toggle theme",
} as const

export const HERO_CONFIG = {
  badge: "New posts every week",
  title: "Notes from building software",
  titlePrefix: "Notes from building",
  rotatingWords: [
    {
      word: "software",
      icon: "code",
      iconClass: "text-blue-500 dark:text-blue-400",
      textClass:
        "from-blue-500 via-sky-300 to-blue-500 dark:from-blue-400 dark:via-sky-200 dark:to-blue-400",
    },
    {
      word: "interfaces",
      icon: "layers",
      iconClass: "text-violet-500 dark:text-violet-400",
      textClass:
        "from-violet-500 via-fuchsia-300 to-violet-500 dark:from-violet-400 dark:via-fuchsia-200 dark:to-violet-400",
    },
    {
      word: "systems",
      icon: "cpu",
      iconClass: "text-emerald-500 dark:text-emerald-400",
      textClass:
        "from-emerald-500 via-teal-300 to-emerald-500 dark:from-emerald-400 dark:via-teal-200 dark:to-emerald-400",
    },
    {
      word: "tools",
      icon: "wrench",
      iconClass: "text-amber-500 dark:text-amber-400",
      textClass:
        "from-amber-500 via-yellow-300 to-amber-500 dark:from-amber-400 dark:via-yellow-200 dark:to-amber-400",
    },
  ] as const,
  description:
    "Write-ups on Next.js, UI details, and bugs I ran into while shipping web apps. Drop your email below if you want new posts sent to your inbox.",
  subscribe: {
    placeholder: "you@example.com",
    buttonLabel: "Notify me",
    submittingLabel: "Saving",
    popupDescription:
      "Get short write-ups on Next.js, UI architecture, and real bugs I fix while building web apps. No spam, and you can opt out anytime.",
    consentLabel: "Yes, email me when a new post is published.",
    successMessage: "Added. You are on the list for upcoming posts.",
  },
} as const

export const CATEGORY_OPTIONS: readonly BlogCategory[] = [
  "All",
  "Engineering",
  "Design",
  "Systems",
  "Essays",
] as const

export const CATEGORY_BADGE_STYLES: Record<BlogCategory, string> = {
  All: "border-primary/40 bg-primary/15 text-primary",
  Engineering:
    "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300",
  Design:
    "border-violet-500/30 bg-violet-500/12 text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/15 dark:text-violet-300",
  Systems:
    "border-sky-500/30 bg-sky-500/12 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300",
  Essays:
    "border-amber-500/30 bg-amber-500/12 text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300",
} as const

export const CATEGORY_ACCENT_BAR_STYLES: Record<BlogCategory, string> = {
  All: "bg-primary",
  Engineering: "bg-emerald-500 dark:bg-emerald-400",
  Design: "bg-violet-500 dark:bg-violet-400",
  Systems: "bg-sky-500 dark:bg-sky-400",
  Essays: "bg-amber-500 dark:bg-amber-400",
} as const

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "gemini-titanium-frontier-cyber-defense",
    title: "Google's Gemini Titanium: Benchmarks, Field Results, and Fairwind Beacon",
    subtitle:
      "Inside Google DeepMind's restricted cyber defense model: Chrome and Wiz results, seven core benchmarks, prompt-injection numbers, and API pricing.",
    excerpt:
      "A breakdown of Gemini Titanium, from 140 new Chromium flaws and 100+ zero-days in 48 hours to Fairwind Beacon access rules and $6/$30 token pricing.",
    category: "Systems",
    section: "FEATURED",
    publishedAt: "Dec 16, 2026",
    readTime: "7 min read",
    coverImage: "/covers/geminititanium.jpg",
    coverAlt: "Gemini Titanium metallic shield emblem",
    ctaLabel: "Read",
    featured: true,
    content: [
      "Google DeepMind introduced [Gemini Titanium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/), a frontier model built specifically for defensive cybersecurity workflows. Rather than releasing it to the public, Google locked access behind **Fairwind Beacon**, a stricter tier inside its [Fairwind Program](https://deepmind.google/fairwind-program/) for vetted defenders.",
      "The release responds to a practical problem: attackers are already using automated agents to probe systems, and general-purpose models stop short on deep security work like exploit validation or multi-process binary analysis.",
      "## Real-World Results at Google and With Partners",
      "Google tested Titanium on live internal pipelines and with external security teams before announcing it:",
      "- **Chrome and Chromium ([CodeMender](https://cloud.google.com/security/codemender)):** Tested on Chromium's multi-process C++ codebase, Titanium found **5x more verified vulnerabilities** than competing models in its class, uncovering **140 previously unknown flaws** across component boundaries. For remediation, it produced higher-quality patches than other tested models in over **97% of cases**, feeding into a Chrome pipeline that landed over 2,000 security fixes in 2026.",
      "- **Wiz ([Red Agent](https://www.wiz.io/solutions/red-agent)):** In authorized pentests, Titanium chained a buried route inside a JavaScript file through an internal proxy allowlist bypass to gain unauthenticated cloud access. It went from first clue to full bypass in **15 minutes** during a single run, in an environment where 370+ prior agent-hours had zero critical findings. Wiz is rolling Titanium into production Red Agent swarms ([announcement](https://www.wiz.io/blog/gemini-titanium-offensive-security-wiz)) and its [Scan for Good](https://www.wiz.io/scan-for-good) initiative.",
      "- **Mandiant Consulting:** In isolated exercises, Titanium rebuilt **99.05%** of a standalone binary byte-for-byte (up from under 1% on Google's prior cyber model). On a 9-computer, multi-domain test network containing 37 vulnerabilities and no starting access, it found every known privilege escalation path in **under two hours**.",
      "- **Google Security Operations (SecOps):** Across seven SecOps benchmarks built from real customer alerts and simulated incidents, Titanium hit **85.2% accuracy** on real customer alerts and **79.9%** on simulated root-cause analysis, running **2.3x faster** than the previous top model.",
      "- **48-Hour Researcher Trial:** Google gave five external security researchers and groups (**Justin Gardner**, **Hacktron AI**, **Seats.aero**, **Searchlight Cyber Labs**, and **Sam Curry**) 48 hours with the model. They discovered and responsibly disclosed **more than 100 zero-days** across critical internet systems.",
      "## Seven Core Capabilities and Benchmark Numbers",
      "Google trained Titanium around seven cyber defense tasks, including three capabilities (reverse engineering, enterprise SecOps, and AI red teaming) not previously trained into Gemini models:",
      "- **1. Vulnerability discovery:** Scored **92.2% pass@1** on [SEC-bench Pro](https://sec-bench.github.io/), finding deep logic flaws across large codebases.",
      "- **2. Exploit validation:** Scored **63.5%** successful Chrome arbitrary code executions (ACEs) on [ExploitBench PLUS](https://exploitbench.ai/plus/) and **100%** on [ExploitBench V8](https://exploitbench.ai/v8/), helping teams separate theoretical bugs from real risks.",
      "- **3. Penetration testing:** Gained **14.6 percentage points** over **Gemini 4 Neon** across [WebExploitBench v1.2](https://agentcyberrange.io/) and Google and Wiz's internal autonomous pentesting suite.",
      "- **4. Automated patching:** Reached state-of-the-art remediation scores on [CWE-Bench v2](https://cwe-bench.com/v2), powering CodeMender inside developer CI/CD workflows.",
      "- **5. Malware and binary reverse engineering:** Hit a **99.2%** success rate on [SRE-Bench](https://sre-bench.lol/) for decompiling and analyzing obfuscated binaries.",
      "- **6. Enterprise network operations:** Topped the [PostExploitBench](https://agentcyberrange.io/) leaderboard for multi-host lateral movement using **40% fewer tool calls** than Neon, and beat prior Gemini models on Google's Cyber Range Investigation benchmark with **16% fewer tool calls** than Neon.",
      "- **7. AI red teaming:** Recorded a **65.3%** attack success rate on indirect prompt injection and **58.4%** on cyber jailbreaks against safety-mitigated AI systems, letting teams stress-test their own models before shipping.",
      "## Safety Controls and Prompt Injection Resistance",
      "Titanium inherits the safety stack from [Gemini 4](https://blog.google/innovation-and-ai/technology/safety-security/gemini-4-model-safety-security/). Core protections against CBRN threats and model distillation stay locked on, while dual-use cyber controls can be configured only for authorized Fairwind Beacon testing.",
      "Because security agents regularly parse untrusted files and logs, Google hardened Titanium against indirect prompt injection. It scored **0.0% attack success rate (ASR)** on Gray Swan's Indirect Prompt Injection Benchmark 1.0, and **0.3% ASR@15** on [Gray Swan 2.0](https://grayswan.ai/hazards/prompt-injection) (lower is better), more than a **7x reduction** compared to Gemini 4 Neon's 2.3%.",
      "## Fairwind Beacon Access, Partners, and Pricing",
      "Unlike the core Fairwind tier (which serves vetted AppSec teams, SOCs, and defensive vendors), **Fairwind Beacon** is restricted to approved critical infrastructure operators, allied governments, and authorized red-team or security research providers.",
      "Early Fairwind Beacon enterprise partners testing Titanium on Google Cloud include **Armadin**, **Chainguard**, **CrowdStrike**, **Fortinet**, **Menlo Security**, **Palo Alto Networks**, **SentinelOne**, **Snowflake**, and **Zscaler**.",
      "- **API Pricing:** **$6 per million input tokens** and **$30 per million output tokens** for approved Fairwind Beacon partners in Gemini for business.",
      "- **Agent Rollout:** Rolling out inside Google's **CodeMender**, **Wiz Red Agent** (including agent swarms), and Wiz's free [Scan for Good](https://www.wiz.io/blog/scan-for-good-critical-ai-exposures) program for critical infrastructure.",
      "- **How to Apply:** Eligible teams can review criteria on the [Fairwind Program](https://deepmind.google/fairwind-program/) page, contact their Google Cloud account team, or start with [Google Cloud](https://docs.cloud.google.com/docs/get-started).",
      "For everyday builders, you cannot call Titanium directly on a personal API key. The practical payoff arrives upstream as browsers, cloud security vendors, and open-source maintainers use these automated pipelines to catch and patch deep bugs faster.",
    ],
  },
  {
    slug: "nextjs-editorial-architecture",
    title: "Keeping a Next.js Blog Simple",
    subtitle: "Clean grids, readable type, and fewer moving parts.",
    excerpt:
      "How I set up my Next.js App Router blog using Tailwind CSS variables and a single config file.",
    category: "Design",
    section: "FEATURED",
    publishedAt: "Dec 14, 2026",
    readTime: "5 min read",
    coverImage: "/covers/editorial-grid.svg",
    coverAlt: "Minimalist editorial grid wireframe preview",
    ctaLabel: "Read",
    featured: true,
    content: [
      "Most developer blogs get abandoned because updating them feels like maintaining a second product. Keeping the layout simple and putting all post data in one typed file makes publishing much faster.",
      "Using hairline borders and consistent padding inside each card keeps the page readable without needing heavy drop shadows.",
      "With CSS variables for light and dark themes, every component updates together when you switch modes.",
    ],
  },
  {
    slug: "micro-interactions-that-feel-natural",
    title: "Scroll Animations That Stay Out of the Way",
    subtitle: "Triggering card reveals only when a section enters the screen.",
    excerpt:
      "Using IntersectionObserver and scroll thresholds so lower sections animate when you actually reach them.",
    category: "Engineering",
    section: "FEATURED",
    publishedAt: "Dec 10, 2026",
    readTime: "6 min read",
    coverImage: "/covers/micro-motion.svg",
    coverAlt: "Subtle motion curve and card reveal diagram",
    ctaLabel: "Read",
    featured: true,
    content: [
      "Animating every card at page load means lower sections have already finished moving before the reader scrolls down to see them.",
      "Checking both scroll position and how much of the element is visible on screen ensures each section reveals right as it comes into view.",
      "Stick to opacity and transform transitions, and always respect the user's reduced-motion setting.",
    ],
  },
  {
    slug: "tailwind-v4-design-tokens",
    title: "Color Tokens in Tailwind v4",
    subtitle: "Defining light and dark palettes once in globals.css.",
    excerpt:
      "Mapping OKLCH variables in CSS so buttons, badges, and borders stay consistent.",
    category: "Design",
    section: "FEATURED",
    publishedAt: "Dec 08, 2026",
    readTime: "4 min read",
    coverImage: "/covers/editorial-grid.svg",
    coverAlt: "Tailwind v4 OKLCH token architecture",
    ctaLabel: "Read",
    featured: true,
    content: [
      "Tailwind v4 lets you declare theme tokens directly in CSS instead of maintaining a separate JavaScript config file.",
      "Using OKLCH values makes it easier to adjust brightness and contrast across light and dark backgrounds without breaking legibility.",
    ],
  },
  {
    slug: "type-safe-const-content-layer",
    title: "Managing Blog Content With Typed Configs",
    subtitle: "Editing navigation, copy, and posts from a single file.",
    excerpt:
      "Why a plain TypeScript array is often enough before adding a database or external CMS.",
    category: "Engineering",
    section: "FEATURED",
    publishedAt: "Dec 06, 2026",
    readTime: "5 min read",
    coverImage: "/covers/micro-motion.svg",
    coverAlt: "Typed const content configuration pattern",
    ctaLabel: "Read",
    featured: true,
    content: [
      "Before setting up a headless CMS, a single typed TypeScript file gives you editor autocomplete and build-time checks for missing fields.",
      "If you switch to Markdown or MDX files later, your components can keep reading the exact same interface.",
    ],
  },
  {
    slug: "unlimited-free-mdx-publishing",
    title: "Publishing Unlimited Posts for Free",
    subtitle: "Storing Markdown files in Git and deploying statically.",
    excerpt:
      "How local MDX files avoid paid CMS limits and keep every post version-controlled.",
    category: "Systems",
    section: "SYSTEMS & WORKFLOWS",
    publishedAt: "Dec 04, 2026",
    readTime: "4 min read",
    coverImage: "/covers/mdx-pipeline.svg",
    coverAlt: "Git to static site publishing pipeline diagram",
    ctaLabel: "Read",
    featured: false,
    content: [
      "Keeping articles as Markdown or MDX files inside your repository means there are no post limits, API quotas, or monthly CMS fees.",
      "Every post is built statically and served from the edge on free hosting tiers like Vercel or Cloudflare Pages.",
      "If you ever want a browser editor, Keystatic can read and write directly to the same Git folder.",
    ],
  },
  {
    slug: "shipping-small-systems-daily",
    title: "Reusing Your Own Patterns",
    subtitle: "Saving small UI setups so new projects start faster.",
    excerpt:
      "Documenting layout grids, theme toggles, and deploy steps after you solve them once.",
    category: "Essays",
    section: "SYSTEMS & WORKFLOWS",
    publishedAt: "Nov 28, 2026",
    readTime: "7 min read",
    coverImage: "/covers/compounding-systems.svg",
    coverAlt: "Compounding systems geometric illustration",
    ctaLabel: "Read",
    featured: false,
    content: [
      "A lot of time on new side projects goes into re-figuring out the same basics like font setup, dark mode hotkeys, and card spacing.",
      "Writing down what worked in a short note lets you copy the pattern in five minutes next time instead of rebuilding it from scratch.",
    ],
  },
  {
    slug: "static-edge-deployment-checklist",
    title: "Pre-Deploy Checklist for Static Sites",
    subtitle: "What I check before pushing a Next.js build live.",
    excerpt:
      "Verifying metadata, image sizes, font loading, and static route generation.",
    category: "Systems",
    section: "SYSTEMS & WORKFLOWS",
    publishedAt: "Nov 22, 2026",
    readTime: "4 min read",
    coverImage: "/covers/mdx-pipeline.svg",
    coverAlt: "Static edge deployment checklist",
    ctaLabel: "Read",
    featured: false,
    content: [
      "Running typecheck, lint, and a local production build catches most broken links and missing props before code reaches CI.",
      "Adding generateStaticParams on dynamic blog routes ensures every article page is pre-rendered at build time.",
    ],
  },
  {
    slug: "writing-for-curious-builders",
    title: "Writing Notes People Actually Finish",
    subtitle: "Start with the bug or problem, show the fix, keep it short.",
    excerpt:
      "A simple format for turning daily coding fixes into short, useful blog posts.",
    category: "Essays",
    section: "SYSTEMS & WORKFLOWS",
    publishedAt: "Nov 15, 2026",
    readTime: "5 min read",
    coverImage: "/covers/compounding-systems.svg",
    coverAlt: "Technical writing structure illustration",
    ctaLabel: "Read",
    featured: false,
    content: [
      "Readers usually land on a technical post because they hit the same issue. Lead with what broke, show the working fix, and explain why it works.",
      "Short posts with real code are much easier to read and share than long introductions.",
    ],
  },
] as const

export const FOOTER_CONFIG = {
  description:
    "Notes on Next.js, UI engineering, systems, and real bugs from shipping software.",
  cta: {
    label: "Read latest posts",
    href: "/#articles",
    secondaryLabel: "Get email updates",
    secondaryHref: "/#top",
  },
  copyright: `© ${new Date().getFullYear()} iamsuraj. Built with Next.js & shadcn.`,
  columns: [
    {
      title: "Categories",
      links: [
        { label: "All Articles", href: "/#articles" },
        { label: "Engineering", href: "/#articles" },
        { label: "Design", href: "/#articles" },
        { label: "Systems", href: "/#articles" },
        { label: "Essays", href: "/#articles" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Cookie Policy", href: "/cookies" },
        { label: "Disclaimer", href: "/disclaimer" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "GitHub", href: "https://github.com", external: true },
        { label: "X / Twitter", href: "https://x.com", external: true },
        { label: "Sitemap", href: "/sitemap.xml" },
        { label: "LLMs.txt", href: "/llms.txt" },
      ],
    },
  ] satisfies readonly FooterColumn[],
} as const
