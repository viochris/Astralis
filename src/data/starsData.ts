export interface StellarLayer {
  id: string;
  name: string;
  temp: string;
  depth: string;
  summary: string;
  detail: string;
}

export interface SpectralClass {
  code: 'O' | 'B' | 'A' | 'F' | 'G' | 'K' | 'M';
  name: string;
  colorName: string;
  temperature: string;
  mass: string;
  luminosity: string;
  prevalence: string;
  lifespan: string;
  examples: string[];
  description: string;
  coreHex: string;
  glowHex: string;
  coronaHex: string;
}

export interface LifeStage {
  roman: string;
  title: string;
  timescale: string;
  subtitle: string;
  description: string;
  image: string;
  credit: string;
  metricLabel: string;
  metricValue: string;
}

export interface NotableStar {
  name: string;
  constellation: string;
  spectral: string;
  distance: string;
  type: string;
  note: string;
  accent: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  telescope: string;
  distance: string;
  image: string;
  description: string;
}

export const STELLAR_LAYERS: StellarLayer[] = [
  {
    id: 'core',
    name: 'Thermonuclear Core',
    temp: '~15,000,000 K',
    depth: 'Inner 25% Radius',
    summary: 'Where hydrogen nuclei fuse into helium, releasing the energy that keeps the star shining.',
    detail:
      'Under crushing gravitational pressure, protons overcome electrostatic repulsion via quantum tunneling. Every second, our Sun converts roughly 600 million tons of hydrogen into helium—turning 4 million tons directly into pure radiant energy.'
  },
  {
    id: 'radiative',
    name: 'Radiative & Convective Zones',
    temp: '7,000,000 K → 2,000,000 K',
    depth: '25% – 100% Interior',
    summary: 'Photons bounce for tens of thousands of years before rising plasma carries heat to the surface.',
    detail:
      'In the dense radiative zone, photons are absorbed and re-emitted countless times. Nearer the outer envelope, cooler plasma traps heat and boils upward in vast convective cells the size of continents.'
  },
  {
    id: 'photosphere',
    name: 'Photosphere',
    temp: '~5,772 K (Solar)',
    depth: '~400 km Surface Veil',
    summary: 'The visible glowing surface from which starlight finally escapes freely into space.',
    detail:
      'Though a star has no solid crust, the photosphere acts as its optical surface. Here dark magnetic sunspots form where intense magnetic flux suppresses convective heat, while bright granules bubble every few minutes.'
  },
  {
    id: 'corona',
    name: 'Chromosphere & Corona',
    temp: '1,000,000+ K',
    depth: 'Millions of km Outward',
    summary: 'A tenuous, magnetized halo superheated far beyond the surface beneath it.',
    detail:
      'Sculpted by looping magnetic fields captured in ultraviolet by NASA’s Solar Dynamics Observatory, the corona launches coronal mass ejections and drives the solar wind across the entire planetary system.'
  }
];

export const SPECTRAL_CLASSES: SpectralClass[] = [
  {
    code: 'O',
    name: 'Blue Hyper & Supergiants',
    colorName: 'Sapphire Blue',
    temperature: '30,000 – 50,000 K',
    mass: '16 – 90 M☉',
    luminosity: '30,000 – 1,000,000 L☉',
    prevalence: '0.00003%',
    lifespan: '1 – 10 Million Years',
    examples: ['Alnitak', 'Theta¹ Orionis C', 'Zeta Puppis'],
    description:
      'Extremely rare, fiercely luminous cosmic beacons. Their intense ultraviolet radiation carves glowing cavities inside stellar nurseries before they detonate as core-collapse supernovae.',
    coreHex: '#e6f3ff',
    glowHex: '#5ca9ff',
    coronaHex: 'rgba(92, 169, 255, 0.45)'
  },
  {
    code: 'B',
    name: 'Blue-White Giants',
    colorName: 'Ice Blue-White',
    temperature: '10,000 – 30,000 K',
    mass: '2.1 – 16 M☉',
    luminosity: '25 – 30,000 L☉',
    prevalence: '0.12%',
    lifespan: '10 – 100 Million Years',
    examples: ['Rigel', 'Spica', 'Regulus'],
    description:
      'Brilliant, short-lived stars dominating spiral arms and open star clusters like the Pleiades. Their light scatters nearby interstellar dust into vivid blue reflection nebulae.',
    coreHex: '#f2f7ff',
    glowHex: '#8ec2ff',
    coronaHex: 'rgba(142, 194, 255, 0.42)'
  },
  {
    code: 'A',
    name: 'White Main-Sequence Stars',
    colorName: 'Astral White',
    temperature: '7,500 – 10,000 K',
    mass: '1.4 – 2.1 M☉',
    luminosity: '5 – 25 L☉',
    prevalence: '0.61%',
    lifespan: '400 Million – 2 Billion Years',
    examples: ['Sirius A', 'Vega', 'Altair'],
    description:
      'Among the brightest naked-eye stars in Earth’s night sky. Rapid rotators like Vega flatten slightly at their poles and often host dusty debris disks.',
    coreHex: '#ffffff',
    glowHex: '#cfe4ff',
    coronaHex: 'rgba(207, 228, 255, 0.38)'
  },
  {
    code: 'F',
    name: 'Yellow-White Stars',
    colorName: 'Champagne Ivory',
    temperature: '6,000 – 7,500 K',
    mass: '1.04 – 1.4 M☉',
    luminosity: '1.5 – 5 L☉',
    prevalence: '3.0%',
    lifespan: '2 – 6 Billion Years',
    examples: ['Procyon A', 'Canopus', 'Polaris'],
    description:
      'Slightly hotter and brighter than our Sun, F-type stars mark the transition where convective outer layers thin and stellar magnetic cycles accelerate.',
    coreHex: '#fffcf0',
    glowHex: '#fae8b4',
    coronaHex: 'rgba(250, 232, 180, 0.38)'
  },
  {
    code: 'G',
    name: 'Yellow Dwarfs (Solar Type)',
    colorName: 'Solar Gold',
    temperature: '5,200 – 6,000 K',
    mass: '0.8 – 1.04 M☉',
    luminosity: '0.6 – 1.5 L☉',
    prevalence: '7.6%',
    lifespan: '~10 Billion Years',
    examples: ['The Sun (Sol)', 'Alpha Centauri A', 'Tau Ceti'],
    description:
      'Steady, long-lived anchors of planetary systems. Hydrostatic equilibrium balances inward gravity and outward fusion pressure for billions of calm years.',
    coreHex: '#fff7d6',
    glowHex: '#f5be4f',
    coronaHex: 'rgba(245, 190, 79, 0.42)'
  },
  {
    code: 'K',
    name: 'Orange Dwarfs',
    colorName: 'Amber Bronze',
    temperature: '3,700 – 5,200 K',
    mass: '0.45 – 0.8 M☉',
    luminosity: '0.08 – 0.6 L☉',
    prevalence: '12.1%',
    lifespan: '15 – 45 Billion Years',
    examples: ['Epsilon Eridani', 'Arcturus (Giant)', 'Aldebaran (Giant)'],
    description:
      'Often called “Goldilocks” hosts for astrobiology: gentler ultraviolet flares than red dwarfs and far longer lifespans than solar-type stars.',
    coreHex: '#ffe3b8',
    glowHex: '#eb8934',
    coronaHex: 'rgba(235, 137, 52, 0.42)'
  },
  {
    code: 'M',
    name: 'Red Dwarfs & Red Giants',
    colorName: 'Crimson Ember',
    temperature: '2,400 – 3,700 K',
    mass: '0.08 – 0.45 M☉',
    luminosity: '< 0.08 L☉ (Dwarf)',
    prevalence: '76.5%',
    lifespan: 'Trillions of Years',
    examples: ['Proxima Centauri', 'TRAPPIST-1', 'Betelgeuse (Supergiant)'],
    description:
      'Three out of every four stars in the Milky Way are dim, thrifty red dwarfs that burn hydrogen so slowly they will outlive every bright star in the sky.',
    coreHex: '#ffd1bd',
    glowHex: '#e04f33',
    coronaHex: 'rgba(224, 79, 51, 0.44)'
  }
];

export const LIFE_STAGES: LifeStage[] = [
  {
    roman: 'I',
    title: 'Stellar Nebula',
    timescale: '1 – 10 Million Years',
    subtitle: 'Cradles of Molecular Dust',
    description:
      'Stars are born inside cold, towering molecular clouds of hydrogen, helium, and cosmic dust. Shockwaves from nearby supernovae compress pockets of the nebula until gravity takes hold.',
    image: '/images/carina.jpg',
    credit: 'NASA, ESA, CSA, STScI · Webb Cosmic Cliffs',
    metricLabel: 'Cloud Density',
    metricValue: '10² – 10⁶ molecules/cm³'
  },
  {
    roman: 'II',
    title: 'Protostar & Ignition',
    timescale: '100,000 – 1 Million Years',
    subtitle: 'Gravitational Collapse & Accretion',
    description:
      'As a dense fragment collapses inward, conservation of angular momentum spins it into a glowing protoplanetary disk. Once the core reaches 10 million Kelvin, hydrogen fusion ignites.',
    image: '/images/pillars.jpg',
    credit: 'NASA / JPL-Caltech · W5 Star-Forming Region',
    metricLabel: 'Ignition Threshold',
    metricValue: '10,000,000 K'
  },
  {
    roman: 'III',
    title: 'Main Sequence',
    timescale: 'Millions to Trillions of Years',
    subtitle: 'Hydrostatic Equilibrium',
    description:
      'A mature star spends ~90% of its life here, steadily fusing hydrogen into helium in its core. Outward radiation pressure balances inward gravity in calm cosmic harmony.',
    image: '/images/sun.jpg',
    credit: 'NASA Solar Dynamics Observatory · AIA 171',
    metricLabel: 'Solar Output',
    metricValue: '3.83 × 10²⁶ Watts'
  },
  {
    roman: 'IV',
    title: 'Giant & Supernova',
    timescale: 'Seconds of Core Collapse',
    subtitle: 'Forging the Heavy Elements',
    description:
      'When core hydrogen depletes, stars swell into luminous giants. Massive stars fuse elements all the way to iron before collapsing violently, seeding space with gold, oxygen, and carbon.',
    image: '/images/crab.jpg',
    credit: 'NASA, ESA · Hubble Crab Nebula',
    metricLabel: 'Ejecta Velocity',
    metricValue: 'Up to 30,000 km/s'
  },
  {
    roman: 'V',
    title: 'Stellar Remnant',
    timescale: 'Eternity of Cooling & Orbit',
    subtitle: 'White Dwarfs, Pulsars & Black Holes',
    description:
      'Sun-like stars shed delicate glowing shells to leave behind diamond-dense white dwarfs; giants leave rapidly spinning neutron stars or event horizons while enriched gas births new worlds.',
    image: '/images/southern-ring.jpg',
    credit: 'NASA, ESA, CSA, STScI · Webb Southern Ring',
    metricLabel: 'Core Density',
    metricValue: '10⁶ – 10¹⁴ g/cm³'
  }
];

export const NOTABLE_STARS: NotableStar[] = [
  {
    name: 'Sirius A',
    constellation: 'Canis Major',
    spectral: 'A1V · White',
    distance: '8.6 ly',
    type: 'Brightest Night Star',
    note: 'Shines 25 times brighter than the Sun and forms a binary dance with white dwarf Sirius B.',
    accent: '#cfe4ff'
  },
  {
    name: 'Betelgeuse',
    constellation: 'Orion',
    spectral: 'M1-2 · Red Supergiant',
    distance: '~548 ly',
    type: 'Imminent Supernova Candidate',
    note: 'If placed at the center of our solar system, its swollen photosphere would engulf Mars’s orbit.',
    accent: '#ef6b4a'
  },
  {
    name: 'Rigel',
    constellation: 'Orion',
    spectral: 'B8Ia · Blue Supergiant',
    distance: '863 ly',
    type: 'Luminous Beacon',
    note: 'Radiates roughly 120,000 times more energy than the Sun despite being only ~8 million years old.',
    accent: '#7cb8ff'
  },
  {
    name: 'Vega',
    constellation: 'Lyra',
    spectral: 'A0Va · Astral White',
    distance: '25.0 ly',
    type: 'Photometric Zero Reference',
    note: 'Spins so rapidly (12.5 hours per rotation) that its equator bulges outward by nearly 19%.',
    accent: '#e2eeff'
  },
  {
    name: 'Polaris',
    constellation: 'Ursa Minor',
    spectral: 'F7Ib · Yellow Supergiant',
    distance: '433 ly',
    type: 'Northern Pole Star',
    note: 'A triple star system whose primary Cepheid variable gently pulses in brightness every 4 days.',
    accent: '#f7e4a3'
  },
  {
    name: 'Proxima Centauri',
    constellation: 'Centaurus',
    spectral: 'M5.5Ve · Red Dwarf',
    distance: '4.24 ly',
    type: 'Nearest Neighboring Star',
    note: 'Only 12% the mass of the Sun, yet hosts an Earth-sized temperate exoplanet in its tight orbit.',
    accent: '#e0533c'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'carina',
    title: 'Cosmic Cliffs of Carina',
    category: 'Stellar Nursery',
    telescope: 'James Webb Space Telescope',
    distance: '7,600 Light-Years',
    image: '/images/carina.jpg',
    description:
      'Infrared light penetrates towering walls of dust at the edge of NGC 3324, revealing hundreds of newly born stars hidden from optical telescopes.'
  },
  {
    id: 'cluster',
    title: 'Westerlund 2 Star Cluster',
    category: 'Young Cluster',
    telescope: 'Hubble Space Telescope',
    distance: '20,000 Light-Years',
    image: '/images/cluster.jpg',
    description:
      'A glittering sanctuary of roughly 3,000 young stars only two million years old, sculpting the surrounding Gum 29 nebula with fierce stellar winds.'
  },
  {
    id: 'crab',
    title: 'The Crab Nebula',
    category: 'Supernova Remnant',
    telescope: 'Hubble Space Telescope',
    distance: '6,500 Light-Years',
    image: '/images/crab.jpg',
    description:
      'The expanding tangled filaments of a massive star whose explosion was recorded by astronomers on Earth in 1054 AD, powered at its heart by a spinning pulsar.'
  },
  {
    id: 'southern-ring',
    title: 'Southern Ring Nebula',
    category: 'Planetary Nebula',
    telescope: 'James Webb Space Telescope',
    distance: '2,500 Light-Years',
    image: '/images/southern-ring.jpg',
    description:
      'Successive waves of gas and dust expelled over thousands of years by a dying star orbiting a bright companion at the center.'
  },
  {
    id: 'pillars',
    title: 'W5 Star-Forming Clouds',
    category: 'Protostellar Pillars',
    telescope: 'Spitzer Space Telescope',
    distance: '6,500 Light-Years',
    image: '/images/pillars.jpg',
    description:
      'Massive young stars carve glowing caverns through ancient clouds of gas while triggering fresh generations of protostars inside the dense pillars.'
  },
  {
    id: 'sun',
    title: 'Active Solar Corona',
    category: 'G-Type Main Sequence',
    telescope: 'Solar Dynamics Observatory',
    distance: '149.6 Million km',
    image: '/images/sun.jpg',
    description:
      'Extreme ultraviolet capture of our own star’s 600,000-Kelvin corona, tracing magnetic loops and flaring active regions across the solar limb.'
  }
];
