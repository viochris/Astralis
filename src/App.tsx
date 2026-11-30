import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Menu,
  Telescope,
  X
} from 'lucide-react';
import { AstralisLogo } from './components/AstralisLogo';
import { Star3DCanvas } from './components/Star3DCanvas';
import {
  GALLERY_ITEMS,
  LIFE_STAGES,
  NOTABLE_STARS,
  SPECTRAL_CLASSES,
  STELLAR_LAYERS,
  type GalleryItem
} from './data/starsData';

interface SectionVideoCardProps {
  src: string;
  poster: string;
  ariaLabel: string;
  title: string;
  credit: string;
}

/** Framed autoplay cosmic observation video used in section headers. */
function SectionVideoCard({ src, poster, ariaLabel, title, credit }: SectionVideoCardProps) {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={poster}
        className="aspect-video w-full object-cover"
        aria-label={ariaLabel}
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060913]/90 via-[#060913]/40 to-transparent px-4 py-3">
        <figcaption className="flex items-center justify-between text-[11px] text-slate-300">
          <span className="font-medium text-white">{title}</span>
          <span className="text-slate-400">{credit}</span>
        </figcaption>
      </div>
    </figure>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLayerId, setActiveLayerId] = useState<string>(STELLAR_LAYERS[0].id);
  const [activeSpectralCode, setActiveSpectralCode] = useState<string>('G');
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const activeSpectral =
    SPECTRAL_CLASSES.find((cls) => cls.code === activeSpectralCode) ?? SPECTRAL_CLASSES[4];
  const activeStage = LIFE_STAGES[activeStageIdx] ?? LIFE_STAGES[0];

  const spotStrengthMap: Record<string, number> = {
    O: 0.12,
    B: 0.16,
    A: 0.22,
    F: 0.38,
    G: 0.65,
    K: 0.78,
    M: 0.88
  };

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
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const navLinks = [
    { label: 'Structure', href: '#anatomy' },
    { label: 'Spectrum', href: '#spectrum' },
    { label: 'Evolution', href: '#lifecycle' },
    { label: 'Catalog', href: '#catalog' },
    { label: 'Gallery', href: '#gallery' }
  ];

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      {/* ====================================================================
          TOP NAVIGATION
          ==================================================================== */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#060913]/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <AstralisLogo className="h-7 w-7 shrink-0" />
            <span className="font-display text-base font-bold tracking-tight text-white">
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
              className="hidden text-xs font-semibold text-amber-300 underline-offset-4 hover:underline sm:inline-flex"
            >
              3D Star Spectrum →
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
          HERO: EDITORIAL LAYOUT OVER MILKY WAY VIDEO
          ==================================================================== */}
      <section
        id="top"
        className="relative flex min-h-screen flex-col justify-end overflow-hidden pt-28 pb-12 sm:pb-16"
      >
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/videos/hero-cosmos-poster.jpg"
            className="h-full w-full object-cover object-center brightness-[0.94] contrast-[1.06]"
          >
            <source src="/videos/hero-cosmos.mp4" type="video/mp4" />
          </video>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,9,19,0.55) 0%, rgba(6,9,19,0.12) 38%, rgba(6,9,19,0.68) 78%, #060913 100%), linear-gradient(90deg, rgba(6,9,19,0.72) 0%, rgba(6,9,19,0.25) 55%, rgba(6,9,19,0.2) 100%)'
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-amber-300">
              Astrophysics &amp; Stellar Atlas
            </p>
            <h1 className="mt-3 font-editorial text-5xl font-semibold leading-[1.02] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)] sm:text-7xl lg:text-[5.25rem]">
              Understanding <em className="font-normal italic text-amber-100">the Stars</em>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Every star begins inside a dark cloud of interstellar gas and dust before gravity ignites nuclear fusion at its core. Explore internal stellar structure, compare spectral temperatures in real-time 3D, and browse telescope imagery from NASA and ESO.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#anatomy"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                <span>Explore Structure</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-slate-950/60 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/40"
              >
                <Telescope className="h-4 w-4 text-amber-300" />
                <span>Observatory Plates</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          01: STELLAR ANATOMY (BORDERLESS SPLIT + HAIRLINE ACCORDION)
          ==================================================================== */}
      <section id="anatomy" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Clean NASA SDO Image + Related Chromosphere Loops Video */}
          <div className="space-y-5 lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black">
              <img
                src="/images/sun.jpg"
                alt="Extreme ultraviolet view of the Sun's magnetic corona from NASA SDO"
                className="h-[280px] w-full object-cover object-center sm:h-[320px]"
              />
              <figcaption className="flex items-center justify-between border-t border-white/10 bg-[#080c18] px-4 py-3 text-xs text-slate-400">
                <span>Solar Corona &amp; Magnetic Loops</span>
                <span className="text-slate-300">NASA SDO · AIA 171 Å</span>
              </figcaption>
            </figure>

            <SectionVideoCard
              src="/videos/chromosphere-loops.mp4"
              poster="/videos/chromosphere-loops-poster.jpg"
              ariaLabel="Close-up flyover of solar chromosphere plasma filaments and coronal magnetic loops"
              title="Chromosphere & Magnetic Loops"
              credit="ESO · Solar Surface Dynamics"
            />
          </div>

          {/* Right: Clean Hairline Layer Index */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-amber-400">
              01 · Internal Structure
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              How a Star <em className="font-normal italic text-amber-100">Works Inside</em>
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-400">
              Stars remain stable for billions of years through hydrostatic equilibrium, a continuous balance where inward gravitational collapse is countered by outward thermal pressure from nuclear fusion. Select any layer below to examine how energy travels from the core to open space.
            </p>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {STELLAR_LAYERS.map((layer, index) => {
                const isOpen = layer.id === activeLayerId;
                return (
                  <div key={layer.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono-tech text-xs font-medium text-amber-400">
                          0{index + 1}
                        </span>
                        <span
                          className={`font-display text-lg font-semibold transition ${
                            isOpen ? 'text-white' : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {layer.name}
                        </span>
                      </div>
                      <span className="font-mono-tech text-xs font-medium text-slate-400">
                        {layer.temp}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-3 pl-8 pr-2">
                        <p className="text-sm font-medium text-amber-200/90">{layer.summary}</p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                          {layer.detail}
                        </p>
                        <p className="mt-2.5 text-xs text-slate-500">
                          Depth profile:{' '}
                          <span className="font-mono-tech text-slate-300">{layer.depth}</span>
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          02: SPECTRAL CLASSIFICATION (NATURAL 3D WEBGL SUN/STAR + SPECTRUM BAR)
          ==================================================================== */}
      <section id="spectrum" className="border-y border-white/10 bg-[#080c17] py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-amber-400">
                02 · Morgan-Keenan Scale
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Stellar Temperature &amp;{' '}
                <em className="font-normal italic text-amber-100">Spectral Classes</em>
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-400">
                A star&apos;s surface temperature determines both its color and the absorption lines visible in its light, ranging from scorching blue O-type supergiants down to cool red M-type dwarfs. Choose any spectral class below to inspect its 3D photosphere simulation and physical properties.
              </p>
            </div>

            <div className="lg:col-span-5">
              <SectionVideoCard
                src="/videos/solar-corona.mp4"
                poster="/videos/solar-corona-poster.jpg"
                ariaLabel="Extreme ultraviolet observation of solar corona rotation and magnetic loops"
                title="Solar Corona Dynamics"
                credit="NASA SDO / ESO · G2V Reference"
              />
            </div>
          </div>

          {/* Continuous Horizontal Spectrum Bar */}
          <div
            className="mt-10 grid grid-cols-7 overflow-hidden rounded-xl border border-white/10 bg-[#060913]"
            role="tablist"
            aria-label="Spectral Star Classes"
          >
            {SPECTRAL_CLASSES.map((cls) => {
              const selected = cls.code === activeSpectral.code;
              return (
                <button
                  key={cls.code}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveSpectralCode(cls.code)}
                  className={`flex flex-col items-center gap-1.5 border-r border-white/10 py-3.5 transition last:border-r-0 ${
                    selected ? 'bg-white/[0.08] text-white' : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: cls.glowHex,
                      boxShadow: selected ? `0 0 12px ${cls.glowHex}` : 'none'
                    }}
                  />
                  <span className="font-display text-sm font-bold">{cls.code}</span>
                  <span className="hidden font-mono-tech text-[10px] text-slate-400 sm:inline">
                    {cls.temperature.split(' ')[0]} K
                  </span>
                </button>
              );
            })}
          </div>

          {/* 3D Star Stage + Ledger */}
          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Natural Interactive 3D WebGL Star Sphere */}
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <Star3DCanvas
                coreHex={activeSpectral.coreHex}
                glowHex={activeSpectral.glowHex}
                spotStrength={spotStrengthMap[activeSpectral.code] ?? 0.5}
              />
              <p className="mt-1 text-xs text-slate-400">
                Class {activeSpectral.code} ({activeSpectral.colorName}). Drag the sphere to rotate it manually.
              </p>
            </div>

            {/* Clean Typographic Ledger */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-editorial text-2xl font-semibold text-white sm:text-4xl">
                  {activeSpectral.name}
                </h3>
                <span className="font-mono-tech text-xs font-medium text-amber-300">
                  {activeSpectral.prevalence} of Milky Way stars
                </span>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                {activeSpectral.description}
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-white/10 pt-6 sm:grid-cols-4">
                <div>
                  <dt className="text-xs text-slate-400">Surface Temp</dt>
                  <dd className="mt-1 font-display text-base font-semibold text-white">
                    {activeSpectral.temperature}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-400">Mass</dt>
                  <dd className="mt-1 font-display text-base font-semibold text-white">
                    {activeSpectral.mass}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-400">Luminosity</dt>
                  <dd className="mt-1 font-display text-base font-semibold text-white">
                    {activeSpectral.luminosity}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-400">Lifespan</dt>
                  <dd className="mt-1 font-display text-base font-semibold text-white">
                    {activeSpectral.lifespan}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5 text-xs">
                <span className="text-slate-400">Benchmark stars:</span>
                {activeSpectral.examples.map((ex) => (
                  <span key={ex} className="font-medium text-slate-200">
                    {ex}
                  </span>
                )).reduce<React.ReactNode[]>((acc, el, i) => {
                  if (i > 0) acc.push(<span key={`sep-${i}`} className="text-slate-600">·</span>);
                  acc.push(el);
                  return acc;
                }, [])}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          03: STELLAR EVOLUTION (INTERACTIVE CHAPTER STAGE)
          ==================================================================== */}
      <section id="lifecycle" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-amber-400">
              03 · Stellar Evolution
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Five Stages of a <em className="font-normal italic text-amber-100">Star&apos;s Life</em>
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-400">
              Mass dictates everything about a star&apos;s destiny, from how quickly it burns through hydrogen to whether it fades quietly as a white dwarf or detonates as a supernova. Step through each chapter below to follow the full evolutionary cycle.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveStageIdx((prev) => (prev - 1 + LIFE_STAGES.length) % LIFE_STAGES.length)
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition hover:border-white/35 hover:text-white"
                aria-label="Previous stage"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono-tech text-xs font-medium text-slate-400">
                0{activeStageIdx + 1} / 0{LIFE_STAGES.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveStageIdx((prev) => (prev + 1) % LIFE_STAGES.length)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition hover:border-white/35 hover:text-white"
                aria-label="Next stage"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="order-2 lg:order-1 lg:col-span-5">
            <SectionVideoCard
              src="/videos/supernova-breakout.mp4"
              poster="/videos/supernova-breakout-poster.jpg"
              ariaLabel="Visualization of a core-collapse supernova shockwave breaking through stellar material"
              title="Supernova Breakout"
              credit="ESO Visualization · Core Collapse"
            />
          </div>
        </div>

        {/* Stage Navigation Strip */}
        <div className="mt-8 grid grid-cols-2 gap-2 border-b border-white/10 pb-4 sm:grid-cols-5">
          {LIFE_STAGES.map((stage, idx) => {
            const active = idx === activeStageIdx;
            return (
              <button
                key={stage.roman}
                type="button"
                onClick={() => setActiveStageIdx(idx)}
                className={`rounded-lg px-3 py-2.5 text-left transition ${
                  active
                    ? 'bg-white/[0.08] text-white'
                    : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200'
                }`}
              >
                <span className="block font-mono-tech text-[11px] font-medium text-amber-400">
                  0{idx + 1}
                </span>
                <span className="mt-0.5 block truncate font-display text-sm font-semibold">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Feature */}
        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <figure className="overflow-hidden rounded-xl bg-black">
              <img
                src={activeStage.image}
                alt={`${activeStage.title}: ${activeStage.credit}`}
                className="h-[320px] w-full object-cover object-center sm:h-[420px]"
              />
              <figcaption className="border-t border-white/10 bg-[#080c18] px-4 py-2.5 text-xs text-slate-400">
                {activeStage.credit}
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-5">
            <span className="font-mono-tech text-xs font-medium text-amber-300">
              {activeStage.timescale}
            </span>
            <h3 className="mt-2 font-editorial text-3xl font-semibold text-white sm:text-4xl">
              {activeStage.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-slate-400">{activeStage.subtitle}</p>
            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
              {activeStage.description}
            </p>

            <div className="mt-7 flex items-baseline justify-between border-t border-white/10 pt-5">
              <span className="text-xs text-slate-400">{activeStage.metricLabel}</span>
              <span className="font-mono-tech text-sm font-medium text-white">
                {activeStage.metricValue}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          04: NOTABLE STARS REGISTRY (OBSERVATORY LEDGER TABLE)
          ==================================================================== */}
      <section id="catalog" className="border-y border-white/10 bg-[#080c17] py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-amber-400">
                04 · Star Registry
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Notable Stars in the <em className="font-normal italic text-amber-100">Night Sky</em>
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-400">
                Six well-studied reference stars spanning nearby red dwarfs, Cepheid navigation beacons, and massive supergiants nearing the end of their lives.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="font-mono-tech text-xs text-slate-500">
                {NOTABLE_STARS.length} Benchmark Anchors · Morgan-Keenan · Distance (ly)
              </p>
            </div>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {NOTABLE_STARS.map((star) => (
              <div
                key={star.name}
                className="grid grid-cols-1 items-center gap-4 py-5 transition hover:bg-white/[0.02] md:grid-cols-12 md:px-3"
              >
                <div className="flex items-center gap-3 md:col-span-3">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: star.accent,
                      boxShadow: `0 0 10px ${star.accent}`
                    }}
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-white">{star.name}</h3>
                    <p className="text-xs text-slate-400">{star.constellation}</p>
                  </div>
                </div>

                <div className="font-mono-tech text-xs font-medium text-amber-300 md:col-span-2">
                  {star.spectral}
                </div>

                <div className="font-mono-tech text-sm font-medium text-slate-200 md:col-span-1">
                  {star.distance}
                </div>

                <div className="text-xs text-slate-400 md:col-span-2">{star.type}</div>

                <p className="text-sm leading-relaxed text-slate-300 md:col-span-4">{star.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          05: OBSERVATORY GALLERY (ASYMMETRIC PHOTO-FIRST GRID)
          ==================================================================== */}
      <section id="gallery" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
        <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="order-1 lg:order-2 lg:col-span-7 lg:text-right">
            <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-amber-400">
              05 · Space Telescope Archive
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Observatory <em className="font-normal italic text-amber-100">Gallery</em>
            </h2>
            <p className="mt-2.5 max-w-xl text-base leading-relaxed text-slate-400 lg:ml-auto">
              Infrared and ultraviolet captures from the James Webb, Hubble, Spitzer, and Solar Dynamics space telescopes. Click any plate to read the full astronomical notes.
            </p>
          </div>

          <div className="order-2 flex flex-wrap gap-2 lg:order-1 lg:col-span-5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryFilter(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                  galleryFilter === cat
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/[0.05] text-slate-300 hover:bg-white/[0.1] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-8 ${
            filteredGallery.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredGallery.map((item, idx) => {
            const isAll = galleryFilter === 'All';
            const isLeadFeatured = isAll && idx === 0;
            const isTwoColLastWide = isAll && idx === filteredGallery.length - 1;
            const isNurseryLastWide =
              !isAll && filteredGallery.length === 4 && idx === filteredGallery.length - 1;

            const spanClass = isLeadFeatured
              ? 'sm:col-span-2'
              : isTwoColLastWide
                ? 'sm:col-span-2 lg:col-span-1'
                : isNurseryLastWide
                  ? 'lg:col-span-3'
                  : '';

            const heightClass = isLeadFeatured
              ? 'h-72 sm:h-80'
              : isTwoColLastWide
                ? 'h-60 sm:h-72 lg:h-60'
                : isNurseryLastWide
                  ? 'h-60 lg:h-80'
                  : 'h-60';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`group text-left ${spanClass}`}
              >
                <div className={`overflow-hidden rounded-xl bg-black ${heightClass}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-amber-300">
                    {item.title}
                  </h3>
                  <span className="shrink-0 font-mono-tech text-xs text-slate-400">
                    {item.distance}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {item.telescope} · {item.category}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          FOOTER
          ==================================================================== */}
      <footer className="relative overflow-hidden border-t border-white/10 bg-[#050811] pt-16 pb-12">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            <div className="sm:col-span-2 lg:col-span-4">
              <a href="#top" className="inline-flex items-center gap-2.5">
                <AstralisLogo className="h-7 w-7 shrink-0" />
                <div>
                  <span className="font-display block text-base font-bold tracking-tight text-white">
                    Astralis
                  </span>
                  <span className="block text-[11px] font-medium tracking-wider text-amber-400/90 uppercase">
                    Astrophysics & Stellar Atlas
                  </span>
                </div>
              </a>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                An interactive reference covering internal stellar structure, the Morgan-Keenan spectral sequence in real-time 3D WebGL, evolutionary pathways from molecular clouds to compact remnants, and calibrated observatory photography.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#spectrum"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-300"
                >
                  Open 3D Spectrum
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://github.com/viochris/Starborn"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/[0.07]"
                >
                  GitHub Repository
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-amber-400 uppercase">
                Atlas Sections
              </h3>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-slate-400 transition hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-amber-400 uppercase">
                Observatory Sources
              </h3>
              <ul className="mt-4 space-y-2.5">
                {[
                  { label: 'NASA Webb Telescope', href: 'https://science.nasa.gov/mission/webb/' },
                  { label: 'NASA Solar Dynamics', href: 'https://sdo.gsfc.nasa.gov/' },
                  { label: 'ESA Hubble Archive', href: 'https://esahubble.org/' },
                  { label: 'ESO ALMA Observatory', href: 'https://www.eso.org/public/' }
                ].map((source) => (
                  <li key={source.label}>
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-slate-400 transition hover:text-white"
                    >
                      <span>{source.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-amber-400 uppercase">
                Imagery & Model Notes
              </h3>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                Deep-field plates, solar EUV observations, and Milky Way timelapse footage are courtesy of NASA, ESA, CSA, STScI, JPL-Caltech, and ESO.
              </p>
              <div className="mt-4 rounded-xl border border-white/10 bg-[#0b101d]/80 p-3.5">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Spectral System</span>
                  <span className="font-mono text-slate-200">O B A F G K M</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>3D Renderer</span>
                  <span className="font-mono text-slate-200">Native WebGL GLSL</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Gallery Archive</span>
                  <span className="font-mono text-slate-200">{GALLERY_ITEMS.length} Calibrated Plates</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 pb-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:pb-0 sm:pr-24">
            <p>
              Astralis Stellar Atlas. Educational astrophysics guide built with React, TypeScript, Tailwind CSS, and WebGL.
            </p>
            <p className="font-mono text-[11px] text-slate-400">
              MIT License · Public Domain Space Imagery
            </p>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          FLOATING BACK-TO-TOP BUTTON
          ==================================================================== */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        title="Back to top"
        className={`fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0b101d]/90 text-amber-400 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-amber-400/60 hover:bg-[#11182c] hover:text-amber-300 ${
          showScrollTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>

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
                <span className="font-mono-tech text-xs font-medium text-amber-400">
                  {lightboxItem.category} · {lightboxItem.distance}
                </span>
                <span className="text-xs text-slate-400">{lightboxItem.telescope}</span>
              </div>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-white sm:text-3xl">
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
