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
    summary:
      'Where extreme gravity compresses hydrogen nuclei until they fuse into helium, releasing the energy that keeps the entire star shining.',
    detail:
      'Inside the central quarter of a star like the Sun, densities climb past 150 grams per cubic centimeter and temperatures reach roughly 15 million Kelvin. Under these conditions, protons overcome electrical repulsion through quantum tunneling and merge in a chain of nuclear reactions. Every single second, the Sun converts about 600 million tons of hydrogen into helium, turning roughly 4 million tons of mass directly into gamma radiation and neutrinos that power the star from within.'
  },
  {
    id: 'radiative',
    name: 'Radiative and Convective Zones',
    temp: '7,000,000 K to 2,000,000 K',
    depth: '25% to 100% Interior',
    summary:
      'High-energy photons scatter for tens of thousands of years through dense plasma before boiling convection currents carry heat to the surface.',
    detail:
      'Just outside the core lies the radiative zone, where packed hydrogen and helium ions absorb and re-emit photons millions of times in a slow random walk outward. A single packet of light created in the core can take over 100,000 years to cross this layer. Closer to the surface, temperatures drop enough for heavier ions to hold onto electrons and trap heat, forcing huge columns of hot plasma to rise, cool, and sink in giant convective cells.'
  },
  {
    id: 'photosphere',
    name: 'Photosphere',
    temp: '~5,772 K (Solar)',
    depth: '~400 km Surface Veil',
    summary:
      'The thin visible layer where stellar gas finally becomes transparent enough for light to escape freely into space.',
    detail:
      'Because stars are made entirely of plasma, they have no solid surface. Instead, the photosphere marks the optical boundary where photons stop scattering and stream out toward Earth in roughly eight minutes. Through a telescope, this layer looks like a seething mosaic of bright convection granules roughly a thousand kilometers wide, punctuated by cooler, darker sunspots wherever intense magnetic fields slow the upward flow of hot gas.'
  },
  {
    id: 'corona',
    name: 'Chromosphere and Corona',
    temp: '1,000,000+ K',
    depth: 'Millions of km Outward',
    summary:
      'A tenuous, magnetically sculpted outer atmosphere superheated far above the temperature of the photosphere below.',
    detail:
      'Rising above the photosphere, the thin chromosphere transitions into the corona, a glowing crown of ionized plasma stretching millions of kilometers into interplanetary space. Driven by twisting magnetic flux tubes and wave energy from below, coronal temperatures surge past one million Kelvin. This outer atmosphere launches solar flares, coronal mass ejections, and the continuous stream of charged particles known as the solar wind.'
  }
];

export const SPECTRAL_CLASSES: SpectralClass[] = [
  {
    code: 'O',
    name: 'Blue Hyper and Supergiants',
    colorName: 'Sapphire Blue',
    temperature: '30,000 to 50,000 K',
    mass: '16 to 90 M☉',
    luminosity: '30,000 to 1,000,000 L☉',
    prevalence: '0.00003%',
    lifespan: '1 to 10 Million Years',
    examples: ['Alnitak', 'Theta¹ Orionis C', 'Zeta Puppis'],
    description:
      'O-type stars are the hottest, heaviest, and rarest stars in any galaxy. Because their cores burn nuclear fuel at an extraordinary pace, they shine primarily in ultraviolet wavelengths and sculpt giant ionized cavities inside surrounding gas clouds. Their lives are brief on cosmic timescales, ending violently in core-collapse supernovae within a few million years.',
    coreHex: '#e6f3ff',
    glowHex: '#5ca9ff',
    coronaHex: 'rgba(92, 169, 255, 0.45)'
  },
  {
    code: 'B',
    name: 'Blue-White Giants',
    colorName: 'Ice Blue-White',
    temperature: '10,000 to 30,000 K',
    mass: '2.1 to 16 M☉',
    luminosity: '25 to 30,000 L☉',
    prevalence: '0.12%',
    lifespan: '10 to 100 Million Years',
    examples: ['Rigel', 'Spica', 'Regulus'],
    description:
      'Luminous and short-lived, B-type stars dominate young open star clusters like the Pleiades and trace the bright spiral arms of galaxies. Their spectra show strong neutral helium lines, and their intense blue light scatters off nearby dust grains to create sweeping reflection nebulae. Like O-type stars, the heaviest members of this class end as supernovae.',
    coreHex: '#f2f7ff',
    glowHex: '#8ec2ff',
    coronaHex: 'rgba(142, 194, 255, 0.42)'
  },
  {
    code: 'A',
    name: 'White Main-Sequence Stars',
    colorName: 'Astral White',
    temperature: '7,500 to 10,000 K',
    mass: '1.4 to 2.1 M☉',
    luminosity: '5 to 25 L☉',
    prevalence: '0.61%',
    lifespan: '400 Million to 2 Billion Years',
    examples: ['Sirius A', 'Vega', 'Altair'],
    description:
      'A-type stars include many of the brightest stars visible to the unaided eye from Earth. They display prominent hydrogen Balmer absorption lines in their spectra and frequently spin at extreme speeds, flattening visibly at their poles. Several nearby A-type stars, including Vega and Fomalhaut, are surrounded by wide rings of icy planetesimals and warm dust.',
    coreHex: '#ffffff',
    glowHex: '#cfe4ff',
    coronaHex: 'rgba(207, 228, 255, 0.38)'
  },
  {
    code: 'F',
    name: 'Yellow-White Stars',
    colorName: 'Champagne Ivory',
    temperature: '6,000 to 7,500 K',
    mass: '1.04 to 1.4 M☉',
    luminosity: '1.5 to 5 L☉',
    prevalence: '3.0%',
    lifespan: '2 to 6 Billion Years',
    examples: ['Procyon A', 'Canopus', 'Polaris'],
    description:
      'Slightly hotter and more massive than the Sun, F-type stars mark a structural shift where outer convective envelopes grow shallower and rotation stays brisk. They emit significant ultraviolet light alongside warm visible radiation, giving them a crisp ivory hue. Evolved giants in this temperature band include famous Cepheid variables like Polaris.',
    coreHex: '#fffcf0',
    glowHex: '#fae8b4',
    coronaHex: 'rgba(250, 232, 180, 0.38)'
  },
  {
    code: 'G',
    name: 'Yellow Dwarfs (Solar Type)',
    colorName: 'Solar Gold',
    temperature: '5,200 to 6,000 K',
    mass: '0.8 to 1.04 M☉',
    luminosity: '0.6 to 1.5 L☉',
    prevalence: '7.6%',
    lifespan: '~10 Billion Years',
    examples: ['The Sun (Sol)', 'Alpha Centauri A', 'Tau Ceti'],
    description:
      'G-type main-sequence stars fuse hydrogen steadily via the proton-proton chain, providing stable warmth over roughly ten billion years. Their spectra feature pronounced ionized calcium and neutral metal lines, while deep convective outer layers generate steady magnetic cycles and sunspots. Our own Sun sits comfortably near the middle of this class.',
    coreHex: '#fff7d6',
    glowHex: '#f5be4f',
    coronaHex: 'rgba(245, 190, 79, 0.42)'
  },
  {
    code: 'K',
    name: 'Orange Dwarfs',
    colorName: 'Amber Bronze',
    temperature: '3,700 to 5,200 K',
    mass: '0.45 to 0.8 M☉',
    luminosity: '0.08 to 0.6 L☉',
    prevalence: '12.1%',
    lifespan: '15 to 45 Billion Years',
    examples: ['Epsilon Eridani', 'Arcturus (Giant)', 'Aldebaran (Giant)'],
    description:
      'K-type dwarfs burn their hydrogen reserves much more slowly than solar-type stars, remaining stable on the main sequence for up to 45 billion years, far longer than the current age of the universe. Because they emit gentler ultraviolet radiation than red dwarfs while offering exceptionally long-lived habitable zones, astrobiologists consider K dwarfs prime hosts for habitable exoplanets.',
    coreHex: '#ffe3b8',
    glowHex: '#eb8934',
    coronaHex: 'rgba(235, 137, 52, 0.42)'
  },
  {
    code: 'M',
    name: 'Red Dwarfs and Red Giants',
    colorName: 'Crimson Ember',
    temperature: '2,400 to 3,700 K',
    mass: '0.08 to 0.45 M☉',
    luminosity: '< 0.08 L☉ (Dwarf)',
    prevalence: '76.5%',
    lifespan: 'Trillions of Years',
    examples: ['Proxima Centauri', 'TRAPPIST-1', 'Betelgeuse (Supergiant)'],
    description:
      'Three out of every four stars in the Milky Way are cool, low-mass M-type red dwarfs, though none are bright enough to see without a telescope. Because convection circulates fuel throughout their entire interior, red dwarfs burn almost every drop of hydrogen over trillions of years. This spectral class also includes swollen red supergiants like Betelgeuse, whose outer envelopes have cooled while expanding to planetary scales.',
    coreHex: '#ffd1bd',
    glowHex: '#e04f33',
    coronaHex: 'rgba(224, 79, 51, 0.44)'
  }
];

export const LIFE_STAGES: LifeStage[] = [
  {
    roman: 'I',
    title: 'Stellar Nebula',
    timescale: '1 to 10 Million Years',
    subtitle: 'Cradles of Cold Molecular Gas and Dust',
    description:
      'Every star begins inside a vast, frigid molecular cloud made mostly of hydrogen and helium laced with heavier cosmic dust from earlier generations of stars. These clouds can drift quietly for millions of years until an external shockwave from a nearby supernova or passing spiral arm compresses dense pockets of gas, triggering gravitational collapse.',
    image: '/images/carina.jpg',
    credit: 'NASA, ESA, CSA, STScI · Webb Cosmic Cliffs',
    metricLabel: 'Cloud Density',
    metricValue: '10² to 10⁶ molecules/cm³'
  },
  {
    roman: 'II',
    title: 'Protostar and Ignition',
    timescale: '100,000 to 1 Million Years',
    subtitle: 'Gravitational Collapse and Accretion',
    description:
      'As a fragment of the nebula falls inward under its own gravity, conservation of angular momentum flattens surrounding gas into a spinning protoplanetary disk while fierce jets erupt from the poles. Friction and compression drive core temperatures steadily upward until the center crosses 10 million Kelvin, igniting sustained hydrogen fusion and halting further collapse.',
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
      'A star spends around 90 percent of its active life on the main sequence, steadily converting core hydrogen into helium. Throughout this era, outward thermal and radiation pressure balances the inward crush of gravity with remarkable precision. How long this calm phase lasts depends entirely on mass: massive blue stars race through it in millions of years, while small red dwarfs endure for trillions.',
    image: '/images/sun.jpg',
    credit: 'NASA Solar Dynamics Observatory · AIA 171',
    metricLabel: 'Solar Output',
    metricValue: '3.83 × 10²⁶ Watts'
  },
  {
    roman: 'IV',
    title: 'Giant and Supernova',
    timescale: 'Seconds of Core Collapse',
    subtitle: 'Forging the Heavy Elements',
    description:
      'Once core hydrogen runs out, the core contracts while outer shells ignite and swell the star into a luminous red giant or supergiant. In stars above roughly eight solar masses, fusion continues step by step into carbon, oxygen, silicon, and finally an inert iron core. When iron can no longer yield energy, the core collapses in fractions of a second and rebounds in a catastrophic supernova that seeds space with heavy elements.',
    image: '/images/crab.jpg',
    credit: 'NASA, ESA · Hubble Crab Nebula',
    metricLabel: 'Ejecta Velocity',
    metricValue: 'Up to 30,000 km/s'
  },
  {
    roman: 'V',
    title: 'Stellar Remnant',
    timescale: 'Eternity of Cooling and Orbit',
    subtitle: 'White Dwarfs, Neutron Stars, and Black Holes',
    description:
      'What survives depends on the progenitor star’s mass. Sun-like stars gently shed their outer envelopes as glowing planetary nebulae, leaving behind Earth-sized white dwarfs that cool over billions of years. Massive stars leave behind city-sized spinning neutron stars or collapse completely into black holes, while the enriched gas expelled into space becomes raw material for future stars and planets.',
    image: '/images/southern-ring.jpg',
    credit: 'NASA, ESA, CSA, STScI · Webb Southern Ring',
    metricLabel: 'Core Density',
    metricValue: '10⁶ to 10¹⁴ g/cm³'
  }
];

export const NOTABLE_STARS: NotableStar[] = [
  {
    name: 'Sirius A',
    constellation: 'Canis Major',
    spectral: 'A1V · White',
    distance: '8.6 ly',
    type: 'Brightest Night Star',
    note: 'Shines roughly 25 times brighter than the Sun at an apparent magnitude of -1.46, making it the brightest star in Earth’s night sky. It orbits closely with Sirius B, a dense white dwarf about the size of Earth.',
    accent: '#cfe4ff'
  },
  {
    name: 'Betelgeuse',
    constellation: 'Orion',
    spectral: 'M1-2 · Red Supergiant',
    distance: '~548 ly',
    type: 'Imminent Supernova Candidate',
    note: 'A semi-regular variable red supergiant whose outer envelope spans hundreds of times the diameter of the Sun. Astronomers expect it to explode as a core-collapse supernova within the next 100,000 years.',
    accent: '#ef6b4a'
  },
  {
    name: 'Rigel',
    constellation: 'Orion',
    spectral: 'B8Ia · Blue Supergiant',
    distance: '863 ly',
    type: 'Luminous Beacon',
    note: 'Radiates around 120,000 times more energy than the Sun despite being only about 8 million years old. Its fierce blue light illuminates the nearby Witch Head reflection nebula.',
    accent: '#7cb8ff'
  },
  {
    name: 'Vega',
    constellation: 'Lyra',
    spectral: 'A0Va · Astral White',
    distance: '25.0 ly',
    type: 'Photometric Zero Reference',
    note: 'Spins once every 12.5 hours, fast enough that centrifugal force bulges its equator outward by nearly 19 percent. Historically, astronomers calibrated the zero-point magnitude scale around Vega’s brightness.',
    accent: '#e2eeff'
  },
  {
    name: 'Polaris',
    constellation: 'Ursa Minor',
    spectral: 'F7Ib · Yellow Supergiant',
    distance: '433 ly',
    type: 'Northern Pole Star',
    note: 'Positioned less than one degree from Earth’s north celestial pole, Polaris has guided navigators for centuries. It is actually a triple star system dominated by a pulsating Cepheid variable supergiant.',
    accent: '#f7e4a3'
  },
  {
    name: 'Proxima Centauri',
    constellation: 'Centaurus',
    spectral: 'M5.5Ve · Red Dwarf',
    distance: '4.24 ly',
    type: 'Nearest Neighboring Star',
    note: 'Though only 12 percent as massive as the Sun and invisible to the naked eye, Proxima Centauri is the closest known star outside our solar system. It hosts Proxima b, a rocky exoplanet orbiting inside its temperate zone.',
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
      'Captured by Webb’s NIRCam instrument, infrared wavelengths pierce towering walls of gas and dust along the edge of NGC 3324. The crisp ridges, standing nearly seven light-years tall, reveal hundreds of newly formed stars previously hidden from optical telescopes.'
  },
  {
    id: 'cluster',
    title: 'Westerlund 2 Star Cluster',
    category: 'Young Cluster',
    telescope: 'Hubble Space Telescope',
    distance: '20,000 Light-Years',
    image: '/images/cluster.jpg',
    description:
      'A dense stellar nursery containing roughly 3,000 young stars that ignited only two million years ago. Intense ultraviolet radiation and stellar winds from the hottest stars carve valleys and dense gas pillars through the surrounding Gum 29 nebula.'
  },
  {
    id: 'crab',
    title: 'The Crab Nebula',
    category: 'Supernova Remnant',
    telescope: 'Hubble Space Telescope',
    distance: '6,500 Light-Years',
    image: '/images/crab.jpg',
    description:
      'The expanding tangled filaments of a massive star whose supernova explosion was witnessed and recorded by astronomers in 1054 AD. At its core spins the Crab Pulsar, a rapidly rotating neutron star sweeping beams of radiation across the surrounding gas thirty times every second.'
  },
  {
    id: 'southern-ring',
    title: 'Southern Ring Nebula',
    category: 'Planetary Nebula',
    telescope: 'James Webb Space Telescope',
    distance: '2,500 Light-Years',
    image: '/images/southern-ring.jpg',
    description:
      'Successive shells of gas and dust expelled over thousands of years by an aging Sun-like star nearing the end of its life. Two tightly orbiting companion stars at the center stir the expanding cloud into asymmetric, scalloped rings.'
  },
  {
    id: 'pillars',
    title: 'W5 Star-Forming Clouds',
    category: 'Protostellar Pillars',
    telescope: 'Spitzer Space Telescope',
    distance: '6,500 Light-Years',
    image: '/images/pillars.jpg',
    description:
      'Spitzer’s infrared detectors look through opaque dust clouds in the constellation Cassiopeia to reveal generations of young protostars. Fierce winds from central massive stars compress surrounding gas pillars, triggering fresh waves of star birth.'
  },
  {
    id: 'sun',
    title: 'Active Solar Corona',
    category: 'G-Type Main Sequence',
    telescope: 'Solar Dynamics Observatory',
    distance: '149.6 Million km',
    image: '/images/sun.jpg',
    description:
      'An extreme-ultraviolet portrait taken at 171 Angstroms by NASA’s Solar Dynamics Observatory, highlighting plasma heated to roughly 600,000 Kelvin. Sweeping magnetic field lines arch above active sunspot regions, channeling glowing solar material along coronal loops.'
  },
  {
    id: 'pleiades',
    title: 'The Pleiades (Seven Sisters)',
    category: 'Young Cluster',
    telescope: 'Spitzer Space Telescope',
    distance: '444 Light-Years',
    image: '/images/pleiades.jpg',
    description:
      'Infrared imaging of Messier 45 reveals delicate filaments of interstellar dust sweeping past the hot, young blue stars of the Pleiades open cluster. Formed roughly 100 million years ago, these sibling stars travel together through space while lighting up passing dust clouds.'
  },
  {
    id: 'prominence',
    title: 'Twisting Solar Prominence',
    category: 'G-Type Main Sequence',
    telescope: 'Solar Dynamics Observatory',
    distance: '149.6 Million km',
    image: '/images/prominence.jpg',
    description:
      'Observed in the 304-Angstrom extreme-ultraviolet channel at roughly 50,000 Kelvin, this solar prominence shows dense chromospheric plasma suspended above the Sun’s limb by tangled magnetic loops. Such arches can remain stable for days before snapping outward into space.'
  }
];
