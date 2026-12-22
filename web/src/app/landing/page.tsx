import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { TCG_SEO } from "./tcg-data";

export const metadata: Metadata = {
  title: "Free TCG Binder Tracker — AI Scanner, Prices & Collection Tracking | RipnPull",
  description:
    "Track your Pokémon, Magic, Yu-Gi-Oh! and 11 more TCG collections — free during beta, then $4.99 one-time. AI card scanner, daily TCGPlayer prices, wishlist alerts, grading support, and an installable app. Open source.",
  alternates: { canonical: `${SITE.url}/landing` },
  openGraph: {
    title: "RipnPull — Free TCG Binder Tracker with AI Card Scanner",
    description:
      "The free, open-source TCG binder tracker. AI card scanning, daily prices across 14 games, wishlist price alerts, and an installable app.",
    url: `${SITE.url}/landing`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RipnPull — Free TCG Binder Tracker with AI Card Scanner" }],
  },
};

const FEATURES = [
  {
    title: "AI Card Scanner",
    desc: "Point your camera at any card and instantly identify it with AI recognition. Image processing runs on your device; matching requires internet access.",
    emoji: "📸",
  },
  {
    title: "Up-to-Date Prices",
    desc: "Prices from TCGPlayer across 14 TCGs updated daily. Track market value, low, mid, and high for every variant.",
    emoji: "📈",
  },
  {
    title: "14 TCGs Supported",
    desc: "Pokémon, Magic, Yu-Gi-Oh!, One Piece, Lorcana, Digimon, Dragon Ball, Flesh and Blood, Star Wars, Union Arena, and more.",
    emoji: "🃏",
  },
  {
    title: "Binders",
    desc: "Organize cards into binders with grading support. Track purchase price, quantity, and see gains over time.",
    emoji: "📁",
  },
  {
    title: "Install on Your Phone",
    desc: "Install the PWA for quick access. Public assets are cached; collection access, card matching, and saving changes require internet access.",
    emoji: "📶",
  },
  {
    title: "Open Source",
    desc: "No hidden fees. Self-hostable. Your data stays yours. Community-driven development on GitHub.",
    emoji: "🔓",
  },
];

const TCGS = ["Pokémon", "Magic", "Yu-Gi-Oh!", "One Piece", "Lorcana", "Digimon", "Dragon Ball Super", "DB Fusion World", "Flesh and Blood", "Star Wars Unlimited", "Vanguard", "Weiß Schwarz", "Final Fantasy", "Union Arena"];

const COMPARISON = [
  { label: "Price", paid: "$5–10/mo subscriptions", ripnpull: "$4.99 one-time (free during beta) — no subscription" },
  { label: "Price history", paid: "Paywalled", ripnpull: "Full price history included" },
  { label: "Source", paid: "Closed source", ripnpull: "Open source (MIT)" },
  { label: "Offline", paid: "No offline mode", ripnpull: "Public assets only" },
  { label: "Games", paid: "Limited TCG support", ripnpull: "14 TCGs supported" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "RipnPull",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web, iOS, Android",
  offers: { "@type": "Offer", price: "4.99", priceCurrency: "USD" },
  description: SITE.description,
  url: SITE.url,
  screenshot: `${SITE.url}/og-image.png`,
  featureList: "AI Card Scanner, Daily TCGPlayer Prices, 14 TCGs, Binder Tracking, Wishlist Price Alerts, Installable App, Open Source",
};

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col -mx-4 -mt-[max(env(safe-area-inset-top),12px)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Header */}
      <header className="h-16 px-3 sm:px-6 flex items-center justify-between border-b border-line">
        <Link href="/landing" className="app-wordmark">
          <span className="brand-card-mark" aria-hidden />RipnPull
        </Link>
        <nav className="flex items-center gap-3 sm:gap-5 text-sm">
          <a
            href="https://github.com/Trooper15a/collect_them_all"
            target="_blank"
            rel="noreferrer"
            className="text-muted font-medium hover:text-fg transition-colors"
          >
            GitHub
          </a>
          <Link href="/login" className="font-semibold hover:text-accent transition-colors">
            Sign in
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-16 pb-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-transparent" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Track your cards.
            <br />
            <span className="text-rainbow">Know their worth.</span>
          </h1>
          <figure className="mt-8">
            <video
              className="aspect-video w-full rounded-2xl border border-line bg-black shadow-2xl shadow-black/30"
              width={1920}
              height={1080}
              controls
              playsInline
              preload="none"
              poster="/media/ripnpull-demo.jpg"
              aria-label="RipnPull product demo"
              aria-describedby="product-demo-caption"
            >
              <source src="/media/ripnpull-demo.mp4" type="video/mp4" />
              <a href="/media/ripnpull-demo.mp4">Watch the RipnPull demo</a>.
            </video>
            <figcaption id="product-demo-caption" className="mt-3 text-sm text-muted">
              Scan a card. Build your binders. Track your collection.
            </figcaption>
          </figure>
          <p className="mt-6 text-lg text-muted max-w-lg mx-auto leading-relaxed">
            The TCG binder tracker with AI card scanning, daily prices across 14 games, and an installable app. Free during beta, then just $4.99 — once, forever.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/login"
              className="btn-rainbow inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold shadow-lg shadow-[rgba(167,139,250,0.35)] hover:brightness-110 transition"
            >
              Get started free
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/scan"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-6 py-3 text-base font-semibold hover:bg-white/[0.04] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
                <rect x="8" y="7" width="8" height="10" rx="1" />
              </svg>
              Try the scanner
            </Link>
          </div>
        </div>
      </section>

      {/* TCG ticker */}
      <section className="py-6 border-y border-line overflow-hidden marquee-fade">
        <div className="flex gap-6 animate-marquee marquee-track whitespace-nowrap">
          {TCGS.map((t) => (
            <span key={t} className="text-sm font-medium text-muted">{t}</span>
          ))}
          {TCGS.map((t) => (
            <span key={`${t}-duplicate`} aria-hidden="true" className="text-sm font-medium text-muted">{t}</span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-12">Everything you need to manage your collection</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl bg-elev border border-line p-5">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 text-2xl">
                {f.emoji}
              </div>
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison */}
      <section className="px-6 py-16 border-t border-line">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Why RipnPull over typical paid trackers?</h2>
          <div className="mt-8 space-y-3 text-sm text-left">
            <div className="grid grid-cols-2 gap-4 px-4 font-semibold">
              <p className="text-down">Typical paid trackers</p>
              <p className="text-accent">RipnPull</p>
            </div>
            {COMPARISON.map((row) => (
              <div key={row.label} className="rounded-xl bg-elev border border-line p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">{row.label}</p>
                <div className="grid grid-cols-2 gap-4">
                  <p className="text-muted">{row.paid}</p>
                  <p className="text-up">{row.ripnpull}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported TCGs */}
      <section className="px-6 py-16 border-t border-line">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-8">Supported Trading Card Games</h2>
          <div className="flex flex-wrap gap-2 justify-center">
            {TCG_SEO.map((t) => (
              <Link
                key={t.slug}
                href={`/landing/${t.slug}`}
                className="rounded-full bg-elev border border-line px-4 py-2 text-sm font-medium text-muted hover:text-fg hover:border-accent/40 transition-colors"
              >
                {t.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Start tracking for free</h2>
        <p className="text-muted mb-8 max-w-md mx-auto">Free during beta. No credit card needed. Sign in with Google and start adding cards in seconds.</p>
        <Link
          href="/login"
          className="btn-rainbow inline-flex items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-base font-semibold shadow-lg shadow-[rgba(167,139,250,0.35)] hover:brightness-110 transition"
        >
          Get started free
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-line px-6 py-8 text-center text-xs text-muted">
        <p>RipnPull is open source.</p>
        <p className="mt-1">MIT licensed · Built by collectors, for collectors.</p>
        <div className="mt-3 flex gap-4 justify-center">
          <Link href="/faq" className="hover:text-fg transition-colors">FAQ</Link>
          <Link href="/privacy" className="hover:text-fg transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-fg transition-colors">Terms</Link>
          <a href="https://github.com/Trooper15a/collect_them_all" target="_blank" rel="noreferrer" className="hover:text-fg transition-colors">GitHub</a>
          <Link href="/login" className="hover:text-fg transition-colors">Sign in</Link>
        </div>
      </footer>
    </div>
  );
}
