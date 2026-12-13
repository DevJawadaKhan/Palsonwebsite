// Shared site content. Edit copy, links and documents here rather than inside components.

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Company Profile', to: '/company-profile' },
  { label: 'Catalogue', to: '/catalogue' },
  { label: 'Media', to: '/media' },
  { label: 'Distributors', to: '/distributor' },
]

export const externalSite = { label: 'palsonworld.com', href: 'https://palsonworld.com/' }

export const companyName = 'BALSON HOUSEHOLD APPLIANCES TRADING, S.L.U'

/* ---------- SEO ---------- */

export const siteUrl = 'https://palsonworld.org'

// Per-page <title> (aim for under 60 characters) and meta description (under 160). `path` feeds the canonical link and sitemap.
export const seo = {
  home: {
    path: '/',
    title: 'Palson Household Appliances | Kitchen, Personal & Home Care',
    description:
      'Palson designs kitchen, personal-care and home-care appliances in Barcelona. 230+ products and 40+ years of expertise, sold through partners across Europe, the Middle East and Africa.',
  },
  companyProfile: {
    path: '/company-profile',
    title: 'Company Profile | Palson Household Appliances Since 1979',
    description:
      'Meet Palson: 40+ years of household appliances, six international offices, certified quality and a global distributor network. Read or download our company profile PDFs.',
  },
  catalogue: {
    path: '/catalogue',
    title: 'Product Catalogues 2018–2024 | Palson Appliances',
    description:
      'Browse and download Palson product catalogues for kitchen, personal-care and home appliances. Read the 2024 KSA, 2022, 2020 and 2018 editions online or as PDF.',
  },
  media: {
    path: '/media',
    title: 'Media Gallery: Videos, Products & Events | Palson',
    description:
      'Watch Palson films and browse product photos of air fryers, blenders, hair care, vacuums and more, plus event galleries including the Canton Fair visit 2026 in China.',
  },
  distributor: {
    path: '/distributor',
    title: 'Become a Palson Distributor | Partner With Us',
    description:
      'Apply to distribute Palson household appliances in your region. Join a trusted brand with 40+ years of experience, a full product range and clear warranty terms.',
  },
}

// Search-friendly title and caption for an image, built from its alt text so they never drift apart.
export const imageSeo = ({ alt }) => ({
  title: `${alt} | Palson`,
  description: `${alt}. Palson, household appliances designed in Barcelona.`,
})

export const contact = {
  address: [
    'Poligono Industrial les Ginesteres',
    'Carrer dels Hostalets, Office No. 5',
    '08293 Collbato, Barcelona – Spain',
  ],
  map: {
    link: 'https://www.google.com/maps/place/Hotel+Checkin+Montserrat/@41.560221,1.8024121,17z/data=!4m9!3m8!1s0x12a46044ba7b7cb7:0x5cda3c5527f50fa!5m2!4m1!1i2!8m2!3d41.560217!4d1.804987!16s%2Fg%2F11y7w352_',
    embed: 'https://www.google.com/maps?q=Hotel+Checkin+Montserrat@41.560217,1.804987&z=17&output=embed',
  },
  phone: '+34 662 28 25 45',
  // WhatsApp number for wa.me links: digits only, with country code and no '+'.
  whatsapp: '34662282545',
  email: 'info@palsonworld.com',
}

// TODO: replace '#' with the real profile URLs. Entries with '#' are hidden.
export const socials = [
  { name: 'Facebook', href: '#' },
  { name: 'X', href: '#' },
  { name: 'Instagram', href: '#' },
  { name: 'YouTube', href: '#' },
  { name: 'Telegram', href: '#' },
]

/* ---------- Home ---------- */

export const heroSlides = [
  {
    src: '/images/hero-1.webp',
    alt: 'Palson household appliances – air fryers, blender and kitchen essentials',
    label: 'Kitchen essentials',
  },
  {
    src: '/images/hero-2.webp',
    alt: 'Palson Dual Zone Air Fryer – create multi-course meals effortlessly',
    label: 'Dual Zone Air Fryer',
  },
  {
    src: '/images/hero-3.webp',
    alt: 'Palson Digital Canister Vacuum – clean beyond the surface',
    label: 'Digital Canister Vacuum',
  },
]

export const stats = [
  { value: 40, suffix: '+', label: 'Years of expertise' },
  { value: 230, suffix: '+', label: 'Products in the range' },
  { value: 6, suffix: '', label: 'International offices' },
  { value: 3, suffix: '', label: 'Years warranty' },
]

export const categories = [
  {
    title: 'Kitchen',
    text: 'Air fryers, espresso machines, blenders, juicers and stand mixers.',
    image: '/images/products/airfryer-drawers.jpg',
    alt: 'Palson dual-drawer air fryer',
  },
  {
    title: 'Personal care',
    text: 'Hair dryers, trimmers and grooming sets.',
    image: '/images/products/hair-dryers.webp',
    alt: 'Three Palson hair dryers in blue, orange and black',
  },
  {
    title: 'Home care',
    text: 'Cordless vacuums and steam cleaners.',
    image: '/images/products/stick-vacuum.webp',
    alt: 'Palson cordless stick vacuum',
  },
]

export const featuredProducts = [
  { name: 'Dual Zone Air Fryer', category: 'Kitchen', image: '/images/products/airfryer-dual.jpg' },
  { name: 'Espresso Machine', category: 'Kitchen', image: '/images/products/espresso.jpg' },
  { name: 'Stand Mixer', category: 'Kitchen', image: '/images/products/stand-mixer.webp' },
  { name: 'Slow Juicer', category: 'Kitchen', image: '/images/products/slow-juicer.png' },
  { name: 'Food Processor', category: 'Kitchen', image: '/images/products/food-processor-black.webp' },
  { name: 'Electric Pressure Cooker', category: 'Kitchen', image: '/images/products/pressure-cooker.jpg' },
  { name: 'Hair Trimmer', category: 'Personal care', image: '/images/products/trimmer.jpg' },
  { name: 'Cordless Stick Vacuum', category: 'Home care', image: '/images/products/stick-vacuum.webp' },
]

export const features = [
  {
    title: 'Premium minimalist design',
    text: 'Clean lines and considered details — products that feel at home in any modern household.',
    icon: 'design',
  },
  {
    title: 'Reliable engineering',
    text: 'Tested for performance and durability, so every appliance does its job day after day.',
    icon: 'engineering',
  },
  {
    title: 'Spanish heritage',
    text: 'Headquartered in Barcelona, with decades of experience designing for European homes.',
    icon: 'heritage',
  },
  {
    title: 'Trusted distribution',
    text: 'A strong network of retail and wholesale partners across Europe and the Middle East.',
    icon: 'distribution',
  },
]

/* ---------- Company profile (from the 2024 profile) ---------- */

export const companyFacts = [
  { label: 'Founded', value: '1979' },
  { label: 'Headquarters', value: 'Barcelona, Spain' },
  { label: 'People', value: '300+' },
  { label: 'Business', value: 'Small domestic appliances' },
  { label: 'Offices', value: 'Spain, Italy, UK, Hong Kong, China, UAE' },
]

export const milestones = [
  { year: '1979', title: 'Professional hair dryers', text: 'Palson starts out in Spain making professional hair dryers.' },
  { year: '1980s–90s', title: 'A name in Europe', text: 'The quality of those dryers makes Palson a recognised brand across the European market.' },
  { year: 'Growth', title: 'Into the home', text: 'Palson expands into small domestic appliances and home-line products for everyday use.' },
  { year: '2006', title: 'Palson Middle East', text: 'A regional office opens in the Jebel Ali Free Zone, Dubai, to serve the fast-growing Middle East.' },
  { year: '2023–25', title: 'Reinventing Palson', text: 'Doubled investment in R&D, a new range of smart appliances and a more focused distribution strategy.' },
]

export const mission =
  'Providing customers the ideal combination of European design and quality with competitive prices.'
export const vision = 'To be customers’ ultimate preferred brand for small domestic appliances.'

export const certifications = ['CE', 'GS', 'TÜV', 'RoHS', 'CB', 'S Mark', 'SASO', 'ESMA', 'Gulf Conformity Mark', 'IECEE']
export const testingLabs = ['TÜV Rheinland', 'Intertek', 'SGS', 'Bureau Veritas', 'IECEE']
export const awards = [
  'International Star for Quality',
  'International Gold Star for Quality',
  'D&B Seal of Excellence',
  'SDA Leading European Brand',
  'Prestige Rating Book',
]

export const markets = [
  { region: 'Europe', countries: ['Spain', 'Portugal', 'France', 'Andorra', 'Italy', 'United Kingdom'] },
  { region: 'GCC', countries: ['Saudi Arabia', 'United Arab Emirates'] },
  { region: 'Africa', countries: ['Morocco', 'Egypt', 'Tunisia', 'Madagascar'] },
  { region: 'South Asia', countries: ['Pakistan', 'India', 'Bangladesh'] },
]

export const salesChannels = [
  'Hypermarkets & supermarkets',
  'Electronics stores',
  'Department stores',
  'Household shops',
  'Pharmacies',
  'Cosmetic shops',
  'Dealers & wholesalers',
  'E-commerce',
]

export const strategyPillars = [
  {
    title: 'Research & development',
    text: 'Improving every product to meet the global standards of quality and innovation we set for ourselves.',
    icon: 'engineering',
  },
  {
    title: 'Smart products',
    text: 'Responding to modern consumers with digital interfaces, multifunction designs and healthier cooking.',
    icon: 'design',
  },
  {
    title: 'Mindful distribution',
    text: 'The right range for the right channel, so each product reaches its audience in the right place.',
    icon: 'distribution',
  },
]

/* ---------- Documents ---------- */

// PDFs live in public/files and are referenced as '/files/<name>.pdf'. DOCS_BASE is only the legacy host for bare file names.
export const DOCS_BASE = 'https://palsonworld.org/wp-content/uploads/2026/06/'

export const catalogues = [
  { year: 2024, edition: 'KSA edition', file: '/files/Palson-KSA-Catalogue.pdf', size: '11.3 MB' },
  { year: 2022, edition: 'English edition', file: '/files/PALSON-2021-OCT-ENGLISH-1.pdf', size: '45.4 MB' },
  { year: 2020, edition: 'International edition', file: '/files/Palson-Catalogue-2020.pdf', size: '20.1 MB' },
  { year: 2018, edition: 'International edition', file: '/files/palson-Catalogue-2018.pdf', size: '5.6 MB' },
]

export const profiles = [
  { year: 2024, title: 'Company Profile 2024', file: '/files/Palson-Company-Profile-2024.pdf', size: '14.4 MB' },
  { year: 2018, title: 'Company Profile 2018', file: '/files/Palson-Company-Profile-2018.pdf', size: '5.1 MB' },
  { year: 2013, title: 'Brand Book 2013', file: '/files/Palson-Brand-2014.pdf', size: '3.8 MB' },
]

/* ---------- Media ---------- */

export const videos = [
  { id: 'Frbxv0zp-uM', title: 'Palson Company Profile', text: 'The Palson story — who we are and how we work.' },
  { id: 'w4ooQEgs4h8', title: 'Palson 2026 Pakistan Executive Forum', text: 'Highlights from our 2026 executive forum.' },
]

export const gallery = [
  { src: '/images/products/lineup-studio.webp', alt: 'Palson kitchen appliance line-up in a dark studio', album: 'Products', wide: true },
  { src: '/images/products/airfryer-drawers.jpg', alt: 'Palson dual-drawer air fryer with food', album: 'Products' },
  { src: '/images/products/espresso.jpg', alt: 'Palson espresso machine', album: 'Products' },
  { src: '/images/products/hair-dryers.webp', alt: 'Palson hair dryers in three colours', album: 'Products' },
  { src: '/images/products/stand-mixer.webp', alt: 'Red Palson stand mixer with meat grinder attachment', album: 'Products' },
  { src: '/images/products/food-processor-silver.webp', alt: 'Silver Palson food processor and blender', album: 'Products' },
  { src: '/images/products/grooming-set.jpg', alt: 'Palson grooming set with clippers and shaver', album: 'Products' },
  { src: '/images/products/slow-juicer.png', alt: 'Palson slow juicer', album: 'Products' },
  { src: '/images/products/steam-cleaner.webp', alt: 'Palson SY-F01 steam spot cleaner and accessories', album: 'Products' },
  { src: '/images/products/hair-dryer-feature.webp', alt: 'Palson high-speed hair dryer feature sheet', album: 'Products' },
  { src: '/images/products/blender-pro.webp', alt: 'Palson professional blender', album: 'Products' },
  { src: '/images/products/lineup-collage.webp', alt: 'Palson — quality you can trust, designed for modern living', album: 'Products', wide: true },
  { src: '/images/products/palson-air-fryer-black.webp', alt: 'Palson black air fryer', album: 'Products' },
  { src: '/images/products/palson-air-fryer-basket.webp', alt: 'Palson air fryer with a basket of fries', album: 'Products' },
  { src: '/images/products/palson-deep-fryer.webp', alt: 'Palson stainless-steel deep fryer', album: 'Products' },
  { src: '/images/products/palson-deep-fryer-basket.webp', alt: 'Palson deep fryer with basket of fries', album: 'Products' },
  { src: '/images/products/palson-pressure-cooker.webp', alt: 'Palson electric pressure cooker', album: 'Products' },
  { src: '/images/products/palson-pressure-cooker-steel.webp', alt: 'Palson stainless-steel pressure cooker', album: 'Products' },
  { src: '/images/products/palson-rice-cooker.webp', alt: 'Palson rice cooker', album: 'Products' },
  { src: '/images/products/palson-blender-jug.webp', alt: 'Palson jug blender with fruit', album: 'Products' },
  { src: '/images/products/palson-blender-coffee-grinder.webp', alt: 'Palson blender with coffee grinder', album: 'Products' },
  { src: '/images/products/palson-blender-white.webp', alt: 'Palson white blender with mill', album: 'Products' },
  { src: '/images/products/palson-juicer.webp', alt: 'Palson centrifugal juicer', album: 'Products' },
  { src: '/images/products/palson-juicer-steel.webp', alt: 'Palson stainless-steel juicer', album: 'Products' },
  { src: '/images/products/palson-citrus-juicer.webp', alt: 'Palson citrus juicer', album: 'Products' },
  { src: '/images/products/palson-citrus-press.webp', alt: 'Palson citrus press with a glass of orange juice', album: 'Products' },
  { src: '/images/products/palson-stick-blender.webp', alt: 'Palson stainless-steel stick blender', album: 'Products' },
  { src: '/images/products/palson-hand-blender-set.webp', alt: 'Palson hand blender set with accessories', album: 'Products' },
  { src: '/images/products/palson-food-processor.webp', alt: 'Palson food processor with fresh ingredients', album: 'Products' },
  { src: '/images/products/palson-mini-chopper.webp', alt: 'Palson mini chopper', album: 'Products' },
  { src: '/images/products/palson-table-grill.webp', alt: 'Palson table grill', album: 'Products' },
  { src: '/images/products/palson-barbecue-grill.webp', alt: 'Palson barbecue grill with sausages', album: 'Products' },
  { src: '/images/products/palson-grill-press.webp', alt: 'Palson contact grill with steaks', album: 'Products' },
  { src: '/images/products/palson-contact-grill.webp', alt: 'Palson contact grill with grilled food', album: 'Products' },
  { src: '/images/products/palson-sandwich-maker.webp', alt: 'Palson sandwich maker', album: 'Products' },
  { src: '/images/products/palson-sandwich-maker-white.webp', alt: 'Palson white sandwich maker', album: 'Products' },
  { src: '/images/products/palson-toaster.webp', alt: 'Palson stainless-steel toaster', album: 'Products' },
  { src: '/images/products/palson-toaster-steel.webp', alt: 'Palson toaster with golden toast', album: 'Products' },
  { src: '/images/products/palson-kettle.webp', alt: 'Palson stainless-steel kettle', album: 'Products' },
  { src: '/images/products/palson-kettle-blue.webp', alt: 'Palson white and blue kettle', album: 'Products' },
  { src: '/images/products/palson-kettle-gold.webp', alt: 'Palson gold electric kettle', album: 'Products' },
  { src: '/images/products/palson-coffee-maker.webp', alt: 'Palson moka coffee maker', album: 'Products' },
  { src: '/images/products/palson-induction-hob.webp', alt: 'Palson induction hob', album: 'Products' },
  { src: '/images/products/palson-induction-double.webp', alt: 'Palson double induction hob', album: 'Products' },
  { src: '/images/products/palson-hot-plate.webp', alt: 'Palson single hot plate', album: 'Products' },
  { src: '/images/products/palson-mini-oven.webp', alt: 'Palson mini oven', album: 'Products' },
  { src: '/images/products/palson-electric-oven.webp', alt: 'Palson electric oven', album: 'Products' },
  { src: '/images/products/palson-microwave.webp', alt: 'Palson stainless-steel microwave', album: 'Products' },
  { src: '/images/products/palson-microwave-white.webp', alt: 'Palson white microwave', album: 'Products' },
  { src: '/images/products/palson-electric-pan.webp', alt: 'Palson electric paella pan', album: 'Products' },
  { src: '/images/products/palson-meat-grinder.webp', alt: 'Palson meat grinder', album: 'Products' },
  { src: '/images/products/palson-slicer.webp', alt: 'Palson food slicer', album: 'Products' },
  { src: '/images/products/palson-popcorn-maker.webp', alt: 'Palson popcorn maker', album: 'Products' },
  { src: '/images/products/palson-cool-box.webp', alt: 'Palson electric cool box', album: 'Products' },
  { src: '/images/products/palson-cool-box-wheels.webp', alt: 'Palson cool box on wheels', album: 'Products' },
  { src: '/images/products/palson-bread-maker.webp', alt: 'Palson bread maker', album: 'Products' },
  { src: '/images/products/palson-vacuum-red.webp', alt: 'Palson red bagged vacuum cleaner', album: 'Products' },
  { src: '/images/products/palson-vacuum-cyclone.webp', alt: 'Palson cyclonic vacuum cleaner', album: 'Products' },
  { src: '/images/products/palson-vacuum-blue.webp', alt: 'Palson blue vacuum cleaner', album: 'Products' },
  { src: '/images/products/palson-cordless-vacuum.webp', alt: 'Palson cordless stick vacuum', album: 'Products' },
  { src: '/images/products/palson-handheld-vacuum.webp', alt: 'Palson handheld vacuum cleaner', album: 'Products' },
  { src: '/images/products/palson-robot-vacuum.webp', alt: 'Palson robot vacuum cleaner', album: 'Products' },
  { src: '/images/products/palson-steam-iron.webp', alt: 'Palson steam iron', album: 'Products' },
  { src: '/images/products/palson-iron-green.webp', alt: 'Palson green and white steam iron', album: 'Products' },
  { src: '/images/products/palson-iron-pink.webp', alt: 'Palson pink steam iron', album: 'Products' },
  { src: '/images/products/palson-travel-iron.webp', alt: 'Palson travel iron', album: 'Products' },
  { src: '/images/products/palson-travel-iron-blue.webp', alt: 'Palson compact travel iron', album: 'Products' },
  { src: '/images/products/palson-garment-steamer.webp', alt: 'Palson garment steamer', album: 'Products' },
  { src: '/images/products/palson-hand-steamer.webp', alt: 'Palson handheld steam cleaner', album: 'Products' },
  { src: '/images/products/palson-steam-cleaner.webp', alt: 'Palson steam cleaner with accessories', album: 'Products' },
  { src: '/images/products/palson-pressure-washer.webp', alt: 'Palson pressure washer', album: 'Products' },
  { src: '/images/products/palson-humidifier.webp', alt: 'Palson ultrasonic humidifier', album: 'Products' },
  { src: '/images/products/palson-ceramic-heater.webp', alt: 'Palson ceramic heater', album: 'Products' },
  { src: '/images/products/palson-kitchen-scale.webp', alt: 'Palson digital kitchen scale', album: 'Products' },
  { src: '/images/products/palson-bathroom-scale.webp', alt: 'Palson glass bathroom scale', album: 'Products' },
  { src: '/images/products/palson-glass-scale.webp', alt: 'Palson glass body scale', album: 'Products' },
  { src: '/images/products/palson-foot-spa.webp', alt: 'Palson foot spa', album: 'Products' },
  { src: '/images/products/palson-foot-massager.webp', alt: 'Palson foot massager', album: 'Products' },
  { src: '/images/products/palson-hair-dryer.webp', alt: 'Palson professional hair dryer', album: 'Products' },
  { src: '/images/products/palson-hair-dryer-black.webp', alt: 'Palson black hair dryer', album: 'Products' },
  { src: '/images/products/palson-hair-dryer-compact.webp', alt: 'Palson compact hair dryer', album: 'Products' },
  { src: '/images/products/palson-hair-dryer-travel.webp', alt: 'Palson travel hair dryer', album: 'Products' },
  { src: '/images/products/palson-hair-straightener.webp', alt: 'Palson hair straightener', album: 'Products' },
  { src: '/images/products/palson-hair-straightener-black.webp', alt: 'Palson black hair straightener', album: 'Products' },
  { src: '/images/products/palson-hair-straightener-ceramic.webp', alt: 'Palson ceramic hair straightener', album: 'Products' },
  { src: '/images/products/palson-hair-straightener-pro.webp', alt: 'Palson professional hair straightener', album: 'Products' },
  { src: '/images/products/palson-curling-iron.webp', alt: 'Palson curling iron', album: 'Products' },
  { src: '/images/products/palson-curling-tong.webp', alt: 'Palson curling tong', album: 'Products' },
  { src: '/images/products/palson-auto-curler.webp', alt: 'Palson automatic hair curler', album: 'Products' },
  { src: '/images/products/palson-hot-air-brush.webp', alt: 'Palson hot-air brush', album: 'Products' },
  { src: '/images/products/palson-hair-clipper-red.webp', alt: 'Palson red hair clipper', album: 'Products' },
  { src: '/images/products/palson-hair-clipper.webp', alt: 'Palson cordless hair clipper', album: 'Products' },
  { src: '/images/products/palson-clipper-stand.webp', alt: 'Palson hair clipper on charging stand', album: 'Products' },
  { src: '/images/products/palson-hair-clipper-gold.webp', alt: 'Palson hair clipper', album: 'Products' },
  { src: '/images/products/palson-clipper-kit.webp', alt: 'Palson hair clipper with guide combs', album: 'Products' },
  { src: '/images/products/palson-clipper-display.webp', alt: 'Palson hair clipper with digital display', album: 'Products' },
  { src: '/images/products/palson-nose-trimmer.webp', alt: 'Palson nose and ear trimmer', album: 'Products' },
  { src: '/images/events/canton-2026-anuodan.webp', alt: 'Palson team at the Anuodan compressor booth, Canton Fair 2026', album: 'Events', event: 'Canton Fair Visit 2026', wide: true },
  { src: '/images/events/canton-2026-galanz-dinner.webp', alt: 'Palson at the Galanz partner dinner in Guangzhou, October 2026', album: 'Events', event: 'Canton Fair Visit 2026', wide: true },
  { src: '/images/events/canton-2026-gemat.webp', alt: 'Palson visit to the Gemat commercial blender factory, China 2026', album: 'Events', event: 'Canton Fair Visit 2026' },
  { src: '/images/events/canton-2026-galanz-handshake.webp', alt: 'Handshake at the Galanz partner dinner, Guangzhou 2026', album: 'Events', event: 'Canton Fair Visit 2026' },
  { src: '/images/events/canton-2026-sanlida.webp', alt: 'Palson visit to the Sanlida factory, China 2026', album: 'Events', event: 'Canton Fair Visit 2026', wide: true },
  { src: '/images/events/stand-wide.jpg', alt: 'Palson exhibition stand at an international trade fair', album: 'Events', wide: true },
  { src: '/images/events/team.jpg', alt: 'The Palson team at the exhibition stand', album: 'Events' },
  { src: '/images/events/stand-tower.jpg', alt: 'Palson household appliances stand tower', album: 'Events' },
  { src: '/images/events/stand-meeting.jpg', alt: 'Meeting with partners at the Palson stand', album: 'Events' },
  { src: '/images/events/stand-portrait.jpg', alt: 'Palson stand with product displays', album: 'Events' },
  { src: '/images/events/team-desk.jpg', alt: 'Palson team at the reception desk', album: 'Events' },
  { src: '/images/company/partnership.webp', alt: 'Palson representatives at an official partnership meeting', album: 'Company' },
  { src: '/images/company/delegation.webp', alt: 'Palson delegation at a business meeting', album: 'Company', wide: true },
]

/* ---------- Distributors ---------- */

export const distributorPerks = [
  'A named contact for orders and questions',
  'Product data, images and marketing material',
  'Clear warranty and after-sales terms',
  'Support launching Palson in your territory',
]

export const partnerReasons = [
  {
    title: 'Territory protection',
    text: 'Approved partners get defined regions, so you build your market without competing against another Palson distributor.',
  },
  {
    title: 'Marketing support',
    text: 'Posters, flyers, brochures and product media, ready to use in store and online.',
  },
  {
    title: 'Warranty and service',
    text: 'Clear after-sales rules mean your customers know who to contact and what is covered.',
  },
  {
    title: 'Dependable supply',
    text: 'Planned stock and lead times help you commit to your own retailers and customers.',
  },
]

export const steps = [
  { title: 'Apply', text: 'Send your company details and profile using the form below.' },
  { title: 'We review', text: 'Our team checks fit for your market and contacts you.' },
  { title: 'Agree terms', text: 'We confirm territory, pricing and support in an agreement.' },
  { title: 'Start selling', text: 'Receive onboarding, materials and your first stock.' },
]

export const applicantChecklist = [
  'An established retail, wholesale or online business',
  'Storage and logistics to hold stock',
  'A sales network in your market',
]

// Every distributor application is addressed to all of these.
export const applicationEmails = ['bilal@palsonworld.com', 'info@palsonworld.com', 'bilal@balsonic.com']

export const businessTypes =['Retailer', 'Wholesaler', 'Online seller', 'Importer', 'Other']

export const faqs = [
  {
    q: 'Who can apply?',
    a: 'Retailers, wholesalers, online sellers and importers with a working sales channel in their market.',
  },
  {
    q: 'Can I apply for one country only?',
    a: 'Yes. Tell us which markets you cover in the form and we will discuss territory with you.',
  },
  {
    q: 'What should my company profile include?',
    a: 'Company registration details, the brands you carry, your sales channels and your locations. It is optional, but it speeds up the review.',
  },
  {
    q: 'What about pricing and minimum orders?',
    a: 'We share pricing and order terms with you after we review your application.',
  },
]
