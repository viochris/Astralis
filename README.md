<div align="center">

# Astralis: Guide to the Stars and Stellar Evolution

**An interactive astronomy and astrophysics web atlas where you can explore internal stellar anatomy, compare O-M spectral star classes, follow the five stages of stellar evolution, and browse NASA Webb and Hubble imagery in one fast, responsive app.**

[![GitHub Repo](https://img.shields.io/badge/GitHub-viochris%2FStarborn-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/viochris/Starborn)
[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_React-F56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)
[![Media: NASA & ESO](https://img.shields.io/badge/Imagery-NASA_%26_ESO-0B3D91?style=for-the-badge)](https://images.nasa.gov/)

<br />

<img src="img/01-hero.png" alt="Astralis hero section showing Milky Way and ALMA observatory timelapse video background, navigation bar, and clean editorial headline" width="860" />

<sub>The landing view: looping 1080p Milky Way &amp; ALMA observatory timelapse video background with clean editorial typography and navigation.</sub>

<br />

**[Overview](#overview)** · **[Problem and Solution](#problem-and-solution)** · **[Features](#features)** · **[Screenshots](#screenshots)** · **[How It Works](#how-it-works)** · **[Tech Stack](#tech-stack)** · **[Getting Started](#getting-started)** · **[Roadmap](#roadmap)**

</div>

---

## Important Notice

* **Educational astronomical summary.** Physical figures (surface temperatures, masses, luminosities, distances, and timescales) are compiled from standard astrophysics references as concise educational ranges rather than raw catalog measurements.
* **Media attribution.** All deep-space plates and solar photography in `public/images/` are sourced from NASA, ESA, CSA, STScI, and JPL-Caltech (public domain). The hero timelapse video in `public/videos/` is sourced from the European Southern Observatory (ESO) ALMA archive.
* **Self-contained static delivery.** Video and photography assets are bundled locally under `public/` so the site renders reliably offline or on static hosts without third-party hotlink breakage.

---

## Table of Contents

1. [Overview](#overview)
2. [Problem and Solution](#problem-and-solution)
3. [Features](#features)
4. [Screenshots](#screenshots)
5. [How It Works](#how-it-works)
6. [Tech Stack](#tech-stack)
7. [Project Structure](#project-structure)
8. [Getting Started](#getting-started)
9. [Production Build and Deployment](#production-build-and-deployment)
10. [Known Limitations](#known-limitations)
11. [Roadmap](#roadmap)
12. [Troubleshooting](#troubleshooting)
13. [Contributing](#contributing)
14. [License](#license)

---

## Overview

**Astralis** (repository: `viochris/Starborn`) is a modern, editorial-style astronomy web application designed to make stellar astrophysics approachable and visually engaging without heavy WebGL overhead. Built with React 19, TypeScript, Tailwind CSS v4, and Vite 8, it pairs structured scientific breakdowns with curated NASA and ESO media.

At a glance:

| | |
|---|---|
| **Type** | Responsive static web application (React 19 + TypeScript + Tailwind CSS v4) |
| **What it does** | Interactive stellar anatomy explorer, O–M spectral star classifier, 5-stage stellar evolution timeline, notable stars catalog, and filterable NASA gallery with lightbox |
| **Media** | 4 local HD MP4 clips (`hero-cosmos`, `chromosphere-loops`, `solar-corona`, `supernova-breakout`) + 8 NASA Webb, Hubble, Spitzer &amp; SDO images |
| **Languages** | TypeScript, CSS, HTML |
| **Data storage** | Static typed dataset (`src/data/starsData.ts`), zero backend or database required |
| **Hosting** | Deployable to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages) |
| **Status** | Version 1.0.0, active portfolio project |

---

## Problem and Solution

Astronomy resources are often split between dense academic tables and overly flashy 3D demos that obscure readability or lag on everyday devices. Astralis addresses those gaps directly.

| Problem | How Astralis addresses it |
|---|---|
| **Dense, unreadable astrophysics walls of text.** Readers struggle to picture how a star's interior actually works. | **Anatomy of a Star** pairs an interactive 4-zone layer switcher (*Core*, *Radiative &amp; Convective Zones*, *Photosphere*, *Corona*) with real NASA SDO extreme-ultraviolet solar imagery. |
| **Hard-to-compare star types.** Understanding why blue supergiants differ from red dwarfs usually requires flipping across Wikipedia pages. | **Spectral Types (O – M)** lets visitors click any Morgan–Keenan spectral class to preview its blackbody color glow alongside temperature, mass, luminosity, lifespan, and real examples. |
| **Abstract stellar life cycles.** "Nebula to black hole" is often explained with generic diagrams instead of real telescope captures. | **Life Cycle of a Star** maps each evolutionary stage directly to real James Webb, Hubble, Spitzer, and SDO photographs with key physical metrics. |
| **Broken external media links.** Sites hotlinking external space videos or images frequently break due to CORS or URL changes. | All imagery and the 1080p hero timelapse video are encoded cleanly and stored locally in `public/images/` and `public/videos/`. |

### Design goals

* **Editorial readability first.** Clean typography (`Space Grotesk` + `Inter`), generous whitespace, and crisp contrast on a deep-space dark theme (`#060913`).
* **Lightweight and responsive.** Zero external 3D bundle overhead, using a single lightweight WebGL shader for the star preview alongside instant page loads, smooth CSS transitions, and a clean mobile drawer menu.
* **Authentic imagery.** Real NASA and ESO observations rather than synthetic placeholders or cluttered particle blobs.
* **Accessible navigation.** Fixed top navigation with `scroll-padding-top` clearance, `Escape`-key modal/menu dismissal, and `prefers-reduced-motion` support.

---

## Features

### 1. Full-bleed observatory timelapse hero

* Looping 1080p Milky Way &amp; ALMA radio telescope timelapse video (`public/videos/hero-cosmos.mp4`) with a local JPEG poster (`public/videos/hero-cosmos-poster.jpg`) for immediate first paint.
* Clean bottom-left editorial hero composition pairing the headline, concise overview, and section jump links directly over the unobstructed timelapse footage.

### 2. Interactive stellar anatomy explorer

* NASA Solar Dynamics Observatory (`AIA 171 Å`) extreme-ultraviolet photography paired directly below with a looping solar chromosphere &amp; magnetic loops HD video (`public/videos/chromosphere-loops.mp4`), balanced beside an expandable hairline accordion covering **Thermonuclear Core**, **Radiative &amp; Convective Zones**, **Photosphere**, and **Chromosphere &amp; Corona**.

### 3. Morgan-Keenan spectral classification (`O · B · A · F · G · K · M`)

* Two-column header pairing an overview of stellar surface temperatures with a looping NASA SDO / ESO **Solar Corona Dynamics** reference video (`public/videos/solar-corona.mp4`).
* Continuous 7-class horizontal spectrum selector bar.
* Live **3D WebGL solar/stellar photosphere simulation** (`Star3DCanvas.tsx`) featuring procedural 3D convection granulation, sunspot pores, limb darkening, volumetric corona, and drag-to-rotate interaction across all seven spectral temperatures.
* Displays Milky Way prevalence, surface temperature, mass (`M☉`), luminosity (`L☉`), lifespan, and benchmark star examples (*Rigel*, *Sirius A*, *The Sun*, *Proxima Centauri*, etc.).

### 4. Five-stage stellar evolution stage

* Two-column header pairing the interactive chapter controls with a looping ESO **Supernova Breakout** core-collapse visualization (`public/videos/supernova-breakout.mp4`).
* Interactive chapter stage (**01 Stellar Nebula**, **02 Protostar &amp; Ignition**, **03 Main Sequence**, **04 Giant &amp; Supernova**, **05 Stellar Remnant**) with previous/next controls and direct stage selector.
* Paired with real telescope photography (*Carina Nebula Cosmic Cliffs*, *W5 Star-Forming Region*, *Solar Corona*, *Crab Nebula*, *Southern Ring Nebula*).

### 5. Notable stars registry

* Clean observatory ledger table covering six benchmark stars (*Sirius A*, *Betelgeuse*, *Rigel*, *Vega*, *Polaris*, *Proxima Centauri*) with constellation, spectral type, distance in light-years, classification, and highlights.

### 6. Filterable NASA observatory gallery &amp; lightbox

* Asymmetric photo-first grid with a panoramic lead plate and category filters (**All**, **Stellar Nursery**, **Remnant**, **Main Sequence**) across eight observatory plates, automatically balancing both 2-column and 3-column responsive layouts with zero orphan gaps.
* Clicking any plate opens a full-bleed **Lightbox Modal** with telescope source, distance, and astronomical notes, dismissible via backdrop click, close button, or `Escape`.

---

## Screenshots

> The landing hero view is shown at the top of this README. Below are the primary interactive sections captured at `2880×1800` Retina HD resolution (`1440×900` @ `2x` DPR) so every plate, label, and 3D WebGL simulation remains sharp. All README screenshots live in the [`img/`](./img) folder.

### Internal Stellar Structure

<div align="center">

<img src="img/02-anatomy.png" alt="How a Star Works Inside section with NASA SDO solar corona photo, chromosphere magnetic loops video, and hairline accordion" width="860" />

<sub>NASA SDO AIA 171 Å coronal photography stacked above the ESO chromosphere magnetic loops video, paired with the 4-layer hairline accordion.</sub>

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
    subgraph Browser["Client Browser (React 19 SPA)"]
        UI["App.tsx Editorial Sections"]
        GL["Star3DCanvas.tsx (WebGL GLSL Star Shader)"]
        DATA["starsData.ts Typed Catalog"]
        UI --- GL
        UI --- DATA
    end

    subgraph Assets["Static Public Media"]
        VID["public/videos/*.mp4 (Hero, Chromosphere, Corona, Supernova)"]
        IMG["public/images/*.jpg (NASA Webb/Hubble/SDO)"]
    end

    UI -->|HTML5 Video & Img Tags| Assets
```

Astralis runs completely client-side with zero external API keys or backend dependencies. All astronomical tables and image metadata live in `src/data/starsData.ts`, while `src/components/Star3DCanvas.tsx` renders the interactive 3D photosphere shader in real time using native WebGL.

---

## Tech Stack

| Category | Technology |
|---|---|
| **Frontend** | [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) |
| **3D Star Shader** | Native WebGL GLSL (`src/components/Star3DCanvas.tsx`) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite` |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Typography** | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) &amp; [Inter](https://fonts.google.com/specimen/Inter) |
| **Build tooling** | [Vite 8](https://vite.dev/), [esbuild](https://esbuild.github.io/), [tsx](https://github.com/privatenumber/tsx) |
| **Media assets** | Local H.264 MP4 timelapse (`ffmpeg`) + cropped NASA public-domain JPEGs |

---

## Project Structure

```text
starborn/
├── img/                        # HD README screenshots (4 files)
├── public/
│   ├── images/                 # NASA Webb, Hubble, Spitzer & SDO photography (8 files)
│   ├── videos/                 # Hero timelapse, solar corona, chromosphere & supernova MP4 clips + posters
│   └── favicon.svg             # Custom open Astralis orbital star browser icon
├── src/
│   ├── components/
│   │   ├── AstralisLogo.tsx    # Custom geometric orbital star vector emblem
│   │   └── Star3DCanvas.tsx    # Interactive WebGL 3D solar/star photosphere shader
│   ├── data/
│   │   └── starsData.ts        # Typed stellar anatomy, spectral classes, stages, catalog & gallery data
│   ├── App.tsx                 # Main application layout, interactive tabs, filters & lightbox
│   ├── index.css               # Tailwind CSS v4 import, font tokens & scroll offset
│   └── main.tsx                # React 19 entry point
├── index.html                  # HTML entry point & Google Fonts
├── metadata.json               # Project metadata
├── package.json                # Dependencies & npm scripts
├── tsconfig.json               # TypeScript compiler configuration
├── vite.config.ts              # Vite + React + Tailwind v4 configuration
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) **20.19+ or 22.12+**
* npm (included with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/viochris/Starborn.git
cd Starborn

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Start the development server
npm run dev
```

Open **http://localhost:3000** in your browser.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server on port `3000`. |
| `npm run build` | Builds the production static bundle into `dist/`. |
| `npm run preview` | Serves the production `dist/` build locally for verification. |
| `npm run lint` | Type-checks the codebase with `tsc --noEmit`. |
| `npm run clean` | Removes build artifacts (`dist` and `server.js`). |

---

## Production Build and Deployment

```bash
# 1. Type-check and build the static bundle
npm run lint
npm run build

# 2. Preview the production bundle locally
npm run preview
```

Because Astralis has no server-side runtime requirements, the generated `dist/` directory (which automatically includes `public/videos/` and `public/images/`) can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** with build command `npm run build` and output directory `dist`.

---

## Known Limitations

* **Static astronomical dataset.** Star data and images are curated in `src/data/starsData.ts` rather than fetched dynamically from live observatory APIs.
* **English-only interface.** All copy and labels are currently written in English.
* **No automated test suite yet.** Verification relies on strict TypeScript type-checking (`tsc --noEmit`), Vite production builds, and browser UI inspection.

---

## Roadmap

### Completed in 1.0.0

- [x] Full-bleed 1080p Milky Way &amp; ALMA observatory hero timelapse video
- [x] Interactive 4-layer stellar anatomy explorer with NASA SDO imagery
- [x] Morgan–Keenan `O–M` spectral classification explorer with dynamic star orb preview
- [x] Five-stage stellar evolution timeline with Webb, Hubble, Spitzer &amp; SDO photos
- [x] Six-entry Notable Stars catalog
- [x] Filterable Observatory Gallery with keyboard-accessible lightbox modal
- [x] Responsive mobile navigation drawer and `prefers-reduced-motion` support

### Planned

- [ ] **Live NASA APOD / Exoplanet integration:** optional live feeds for daily astronomy imagery and confirmed exoplanet counts per spectral class.
- [ ] **Hertzsprung–Russell (H–R) diagram:** interactive plotted chart linking temperature, luminosity, and evolutionary tracks.
- [ ] **Multi-language support:** Indonesian and English toggle.
- [ ] **Unit &amp; E2E tests:** automated Playwright smoke checks and data validation tests.

---

## Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| `npm install` reports peer dependency conflict (`ERESOLVE`) | `vite@8` and `esbuild` version ranges in `package.json` may trigger strict peer checks; run `npm install --legacy-peer-deps`. |
| Hero video does not play automatically | Some browsers pause autoplay in low-power mode or when `prefers-reduced-motion` is enabled; the high-res poster frame (`hero-cosmos-poster.jpg`) displays automatically as fallback. |
| Port `3000` is already in use | Run `npx vite --port 3001` or stop the process using port `3000`. |

---

## Contributing

Contributions are welcome.

1. Fork the repository and create a branch: `git checkout -b feature/your-feature`.
2. Make your changes, then run `npm run lint` and `npm run build`.
3. Commit with a clear message and open a pull request describing what changed and why.

---

## License

Code in this repository is provided as an open portfolio project. Astronomical photography and timelapse media remain under the public-domain / Creative Commons attributions of NASA, ESA, CSA, STScI, JPL-Caltech, and ESO.

---

<div align="center">

Built by [@viochris](https://github.com/viochris)

**[GitHub Repository](https://github.com/viochris/Starborn)** · **[Report an Issue](https://github.com/viochris/Starborn/issues)**

</div>
