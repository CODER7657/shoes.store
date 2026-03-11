export const PRODUCT = {
  name: 'Air Jordan 1 Retro High OG',
  subtitle: 'Chicago',
  tagline: 'Lost & Found',
  price: '$180',
  releaseDate: 'Oct 2025',
  colorway: 'Varsity Red / Black / Sail',
  sku: 'DZ5485-612',
  description:
    'The Air Jordan 1 Retro High OG "Chicago" pays homage to the 1985 original with premium materials and museum-quality craftsmanship. Featuring aged-look details and a vintage-inspired presentation.',
  heroImage: '/images/hero-sneaker.png',
  materialImage: '/images/material-details.png',
};

export const FEATURES = [
  {
    id: 'leather',
    title: 'Premium Leather',
    subtitle: 'Full-Grain Upper',
    description:
      'Buttery smooth full-grain leather with natural tumbling — each panel hand-selected for consistency and character.',
    material: 'nubuck',
    span: 'md:col-span-2 md:row-span-2',
    image: '/images/bento_leather.png',
  },
  {
    id: 'cushion',
    title: 'Air Sole Unit',
    subtitle: 'Encapsulated Air',
    description:
      'Visible Air-Sole unit provides lightweight cushioning with translucent structural ribbing.',
    material: 'air',
    span: 'md:col-span-1 md:row-span-1',
    image: '/images/bento_cushion.png',
  },
  {
    id: 'outsole',
    title: 'Rubber Outsole',
    subtitle: 'Pivot-Point Traction',
    description:
      'Durable rubber outsole with concentric circle pattern for multi-surface grip.',
    material: 'rubber',
    span: 'md:col-span-1 md:row-span-1',
    image: '/images/bento_outsole.png',
  },
  {
    id: 'collar',
    title: 'Padded Collar',
    subtitle: 'Ankle Support',
    description:
      'Foam-padded collar and tongue for superior ankle lockdown and all-day comfort.',
    material: 'patent',
    span: 'md:col-span-1 md:row-span-2',
    image: '/images/bento_collar.png',
  },
  {
    id: 'wings',
    title: 'Wings Logo',
    subtitle: 'Embossed Detail',
    description:
      'The iconic Wings logo is precision embossed into the collar flap, symbolizing the heights of flight.',
    material: 'logo',
    span: 'md:col-span-1 md:row-span-1',
    image: '/images/bento_wings.png',
  },
  {
    id: 'stitching',
    title: 'Classic Stitching',
    subtitle: 'Heritage Detail',
    description:
      'Contrast stitching throughout the upper pays homage to the original 1985 construction standards.',
    material: 'stitch',
    span: 'md:col-span-1 md:row-span-1',
    image: '/images/bento_stitching.png',
  },
];

export const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Craft', href: '#craft' },
  { label: 'Details', href: '#details' },
  { label: 'Release', href: '#release' },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    name: 'Air Jordan 1 High "Bred"',
    price: '$170',
    colorway: 'Black / Varsity Red',
    tag: 'ICONIC',
    image: '/images/aj1_bred.png',
  },
  {
    id: 2,
    name: 'Air Jordan 1 High "Royal"',
    price: '$170',
    colorway: 'Black / Royal Blue',
    tag: 'CLASSIC',
    image: '/images/aj1_royal.png',
  },
  {
    id: 3,
    name: 'Air Jordan 1 High "Shadow"',
    price: '$170',
    colorway: 'Black / Medium Grey',
    tag: 'STEALTH',
    image: '/images/aj1_shadow.png',
  },
  {
    id: 4,
    name: 'Air Jordan 1 High "Pine Green"',
    price: '$170',
    colorway: 'Pine Green / Sail / Black',
    tag: 'RARE',
    image: '/images/aj1_pine_green.png',
  },
  {
    id: 5,
    name: 'Air Jordan 1 High "Mocha"',
    price: '$170',
    colorway: 'Dark Mocha / Sail',
    tag: 'GRAIL',
    // Fallback if no specific image yet
    image: '/images/aj1_shadow.png',
  },
];

export const SLIDES_ITEMS = [
  { id: 101, name: 'Vault Slide "Obsidian"', price: '$85', colorway: 'Triple Black', tag: 'CORE', image: '/images/slide_obsidian.png' },
  { id: 102, name: 'Vault Slide "Bone"', price: '$85', colorway: 'Off-White / Bone', tag: 'CORE', image: '/images/slide_bone.png' },
  { id: 103, name: 'Vault Slide "Earth"', price: '$85', colorway: 'Olive Earth', tag: 'SEASONAL', image: '/images/slide_earth.png' },
];

export const ACCESSORY_ITEMS = [
  { id: 201, name: 'Tactical Daypack', price: '$220', colorway: 'Black Ballistic', tag: 'ESSENTIAL', image: '/images/acc_backpack.png', desc: 'Waterproof nylon construction with matte black hardware.' },
  { id: 202, name: 'Weekend Duffel', price: '$350', colorway: 'Tumbled Leather', tag: 'PREMIUM', image: '/images/acc_duffel.png', desc: 'Buttery black tumbled leather perfect for short getaways.' },
];
