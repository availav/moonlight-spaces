export const IMAGES = {
  logo: '/images/logo.png',
  hero: '/images/hero-living-room.jpg',
  chair: '/images/product-chair.jpg',
  sofa: '/images/product-sofa.jpg',
  cabinet: '/images/product-cabinetry.jpg',
  workshop: '/images/workshop-craft.jpg'
};

export const CATEGORIES = [
  'All',
  'In Stock',
  'Chairs',
  'Sofas',
  'Beds + Headboards',
  'Cabinetry',
  'Ottomans + Stools'
];

export const PRODUCTS = [
  {
    id: 'ellery-gold',
    name: 'Ellery Gold',
    category: 'Chairs',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'W 74 × D 78 × H 76 cm',
    tradePrice: '£2,450 + VAT',
    materials: 'Brushed Brass Frame, Oatmeal Bouclé',
    image: IMAGES.chair,
    finishes: ['Oatmeal Bouclé / Antique Brass', 'Warm Walnut / Natural Linen', 'Smoked Oak / Bronze'],
    description: 'Sculptural occasional armchair pairing a hand-finished frame with tailored upholstery, available in stock or bespoke to specification.'
  },
  {
    id: 'marric',
    name: 'Marric',
    category: 'Chairs',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'W 68 × D 72 × H 79 cm',
    tradePrice: '£2,180 + VAT',
    materials: 'American Walnut, Belgian Linen',
    image: IMAGES.chair,
    finishes: ['American Walnut / Belgian Linen', 'Ebonised Ash / Velvet', 'Natural Oak / Wool'],
    description: 'Refined curved-back dining and lounge silhouette crafted with traditional mortise-and-tenon joinery.'
  },
  {
    id: 'leone-dining',
    name: 'Leone Dining Chair',
    category: 'Chairs',
    inStock: false,
    leadTime: '6–8 Weeks Bespoke',
    dimensions: 'W 54 × D 58 × H 84 cm',
    tradePrice: '£1,390 + VAT',
    materials: 'Solid European Oak, Saddle Leather',
    image: IMAGES.chair,
    finishes: ['European Oak / Natural Linen', 'Dark Walnut / Espresso Leather', 'Limed Oak / Bouclé'],
    description: 'Tapered dining chair engineered for long-form hospitality and private dining rooms, offering tailored lumbar support.'
  },
  {
    id: 'rutherford',
    name: 'Rutherford',
    category: 'Chairs',
    inStock: false,
    leadTime: '6–8 Weeks Bespoke',
    dimensions: 'W 82 × D 86 × H 78 cm',
    tradePrice: '£2,890 + VAT',
    materials: 'Kiln-Dried Beech Frame, Silk Mohair',
    image: IMAGES.chair,
    finishes: ['Warm Walnut / Mohair', 'Ebonised Beech / Olive Velvet', 'Natural Ash / Chalk Linen'],
    description: 'Deep-seated club chair built on coil-sprung webbing for enduring comfort across private residences and members’ clubs.'
  },
  {
    id: 'bristol-3',
    name: 'Bristol 3.0',
    category: 'Sofas',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'W 240 × D 98 × H 76 cm',
    tradePrice: '£5,900 + VAT',
    materials: 'Brushed Brass Plinth, Olive Velvet',
    image: IMAGES.sofa,
    finishes: ['Olive Velvet / Brushed Brass', 'Warm Ivory Bouclé / Walnut', 'Charcoal Wool / Patinated Bronze'],
    description: 'Generously proportioned three-seat sofa anchored by a recessed brushed brass plinth and feather-wrapped cushions.'
  },
  {
    id: 'claridges',
    name: 'Claridges',
    category: 'Sofas',
    inStock: false,
    leadTime: '8–10 Weeks Bespoke',
    dimensions: 'W 260 × D 102 × H 78 cm',
    tradePrice: '£6,850 + VAT',
    materials: 'Hand-Tied Coil Springs, Mohair Velvet',
    image: IMAGES.sofa,
    finishes: ['Taupe Mohair / Dark Oak', 'Ivory Linen / Walnut', 'Forest Velvet / Antique Brass'],
    description: 'Classic townhouse silhouette with sweeping scrolled arms, custom-proportioned to any residential or hotel drawing room.'
  },
  {
    id: 'dorchester',
    name: 'Dorchester',
    category: 'Sofas',
    inStock: false,
    leadTime: '8–10 Weeks Bespoke',
    dimensions: 'W 220 × D 95 × H 75 cm',
    tradePrice: '£5,400 + VAT',
    materials: 'Solid Walnut Base, Belgian Linen',
    image: IMAGES.sofa,
    finishes: ['Stone Linen / Walnut', 'Warm Camel Velvet / Brass', 'Oatmeal Bouclé / Smoked Oak'],
    description: 'Architectural straight-line sofa with crisp tailored piping and recessed timber rail, ideal for contemporary suites.'
  },
  {
    id: 'holmes-2',
    name: 'Holmes 2',
    category: 'Beds + Headboards',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'UK King · W 192 × D 218 × H 132 cm',
    tradePrice: '£4,200 + VAT',
    materials: 'Upholstered Panel Headboard, Walnut Trim',
    image: IMAGES.hero,
    finishes: ['Oatmeal Linen / Walnut', 'Warm Grey Wool / Ebonised Oak', 'Sand Bouclé / Brass Inlay'],
    description: 'Tailored architectural headboard and upholstered divan surround with precision-matched fabric seams.'
  },
  {
    id: 'blackfriars',
    name: 'Blackfriars',
    category: 'Beds + Headboards',
    inStock: false,
    leadTime: '8 Weeks Bespoke',
    dimensions: 'Super King · W 210 × D 220 × H 140 cm',
    tradePrice: '£4,950 + VAT',
    materials: 'Fluted Upholstery, Bronze Reveal',
    image: IMAGES.hero,
    finishes: ['Warm Taupe Velvet / Bronze', 'Chalk Linen / Smoked Walnut', 'Slate Wool / Brushed Brass'],
    description: 'Vertical fluted headboard framed in solid hardwood and recessed metalwork, crafted for boutique hotel suites.'
  },
  {
    id: 'eliah-3',
    name: 'Eliah 3 – Birds Eye Perdiz Bege',
    category: 'Cabinetry',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'W 120 × D 48 × H 145 cm',
    tradePrice: '£6,400 + VAT',
    materials: 'Birds Eye Perdiz Bege Veneer (90% Gloss), Travertine',
    image: IMAGES.cabinet,
    finishes: ['Birds Eye Perdiz Bege 90% / Brass', 'Eucalipto Frize 20% / Bronze', 'Smoked Walnut / Nero Marquina'],
    description: 'Statement inlaid drinks cabinet finished in high-sheen Birds Eye Perdiz Bege veneer with internal warm LED illumination.'
  },
  {
    id: 'eliah-2',
    name: 'Eliah 2 – Eucalipto Frize',
    category: 'Cabinetry',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'W 115 × D 46 × H 140 cm',
    tradePrice: '£6,150 + VAT',
    materials: 'Eucalipto Frize Veneer (20% Satin), Brushed Brass',
    image: IMAGES.cabinet,
    finishes: ['Eucalipto Frize 20% / Brass', 'American Walnut / Travertine', 'Fumed Oak / Antique Bronze'],
    description: 'Architectural storage and bar cabinet showcasing book-matched Eucalipto Frize veneer in a low-sheen satin lacquer.'
  },
  {
    id: 'milan-cabinet',
    name: 'Milan',
    category: 'Cabinetry',
    inStock: false,
    leadTime: '8–10 Weeks Bespoke',
    dimensions: 'W 180 × D 50 × H 82 cm',
    tradePrice: '£5,750 + VAT',
    materials: 'Inlaid Walnut, Honed Travertine Top',
    image: IMAGES.cabinet,
    finishes: ['Walnut / Honed Travertine', 'Ebonised Oak / Calacatta Viola', 'Smoked Eucalyptus / Brass'],
    description: 'Low credenza combining hand-mitred timber marquetry with a solid stone top and custom-milled brass pulls.'
  },
  {
    id: 'baglioni-ottoman',
    name: 'Baglioni',
    category: 'Ottomans + Stools',
    inStock: false,
    leadTime: '5–6 Weeks Bespoke',
    dimensions: 'W 110 × D 70 × H 42 cm',
    tradePrice: '£1,680 + VAT',
    materials: 'Deep Buttoned Velvet, Turned Hardwood Legs',
    image: IMAGES.sofa,
    finishes: ['Olive Velvet / Walnut', 'Ivory Bouclé / Brass Castors', 'Cognac Leather / Smoked Oak'],
    description: 'Versatile centrepiece ottoman crafted for drawing rooms and dressing suites, with optional brass castor detailing.'
  },
  {
    id: 'argyle-stool',
    name: 'Argyle Stool',
    category: 'Ottomans + Stools',
    inStock: false,
    leadTime: '5–6 Weeks Bespoke',
    dimensions: 'W 45 × D 45 × H 48 cm',
    tradePrice: '£980 + VAT',
    materials: 'Brushed Brass Base, Tailored Linen',
    image: IMAGES.chair,
    finishes: ['Oatmeal Linen / Brushed Brass', 'Charcoal Wool / Bronze', 'Rust Velvet / Walnut'],
    description: 'Compact architectural stool with hand-welted seams and precision metal plinth, suited to vanities and lounge groupings.'
  }
];

export const PROJECTS = [
  {
    id: 'kensington-townhouse',
    title: 'Kensington Townhouse',
    type: 'Residential',
    location: 'Kensington, London',
    scope: 'Bespoke curved bouclé seating, library cabinetry & dining chairs',
    image: IMAGES.hero,
    summary: 'Complete living, dining, and library joinery package tailored to a Grade II-listed Kensington residence, balancing heritage mouldings with contemporary upholstery.'
  },
  {
    id: 'culford-gardens',
    title: 'Culford Gardens',
    type: 'Residential',
    location: 'Chelsea, London',
    scope: 'Inlaid walnut drinks cabinetry, velvet sofas & master suite headboard',
    image: IMAGES.cabinet,
    summary: 'Custom cabinetry and deep-buttoned seating manufactured to strict site tolerances for a private Chelsea townhouse.'
  },
  {
    id: 'willoughby',
    title: 'Willoughby',
    type: 'Hospitality',
    location: 'Mayfair, London',
    scope: 'Contract banquettes, club armchairs & brass-inlaid bar tables',
    image: IMAGES.sofa,
    summary: 'High-durability contract upholstery and patinated metalwork engineered for heavy daily service without compromising residential warmth.'
  },
  {
    id: 'ninety-one',
    title: 'Ninety One',
    type: 'Hospitality',
    location: 'Central London',
    scope: 'Executive lounge seating, acoustic wall panelling & credenzas',
    image: IMAGES.chair,
    summary: 'Bespoke reception and private client lounge furnishings combining European walnut veneers with acoustic-grade wool textiles.'
  },
  {
    id: 'can-roca',
    title: 'Can Roca',
    type: 'Residential',
    location: 'International Commission',
    scope: 'Full villa upholstery, stone-topped consoles & bedroom suites',
    image: IMAGES.hero,
    summary: 'Exported bespoke collection crafted in our workshop and crated for international installation, featuring sun-resilient Belgian linens and travertine.'
  },
  {
    id: 'chartfield-house',
    title: 'Chartfield House',
    type: 'Residential',
    location: 'Putney, London',
    scope: 'Bespoke drawing room seating & custom study joinery',
    image: IMAGES.cabinet,
    summary: 'Warm timber cabinetry and hand-sprung armchairs uniting traditional upholstery techniques with clean architectural lines.'
  }
];

export const DISCIPLINES = [
  {
    id: 'carpentry',
    number: '01',
    title: 'Carpentry',
    lead: 'Hardwood frames & speciality inlaid veneers',
    body: 'Whether creating a sofa frame or a complex drinks cabinet in a speciality inlaid veneer, our team of highly experienced carpenters and cabinet makers are integral to every commission. Working with kiln-dried hardwoods and book-matched veneers, all pieces are prepared to meet exact custom specifications.'
  },
  {
    id: 'upholstery',
    number: '02',
    title: 'Upholstery',
    lead: 'Traditional methods & acute tailoring precision',
    body: 'Our in-house skilled upholsterers and expert tailors combine traditional skills and methods from around the world, whilst constantly innovating to complete each item with acute precision and attention to detail.'
  },
  {
    id: 'sewing',
    number: '03',
    title: 'Sewing + Cutting',
    lead: 'Meticulous pattern matching & hand-cut textiles',
    body: 'The painstaking process of fabric cutting is key to creating the luxurious finished look of each upholstered piece. Our team of pattern cutters meticulously pattern-match intricate weaves, velvets, and leathers across seams and curves.'
  },
  {
    id: 'bodywork',
    number: '04',
    title: 'Bodywork',
    lead: 'Tailored spring systems & enduring suspension',
    body: 'This foundational stage ensures the highest standard of suspension, comfort, and decade-long longevity. We specify a variety of coil springs and webbing systems, adapting every bespoke chair or sofa to achieve the exact sit and support required.'
  },
  {
    id: 'metalwork',
    number: '05',
    title: 'Metalwork',
    lead: 'In-house fabrication & specialist patinas',
    body: 'Using a blend of traditional metalcraft and modern precision fabrication, our in-house specialists produce brushed brass plinths, bronze reveals, and custom architectural hardware with limitless bespoke possibility.'
  },
  {
    id: 'finishing',
    number: '06',
    title: 'Finishing',
    lead: 'Hand-sanded timber & custom lacquer depth',
    body: 'During our finishing phase, raw timber frames and veneered carcasses are prepped by hand. Our finishers sand, stain, treat, and lacquer each piece—from 20% natural satin to 90% mirror gloss—to achieve the exact sheen specified.'
  }
];

export const MATERIALS = {
  timber: {
    title: 'Hardwoods & Speciality Veneers',
    subtitle: 'Sustainably sourced European and American timbers, book-matched in-house.',
    swatches: [
      { name: 'Birds Eye Perdiz Bege (90% Gloss)', code: 'V-01', color: '#8C6B4A' },
      { name: 'Eucalipto Frize (20% Satin)', code: 'V-02', color: '#5E4A3A' },
      { name: 'American Black Walnut', code: 'T-04', color: '#463226' },
      { name: 'Smoked European Oak', code: 'T-07', color: '#7A6855' }
    ]
  },
  metal: {
    title: 'Specialist Metalwork & Patinas',
    subtitle: 'Hand-brushed, aged, and lacquered architectural metals fabricated in-house.',
    swatches: [
      { name: 'Satin Brushed Brass', code: 'M-01', color: '#B5945B' },
      { name: 'Aged Antique Bronze', code: 'M-02', color: '#4D4135' },
      { name: 'Burnished Pewter', code: 'M-03', color: '#8A8985' },
      { name: 'Blackened Steel', code: 'M-04', color: '#262523' }
    ]
  },
  stone: {
    title: 'Natural Stone & Marble',
    subtitle: 'Honed and leathered slabs selected for tabletops, plinths, and cabinet tops.',
    swatches: [
      { name: 'Honed Roman Travertine', code: 'S-01', color: '#D6CBB8' },
      { name: 'Calacatta Viola', code: 'S-02', color: '#EAE3DA' },
      { name: 'Nero Marquina', code: 'S-03', color: '#242322' },
      { name: 'Verde Alpi', code: 'S-04', color: '#2F4237' }
    ]
  },
  textiles: {
    title: 'Fine Upholstery Textiles & Leathers',
    subtitle: 'COM/COL friendly or curated from leading European mills.',
    swatches: [
      { name: 'Oatmeal Heavy Bouclé', code: 'U-01', color: '#E4DED3' },
      { name: 'Olive Silk Mohair Velvet', code: 'U-02', color: '#5D5A43' },
      { name: 'Natural Belgian Linen', code: 'U-03', color: '#C9BFA9' },
      { name: 'Full-Grain Saddle Leather', code: 'U-04', color: '#6E4730' }
    ]
  }
};
