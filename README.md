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

<img src="img/01-hero.png" alt="Astralis landing view featuring the Milky Way and ALMA radio telescope timelapse background, brand header, and editorial headline" width="860" />

<sub>The landing view (`2880×1800` Retina capture): looping 1080p ESO ALMA Milky Way timelapse video with clean navigation and structured astrophysics entry points.</sub>

<br />

**[Overview](#overview)** · **[Why Astralis Was Built](#why-astralis-was-built)** · **[Problem and Solution](#problem-and-solution)** · **[Features](#features)** · **[Screenshots](#screenshots)** · **[How It Works](#how-it-works)** · **[Tech Stack](#tech-stack)** · **[Engineering Challenges](#engineering-challenges-and-solutions)** · **[Getting Started](#getting-started)** · **[Roadmap](#roadmap)**

</div>

---

## Important Notice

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

**Astralis** (repository: [`viochris/Starborn`](https://github.com/viochris/Starborn)) is a client-side astronomy publication and interactive stellar physics sandbox. Instead of trapping learners inside walls of textbook prose or slow, multi-megabyte 3D JavaScript particle scenes, Astralis combines **editorial science writing**, **four synchronized HD space-observatory video sequences**, a **custom real-time WebGL GLSL 3D star simulator**, and **eight calibrated telescope plates** into a focused single-page application.

At a glance:

| Dimension | Details |
|---|---|
| **Application Type** | Interactive static web application (React 19 SPA + custom WebGL 1.0 shader) |
| **Core Modules** | Hero Observatory Timelapse, 4-Layer Internal Structure Explorer, 7-Class `O–M` 3D Spectral Simulator, 5-Stage Stellar Evolution Chapters, 6-Star Reference Ledger, 8-Plate Filterable Archive + Lightbox |
| **3D Graphics Engine** | Custom 310-line GLSL fragment shader (`Star3DCanvas.tsx`) using procedural 3D Fractional Brownian Motion (`fbm`) granulation, limb darkening, starspot magnetic suppression, and volumetric corona without external 3D engines |
| **Bundled Video & Photo Media** | 4 local H.264 MP4 clips (`hero-cosmos`, `chromosphere-loops`, `solar-corona`, `supernova-breakout`) with matching JPEG posters + 8 NASA/ESA observatory plates |
| **Languages & Styling** | TypeScript (strict `tsc --noEmit`), JSX, Tailwind CSS v4 (`@tailwindcss/vite`), GLSL ES 1.00 |
| **Data Persistence & Backend** | Zero backend or external API keys required; all structured datasets live in `src/data/starsData.ts` |
| **Hosting Compatibility** | Deployable to any static or edge CDN (Vercel, Netlify, Cloudflare Pages, GitHub Pages) |
| **Status** | Version 1.0.0 (`feat/astralis-redesign`), active portfolio engineering project |

---

## Why Astralis Was Built

Most astronomy websites fall into one of two extremes that frustrate curious readers and students alike:

1. **Fragmented academic archives and dry reference tables.** Real observatory portals publish incredible science, yet surface temperature classifications, internal fusion mechanics, evolutionary lifecycles, and imagery sit across separate press releases, PDFs, and encyclopedia pages. A reader trying to understand *why* a hot blue O-type giant burns out in a few million years while a dim red M-type dwarf survives for trillions of years has to piece the physical story together manually.
2. **Over-engineered WebGL particle "tech demos" that prioritize spectacle over legibility.** Many interactive space projects import heavy third-party 3D libraries to scatter thousands of abstract glowing particles across the viewport. That approach obscures astronomical reality behind visual noise, spikes bundle size and GPU usage on laptops or phones, and leaves very little structured educational context.

Astralis was designed to bridge that gap: treat web technology as an instrument for **scientific clarity**. Rather than choosing between "static readable article" and "real-time simulation," each visual and web engineering choice in Astralis directly clarifies a physical concept while keeping the runtime fast, self-contained, and accessible across desktop and mobile screens.

---

## Problem and Solution

Although Astralis focuses on astrophysics and stellar science, solving how people learn and inspect astronomical phenomena online required solving concrete **information architecture, graphics, media delivery, and UI engineering problems**.

| Educational or Technical Problem | How Astralis Solves It | Enabling Technology Used |
|---|---|---|
| **1. Invisible internal physics of stars.** Concepts like hydrostatic equilibrium, proton-proton core fusion, radiative photon random walks, and convective plasma turnover are abstract when described only in flat paragraphs. | **Internal Structure Explorer (`#anatomy`)**: Pairs a 4-zone interactive accordion (*Thermonuclear Core*, *Radiative and Convective Zones*, *Photosphere*, *Chromosphere and Corona*) with depth profiles, temperatures, NASA SDO `AIA 171 Å` photography, and a live looping chromosphere magnetic-loops video directly below. | **React 19 State & ARIA Disclosure** (`activeLayerId` + `aria-expanded`), synchronized **HTML5 `<video>`** (`autoPlay`, `loop`, `muted`, `playsInline`) with a local JPEG poster, and a height-balanced **Tailwind CSS v4 12-column grid**. |
| **2. Heavy 3D libraries slow down simple star visualization.** Shipping full scene-graph engines (hundreds of kilobytes of meshes, physics, and loaders) just to show one glowing rotating sphere wastes bandwidth and battery, while static PNG orbs cannot respond to temperature switches or user rotation. | **Lightweight 3D Spectral Photosphere Lab (`#spectrum`)**: Renders all seven Morgan-Keenan classes (`O`, `B`, `A`, `F`, `G`, `K`, `M`) in real-time interactive 3D without installing any external 3D runtime. Dragging rotates the sphere smoothly while switching classes morphs temperature color, spot intensity, and corona glow. | **Native WebGL 1.0 + Custom GLSL Fragment Shader (`Star3DCanvas.tsx`)**: Analytic ray-sphere intersection (`z = sqrt(R^2 - r^2)`), 5-octave **3D domain-warped `fbm` noise** to eliminate UV pole pinching, physical limb darkening (`pow(mu, 0.48)`), interpolated uniform transitions, HiDPI scaling (`devicePixelRatio <= 2`), and **Pointer Capture API** (`setPointerCapture`). |
| **3. Static diagrams flatten the stellar lifecycle.** Readers see labeled circles ("Nebula -> Main Sequence -> Red Giant -> Supernova") without grasping timescales, core collapse violence, or what real telescopes actually observe at each phase. | **Stellar Evolution Chapter Stage (`#lifecycle`)**: Steps sequentially through five evolutionary eras (*Stellar Nebula*, *Protostar and Ignition*, *Main Sequence*, *Giant and Supernova*, *Stellar Remnant*) paired with a looping supernova core-collapse shockwave visualization in the header and real JWST/Spitzer/SDO/Hubble plates below. | **Indexed React State Pagination** (`activeStageIdx` + modulo wrap controls `← 01 / 05 →`), chapter strip buttons (`LIFE_STAGES`), and hardware-friendly **H.264 `yuv420p` MP4** encoding via `ffmpeg`. |
| **4. Comparing famous night-sky stars without raw catalog fatigue.** Astronomical tables like SIMBAD or Hipparcos expose dozens of coordinates and parallax columns that overwhelm newcomers looking for how Sirius A, Betelgeuse, or Proxima Centauri actually differ. | **Notable Stars Registry (`#catalog`)**: Distills six benchmark stars across different evolutionary paths into an aligned horizontal ledger showing chromatic class beacon, spectral code, light-year distance, star category, and astrophysical significance. | **Strictly Typed Static Dataset (`src/data/starsData.ts`)** validated by **TypeScript (`tsc --noEmit`)**, with CSS **Tailwind 12-column ledger alignment** stacking cleanly on mobile viewports. |
| **5. Responsive masonry/grids leave awkward empty gaps & uncropped plates.** When users filter a 7- or 8-item gallery across 2-column tablets (`sm`) and 3-column desktops (`lg`), static grid items leave trailing half-empty rows ("orphan cards"). Meanwhile, uncropped full-res NASA photos break card proportions. | **Orphan-Free Asymmetric Observatory Gallery (`#gallery`)**: Automatically adapts card `col-span` widths depending on whether `All` (8 plates) or a filtered category (`Stellar Nursery` with 4 plates, `Remnant` with 2, `Main Sequence` with 2) is active, and opens full details in an accessible preview modal. | **Conditional Tailwind Grid Span Logic** (`isLeadFeatured`, `isTwoColLastWide`, `isNurseryLastWide`), pre-framed observatory plates in `public/images/`, and an **Accessible Lightbox Dialog** (`role="dialog"`, `aria-modal="true"`, `Escape` key handler). |
| **6. Hotlinked external videos & assets fail silently in production.** NASA and ESO URLs change paths, block cross-origin `<canvas>`/`<video>` playback, or stall initial page paint with massive uncompressed 4K streams. | **Self-Contained Media Pipeline**: Compresses and strips audio from four targeted cosmic clips (`hero-cosmos.mp4`, `chromosphere-loops.mp4`, `solar-corona.mp4`, `supernova-breakout.mp4`) directly into `public/videos/`, complete with fast-paint JPEG posters (`preload="metadata"`). | **`ffmpeg` Media Transcoding Pipeline** (`libx264`, `-movflags +faststart`, `-pix_fmt yuv420p`, `-an`), Vite static asset serving from `public/`, and progressive fallback posters. |
| **7. Motion sensitivity, keyboard navigation, and long-page scrolling friction.** Infinite animations and auto-playing motion can trigger vestibular discomfort, fixed navbars cover anchored headings, and long multi-media pages require tedious scrolling back up. | **Accessible Navigation & Progressive Ergonomics**: Respects `prefers-reduced-motion` across both CSS animations and WebGL frame timing, offsets anchor jumps cleanly below the fixed navbar, renders sharp container-free vector brand marks, and provides a scroll-triggered floating `Top` button. | **`window.matchMedia('(prefers-reduced-motion: reduce)')`**, CSS `scroll-padding-top: 5rem`, **React `useId()`-scoped SVG gradients** (`AstralisLogo.tsx`), and a passive scroll listener (`{ passive: true }`) driving the floating back-to-top button. |

---

## Features

### 1. Full-bleed ESO ALMA observatory timelapse hero

* Opens with an unobstructed `1920×1080` looping Milky Way and ALMA radio telescope timelapse (`public/videos/hero-cosmos.mp4`, 13.28 MB) backed by a lightweight JPEG poster (`public/videos/hero-cosmos-poster.jpg`, 295 KB) for immediate first paint.
* Directional dark vignette preserves crisp text legibility (`Understanding the Stars`) without boxing the headline inside opaque cards, giving direct anchors to **Explore Structure** (`#anatomy`) and **Observatory Plates** (`#gallery`).

### 2. Interactive stellar anatomy explorer (`01 · Internal Structure`)

* Left media column stacks high-contrast NASA Solar Dynamics Observatory (`AIA 171 Å`) extreme-ultraviolet photography (`Solar Corona & Magnetic Loops`) directly above an HD looping video of swirling chromospheric filaments (`Chromosphere & Magnetic Loops`), visually balanced in height against the right disclosure column.
* Interactive 4-zone hairline accordion (**01 Thermonuclear Core**, **02 Radiative and Convective Zones**, **03 Photosphere**, **04 Chromosphere and Corona**) explains density, quantum tunneling proton-proton fusion (~600 million tons/sec in the Sun), photon random-walk diffusion, granulation convection cells, sunspot magnetic suppression, and the coronal heating mystery.

### 3. Morgan-Keenan spectral classification & 3D WebGL star simulator (`02 · Morgan-Keenan Scale`)

* Two-column section header pairs an overview of blackbody stellar temperature with an HD NASA SDO / ESO **Solar Corona Dynamics** reference video (`public/videos/solar-corona.mp4`, 3.62 MB).
* Continuous 7-tab selector bar (`O · B · A · F · G · K · M`) highlights Milky Way prevalence (from `0.00003%` O-type blue supergiants down to `76.5%` M-type red dwarfs), surface temperature (`2,400 K` to `50,000+ K`), mass (`M☉`), luminosity (`L☉`), main-sequence lifespan, and real benchmark stars (*Rigel*, *Sirius A*, *Vega*, *The Sun*, *Proxima Centauri*).
* Selecting any class smoothly interpolates core color, corona glow, and magnetic spot activity on the **draggable 3D WebGL star sphere** (`Star3DCanvas.tsx`).

### 4. Five-stage stellar evolution stage (`03 · Stellar Evolution`)

* Two-column header pairs interactive previous/next chapter controls (`← 01 / 05 →`) with a dramatic HD **Supernova Breakout** core-collapse visualization (`public/videos/supernova-breakout.mp4`, 3.16 MB).
* Five-chapter navigation strip (**01 Stellar Nebula**, **02 Protostar and Ignition**, **03 Main Sequence**, **04 Giant and Supernova**, **05 Stellar Remnant**) displays curated JWST, Spitzer, SDO, and Hubble imagery alongside timescales, physical descriptions, and key stage metrics.

### 5. Notable stars registry (`04 · Star Registry`)

* Clean typographic specification ledger profiling six well-studied sky anchors (**Sirius A**, **Betelgeuse**, **Rigel**, **Vega**, **Polaris**, and **Proxima Centauri**) across constellation, spectral class badge, distance (`4.24 ly` to `860 ly`), stellar classification, and scientific notes.

### 6. Filterable NASA & ESO observatory gallery and lightbox (`05 · Space Telescope Archive`)

* Category filters (**All**, **Stellar Nursery**, **Remnant**, **Main Sequence**) filter eight calibrated plates (*Cosmic Cliffs of Carina*, *Westerlund 2 Star Cluster*, *The Crab Nebula*, *Southern Ring Nebula*, *W5 Star-Forming Clouds*, *Active Solar Corona*, *The Pleiades (Seven Sisters)*, and *Twisting Solar Prominence*).
* Dynamic Tailwind col-span rules maintain full horizontal symmetry on both 2-column and 3-column screens without trailing orphan gaps.
* Clicking any plate opens a keyboard-accessible **Lightbox Modal** (`Escape`, close button, or backdrop click) displaying full image preview, telescope credit, distance, and astronomical field notes.

### 7. Custom vector brand identity, editorial footer & scroll ergonomics

* Container-free custom SVG brand emblem (`AstralisLogo.tsx` and matching `public/favicon.svg`) featuring a sculpted 4-point astronomical star, dual-depth rear/front sweeping orbit arcs, companion sphere, and React `useId()`-isolated gradients.
* Four-column footer linking atlas sections, official observatory archives (NASA Webb, NASA SDO, ESA Hubble, ESO ALMA), and technical model notes, with right-side spacing designed clear of the persistent scroll-triggered **Top** floating button (`window.scrollY > 360`).

---

## Screenshots

> The landing hero view is shown at the top of this README. Below are the primary interactive sections captured at `2880×1800` Retina HD resolution (`1440×900` @ `2x` DPR) with scrollbars hidden so every plate, typography hierarchy, and 3D WebGL shader detail remains crisp. All README captures live in the [`img/`](./img) folder.

### Internal Stellar Structure

<div align="center">

<img src="img/02-anatomy.png" alt="How a Star Works Inside section with NASA SDO solar corona photo, chromosphere magnetic loops video, and hairline accordion" width="860" />

<sub>NASA SDO AIA 171 Å coronal photography stacked above the ESO chromosphere magnetic loops video, balanced beside the 4-layer hairline accordion.</sub>

</div>

### 3D Spectral Explorer (`O · B · A · F · G · K · M`)

<div align="center">

<img src="img/03-spectrum.png" alt="Spectral Types O-M explorer showing Solar Corona Dynamics video, O-M spectrum bar, interactive 3D WebGL Class G Sun simulation, and metrics" width="860" />

<sub>Morgan-Keenan spectrum selector paired with the Solar Corona reference video and a draggable 3D WebGL photosphere simulation (Class G).</sub>

</div>

### Observatory Gallery

<div align="center">

<img src="img/04-gallery.png" alt="Observatory Gallery showing category filters, panoramic Cosmic Cliffs of Carina plate, Westerlund 2, Crab Nebula, Southern Ring Nebula, and W5 clouds" width="860" />

<sub>Asymmetric photo-first archive showcasing imagery from James Webb, Hubble, Spitzer, and NASA SDO with category filters and click-to-inspect lightbox previews.</sub>

</div>

---

## How It Works

### Architecture

```mermaid
flowchart LR
    subgraph Client["Client Browser (React 19 SPA)"]
        APP["App.tsx Sections, Navigation, Filters & Lightbox"]
        VIDCARD["SectionVideoCard Reusable MP4 Figure"]
        GL["Star3DCanvas.tsx WebGL 1.0 GLSL Photosphere Shader"]
        LOGO["AstralisLogo.tsx useId() SVG Mark"]
        DATA["starsData.ts Typed Astrophysics Catalog"]
        APP --- VIDCARD
        APP --- GL
        APP --- LOGO
        APP --- DATA
    end

    subgraph Assets["Static Local Media (public/)"]
        VID["public/videos/*.mp4 (Hero, Chromosphere, Corona, Supernova)"]
        POSTER["public/videos/*-poster.jpg (Immediate Paint Fallbacks)"]
        IMG["public/images/*.jpg (8 NASA Webb / Hubble / Spitzer / SDO Plates)"]
    end

    APP -->|HTML5 Video + Poster Fallback| VID
    APP -->|First-Paint Poster| POSTER
    APP -->|Gallery, Anatomy & Stage Img Tags| IMG
```

### Runtime Flow

1. **Zero-API Static Initialization:** All section data (`STELLAR_LAYERS`, `SPECTRAL_CLASSES`, `LIFE_STAGES`, `NOTABLE_STARS`, `GALLERY_ITEMS`) is statically typed in `src/data/starsData.ts` and tree-shaken by Vite into the client bundle (`dist/assets/index-*.js` ~275 kB uncompressed / ~86 kB gzip).
2. **Real-Time WebGL Shader Loop (`Star3DCanvas.tsx`):**
   - Renders two screen-filling triangles (`[-1,-1 .. 1,1]`) and ray-casts an analytic unit sphere inside the fragment shader.
   - Maps pixel coordinates `(p.x, p.y)` onto the spherical surface `N = normalize(p.x, p.y, sqrt(R^2 - r^2))`, applies user drag pitch/yaw matrices (`rotateY(uTime * 0.14 + uYaw) * rotateX(0.18 + uPitch)`), and samples 3D domain-warped `fbm` noise at two scales (`5.6` convective cells and `16.0` fine granulation).
   - Smoothly lerps (`0.08` per frame) `uCoreColor`, `uGlowColor`, and `uSpotStrength` whenever the user selects a new spectral class (`O` through `M`), rather than snapping colors abruptly.
   - Stops time progression (`elapsed = 0`) automatically if `prefers-reduced-motion: reduce` is active in the OS.
3. **Scroll & Keyboard Ergonomics (`App.tsx`):**
   - Registers a passive `scroll` listener to reveal the floating `Top` button once `window.scrollY > 360`.
   - Registers a conditional `keydown` listener when the mobile navigation drawer or gallery lightbox modal is open so pressing `Escape` dismisses the active overlay cleanly.

---

## Tech Stack

| Category | Technology | Role in Astralis |
|---|---|---|
| **UI Library** | [React 19](https://react.dev/) (`react`, `react-dom`) | Declarative UI sections, interactive disclosures, tabs, filters, and modal state |
| **Type Safety** | [TypeScript](https://www.typescriptlang.org/) (`tsc --noEmit`) | Compile-time validation across astronomical catalogs, union categories, and component props |
| **3D Star Engine** | Native WebGL 1.0 + GLSL (`Star3DCanvas.tsx`) | Real-time procedural 3D solar granulation, sunspots, limb darkening, and corona without external 3D dependencies |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite` | Utility layout grids, hairline dividers, focus states, and responsive breakpoints |
| **Icons** | [Lucide React](https://lucide.dev/) (`lucide-react`) | Crisp directional arrows (`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowUpRight`), `Telescope`, `Menu`, `X` |
| **Typography** | [Newsreader](https://fonts.google.com/specimen/Newsreader), [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) &amp; [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) | Editorial serif headings (with true italic accents), crisp humanist prose, geometric display counters, and archival mono telemetry |
| **Build Tooling** | [Vite 8](https://vite.dev/) &amp; [esbuild](https://esbuild.github.io/) | Fast HMR dev server (`port 3000`) and optimized static production bundling |
| **Media Processing** | `ffmpeg` (`libx264`, `yuv420p`, `+faststart`) | Trimmed intro/outro slates, stripped audio, and generated fast-start web MP4 clips and JPEG posters |

*(Note: Starter template packages such as `express`, `@google/genai`, and `motion` remain listed in `package.json` cleanly unused at runtime and are excluded from the Vite client bundle.)*

---

## Project Structure

```text
starborn/
├── img/                                  # 2880x1800 Retina HD README screenshots (4 PNG files)
├── public/
│   ├── images/                           # Cropped NASA Webb, Hubble, Spitzer & SDO photography (8 JPGs)
│   ├── videos/                           # 4 local H.264 MP4 clips (hero, chromosphere, corona, supernova) + 4 posters
│   └── favicon.svg                       # Custom open Astralis orbital star browser icon
├── src/
│   ├── components/
│   │   ├── AstralisLogo.tsx              # Open vector star-and-orbit brand mark with scoped useId() gradients
│   │   └── Star3DCanvas.tsx              # Native WebGL GLSL 3D procedural star photosphere & corona shader
│   ├── data/
│   │   └── starsData.ts                  # Typed stellar anatomy layers, O-M classes, 5 stages, catalog & 8-plate gallery
│   ├── App.tsx                           # Main editorial sections, SectionVideoCard helper, filters, lightbox & footer
│   ├── index.css                         # Tailwind CSS v4 import, Newsreader/Jakarta/Grotesk/Mono tokens & scroll clearance
│   └── main.tsx                          # React 19 root mount
├── index.html                            # Document shell, Google Fonts & metadata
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

* [Node.js](https://nodejs.org/) **20.19+ or 22.12+** (tested cleanly on **Node.js v24.16.0**)
* npm (included with Node.js)

### Installation

```bash
# 1. Clone the repository and switch to the active redesign branch if needed
git clone https://github.com/viochris/Starborn.git
cd Starborn
git checkout feat/astralis-redesign

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Start the Vite development server
npm run dev
```

Open **http://localhost:3000** in your browser.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server on `0.0.0.0:3000`. |
| `npm run build` | Builds the optimized static production bundle into `dist/`. |
| `npm run preview` | Serves the production `dist/` build locally for verification. |
| `npm run lint` | Runs strict TypeScript type-checking (`tsc --noEmit`). |
| `npm run clean` | Removes build artifacts (`dist` and `server.js`). |

---

## Production Build and Deployment

```bash
# 1. Verify TypeScript types cleanly and build static assets
npm run lint
npm run build

# 2. Optional: preview the production bundle locally
npm run preview
```

Because Astralis is a zero-backend client SPA, the compiled `dist/` directory (which automatically copies all local MP4 clips, posters, SVG icons, and space photography from `public/`) can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** with build command `npm run build` and output directory `dist`.

---

## Engineering Challenges and Solutions

Building a media-rich, real-time 3D astronomy web application that remains crisp and lightweight introduced several non-trivial technical challenges:

### 1. Real-time 3D star granulation without UV seam pinching or heavy 3D engines

* **Challenge:** Wrapping a flat 2D Perlin noise texture onto a sphere creates pinched poles, visible seam edges, and extra network fetches. Meanwhile, importing a full Three.js + post-processing pipeline purely to render one star sphere inflates the JavaScript bundle unnecessarily.
* **Solution:** Implemented an analytic ray-sphere intersection directly inside a 2D full-quad **WebGL 1.0 fragment shader** (`src/components/Star3DCanvas.tsx`). Each fragment reconstructs the exact 3D unit normal `N` on the sphere (`z = sqrt(R^2 - r^2)`), rotates it via 3x3 yaw/pitch rotation matrices (`rotateY * rotateX`), and evaluates a 5-octave **domain-warped 3D `fbm` noise function** in volumetric 3D coordinates. Because sampling happens natively on 3D spherical coordinates, poles and equators remain completely seamless at any drag angle while adding zero external 3D dependencies to the bundle.

### 2. Smooth video playback across four simultaneous sections without stalling page load

* **Challenge:** Raw archive downloads from observatory portals often weigh 30 MB to 136 MB each, include audio tracks, contain intro/outro organization title slates, and place their MP4 `moov` atom at the end of the file (forcing full download before playback can begin).
* **Solution:** Inspected and trimmed every clip frame-by-frame using `ffmpeg` to remove unrelated intro/outro slates, stripped silent audio streams (`-an`), encoded to `yuv420p` H.264 with `-movflags +faststart` so browsers stream immediately from byte 0 (`chromosphere-loops.mp4` at 4.11 MB, `solar-corona.mp4` at 3.62 MB, `supernova-breakout.mp4` at 3.16 MB, and `hero-cosmos.mp4` at 13.28 MB), and paired every video with a matched JPEG poster and `preload="metadata"`.

### 3. Preventing orphan grid holes across filtered 2-column and 3-column layouts

* **Challenge:** In a responsive gallery supporting both `sm:grid-cols-2` (tablets) and `lg:grid-cols-3` (desktops), having 8 plates under `All` (where plate #1 spans 2 columns) or 4 plates under `Stellar Nursery` leaves trailing single-column gaps if every card uses fixed grid spans.
* **Solution:** Computed explicit responsive span overrides per filter mode inside `App.tsx`: when viewing `All`, the lead plate spans `sm:col-span-2` and the final plate adapts between `sm:col-span-2` on 2-column viewports and `lg:col-span-1` on 3-column desktops; when filtering `Stellar Nursery` (4 items), the fourth plate expands to `lg:col-span-3` on desktop so every row fills 100% of the grid width cleanly.

### 4. Avoiding SVG gradient ID collisions and browser memory leaks

* **Challenge:** Rendering the custom inline `<AstralisLogo />` vector emblem in both the fixed header and the bottom footer with hardcoded `<linearGradient id="...">` identifiers risks broken gradients if either instance unmounts or collides across Shadow/DOM updates, while continuous `requestAnimationFrame` WebGL rendering must release GPU buffers cleanly on unmount.
* **Solution:** Scoped every gradient definition inside `AstralisLogo.tsx` using React's `useId()` hook (`astralis-star-${uid}`, `astralis-ring-${uid}`), and ensured `Star3DCanvas.tsx` explicitly calls `cancelAnimationFrame`, removes `resize` listeners, and disposes its WebGL vertex buffer, shaders, and program during effect cleanup.

---

## Known Limitations

* **Static curated astronomical catalog.** Physical ranges and six-star registry entries live in `src/data/starsData.ts` rather than querying live astronomical databases such as NASA Exoplanet Archive or SIMBAD at runtime.
* **English UI copy.** Headings, labels, and astrophysics descriptions are currently authored in English only.
* **Manual & browser verification over automated test suite.** Code quality relies on strict TypeScript checking (`tsc --noEmit`), Vite production builds, and live Chromium verification rather than an automated Vitest/Playwright CI suite.
* **Browser autoplay policies.** On browsers with strict low-power mode or `prefers-reduced-motion` enabled, background videos may remain paused on their high-resolution JPEG poster frames; `Star3DCanvas` intentionally freezes procedural time motion under `prefers-reduced-motion: reduce`.

---

## Roadmap

### Completed in 1.0.0 (`feat/astralis-redesign`)

- [x] Full-bleed 1080p ESO ALMA Milky Way timelapse hero (`hero-cosmos.mp4`) with local JPEG poster
- [x] Interactive 4-layer stellar anatomy explorer paired with NASA SDO `AIA 171 Å` image & ESO chromosphere magnetic loops video
- [x] Interactive 7-class Morgan-Keenan (`O–M`) spectral explorer with solar corona dynamics video and draggable **native WebGL GLSL 3D star simulator**
- [x] Five-stage stellar evolution chapter viewer paired with ESO supernova breakout visualization
- [x] Six-entry Notable Stars registry ledger
- [x] Eight-plate filterable Observatory Gallery with orphan-free 2-col/3-col grid math and `Escape`-dismissible Lightbox modal
- [x] Container-free custom SVG brand icon (`AstralisLogo.tsx` & `favicon.svg`), 4-column editorial footer, and scroll-aware floating `Top` button
- [x] `2880×1800` Retina HD README documentation screenshots

### Planned

- [ ] **Live NASA APOD / Exoplanet integration:** optional runtime fetch for daily observatory imagery and confirmed exoplanet counts per spectral class.
- [ ] **Interactive Hertzsprung-Russell (H-R) diagram:** plotted SVG/Canvas temperature-luminosity scatter chart linking all six benchmark stars and spectral classes.
- [ ] **Multi-language toggle:** Indonesian and English copy switcher.
- [ ] **Automated smoke tests:** Playwright + Vitest checks for spectral switching, gallery filter layout, and lightbox keyboard traps.

---

## Troubleshooting

| Problem | Likely Cause and Fix |
|---|---|
| `npm install` fails with peer dependency errors (`ERESOLVE`) | Newer `vite@8` / `typescript` ranges in `package.json` can trigger strict npm peer checks; install with `npm install --legacy-peer-deps`. |
| Changes do not hot-reload during automated edits | `vite.config.ts` disables file watching when `DISABLE_HMR=true`. Restart the dev server (`npm run dev`) or unset `DISABLE_HMR` for normal interactive development. |
| The 3D star sphere appears blank on an old browser or sandboxed VM | `Star3DCanvas.tsx` requires WebGL 1.0 support; ensure hardware acceleration or software WebGL is enabled in the browser. |
| Port `3000` is already occupied | Run `npx vite --port 3001` or stop the process currently listening on port `3000`. |

---

## Contributing

Contributions and visual/astrophysics improvements are welcome.

1. Fork the repository and create a feature branch: `git checkout -b feat/your-feature`.
2. Make your changes and verify both strict type checks and production bundling:
   ```bash
   npm run lint
   npm run build
   ```
3. Commit with a concise Conventional Commits message and open a pull request explaining what changed and how it was verified.

---

## License

Application source code in this repository is provided as an open portfolio project under the MIT License. All astronomical photography, visualizations, and timelapse footage remain subject to the open educational / public-domain policies of NASA, ESA, CSA, STScI, JPL-Caltech, and ESO.

---

<div align="center">

Built by [@viochris](https://github.com/viochris)

**[GitHub Repository](https://github.com/viochris/Starborn)** · **[Report an Issue](https://github.com/viochris/Starborn/issues)**

</div>
