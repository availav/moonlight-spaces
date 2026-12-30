export const IMAGES = {
  logo: '/images/logo.png',
  hero: '/images/hero-living-room.jpeg',
  chair: '/images/product-chair.jpg',
  chair1: '/images/chair1.jpeg',
  chair2: '/images/chair2.jpeg',
  sofa1: '/images/sofa1.jpeg',
  sofa2: '/images/sofa2.jpeg',
  sofa3: '/images/sofa5.jpeg',
  sofa4: '/images/sofa4.jpeg',
  sofa5: '/images/sofa.jpeg',
  bed1: '/images/bed1.jpeg',
  bed2: '/images/bed2.jpeg',
  bed3: '/images/bed3.jpeg',
  bed4: '/images/bed4.jpeg',
  cabinet1: '/images/cabin.jpeg',
  cabinet2: '/images/cabin8.jpeg',
  cabinet3: '/images/cabinet.jpeg',
  cabinet4: '/images/cabinet2.jpeg',
  tool1: '/images/bed-sidetable3.jpeg',
  tool2: '/images/bed-side table3.jpeg',
  tool3: '/images/bed-sidetable2.jpeg',
  tool4: '/images/bed-sidetable1.jpeg',
  Founder: '/images/Founder.jpeg',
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
  // Chairs
  {
    id: 'ellery-gold',
    name: 'Royal Teakwood & Boucle Chair',
    category: 'Chairs',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'W 450 × D 585 × H 800 cm',
    tradePrice: '£2,450 + VAT',
    materials: 'Solid Teak Wood (Sagwan) Frame, Warm Oatmeal Boucle Fabric',
    image: IMAGES.chair,
    finishes: ['Oatmeal Bouclé / Antique Brass', 'Warm Walnut / Natural Linen', 'Smoked Oak / Bronze'],
    description: 'Handcrafted from pure Sagwan wood, this chair blends timeless Indian durability with modern curves. Soft oatmeal boucle cushioning makes it effortlessly comfortable for living or dining spaces.'
  },
  {
    id: 'marric',
    name: 'Classic Striped Accent Chair',
    category: 'Chairs',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'W 450 × D 585 × H 750 cm',
    tradePrice: '£2,180 + VAT',
    materials: 'Dark Walnut Wood Legs, Soft Striped Cotton-Linen Fabric',
    image: IMAGES.chair2,
    finishes: ['American Walnut / Belgian Linen', 'Ebonised Ash / Velvet', 'Natural Oak / Wool'],
    description: 'Add quiet charm to any corner with this compact accent chair. Sturdy dark walnut legs support plush, striped cotton-linen upholstery—ideal for reading nooks, bedrooms, or lounges.'
  },
  {
    id: 'leone-dining',
    name: 'Modern Brass-Tip Dining Chair',
    category: 'Chairs',
    inStock: false,
    leadTime: '6–8 Weeks Bespoke',
    dimensions: 'W 500 × D 550 × H 900 cm',
    tradePrice: '£1,390 + VAT',
    materials: 'Solid Walnut Finish, Textured Oatmeal Fabric',
    image: IMAGES.chair1,
    finishes: ['European Oak / Natural Linen', 'Dark Walnut / Espresso Leather', 'Limed Oak / Bouclé'],
    description: 'Designed for refined dining rooms, this chair pairs warm walnut legs and subtle brass tips with textured oatmeal fabric, offering balanced posture support during long family meals.'
  },
  {
    id: 'rutherford',
    name: 'Classic Striped Accent Chair',
    category: 'Chairs',
    inStock: false,
    leadTime: '6–8 Weeks Bespoke',
    dimensions: 'W 500 × D 585 × H 750 cm',
    tradePrice: '£2,890 + VAT',
    materials: 'Dark Walnut Wood Legs, Soft Striped Cotton-Linen Fabric',
    image: IMAGES.chair2,
    finishes: ['Warm Walnut / Mohair', 'Ebonised Beech / Olive Velvet', 'Natural Ash / Chalk Linen'],
    description: 'Add quiet charm to any corner with this compact accent chair. Sturdy dark walnut legs support plush, striped cotton-linen upholstery—ideal for reading nooks, bedrooms, or lounges.'
  },  
  // Sofas
  {
    id: 'bristol-3',
    name: 'Modern Lounge Sofa with Side Tray',
    category: 'Sofas',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'W 2915 ×2650 × D 925 × H 900 cm',
    tradePrice: '£5,900 + VAT',
    materials: 'Solid Wood Built-In Armrest, Textured Charcoal Grey Fabric',
    image: IMAGES.sofa1,
    finishes: ['Olive Velvet / Brushed Brass', 'Warm Ivory Bouclé / Walnut', 'Charcoal Wool / Patinated Bronze'],
    description: 'A smart, contemporary lounger crafted for relaxed evenings. The built-in solid wood armrest doubles as a handy tray, complemented by durable, textured charcoal grey upholstery.'
  },
  {
    id: 'claridges',
    name: 'Heritage Cane & Teak Diwan Sofas',
    category: 'Sofas',
    inStock: false,
    leadTime: '8–10 Weeks Bespoke',
    dimensions: 'W 260 × D 102 × H 78 cm',
    tradePrice: '£6,850 + VAT',
    materials: 'Solid Teak Wood Frame, Rattan Cane Sides, Ivory Cotton Linen',
    image: IMAGES.sofa2,
    finishes: ['Taupe Mohair / Dark Oak', 'Ivory Linen / Walnut', 'Forest Velvet / Antique Brass'],
    description: 'Bringing classic Indian elegance into modern homes, this solid teak wood diwan features airy rattan cane sides and crisp ivory cushions—perfect for sunlit living rooms.'
  },
  {
    id: 'claridges1',
    name: 'Cloud Curved Boucle Sofa Set',
    category: 'Sofas',
    inStock: false,
    leadTime: '8–10 Weeks Bespoke',
    dimensions: 'W 2400 × D 1000 × H 750 cm',
    tradePrice: '£6,850 + VAT',
    materials: 'Organic Rounded Silhouette, Soft Ivory Boucle Fabric',
    image: IMAGES.sofa5,
    finishes: ['Taupe Mohair / Dark Oak', 'Ivory Linen / Walnut', 'Forest Velvet / Antique Brass'],
    description: 'Make a soft architectural statement with this rounded, low-profile sofa set. Wrapped in plush ivory boucle fabric, it creates an inviting, calm centrepiece for family gatherings.'
  },
  {
    id: 'dorchester',
    name: 'Luxe Minimalist Living Room Sofa',
    category: 'Sofas',
    inStock: false,
    leadTime: '8–10 Weeks Bespoke',
    dimensions: 'W 220 × D 95 × H 75 cm',
    tradePrice: '£5,400 + VAT',
    materials: 'Solid Wood Base, Warm Beige Textured Linen Fabric',
    image: IMAGES.sofa3,
    finishes: ['Stone Linen / Walnut', 'Warm Camel Velvet / Brass', 'Oatmeal Bouclé / Smoked Oak'],
    description: 'Built on a sturdy solid wood base, this clean-lined sofa pairs warm beige linen with deep cushions, delivering understated luxury and lasting comfort for everyday living.'
  },
  {
    id: 'dorchester1',
    name: 'Contemporary Checkered Lounge Sofa',
    category: 'Sofas',
    inStock: false,
    leadTime: '8–10 Weeks Bespoke',
    dimensions: 'W 220 × D 95 × H 75 cm',
    tradePrice: '£5,400 + VAT',
    materials: 'Low-Profile Modular Design, Woven Grey & Cream Fabric',
    image: IMAGES.sofa4,
    finishes: ['Stone Linen / Walnut', 'Warm Camel Velvet / Brass', 'Oatmeal Bouclé / Smoked Oak'],
    description: 'Designed for spacious, open-plan rooms, this low-profile modular sofa features woven grey and cream fabric, offering generous seating with a relaxed, modern aesthetic.'
  },
  // beds + headboards
  {
    id: 'holmes-2',
    name: 'Modern Solid Wood Framed Bed',
    category: 'Beds + Headboards',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'UK King · W 1980 × D 1830 × H 525 cm',
    tradePrice: '£4,200 + VAT',
    materials: 'Charcoal Wood Border, Textured Beige Upholstered Panels',
    image: IMAGES.bed1,
    finishes: ['Oatmeal Linen / Walnut', 'Warm Grey Wool / Ebonised Oak', 'Sand Bouclé / Brass Inlay'],
    description: 'A crisp charcoal wood border frames textured beige upholstered panels, creating a balanced, calm sanctuary that blends easily with both modern and classic Indian bedrooms.'
  },
  {
    id: 'blackfriars',
    name: 'Luxury Low-Profile Boucle Bed',
    category: 'Beds + Headboards',
    inStock: false,
    leadTime: '8 Weeks Bespoke',
    dimensions: 'Super King · W 210 × D 220 × H 140 cm',
    tradePrice: '£4,950 + VAT',
    materials: 'Plush Wingback Headboard, Soft Ivory Fabric, Brass Legs',
    image: IMAGES.bed2,
    finishes: ['Warm Taupe Velvet / Bronze', 'Chalk Linen / Smoked Walnut', 'Slate Wool / Brushed Brass'],
    description: 'Crafted for boutique-hotel comfort at home, this low-profile bed features a plush wingback headboard, soft ivory fabric, and sleek brass legs for a refined finish.'
  },
   {
    id: 'blackfriars1',
    name: 'Cloud Cushion Platform Bed',
    category: 'Beds + Headboards',
    inStock: false,
    leadTime: '8 Weeks Bespoke',
    dimensions: 'Super King · W 210 × D 220 × H 140 cm',
    tradePrice: '£4,950 + VAT',
    materials: 'Rounded Oversized Headboard, Warm Ivory Boucle Fabric',
    image: IMAGES.bed3,
    finishes: ['Warm Taupe Velvet / Bronze', 'Chalk Linen / Smoked Walnut', 'Slate Wool / Brushed Brass'],
    description: 'Soft, rounded edges and an oversized cushioned headboard define this platform bed. Upholstered in warm ivory boucle, it brings cosy, minimalist serenity to your master bedroom.'
  },
   {
    id: 'blackfriars2',
    name: 'Minimalist Natural Wood Bed',
    category: 'Beds + Headboards',
    inStock: false,
    leadTime: '8 Weeks Bespoke',
    dimensions: 'Super King · W 210 × D 220 × H 140 cm',
    tradePrice: '£4,950 + VAT',
    materials: 'Light Oak Wood Finish, Padded Cream Linen Headboard',
    image: IMAGES.bed4,
    finishes: ['Warm Taupe Velvet / Bronze', 'Chalk Linen / Smoked Walnut', 'Slate Wool / Brushed Brass'],
    description: 'Highlighting clean lines and light oak warmth, this sturdy bed pairs natural wood grains with a padded cream linen headboard for a bright, airy bedroom look.'
  },
  //cabinetry
  {
    id: 'eliah-3',
    name: 'Classic Walk-In Wardrobe & Vanity',
    category: 'Cabinetry',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'W 3000 × 2000 × D 3000 × H 750 cm',
    tradePrice: '£6,400 + VAT',
    materials: 'Rich Walnut Wood Cabinetry, Warm Marble Countertop',
    image: IMAGES.cabinet1,
    finishes: ['Birds Eye Perdiz Bege 90% / Brass', 'Eucalipto Frize 20% / Bronze', 'Smoked Walnut / Nero Marquina'],
    description: 'Rich walnut woodwork meets a smooth marble countertop in this bespoke wardrobe suite, thoughtfully planned to keep everyday dressing organised, spacious, and effortlessly elegant.'
  },
  {
    id: 'eliah-2',
    name: 'Modern Sage Green Modular Kitchen',
    category: 'Cabinetry',
    inStock: true,
    leadTime: 'Immediate Dispatch',
    dimensions: 'W 2100 × D 2400 × H 140 cm',
    tradePrice: '£6,150 + VAT',
    materials: 'Matte Sage Wood Finish, Warm Marble Backsplash & Brass Accents',
    image: IMAGES.cabinet2,
    finishes: ['Eucalipto Frize 20% / Brass', 'American Walnut / Travertine', 'Fumed Oak / Antique Bronze'],
    description: 'Calm matte sage cabinetry pairs beautifully with a warm marble backsplash and brushed brass accents, bringing practical storage and fresh, contemporary style to your kitchen.'
  },
  {
    id: 'milan-cabinet',
    name: 'Classic Forest Green Sideboard',
    category: 'Cabinetry',
    inStock: false,
    leadTime: '8–10 Weeks Bespoke',
    dimensions: 'W 180 × D 50 × H 850 cm',
    tradePrice: '£5,750 + VAT',
    materials: 'Solid Wood Frame, Ribbed Drawer Fronts & Brushed Brass Handles',
    image: IMAGES.cabinet3,
    finishes: ['Walnut / Honed Travertine', 'Ebonised Oak / Calacatta Viola', 'Smoked Eucalyptus / Brass'],
    description: 'Featuring rich forest green ribbed drawers and brushed brass handles, this solid wood sideboard adds character and generous storage to dining areas, hallways, or living rooms.'
  },
   {
    id: 'milan-cabinet1',
    name: 'Space-Saving Wall-Mounted Study & Dining Unit',
    category: 'Cabinetry',
    inStock: false,
    leadTime: '8–10 Weeks Bespoke',
    dimensions: 'W 1600 × D 400 × H 750 cm',
    tradePrice: '£5,750 + VAT',
    materials: 'Foldable Natural Wood Tabletop, Built-In Wall Storage Shelves',
    image: IMAGES.cabinet4,
    finishes: ['Walnut / Honed Travertine', 'Ebonised Oak / Calacatta Viola', 'Smoked Eucalyptus / Brass'],
    description: 'Built for smart urban homes, this unit hides a sturdy foldable wooden tabletop inside sleek wall shelves—switching smoothly from compact storage to study or dining.'
  },
  // Ottomans + Stools
  {
    id: 'baglioni-ottoman',
    name: 'Minimalist Floating-Shelf Bedside Table',
    category: 'Ottomans + Stools',
    inStock: false,
    leadTime: '5–6 Weeks Bespoke',
    dimensions: 'W 600 × D 500 × H 525 cm',
    tradePrice: '£1,680 + VAT',
    materials: 'Solid Walnut Finish, Open Lower Shelf & Concealed Drawer',
    image: IMAGES.tool1,
    finishes: ['Olive Velvet / Walnut', 'Ivory Bouclé / Brass Castors', 'Cognac Leather / Smoked Oak'],
    description: 'Clean walnut lines meet smart bedside utility. An open lower shelf keeps books within reach, while the concealed top drawer tucks everyday essentials neatly out of sight.'
  },
  {
    id: 'argyle-stool',
    name: 'Fluted Teakwood Bedside Table',
    category: 'Ottomans + Stools',
    inStock: false,
    leadTime: '5–6 Weeks Bespoke',
    dimensions: 'W 550 × D 500 × H 525 cm',
    tradePrice: '£980 + VAT',
    materials: 'Solid Wood Frame, Brass Ring Pulls & Open Storage Shelf',
    image: IMAGES.tool2,
    finishes: ['Oatmeal Linen / Brushed Brass', 'Charcoal Wool / Bronze', 'Rust Velvet / Walnut'],
    description: 'Warm fluted wood detailing and classic brass ring pulls give this bedside table subtle vintage appeal, paired with an open bottom shelf for handy storage.'
  },
  {
    id: 'baglioni-ottoman1',
    name: 'Modern Rattan & Charcoal Side Table',
    category: 'Ottomans + Stools',
    inStock: false,
    leadTime: '5–6 Weeks Bespoke',
    dimensions: 'W 550 × D 500 × H 525 cm',
    tradePrice: '£1,680 + VAT',
    materials: 'Solid Black Wood Frame, Woven Cane Drawer & Lower Shelf',
    image: IMAGES.tool3,
    finishes: ['Olive Velvet / Walnut', 'Ivory Bouclé / Brass Castors', 'Cognac Leather / Smoked Oak'],
    description: 'A striking mix of solid black wood and woven cane front drawers brings rich texture to your bedside, balanced by an open lower shelf for essentials.'
  },
  {
    id: 'argyle-stool2',
    name: 'Sleek Matte Black Bedside Cabinet',
    category: 'Ottomans + Stools',
    inStock: false,
    leadTime: '5–6 Weeks Bespoke',
    dimensions: 'W 600 × D 500 × H 525 cm',
    tradePrice: '£980 + VAT',
    materials: 'Minimalist Solid Wood Design, Dual Storage Drawers',
    image: IMAGES.tool4,
    finishes: ['Oatmeal Linen / Brushed Brass', 'Charcoal Wool / Bronze', 'Rust Velvet / Walnut'],
    description: 'Minimalist and grounded, this solid wood cabinet in a matte black finish offers two smooth storage drawers—perfect for keeping your bedside uncluttered and stylish.'
  }
];

export const PROJECTS = [
  {
    id: 'kensington-townhouse',
    title: 'Sukhdev Vihar, Delhi',
    type: 'Residential',
    location: 'Delhi',
    scope: 'Bespoke curved bouclé seating, library cabinetry & dining chairs',
    image: IMAGES.hero,
    summary: 'Complete living, dining, and library joinery package tailored to a Grade II-listed Indian residence, balancing heritage mouldings with contemporary upholstery.'
  },
  {
    id: 'culford-gardens',
    title: 'Rajouri Garden Residence',
    type: 'Residential',
    location: 'Delhi',
    scope: 'Forest green wooden console, ribbed drawers & brushed brass handles',
    image: IMAGES.cabinet3,
    summary: 'Custom forest green sideboard with ribbed detailing and brass hardware, crafted for a modern Delhi home.'
  },
  {
    id: 'willoughby',
    title: 'Heritage Diwan Lounge',
    type: 'Hospitality',
    location: 'Faridabad',
    scope: 'Solid teak wood diwan, rattan cane panels & ivory cotton linen',
    image: IMAGES.sofa2,
    summary: 'Solid teak wood daybed with woven cane sides and ivory cushioning, designed for timeless comfort in Faridabad.'
  },
  {
    id: 'ninety-one',
    title: 'Classic Accent Seating',
    type: 'Hospitality',
    location: 'Faridabad',
    scope: 'Walnut wood legs, striped cotton-linen upholstery & button tufting',
    image: IMAGES.chair2,
    summary: 'Bespoke striped accent chair featuring dark walnut legs and tailored upholstery for an elegant Faridabad interior.'
  },
  {
    id: 'can-roca',
    title: 'Contemporary Living Lounge',
    type: 'Residential',
    location: 'Gurgaon',
    scope: 'Spacious luxury seating featuring low-profile sofas and warm wood tones tailored for a modern Gurgaon home.',
    image: IMAGES.hero,
    summary: 'Custom modular sofas, warm wood accents & rich textured fabrics'
  },
  {
    id: 'chartfield-house',
    title: 'Bespoke Walk-In Wardrobe',
    type: 'Residential',
    location: 'Noida',
    scope: 'Rich walnut cabinetry paired with a light marble countertop and custom vanity space for a Noida residence.',
    image: IMAGES.cabinet1,
    summary: 'Rich walnut woodwork, marble vanity top & custom storage cabinetry'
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
    subtitle: 'Sustainably sourced Indian timbers, book-matched in-house.',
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
    subtitle: 'COM/COL friendly or curated from leading Indian mills.',
    swatches: [
      { name: 'Oatmeal Heavy Bouclé', code: 'U-01', color: '#E4DED3' },
      { name: 'Olive Silk Mohair Velvet', code: 'U-02', color: '#5D5A43' },
      { name: 'Natural Belgian Linen', code: 'U-03', color: '#C9BFA9' },
      { name: 'Full-Grain Saddle Leather', code: 'U-04', color: '#6E4730' }
    ]
  }
};
