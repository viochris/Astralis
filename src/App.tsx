import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Compass,
  Eye,
  Flame,
  Layers,
  Menu,
  Sparkles,
  Telescope,
  X
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  LIFE_STAGES,
  NOTABLE_STARS,
  SPECTRAL_CLASSES,
  STELLAR_LAYERS,
  type GalleryItem
} from './data/starsData';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLayerId, setActiveLayerId] = useState<string>(STELLAR_LAYERS[0].id);
  const [activeSpectralCode, setActiveSpectralCode] = useState<string>('G');
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const activeLayer =
    STELLAR_LAYERS.find((layer) => layer.id === activeLayerId) ?? STELLAR_LAYERS[0];
  const activeSpectral =
    SPECTRAL_CLASSES.find((cls) => cls.code === activeSpectralCode) ?? SPECTRAL_CLASSES[4];

  const categories = ['All', 'Stellar Nursery', 'Remnant', 'Main Sequence'];
  const filteredGallery = GALLERY_ITEMS.filter((item) => {
    if (galleryFilter === 'All') return true;
    if (galleryFilter === 'Stellar Nursery') {
      return (
        item.category === 'Stellar Nursery' ||
        item.category === 'Protostellar Pillars' ||
        item.category === 'Young Cluster'
      );
    }
    if (galleryFilter === 'Remnant') {
      return item.category === 'Supernova Remnant' || item.category === 'Planetary Nebula';
    }
    return item.category === 'G-Type Main Sequence';
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { label: 'Anatomy', href: '#anatomy' },
    { label: 'Spectrum', href: '#spectrum' },
    { label: 'Life Cycle', href: '#lifecycle' },
    { label: 'Catalog', href: '#catalog' },
    { label: 'Gallery', href: '#gallery' }
  ];

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      {/* ====================================================================
          TOP NAVIGATION HEADER
          ==================================================================== */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#060913]/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Astralis
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#spectrum"
              className="hidden rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-300 sm:inline-flex"
            >
              Star Guide
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-slate-900/80 text-slate-200 md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#070b17]/95 px-6 py-4 backdrop-blur-lg md:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 text-sm font-medium text-slate-200 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          HERO SECTION — FULL-BLEED MILKY WAY OBSERVATORY TIMELAPSE VIDEO
          ==================================================================== */}
      <section
        id="top"
        className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-10"
      >
        {/* Video Background */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/videos/hero-cosmos-poster.jpg"
            className="h-full w-full object-cover object-center brightness-[0.9] contrast-[1.06]"
          >
            <source src="/videos/hero-cosmos.mp4" type="video/mp4" />
          </video>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 75% 60% at 50% 45%, rgba(6,9,19,0.28) 0%, rgba(6,9,19,0.58) 72%, rgba(6,9,19,0.88) 100%), linear-gradient(180deg, rgba(6,9,19,0.55) 0%, rgba(6,9,19,0.15) 30%, rgba(6,9,19,0.35) 75%, #060913 100%)'
            }}
          />
        </div>

        <div className="h-4" />

        {/* Center Hero Content */}
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/65 px-4 py-1.5 text-xs font-medium text-amber-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Astronomy &amp; Astrophysics Guide
          </span>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] sm:text-6xl md:text-7xl">
            Understanding the Stars
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-lg">
            Discover how stars ignite inside molecular clouds, sustain nuclear fusion for billions of years, and forge the elements that shape the universe—paired with real NASA &amp; ESA imagery.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#anatomy"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300"
            >
              <span>Start Exploring</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-slate-950/65 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/40 hover:bg-slate-900/80"
            >
              <Telescope className="h-4 w-4 text-amber-300" />
              <span>View NASA Gallery</span>
            </a>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="relative z-10 mx-auto mt-12 w-full max-w-5xl px-6">
          <div className="grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0b101d]/80 px-6 py-4 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-2 text-center sm:py-0">
              <p className="font-display text-xl font-bold text-white sm:text-2xl">~200 Billion Trillion</p>
              <p className="mt-0.5 text-xs text-slate-400">
                Estimated stars in the observable universe
              </p>
            </div>
            <div className="py-2 text-center sm:py-0">
              <p className="font-display text-xl font-bold text-white sm:text-2xl">2,400 – 50,000 K</p>
              <p className="mt-0.5 text-xs text-slate-400">
                Surface temperature across spectral classes
              </p>
            </div>
            <div className="py-2 text-center sm:py-0">
              <p className="font-display text-xl font-bold text-white sm:text-2xl">13.8 Billion Years</p>
              <p className="mt-0.5 text-xs text-slate-400">
                History of star formation and stellar light
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 1 — STELLAR ANATOMY
          ==================================================================== */}
      <section id="anatomy" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            01 · Structure
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Anatomy of a Star
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Every star is a self-regulating plasma sphere balanced between inward gravitational pull and outward thermal energy from core fusion.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Solar Corona Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b101d] p-2.5">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src="/images/sun.jpg"
                  alt="Extreme ultraviolet view of our Sun's active solar corona captured by NASA SDO"
                  className="h-[360px] w-full object-cover object-center sm:h-[420px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-amber-300 ring-1 ring-white/10">
                    NASA SDO · AIA 171 Å
                  </span>
                  <p className="mt-2 text-sm text-slate-200">
                    Magnetic coronal loops erupting from our own G-type main-sequence star.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Layer Tabs */}
          <div className="lg:col-span-7">
            <div className="mb-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {STELLAR_LAYERS.map((layer, index) => {
                const isActive = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`rounded-xl border px-3.5 py-3 text-left transition ${
                      isActive
                        ? 'border-amber-400/60 bg-amber-400/10 text-white'
                        : 'border-white/10 bg-[#0b101d] text-slate-400 hover:border-white/25 hover:text-slate-200'
                    }`}
                  >
                    <span className="block text-[11px] font-medium text-amber-400">
                      0{index + 1}
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold leading-snug">
                      {layer.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0b101d] p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400">
                    <Layers className="h-3.5 w-3.5" />
                    Stellar Layer
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeLayer.name}
                  </h3>
                </div>
                <div className="flex gap-3">
                  <div className="rounded-xl border border-white/10 bg-[#060913] px-3.5 py-2 text-right">
                    <span className="block text-[11px] text-slate-400">Temperature</span>
                    <span className="font-display text-sm font-semibold text-amber-300">
                      {activeLayer.temp}
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#060913] px-3.5 py-2 text-right">
                    <span className="block text-[11px] text-slate-400">Region</span>
                    <span className="font-display text-sm font-semibold text-white">
                      {activeLayer.depth}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-base font-medium leading-relaxed text-slate-200">
                {activeLayer.summary}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                {activeLayer.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2 — SPECTRAL CLASSIFICATION (O · B · A · F · G · K · M)
          ==================================================================== */}
      <section id="spectrum" className="border-y border-white/10 bg-[#090d1a] py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                02 · Classification
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Spectral Types (O – M)
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-400">
                Astronomers group stars by surface temperature and color using the Morgan–Keenan scale. Select a class to compare its mass, brightness, and lifespan.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Spectral Star Classes">
              {SPECTRAL_CLASSES.map((cls) => {
                const selected = cls.code === activeSpectral.code;
                return (
                  <button
                    key={cls.code}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveSpectralCode(cls.code)}
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border font-display text-sm font-bold transition ${
                      selected
                        ? 'border-amber-400 bg-amber-400/15 text-white'
                        : 'border-white/10 bg-[#0d1324] text-slate-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span className="flex flex-col items-center leading-none">
                      <span>{cls.code}</span>
                      <span
                        className="mt-1 h-1 w-4 rounded-full"
                        style={{ backgroundColor: cls.glowHex }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-2xl border border-white/10 bg-[#0c1120] p-7 sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center py-6 lg:col-span-4">
              <div className="relative flex h-52 w-52 items-center justify-center">
                <div
                  className="star-corona-pulse absolute inset-2 rounded-full blur-2xl"
                  style={{ background: activeSpectral.coronaHex }}
                />
                <div
                  className="absolute h-40 w-40 rounded-full opacity-60 blur-lg"
                  style={{ background: activeSpectral.glowHex }}
                />
                <div
                  className="relative h-28 w-28 rounded-full shadow-2xl"
                  style={{
                    background: `radial-gradient(circle at 38% 35%, #ffffff 0%, ${activeSpectral.coreHex} 38%, ${activeSpectral.glowHex} 100%)`,
                    boxShadow: `0 0 48px ${activeSpectral.glowHex}, 0 0 90px ${activeSpectral.coronaHex}`
                  }}
                />
              </div>
              <span className="mt-2 rounded-full border border-white/10 bg-[#060913] px-3.5 py-1 text-xs font-medium text-slate-300">
                Class {activeSpectral.code} · {activeSpectral.colorName}
              </span>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeSpectral.name}
                </h3>
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-medium text-amber-300">
                  Milky Way Share: {activeSpectral.prevalence}
                </span>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                {activeSpectral.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-white/10 bg-[#060913] p-3.5">
                  <span className="block text-[11px] text-slate-400">Surface Temp</span>
                  <span className="mt-1 block font-display text-sm font-semibold text-amber-300 sm:text-base">
                    {activeSpectral.temperature}
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#060913] p-3.5">
                  <span className="block text-[11px] text-slate-400">Stellar Mass</span>
                  <span className="mt-1 block font-display text-sm font-semibold text-white sm:text-base">
                    {activeSpectral.mass}
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#060913] p-3.5">
                  <span className="block text-[11px] text-slate-400">Luminosity</span>
                  <span className="mt-1 block font-display text-sm font-semibold text-white sm:text-base">
                    {activeSpectral.luminosity}
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#060913] p-3.5">
                  <span className="block text-[11px] text-slate-400">Lifespan</span>
                  <span className="mt-1 block font-display text-sm font-semibold text-white sm:text-base">
                    {activeSpectral.lifespan}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-slate-400">Examples:</span>
                {activeSpectral.examples.map((ex) => (
                  <span
                    key={ex}
                    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-slate-200"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3 — LIFE CYCLE OF A STAR
          ==================================================================== */}
      <section id="lifecycle" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            03 · Stellar Evolution
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Life Cycle of a Star
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            From star-forming gas clouds to dense remnants, each stage is captured across space by the James Webb, Hubble, Spitzer, and SDO observatories.
          </p>
        </div>

        <div className="space-y-8">
          {LIFE_STAGES.map((stage, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={stage.roman}
                className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#0b101d] lg:grid-cols-12"
              >
                <div
                  className={`relative min-h-[260px] overflow-hidden lg:col-span-6 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={stage.image}
                    alt={`${stage.title} — ${stage.credit}`}
                    className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-3.5 left-4 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-white/10">
                    {stage.credit}
                  </span>
                </div>

                <div
                  className={`flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                      Stage 0{idx + 1}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                      {stage.timescale}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-400">{stage.subtitle}</p>

                  <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                    {stage.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-slate-400">{stage.metricLabel}</span>
                    <span className="font-display text-sm font-semibold text-amber-300">
                      {stage.metricValue}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          SECTION 4 — NOTABLE STARS CATALOG
          ==================================================================== */}
      <section id="catalog" className="border-y border-white/10 bg-[#090d1a] py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                04 · Star Catalog
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Notable Stars in the Sky
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Six well-known stars ranging from our nearest red dwarf neighbor to massive supergiants.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {NOTABLE_STARS.map((star) => (
              <div
                key={star.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c1120] p-6 transition hover:-translate-y-0.5 hover:border-white/25"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{
                          backgroundColor: star.accent,
                          boxShadow: `0 0 12px ${star.accent}`
                        }}
                      />
                      <h3 className="font-display text-lg font-bold text-white">{star.name}</h3>
                    </div>
                    <span className="rounded-md bg-white/5 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                      {star.distance}
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-medium text-amber-300">
                    {star.constellation} · {star.spectral}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{star.note}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Flame className="h-3.5 w-3.5 text-amber-400" />
                    {star.type}
                  </span>
                  <Compass className="h-3.5 w-3.5 text-slate-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5 — NASA DEEP SPACE GALLERY WITH LIGHTBOX
          ==================================================================== */}
      <section id="gallery" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              05 · Space Telescope Archive
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Observatory Gallery
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryFilter(cat)}
                className={`rounded-lg border px-4 py-1.5 text-xs font-medium transition ${
                  galleryFilter === cat
                    ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                    : 'border-white/10 bg-[#0b101d] text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGallery.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b101d] text-left transition hover:-translate-y-0.5 hover:border-white/25"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-transparent to-transparent" />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/75 text-slate-200 ring-1 ring-white/15 transition group-hover:bg-amber-400 group-hover:text-slate-950">
                  <Eye className="h-4 w-4" />
                </span>
                <span className="absolute bottom-3 left-4 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-amber-300 ring-1 ring-white/10">
                  {item.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-400">
                  {item.telescope} · {item.distance}
                </p>
                <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ====================================================================
          FOOTER
          ==================================================================== */}
      <footer className="border-t border-white/10 bg-[#050811] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span className="font-display text-base font-bold text-white">Astralis</span>
            </div>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-400">
              An interactive guide to stars, spectral classes, and stellar evolution. Imagery &amp; timelapse media courtesy of NASA, ESA, CSA, STScI, JPL-Caltech, and ESO.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-slate-400 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:text-white"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          GALLERY LIGHTBOX MODAL
          ==================================================================== */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b101d]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/80 text-white ring-1 ring-white/20 hover:bg-slate-800"
              aria-label="Close image preview"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[65vh] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-amber-400">
                  {lightboxItem.category} · {lightboxItem.distance}
                </span>
                <span className="text-xs text-slate-400">{lightboxItem.telescope}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                {lightboxItem.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{lightboxItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
