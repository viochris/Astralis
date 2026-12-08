<div align="center">

# Astralis: Guide to the Stars and Stellar Evolution

**A self-contained, interactive astrophysics and stellar atlas: explore internal stellar anatomy, inspect all seven Morgan-Keenan spectral classes on a live 3D WebGL photosphere, trace the five stages of stellar evolution, and browse calibrated NASA and ESO observations in one fast web application.**

[![GitHub Repo](https://img.shields.io/badge/GitHub-viochris%2FStarborn-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/viochris/Starborn)
[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![WebGL GLSL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)](https://www.khronos.org/webgl/)
[![Vite](https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_React-F56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)
[![Media: NASA & ESO](https://img.shields.io/badge/Imagery-NASA_%26_ESO-0B3D91?style=for-the-badge)](https://images.nasa.gov/)

<br />

<img src="img/01-hero.png?v=3" alt="Astralis landing view featuring the Milky Way and ALMA radio telescope timelapse background, brand header, and Newsreader editorial headline" width="860" />

<sub>The landing view (`2880×1800` Retina HD capture, scrollbar-free): looping 1080p ESO ALMA Milky Way timelapse video with Newsreader editorial serif typography and structured astrophysics entry points.</sub>

<br />

**[Overview](#overview)** · **[Why Astralis Was Built](#why-astralis-was-built)** · **[Problem and Solution](#problem-and-solution)** · **[Features](#features)** · **[Screenshots](#screenshots)** · **[How It Works](#how-it-works)** · **[Tech Stack](#tech-stack)** · **[Engineering Challenges](#engineering-challenges-and-solutions)** · **[Getting Started](#getting-started)** · **[Roadmap](#roadmap)**

</div>

---

## Important Notice

* **Best viewed on a laptop or desktop.** Astralis is designed and optimized primarily for laptop and desktop screens (1280px and wider). Although the layout remains accessible on phones, running four looping HD observatory videos alongside a real-time 3D WebGL GLSL star shader is better suited to laptop and desktop hardware, where the alternating editorial layout, wide telescope plates, and smooth 60 FPS rendering can be experienced without mobile thermal throttling or cramped framing.
* **Educational astronomical reference.** Physical measurements presented across the atlas (core fusion temperatures around 15 million K, spectral surface temperatures from 2,400 K to 50,000+ K, solar mass multiples `M☉`, solar luminosities `L☉`, distances in light-years, and evolutionary timescales) are compiled from standard astrophysics references as structured educational ranges rather than raw real-time telescope telemetry.
* **Public-domain & open observatory media attribution.** All deep-space plates and extreme-ultraviolet solar observations in `public/images/` and `public/videos/` originate from **NASA** (Solar Dynamics Observatory, Spitzer Space Telescope), **ESA/CSA/STScI** (James Webb Space Telescope, Hubble Space Telescope), **JPL-Caltech**, and the **European Southern Observatory (ESO)** (ALMA timelapse and scientific visualizations).
* **Self-contained local delivery.** Every photograph and compressed H.264 MP4 clip is bundled inside `public/` rather than hotlinked to third-party CDNs, ensuring predictable offline and static deployment without CORS errors or broken upstream URLs.

---

## Table of Contents

1. [Overview](#overview)
2. [Why Astralis Was Built](#why-astralis-was-built)
3. [Problem and Solution](#problem-and-solution)
4. [Features](#features)
5. [Screenshots](#screenshots)
6. [How It Works](#how-it-works)
7. [Tech Stack](#tech-stack)
8. [Project Structure](#project-structure)
9. [Getting Started](#getting-started)
10. [Production Build and Deployment](#production-build-and-deployment)
11. [Engineering Challenges and Solutions](#engineering-challenges-and-solutions)
12. [Known Limitations](#known-limitations)
13. [Roadmap](#roadmap)
14. [Troubleshooting](#troubleshooting)
15. [Contributing](#contributing)
16. [License](#license)

---

## Overview

**Astralis** (repository: [`viochris/Starborn`](https://github.com/viochris/Starborn)) is a client-side astronomy publication and interactive stellar physics sandbox. Built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **native WebGL 1.0 GLSL**, and **Vite 8**, the application turns the life story of stars into an interactive, readable digital monograph.

Instead of forcing visitors to choose between dense textbook chapters and heavy, unguided 3D particle scenes, Astralis weaves **long-form science communication**, **four synchronized HD space-observatory video sequences**, a **draggable 3D procedural WebGL star photosphere**, and **eight calibrated telescope plates** into a single cohesive journey. Visitors begin under the Milky Way at the ALMA observatory in Chile, look inside a star's 15-million-Kelvin fusion core, test how surface temperature alters blackbody color and convection cells across spectral classes `O` through `M`, follow stellar evolution from cold molecular clouds to supernovae and planetary nebulae, compare famous night-sky stars, and inspect space-telescope plates in a filterable archive.

At a glance:

| Dimension | Details |
|---|---|
| **Application Type** | Interactive static web application (React 19 SPA + custom WebGL 1.0 fragment shader) |
| **Core Modules** | Hero Observatory Timelapse (`#top`), 4-Layer Internal Structure Explorer (`#anatomy`), 7-Class `O–M` 3D Spectral Simulator (`#spectrum`), 5-Stage Stellar Evolution Chapters (`#lifecycle`), 6-Star Reference Ledger (`#catalog`), 8-Plate Filterable Archive + Lightbox (`#gallery`) |
| **3D Graphics Engine** | Custom 310-line GLSL fragment shader (`src/components/Star3DCanvas.tsx`) computing analytic sphere normals, 5-octave 3D Fractional Brownian Motion (`fbm`) plasma granulation, sunspot magnetic suppression, physical limb darkening, and volumetric corona without external 3D engines |
| **Bundled Video & Photo Media** | 4 local H.264 MP4 clips (`hero-cosmos.mp4`, `chromosphere-loops.mp4`, `solar-corona.mp4`, `supernova-breakout.mp4`) with matched JPEG posters + 8 cropped NASA/ESA observatory plates |
| **Typography System** | Four-voice editorial hierarchy: **Newsreader** (editorial serif + true italics), **Plus Jakarta Sans** (body prose), **Space Grotesk** (brand & geometric metrics), and **IBM Plex Mono** (archival indices, Kelvin temperatures & light-year telemetry) |
| **Layout Rhythm** | Alternating desktop editorial cadence (**01 Right**, **02 Left**, **03 Right**, **04 Left**, **05 Right**) with automatic top-down heading priority (`order-1`) on mobile screens |
| **Data & Backend** | Zero backend, database, or API keys required; all structured datasets live in `src/data/starsData.ts` |
| **Hosting Compatibility** | Deployable to any static host or CDN (Vercel, Netlify, Cloudflare Pages, GitHub Pages) |
| **Status** | Version 1.0.0 (`feat/astralis-redesign`), active portfolio engineering project |

---

## Why Astralis Was Built

When students, educators, or space enthusiasts search the web to understand how stars actually work, they almost always run into three recurring problems:

1. **Fragmented academic archives and dry reference tables.** Official observatory portals publish extraordinary discoveries, yet the fundamental pieces of stellar astrophysics are scattered across separate press releases, PDFs, and raw catalog tables. A reader trying to understand *why* an O-type blue supergiant burns through its nuclear fuel in a few million years while an M-type red dwarf shines steadily for trillions of years must jump across multiple sites to connect internal fusion, spectral temperature, and evolutionary mass limits.
2. **Over-engineered 3D particle demos that sacrifice readability and device performance.** Many astronomy web projects import multi-megabyte 3D scene-graph libraries to fill the screen with floating particle clouds, artificial bloom, and sci-fi HUD overlays. Those demos look dramatic for five seconds, but they obscure real astronomy behind synthetic noise, drain laptop and phone batteries, and provide very little structured scientific explanation.
3. **Brittle third-party media hotlinks and jarring layout shifts.** Educational web pages that hotlink large uncompressed videos or external NASA images frequently suffer from broken URLs, cross-origin (`CORS`) blocks, blank video boxes during slow connections, and awkward uneven photo grids on tablet viewports.

### Core Design Philosophy

Astralis was engineered to solve these problems by combining the discipline of a **science magazine monograph** (inspired by *NASA Science*, *WebbTelescope.org*, and *Quanta Magazine*) with **purpose-built web technologies**:

* **Editorial clarity before decoration.** Every visual element on the page serves a concrete explanatory role. Videos show real solar dynamics or core-collapse simulations directly adjacent to the text explaining them; interactive controls update real physical quantities (`Surface Temp`, `Mass`, `Luminosity`, `Lifespan`, `Depth profile`).
* **Alternating visual rhythm (`1-Right, 2-Left, 3-Right, 4-Left, 5-Right`).** Rather than stacking every section title monotonously along the left margin like a generic template, Astralis alternates focal text and media columns across all five numbered sections on desktop while preserving natural heading-first reading order on mobile devices.
* **Four-voice typographic hierarchy.** Pairing **Newsreader** (editorial serif with true italic accents) for major headlines, **Plus Jakarta Sans** for long-form readability, **Space Grotesk** for display labels, and **IBM Plex Mono** for temperatures, distances, and spectral codes separates narrative storytelling from hard physical telemetry at a glance.
* **Custom lightweight graphics over bloated dependencies.** Instead of bundling a full 3D engine for a single star sphere, Astralis uses a dedicated 310-line WebGL 1.0 GLSL shader that renders seamless 3D spherical granulation at 60 FPS inside a ~86 kB gzipped total application bundle.

---

## Problem and Solution

Although Astralis is an educational website about stars and stellar evolution, delivering a fast, visually rich, and scientifically clear experience required solving seven concrete **web engineering, computer graphics, media delivery, and responsive layout problems**.

### Summary Matrix: Problems, Solutions, and Enabling Technologies

| # | Problem Identified | How Astralis Solves It | Specific Technology Used |
|---|---|---|---|
| **1** | **Invisible internal stellar physics.** Hydrostatic equilibrium, proton-proton quantum tunneling, radiative photon diffusion, and magnetic corona loops are hard to picture from text alone. | **Internal Structure Explorer (`#anatomy`)**: Pairs a 4-zone interactive disclosure accordion with NASA SDO `AIA 171 Å` photography and a looping ESO chromosphere magnetic-loops video stacked directly below. | **React 19 State & ARIA Disclosure** (`activeLayerId`, `aria-expanded`), synchronized **HTML5 `<video>`** (`autoPlay loop muted playsInline`) with poster fallback, and a height-matched **Tailwind CSS v4 12-column split**. |
| **2** | **Heavy 3D engines bloat simple star visualizations.** Importing full 3D frameworks just to render one rotating star adds hundreds of kilobytes of JS, while 2D UV textures pinch visibly at the poles. | **Native 3D Spectral Photosphere Lab (`#spectrum`)**: Renders all seven Morgan-Keenan classes (`O` to `M`) in real-time 3D with zero external 3D libraries. Dragging rotates the sphere in 3D space while switching classes smoothly morphs color, granulation, and starspots. | **Native WebGL 1.0 + GLSL Fragment Shader (`Star3DCanvas.tsx`)**: Analytic sphere normal reconstruction (`z = sqrt(R^2 - r^2)`), 5-octave **3D domain-warped `fbm` noise**, limb darkening (`pow(mu, 0.48)`), per-frame uniform lerping, and **HTML5 Pointer Capture API**. |
| **3** | **Static lifecycle diagrams feel disconnected from real observations.** Circular textbook charts ("Nebula -> Main Sequence -> Supernova") fail to convey evolutionary timescales or real telescope imagery. | **Stellar Evolution Chapter Stage (`#lifecycle`)**: Steps sequentially through five evolutionary chapters paired with an ESO core-collapse **Supernova Breakout** video and real JWST, Spitzer, SDO, and Hubble plates. | **Indexed React State Pagination** (`activeStageIdx` with modulo wrap `← 01 / 05 →`), direct chapter strip buttons (`LIFE_STAGES`), and hardware-decoded **H.264 `yuv420p` MP4** streaming. |
| **4** | **Raw star catalogs overwhelm beginners.** Professional databases expose dozens of astrometric columns that obscure how famous stars like Sirius A, Betelgeuse, Rigel, and Proxima Centauri compare. | **Notable Stars Registry (`#catalog`)**: Organizes six benchmark night-sky stars into a scannable horizontal ledger with glowing chromatic class indicators, spectral codes, distances in light-years, and physical notes. | **Strictly Typed TypeScript Catalog (`src/data/starsData.ts`)** verified via `tsc --noEmit`, rendered in a responsive **Tailwind 12-column tabular grid** with **IBM Plex Mono** numeric alignment. |
| **5** | **Monotonous section layouts and generic fonts make web apps feel synthetic.** Uniform left-aligned headers and single-font pages create reading fatigue across long educational pages. | **Alternating Left-Right Editorial Cadence & 4-Font System**: Alternates focal columns across Sections `01` through `05` (`Right -> Left -> Right -> Left -> Right`) and separates serif titles, humanist prose, geometric tabs, and mono telemetry. | **Tailwind Responsive Flex/Grid Ordering** (`order-1 lg:order-2`, `lg:text-right`) + Google Fonts CSS custom properties (`--font-editorial`, `--font-sans`, `--font-display`, `--font-mono-tech`). |
| **6** | **Responsive photo grids leave trailing empty holes ("orphan cards").** Filtering an 8-item or 4-item gallery across 2-column tablet (`sm`) and 3-column desktop (`lg`) grids leaves incomplete bottom rows if cards use static spans. | **Orphan-Free Asymmetric Observatory Gallery (`#gallery`)**: Dynamically adjusts `col-span` classes based on active filter (`All`, `Stellar Nursery`, `Remnant`, `Main Sequence`) so every row fills 100% of the grid on both 2-col and 3-col viewports. | **Computed Tailwind Grid Span Matrix** (`isLeadFeatured`, `isTwoColLastWide`, `isNurseryLastWide`) + keyboard-accessible **Lightbox Modal** (`role="dialog"`, `aria-modal="true"`, `Escape` listener). |
| **7** | **External video hotlinks stall, show organization slates, or break offline.** Raw 4K observatory videos weigh 30–136 MB, include intro/outro logo cards, and often fail to autoplay before full download. | **Self-Contained Fast-Start Media Pipeline**: Trims slates, strips audio tracks, moves the MP4 `moov` atom to byte 0, and bundles four compact HD clips (`3.16 MB` to `13.28 MB`) alongside instant JPEG posters inside `public/videos/`. | **`ffmpeg` Transcoding Pipeline** (`-c:v libx264 -crf 22..24 -pix_fmt yuv420p -an -movflags +faststart`), paired `<video poster="..." preload="metadata">`, and `prefers-reduced-motion` support. |

### Detailed Breakdown: How Each Technology Solves the Problem

#### 1. Making Internal Stellar Structure Tangible (`React 19` + `HTML5 Video` + `Tailwind 12-Col Split`)
* **The Problem:** A star's interior spans four radically different physical regimes across hundreds of thousands of kilometers: a 15-million-Kelvin core where quantum tunneling fuses hydrogen into helium, a radiative zone where gamma-ray photons take over 100,000 years to bounce outward, a turbulent convective zone of boiling plasma cells, and an outer atmosphere whose magnetic corona mysteriously spikes back past 1,000,000 K. Static text alone fails to convey the violent magnetic coupling between these layers.
* **The Solution:** Section `01 · Internal Structure` places a two-tier visual stack on the left (`Solar Corona & Magnetic Loops` NASA SDO `171 Å` photograph on top, `Chromosphere & Magnetic Loops` ESO high-resolution flyover video on the bottom) and a 4-layer hairline accordion on the right. Clicking any layer (**01 Thermonuclear Core** through **04 Chromosphere and Corona**) expands its physical summary, multi-sentence explanation, temperature reading, and radial depth profile (`Inner 25% Radius`, `25% to 100% Radius`, `~500 km Thick`, `Outward to Millions of km`) while keeping both columns aligned in vertical height.

#### 2. Real-Time 3D Star Simulation Without 3D Engine Overhead (`WebGL 1.0` + `GLSL` + `Pointer Events`)
* **The Problem:** Showing how an O-type star (`30,000–50,000+ K`, electric blue-violet, minimal starspots) differs physically from a G-type yellow dwarf (`5,200–6,000 K`, active magnetic sunspot cycles) or an M-type red dwarf (`2,400–3,700 K`, deep convective marbling and heavy starspot coverage) requires an interactive 3D sphere. However, pulling in Three.js or Babylon.js for one sphere adds heavy JavaScript parsing overhead, and wrapping a 2D noise image onto a UV sphere creates pinched distortion at the north and south poles.
* **The Solution:** `src/components/Star3DCanvas.tsx` talks directly to the browser's native **WebGL 1.0 context**. It draws a single full-canvas quad (`2 triangles, 6 vertices`) and performs **analytic ray-sphere intersection** inside the GLSL fragment shader. Because the shader computes the true 3D surface normal `N = normalize(vec3(p.x, p.y, sqrt(R^2 - r^2)))` and samples **5-octave 3D Fractional Brownian Motion (`fbm`)** directly in 3D space (`sPos = rot * N`), convective granules and sunspot pores wrap seamlessly around the entire globe with zero pole pinching. Switching spectral tabs smoothly interpolates (`lerp 0.08/frame`) the RGB core color, glow color, and magnetic spot strength (`0.12` for Class O up to `0.88` for Class M), while HTML5 `setPointerCapture` enables smooth mouse and touch drag rotation.

#### 3. Visualizing Evolutionary Timescales and Core Collapse (`State Stepper` + `ESO Supernova Video`)
* **The Problem:** Stellar evolution spans orders of magnitude in time, from millions of years in a collapsing molecular cloud (`10–20 K`) to billions of years on the hydrogen-burning main sequence, ending in a core-collapse shockwave that breaks through a massive star's surface in seconds.
* **The Solution:** Section `03 · Stellar Evolution` places an HD looping ESO visualization of a **core-collapse supernova shockwave breakout** (`public/videos/supernova-breakout.mp4`) on the left and the narrative header + chapter stepper (`← 01 / 05 →`) on the right. Below, a 5-stage navigation strip lets readers jump directly between **01 Stellar Nebula**, **02 Protostar and Ignition**, **03 Main Sequence**, **04 Giant and Supernova**, and **05 Stellar Remnant**, pairing each stage with real space-telescope imagery and key physical metrics.

#### 4. Responsive Grid Completeness Across All Filter States (`Tailwind Dynamic Col-Span Math`)
* **The Problem:** In Section `05 · Space Telescope Archive`, the gallery holds **8 observatory plates** across three categories (`Stellar Nursery`: 4 plates, `Remnant`: 2 plates, `Main Sequence`: 2 plates). On a 3-column desktop grid (`lg:grid-cols-3`), making the first plate a wide 2-column feature (`sm:col-span-2`) leaves `1 + 3 + 3 = 7` slots filled, stranding the 8th plate alone on a bottom row with two empty columns beside it on a 2-column tablet (`sm:grid-cols-2`), or stranding the 4th `Stellar Nursery` plate alone on a 3-column desktop!
* **The Solution:** `App.tsx` evaluates the active filter and item index to assign responsive spans (`isLeadFeatured`, `isTwoColLastWide`, `isNurseryLastWide`). In the `All` view (8 items), Plate #1 spans 2 columns (`sm:col-span-2`), Plates #2 stays 1 column on desktop to complete Row 1 (`2 + 1 = 3`), Plates #3–#5 fill Row 2 (`1 + 1 + 1 = 3`), and Plates #6–#8 fill Row 3 (`1 + 1 + 1 = 3` on desktop, while Plate #8 expands to `sm:col-span-2 lg:col-span-1` on 2-column tablets so tablets also have zero orphan cards!). When filtering `Stellar Nursery` (4 items), Plate #4 expands to `lg:col-span-3` on desktop so Row 2 is completely filled.

---

## Features

### 1. Full-Bleed ESO ALMA Observatory Timelapse Hero (`#top`)

* Renders a full-viewport `1920×1080` H.264 timelapse (`public/videos/hero-cosmos.mp4`, 24 seconds, 13.28 MB) showing the Milky Way galactic center rotating above the Atacama Large Millimeter/submillimeter Array (ALMA) antennas in Chile.
* Backed by a dual-axis CSS gradient scrim (`180deg` vertical + `90deg` horizontal) that keeps the **Newsreader** headline (`Understanding the Stars`) and intro copy highly legible without trapping text inside heavy blurred boxes.
* Includes two primary action anchors: **Explore Structure** (`#anatomy`) and **Observatory Plates** (`#gallery`).

### 2. Interactive Stellar Anatomy Explorer (`01 · Internal Structure`)

* **Desktop Alignment:** Media stacked on the **Left** (`lg:col-span-5`), heading and interactive accordion on the **Right** (`lg:col-span-7`).
* **Synchronized Visual Stack:** Pairs NASA SDO `AIA 171 Å` extreme-ultraviolet coronal loop photography above an HD slow-glide flyover of solar chromosphere plasma filaments and magnetic flux loops (`public/videos/chromosphere-loops.mp4`, 4.11 MB).
* **Four Expandable Zones:**
  1. **01 Thermonuclear Core (`~15,000,000 K`, Inner 25% Radius):** Explains gravitational compression (`>150 g/cm³`), quantum tunneling proton-proton fusion, and mass-to-energy conversion (~600 million tons of hydrogen fused per second in the Sun).
  2. **02 Radiative and Convective Zones (`7,000,000 K to 2,000,000 K`, 25% to 100% Radius):** Details the 100,000-year radiative photon random walk and outer convective plasma boiling.
  3. **03 Photosphere (`~5,772 K Solar`, ~500 km Thick):** Covers the visible glowing surface, 1,000 km granulation cells, blackbody absorption spectra (`Fraunhofer lines`), and magnetically cooled sunspots.
  4. **04 Chromosphere and Corona (`1,000,000+ K`, Outward to Millions of km):** Describes spicules, prominences, Alfven wave / magnetic reconnection coronal heating, and the supersonic solar wind.

### 3. Morgan-Keenan Spectral Classification & 3D WebGL Star Lab (`02 · Morgan-Keenan Scale`)

* **Desktop Alignment:** Section title and narrative on the **Left** (`lg:col-span-7`), **Solar Corona Dynamics** video (`public/videos/solar-corona.mp4`, 3.62 MB) on the **Right** (`lg:col-span-5`).
* **Interactive 7-Class Selector Bar & Draggable 3D Sphere:** Visitors can click any class from `O` to `M` and drag the 3D WebGL photosphere to inspect granulation and magnetic spot differences across the full temperature sequence:

| Class | Star Category | Surface Temp | Solar Mass (`M☉`) | Luminosity (`L☉`) | Main-Sequence Lifespan | Milky Way Prevalence | Benchmark Examples |
|:---:|---|---|---|---|---|---|---|
| **O** | Blue Supergiants | `30,000 to 50,000+ K` | `16 to 90+ M☉` | `30,000 to 1,000,000 L☉` | `3 to 10 Million Years` | `~0.00003%` | Zeta Puppis, Alnitak, Theta1 Orionis C |
| **B** | Blue-White Giants | `10,000 to 30,000 K` | `2.1 to 16 M☉` | `25 to 30,000 L☉` | `10 to 100 Million Years` | `~0.13%` | Rigel, Spica, Regulus |
| **A** | White Hydrogen Stars | `7,500 to 10,000 K` | `1.4 to 2.1 M☉` | `5 to 25 L☉` | `400 Million to 2 Billion Years` | `~0.6%` | Sirius A, Vega, Altair |
| **F** | Yellow-White Stars | `6,000 to 7,500 K` | `1.04 to 1.4 M☉` | `1.5 to 5 L☉` | `2 to 4 Billion Years` | `~3%` | Procyon A, Polaris, Canopus |
| **G** | Yellow Dwarfs (Solar) | `5,200 to 6,000 K` | `0.8 to 1.04 M☉` | `0.6 to 1.5 L☉` | `~10 Billion Years` | `~7.6%` | The Sun (Sol), Alpha Centauri A, Tau Ceti |
| **K** | Orange Dwarfs | `3,700 to 5,200 K` | `0.45 to 0.8 M☉` | `0.08 to 0.6 L☉` | `15 to 30 Billion Years` | `~12.1%` | Epsilon Eridani, Alpha Centauri B, Arcturus |
| **M** | Red Dwarfs | `2,400 to 3,700 K` | `0.08 to 0.45 M☉` | `0.0001 to 0.08 L☉` | `100 Billion to Trillions of Years` | `~76.5%` | Proxima Centauri, Barnard's Star, TRAPPIST-1 |

### 4. Five-Stage Stellar Evolution Viewer (`03 · Stellar Evolution`)

* **Desktop Alignment:** **Supernova Breakout** video (`public/videos/supernova-breakout.mp4`, 3.16 MB) on the **Left** (`lg:order-1 lg:col-span-5`), section title, narrative, and stage stepper (`← 01 / 05 →`) on the **Right** (`lg:order-2 lg:col-span-7`).
* **Five Interactive Evolutionary Chapters:**
  1. **01 Stellar Nebula (`1 to 10 Million Years`, Cloud Temperature `10 to 20 K`):** Giant molecular clouds and radiation-sculpted gas pillars (*Cosmic Cliffs of Carina*, JWST NIRCam).
  2. **02 Protostar and Ignition (`100,000 to 1 Million Years`, Ignition Threshold `~10,000,000 K`):** Gravitational collapse, circumstellar accretion disks, bipolar jets, and T Tauri ignition (*W5 Star-Forming Region*, Spitzer Space Telescope).
  3. **03 Main Sequence (`10 Million to 10+ Billion Years`, Core Fuel `H -> He Fusion`):** Stable hydrostatic equilibrium across 90% of a star's lifetime (*Solar Corona*, NASA SDO).
  4. **04 Giant and Supernova (`100,000 to 100 Million Years`, Peak Synthesis `He -> C -> O -> Fe`):** Core hydrogen exhaustion, red giant/supergiant shell expansion, onion-layer nucleosynthesis up to iron (`Fe`), and core-collapse supernova detonation (*Crab Nebula Supernova Remnant*, Hubble).
  5. **05 Stellar Remnant (`Billions to Trillions of Years`, White Dwarf Density `~1,000,000 g/cm³`):** Electron-degenerate white dwarfs inside planetary nebulae, rapidly spinning neutron stars/pulsars, and stellar-mass black holes (*Southern Ring Planetary Nebula*, JWST).

### 5. Notable Stars Registry (`04 · Star Registry`)

* **Desktop Alignment:** Section title and description anchored on the **Left** (`lg:col-span-7`), archival telemetry legend (`6 Benchmark Anchors · Morgan-Keenan · Distance (ly)`) on the **Right** (`lg:col-span-5 lg:text-right`).
* Profiles **Sirius A** (`A1V`, `8.6 ly`, Binary Main Sequence), **Betelgeuse** (`M1-M2 Ia-ab`, `~548 ly`, Red Supergiant), **Rigel** (`B8 Ia`, `~860 ly`, Blue Supergiant), **Vega** (`A0Va`, `25.0 ly`, Rapidly Rotating Main Sequence), **Polaris** (`F7 Ib`, `~433 ly`, Cepheid Supergiant), and **Proxima Centauri** (`M5.5Ve`, `4.24 ly`, Red Dwarf Flare Star).

### 6. Filterable NASA & ESO Observatory Gallery & Lightbox (`05 · Space Telescope Archive`)

* **Desktop Alignment:** Category filter pills (**All**, **Stellar Nursery**, **Remnant**, **Main Sequence**) on the **Left** (`lg:order-1 lg:col-span-5`), section title (`Observatory Gallery`) and description right-aligned on the **Right** (`lg:order-2 lg:col-span-7 lg:text-right`).
* Showcases **8 calibrated observatory plates** (*Cosmic Cliffs of Carina*, *Westerlund 2 Star Cluster*, *The Crab Nebula*, *Southern Ring Nebula*, *W5 Star-Forming Clouds*, *Active Solar Corona*, *The Pleiades (Seven Sisters)*, and *Twisting Solar Prominence*) with click-to-open Lightbox previews and `Escape` dismissal.

### 7. Custom Open Vector Brand Mark, Multi-Column Footer & Scroll Ergonomics

* **Container-Free SVG Emblem (`AstralisLogo.tsx` & `public/favicon.svg`):** Open 4-point diffraction star with bright central core, split rear/front 3D orbital arcs, orbiting companion body, and secondary star glint, using React `useId()` to prevent SVG `<linearGradient>` ID collisions between header and footer.
* **4-Column Atlas Footer & Circular Back-to-Top Button:** Includes direct section links, external links to official observatory archives (NASA Webb, NASA SDO, ESA Hubble, ESO ALMA), and a `44×44 px` circular icon-only floating back-to-top button (`ArrowUp`) that appears smoothly once `window.scrollY > 360`.

---

## Screenshots

> The landing hero view is shown at the top of this README. Below are the primary interactive sections captured at `2880×1800` Retina HD resolution (`1440×900` @ `2x` DPR) with all browser scrollbars hidden so every plate, Newsreader serif headline, and 3D WebGL shader detail remains razor-sharp. All README captures live in the [`img/`](./img) folder.

### 01 · Internal Stellar Structure (Media Left · Content Right)

<div align="center">

<img src="img/02-anatomy.png?v=3" alt="How a Star Works Inside section with NASA SDO solar corona photo, chromosphere magnetic loops video on the left, and hairline accordion on the right" width="860" />

<sub>Section 01 (`2880×1800` Retina HD, scrollbar-free): NASA SDO AIA 171 Å coronal photography stacked above the ESO chromosphere magnetic loops video on the left, balanced beside the 4-layer hairline accordion on the right.</sub>

</div>

### 02 · 3D Spectral Explorer (`O · B · A · F · G · K · M`, Content Left · Video Right)

<div align="center">

<img src="img/03-spectrum.png?v=3" alt="Spectral Types O-M explorer showing Newsreader heading on the left, Solar Corona Dynamics video on the right, O-M spectrum bar, and interactive 3D WebGL Class G Sun simulation" width="860" />

<sub>Section 02 (`2880×1800` Retina HD, scrollbar-free): Morgan-Keenan spectrum selector paired with the Solar Corona reference video, draggable 3D WebGL photosphere simulation (Class G), and circular icon-only back-to-top button.</sub>

</div>

### 05 · Space Telescope Archive & Observatory Gallery (Filters Left · Content Right)

<div align="center">

<img src="img/04-gallery.png?v=3" alt="Observatory Gallery showing category filters on the left, right-aligned Observatory Gallery heading on the right, and panoramic Cosmic Cliffs of Carina plate" width="860" />

<sub>Section 05 (`2880×1800` Retina HD, scrollbar-free): Filter controls on the left, right-aligned Newsreader heading on the right, and asymmetric photo-first archive showcasing James Webb, Hubble, and Spitzer captures.</sub>

</div>

---

## How It Works

### System Architecture

```mermaid
flowchart LR
    subgraph Client["Client Browser (React 19 SPA)"]
        APP["App.tsx Alternating Sections, Navigation, Filters & Lightbox"]
        VIDCARD["SectionVideoCard Reusable MP4 Figure Component"]
        GL["Star3DCanvas.tsx Native WebGL 1.0 GLSL Photosphere Shader"]
        LOGO["AstralisLogo.tsx useId()-Scoped Open Vector Emblem"]
        DATA["starsData.ts Typed Astrophysics Catalog (Layers, O-M, Stages, Stars, Gallery)"]
        CSS["index.css Tailwind CSS v4 + 4-Font Tokens (Newsreader / Jakarta / Grotesk / Mono)"]
        APP --- VIDCARD
        APP --- GL
        APP --- LOGO
        APP --- DATA
        APP --- CSS
    end

    subgraph Assets["Static Local Media (public/)"]
        VID["public/videos/*.mp4 (Hero, Chromosphere, Corona, Supernova)"]
        POSTER["public/videos/*-poster.jpg (Immediate First-Paint Posters)"]
        IMG["public/images/*.jpg (8 Calibrated NASA Webb / Hubble / Spitzer / SDO Plates)"]
    end

    APP -->|HTML5 Video + Faststart Streaming| VID
    APP -->|First-Paint Poster Fallback| POSTER
    APP -->|Anatomy, Evolution & Gallery Plates| IMG
```

### WebGL 1.0 GLSL Shader Mathematics (`src/components/Star3DCanvas.tsx`)

Instead of loading a external 3D mesh, `Star3DCanvas.tsx` compiles a vertex and fragment shader pair directly on a `<canvas>` element:

1. **Analytic Ray-Sphere Reconstruction:** For every pixel inside the normalized circle `r^2 <= R^2` (`radius = 0.62`), the shader computes the exact front-facing hemisphere depth `z = sqrt(R^2 - r^2)` and normal vector `N = normalize(vec3(p.x, p.y, z))`, along with the viewing cosine `mu = clamp(N.z, 0.0, 1.0)`.
2. **3D Rotational Drag Matrix:** The surface sample point `sPos = rotateY(uTime * 0.14 + uYaw) * rotateX(0.18 + uPitch) * N` combines continuous slow axial rotation (`0.14 rad/s`) with user pointer drag offsets (`uYaw`, `uPitch`, clamped to `[-0.8, 0.8]` radians in pitch).
3. **Domain-Warped 5-Octave 3D `fbm` Convection:** To simulate boiling solar granulation cells, a 3D warp vector `q = vec3(fbm(sPos * 3.2 + ...))` perturbs two layers of 3D Fractional Brownian Motion: coarse convective super-granules (`fbm(sPos * 5.6 + q * 1.45)`) blended `68% / 32%` with fine photospheric granules (`fbm(sPos * 16.0 - q * 0.8 + ...)`).
4. **Spectral Starspot Modulation & Limb Darkening:** Magnetic sunspot pores (`smoothstep(0.68, 0.78, spotField) * uSpotStrength`) darken active regions in proportion to each spectral class's convective depth, while physical limb darkening (`pow(mu, 0.48)`) and horizon rim flare (`pow(1.0 - mu, 3.2) * 0.55`) reproduce the optical optical depth falloff of a real stellar atmosphere.
5. **Volumetric Exterior Corona & Smooth Uniform Lerping:** Outside the sphere (`r > R`), angular streamer noise (`noise3(vec3(cos(angle) * 3.0, sin(angle) * 3.0, uTime * 0.18))`) modulates an exponential radial glow (`exp(-coronaDist * 6.5)`). On the CPU side, `requestAnimationFrame` interpolates `currentCore`, `currentGlow`, and `currentSpot` toward the newly selected spectral class at `8%` per frame so switching between a `30,000 K` blue O-star and a `2,400 K` red M-dwarf transitions smoothly.

---

## Tech Stack

| Category | Technology | Role in Astralis |
|---|---|---|
| **UI Framework** | [React 19](https://react.dev/) (`react@^19.0.1`, `react-dom@^19.0.1`) | Component rendering, interactive disclosures, spectral tabs, evolution stepper, gallery filter state, and modal lifecycle |
| **Language & Types** | [TypeScript](https://www.typescriptlang.org/) (`tsc --noEmit`) | Strict compile-time validation for astronomical data schemas (`StellarLayer`, `SpectralClass`, `LifeStage`, `StarCatalogEntry`, `GalleryItem`) |
| **3D Graphics** | Native WebGL 1.0 + GLSL ES 1.00 (`Star3DCanvas.tsx`) | Zero-dependency procedural 3D stellar photosphere, sunspots, limb darkening, and corona renderer |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite@^4.3.3`) | Responsive 12-column editorial grids, alternating section order utilities, hairline borders, and backdrop blur |
| **Typography** | [Newsreader](https://fonts.google.com/specimen/Newsreader), [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) | Four-voice editorial font hierarchy loaded via Google Fonts and mapped to CSS custom properties in `src/index.css` |
| **Icons** | [Lucide React](https://lucide.dev/) (`lucide-react@^0.546.0`) | Directional navigation icons (`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowUpRight`, `Telescope`, `Menu`, `X`) |
| **Build Tooling** | [Vite 8](https://vite.dev/) (`vite@^8.3.0`) + [esbuild](https://esbuild.github.io/) | Fast development server (`port 3000`) and static production bundling (`dist/`) |
| **Media Pipeline** | `ffmpeg` (`libx264`, `yuv420p`, `-movflags +faststart`) | Frame-accurate slate trimming, audio track removal, fast-start MP4 muxing, and poster frame extraction |

*(Note: Starter template packages such as `express`, `@google/genai`, and `motion` remain listed in `package.json` unused at runtime and are tree-shaken out of the client bundle.)*

---

## Project Structure

```text
starborn/
├── img/                                  # 2880x1800 Retina HD scrollbar-free README captures (4 PNGs)
│   ├── 01-hero.png                       # Hero Milky Way & ALMA timelapse view
│   ├── 02-anatomy.png                    # Section 01: SDO image + chromosphere video (Left) & accordion (Right)
│   ├── 03-spectrum.png                   # Section 02: Heading (Left), corona video (Right) & 3D WebGL Sun
│   └── 04-gallery.png                    # Section 05: Filters (Left), heading (Right) & observatory plates
├── public/
│   ├── images/                           # Calibrated NASA Webb, Hubble, Spitzer & SDO photography (8 JPGs)
│   │   ├── carina.jpg                    # JWST NIRCam Cosmic Cliffs in the Carina Nebula (NGC 3324)
│   │   ├── cluster.jpg                   # Hubble Westerlund 2 star cluster
│   │   ├── crab.jpg                      # Hubble Crab Nebula supernova remnant (M1)
│   │   ├── pillars.jpg                   # Spitzer W5 star-forming molecular clouds
│   │   ├── pleiades.jpg                  # Spitzer Pleiades (Seven Sisters) open cluster (M45)
│   │   ├── prominence.jpg                # NASA SDO 304 Å twisting solar prominence eruption
│   │   ├── southern-ring.jpg             # JWST NIRCam Southern Ring planetary nebula (NGC 3132)
│   │   └── sun.jpg                       # NASA SDO AIA 171 Å extreme-ultraviolet solar corona & magnetic loops
│   ├── videos/                           # 4 local fast-start H.264 MP4 clips + 4 matched JPEG posters
│   │   ├── chromosphere-loops-poster.jpg
│   │   ├── chromosphere-loops.mp4        # ESO solar chromosphere filaments & magnetic loops (4.11 MB)
│   │   ├── hero-cosmos-poster.jpg
│   │   ├── hero-cosmos.mp4               # ESO ALMA 1080p Milky Way timelapse (13.28 MB)
│   │   ├── solar-corona-poster.jpg
│   │   ├── solar-corona.mp4              # NASA SDO / ESO G2V solar corona rotation reference (3.62 MB)
│   │   ├── supernova-breakout-poster.jpg
│   │   └── supernova-breakout.mp4        # ESO core-collapse supernova shockwave breakout (3.16 MB)
│   └── favicon.svg                       # Custom container-free Astralis orbital star browser icon
├── src/
│   ├── components/
│   │   ├── AstralisLogo.tsx              # Open vector star-and-orbit brand mark with useId()-scoped gradients
│   │   └── Star3DCanvas.tsx              # 310-line native WebGL 1.0 GLSL 3D procedural star photosphere shader
│   ├── data/
│   │   └── starsData.ts                  # Typed dataset: 4 layers, 7 O-M classes, 5 life stages, 6 stars, 8 plates
│   ├── App.tsx                           # Main application layout, alternating sections, SectionVideoCard & modals
│   ├── index.css                         # Tailwind CSS v4 import, 4-font custom properties & scroll clearance
│   └── main.tsx                          # React 19 root entry point
├── index.html                            # HTML shell, Google Fonts preconnect & document metadata
├── metadata.json                         # Project metadata
├── package.json                          # Dependencies & npm scripts
├── tsconfig.json                         # TypeScript compiler configuration
├── vite.config.ts                        # Vite + React + Tailwind CSS v4 configuration
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) **20.19+ or 22.12+** (verified on **Node.js v24.16.0**)
* npm (included with Node.js)

### Installation

```bash
# 1. Clone the repository and check out the active redesign branch
git clone https://github.com/viochris/Starborn.git
cd Starborn
git checkout feat/astralis-redesign

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Start the Vite development server on port 3000
npm run dev
```

Open **http://localhost:3000** in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server on `http://localhost:3000` (`--host=0.0.0.0`). |
| `npm run build` | Compiles and minifies the static production bundle into `dist/`. |
| `npm run preview` | Serves the compiled `dist/` directory locally for production verification. |
| `npm run lint` | Runs strict TypeScript type-checking across the entire codebase (`tsc --noEmit`). |
| `npm run clean` | Deletes generated build artifacts (`dist` and `server.js`). |

---

## Production Build and Deployment

```bash
# 1. Run strict TypeScript validation and build the static bundle
npm run lint
npm run build

# 2. Optional: preview the production build locally
npm run preview
```

A production build produces a compact, self-contained `dist/` bundle:
* `dist/index.html` (~1.21 kB)
* `dist/assets/index-*.css` (~35.0 kB / ~6.88 kB gzip)
* `dist/assets/index-*.js` (~276.0 kB / ~85.85 kB gzip, including React 19, Lucide icons, all typed astrophysics datasets, and the WebGL 3D star shader)
* All local media assets copied from `public/images/` and `public/videos/`

Because Astralis requires no server runtime or environment variables, `dist/` can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** using build command `npm run build` and output directory `dist`.

---

## Engineering Challenges and Solutions

### 1. Real-Time 3D Star Granulation Without UV Seam Pinching or External 3D Engines

* **Challenge:** Mapping a 2D rectangular texture onto a 3D sphere introduces severe geometric pinching at the poles, visible seam discontinuities, and extra texture downloads. Importing a full 3D engine solely to render one star sphere inflates bundle size and memory footprint.
* **Solution:** Built `Star3DCanvas.tsx` around an analytic sphere equation inside a native WebGL 1.0 fragment shader. Every pixel on the disc computes its true 3D surface normal `N` and evaluates a 5-octave domain-warped 3D `fbm` noise field in volumetric `(x, y, z)` coordinates. Because noise is sampled in 3D space rather than 2D `(u, v)` coordinates, convective granules and sunspots remain completely seamless across the poles at any rotation angle.

### 2. Streaming Four Simultaneous Observatory Videos Without Bandwidth Stalls or Title Slates

* **Challenge:** Raw archive videos from ESO and NASA SVS range from 22 MB to 136 MB, often contain organization intro/outro slates, carry unnecessary audio tracks, and place their MP4 `moov` metadata atom at the end of the file.
* **Solution:** Inspected extracted frame sequences with `ffmpeg`, trimmed every clip to pure astronomical footage (`chromosphere-loops.mp4` at 4.11 MB, `solar-corona.mp4` at 3.62 MB, `supernova-breakout.mp4` at 3.16 MB, and `hero-cosmos.mp4` at 13.28 MB), stripped audio (`-an`), converted to `yuv420p` H.264 with `-movflags +faststart`, and generated a matched first-frame JPEG poster for each clip so the browser paints immediately before video buffering completes.

### 3. Alternating Left-Right Desktop Rhythm Without Breaking Mobile Reading Order

* **Challenge:** Placing videos or filter bars on the left and section titles on the right (`Section 03` and `Section 05`) creates a dynamic editorial zig-zag on desktop (`1440px`), but if coded naively in DOM order, mobile screens (`390px`) render the video or filter buttons *above* the section heading, confusing readers.
* **Solution:** Authored the section title and narrative first in DOM order (`order-1`) and applied responsive CSS Grid ordering (`lg:order-2` on the text column, `order-2 lg:order-1` on the media/filter column). Desktop viewports display the alternating **1-Right, 2-Left, 3-Right, 4-Left, 5-Right** cadence, while mobile and tablet viewports always present the numbered section heading first.

### 4. Eliminating Orphan Cards in a Multi-Filter Responsive Gallery

* **Challenge:** Supporting both 2-column tablet grids (`sm:grid-cols-2`) and 3-column desktop grids (`lg:grid-cols-3`) across an 8-plate catalog with a 2-column featured lead plate causes trailing single-card gaps depending on which category filter is active.
* **Solution:** Implemented conditional responsive col-span rules in `App.tsx` that adapt the final card's span per breakpoint (`sm:col-span-2 lg:col-span-1` when `All` is active; `lg:col-span-3` when the 4-item `Stellar Nursery` filter is active), ensuring every row is 100% filled across mobile, tablet, and desktop breakpoints.

---

## Known Limitations

* **Desktop-first media and WebGL experience.** While responsive breakpoints preserve readable stacking and navigation on smartphones, the alternating side-by-side editorial rhythm, four concurrent HD `<video>` loops, and continuous 3D WebGL shader are tuned for laptop and desktop displays. Mobile devices may pause autoplay under battery-saver rules, render at lower frame rates, or present tighter visual framing.
* **Static curated astronomical catalog.** Physical quantities and star registry entries are statically defined in `src/data/starsData.ts` rather than queried live from SIMBAD, Gaia, or NASA APIs at runtime.
* **English-only interface copy.** Scientific narratives and labels are currently written in English.
* **Manual & browser verification.** Quality assurance currently relies on TypeScript compiler checks (`tsc --noEmit`), Vite production builds, and live Chromium verification rather than an automated unit/E2E test runner.
* **Low-power & reduced-motion autoplay policies.** Browsers running in strict battery-saver mode or with OS-level `prefers-reduced-motion: reduce` enabled may pause background video loops on their high-resolution JPEG posters and freeze WebGL time progression by design.

---

## Roadmap

### Completed in 1.0.0 (`feat/astralis-redesign`)

- [x] Full-bleed 1080p ESO ALMA Milky Way timelapse hero (`hero-cosmos.mp4`) with local JPEG poster
- [x] Alternating desktop editorial layout (**01 Right**, **02 Left**, **03 Right**, **04 Left**, **05 Right**) with mobile heading-first stacking
- [x] Four-voice typography system (**Newsreader** serif/italic, **Plus Jakarta Sans**, **Space Grotesk**, **IBM Plex Mono**)
- [x] Section 01: 4-layer stellar anatomy accordion paired with NASA SDO `AIA 171 Å` image & ESO chromosphere magnetic loops video
- [x] Section 02: 7-class Morgan-Keenan (`O–M`) spectral explorer with solar corona dynamics video & draggable **native WebGL GLSL 3D star simulator**
- [x] Section 03: 5-stage stellar evolution chapter viewer paired with ESO supernova shockwave breakout video
- [x] Section 04: 6-entry Notable Stars registry ledger
- [x] Section 05: 8-plate filterable Observatory Gallery with orphan-free 2-col/3-col grid math and `Escape`-dismissible Lightbox modal
- [x] Container-free custom SVG brand icon (`AstralisLogo.tsx` & `favicon.svg`), 4-column atlas footer, and circular icon-only floating back-to-top button
- [x] Scrollbar-free `2880×1800` Retina HD README documentation screenshots

### Planned

- [ ] **Interactive Hertzsprung-Russell (H-R) Diagram:** plotted SVG/Canvas temperature-luminosity scatter chart linking all seven spectral classes and six benchmark stars.
- [ ] **Live NASA APOD / Exoplanet Feed:** optional runtime fetch for daily observatory imagery and confirmed exoplanet counts per spectral class.
- [ ] **Bilingual Toggle (`EN / ID`):** instant language switcher for English and Indonesian readers.
- [ ] **Automated Playwright & Vitest Suite:** regression checks for spectral class switching, gallery filter span math, and keyboard modal navigation.

---

## Troubleshooting

| Problem | Likely Cause and Fix |
|---|---|
| `npm install` reports peer dependency conflict (`ERESOLVE`) | `vite@8` and TypeScript ranges in `package.json` can trigger strict npm peer resolution; run `npm install --legacy-peer-deps`. |
| Edits do not hot-reload during development | `vite.config.ts` disables file watching when `DISABLE_HMR=true`. Run `npm run dev` in a normal shell where `DISABLE_HMR` is not set. |
| GitHub still displays an older cached README screenshot | Append or increment the query string on image paths (e.g. `?v=3`) or hard-refresh the browser (`Ctrl+F5`) on the `feat/astralis-redesign` branch page. |
| Port `3000` is already in use | Run `npx vite --port 3001` or terminate the existing process listening on port `3000`. |

---

## Contributing

Contributions to the astrophysics descriptions, shader realism, and accessibility are welcome.

1. Fork the repository and create a feature branch: `git checkout -b feat/your-improvement`.
2. Verify that strict TypeScript checks and the production bundle succeed:
   ```bash
   npm run lint
   npm run build
   ```
3. Commit with a clear Conventional Commits message and open a pull request describing the visual or technical change.

---

## License

Application source code in this repository is released under the MIT License as an open educational and portfolio project. All astronomical photography, visualizations, and timelapse footage remain credited to NASA, ESA, CSA, STScI, JPL-Caltech, and ESO under their respective open public-domain and Creative Commons policies.

---

<div align="center">

Built by [@viochris](https://github.com/viochris)

**[GitHub Repository](https://github.com/viochris/Starborn)** · **[Report an Issue](https://github.com/viochris/Starborn/issues)**

</div>
