import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'soap-akmm-classic-signature',
    name: 'AKMM Classic Bath Soap (150g & 75g)',
    tamilName: 'ஏகேஎம்எம் கிளாசிக் குளியல் சோப்',
    category: 'soaps',
    categoryLabel: 'Official Signature Bar',
    price: 150,
    originalPrice: 180,
    weightOrVolume: '150g / 75g',
    tag: 'Official Signature Box',
    rating: 5.0,
    reviewCount: 382,
    image: '/assets/aistudio/WhatsApp_Image_2026-11-04_at_11.09.23_PM_8a08e52e.jpeg',
    shortDescription: 'Pure Care • Freshness • Luxury. Cleanses gently, keeps your skin fresh and healthy with long-lasting royal fragrance.',
    fullDescription: 'Crafted with royal herbal excellence, AKMM Classic Bath Soap cleanses gently, keeps your skin fresh, moisturised, and healthy throughout the day. Packaged in our sovereign crimson-pink and metallic-gold luxury box with the iconic golden lion emblem, it delivers a rich botanical lather with enduring aromatic freshness.',
    ingredients: [
      'Pure Vegetable & Virgin Coconut Oil Base',
      'Natural Moisturising Actives & Herbal Glycerin',
      'Royal Freshness Botanical Essence',
      'Kasturi Turmeric & Wild Sandalwood Touch',
      'Tenkasi Spring Mineral Water',
      'Natural Vitamin E & Skin Nourishers'
    ],
    benefits: [
      'Skin Friendly — Gentle daily cleansing suitable for all skin types',
      'Moisturising — Deep natural hydration without stripping protective skin barrier',
      'Long Lasting Freshness — Uplifting signature fragrance that lasts all day',
      'Pure Care & Luxury — Free from parabens, sulfates, and harsh synthetic fillers'
    ],
    scentNotes: {
      top: ['Dewy Morning Lotus', 'Sweet Bergamot Mist'],
      heart: ['Royal Rose Bloom', 'Velvety Jasmine Petals'],
      base: ['Warm Mysore Sandalwood', 'Golden Amber Cashmere']
    },
    usageInstructions: 'Rub the bar between wet palms to generate a rich, creamy lather. Gently massage all over body, breathe in the luxurious fresh aroma, and rinse thoroughly with clean water.',
    isBestseller: true,
    inStock: true,
    variants: [
      {
        id: '150g',
        label: 'Luxury Bath Bar (150g)',
        weight: '150g',
        price: 150,
        originalPrice: 180
      },
      {
        id: '75g',
        label: 'Travel / Freshness Bar (75g)',
        weight: '75g',
        price: 85,
        originalPrice: 100
      }
    ]
  },
  {
    id: 'soap-red-sandalwood',
    name: 'Royal Red Sandalwood & Saffron Bar',
    tamilName: 'செஞ்சந்தனம் & குங்குமப்பூ குளியல் சோப்',
    category: 'soaps',
    categoryLabel: 'Bathing Soap',
    price: 195,
    originalPrice: 240,
    weightOrVolume: '125g',
    tag: 'Bestseller',
    rating: 4.9,
    reviewCount: 148,
    image: '/assets/aistudio/image_20261201_214805_ab9d69c0.jpg',
    shortDescription: 'Slow-cured 45-day cold process bar with wild red sandalwood, Kashmiri saffron, and organic coconut butter.',
    fullDescription: 'Handcrafted according to ancestral Tamil Nadu herbal traditions, this soap blends wild red sandalwood (Pterocarpus santalinus) with sun-dried saffron stigmas and cold-pressed virgin coconut oil. It forms a rich, velvety lather that leaves skin radiant, balanced, and subtly perfumed with royal woods.',
    ingredients: [
      'Pure Wild Red Sandalwood Powder',
      'Kashmiri Grade-A Saffron Strands',
      'Cold-Pressed Virgin Coconut Oil',
      'Raw Shea Butter',
      'Cold-Pressed Castor Oil',
      'Distilled Tenkasi Spring Water'
    ],
    benefits: [
      'Restores youthful golden skin radiance',
      'Soothes sun tan and pigmentation naturally',
      'Deeply moisturizes without stripping natural sebum',
      'Zero synthetic dyes, sulfates, or parabens'
    ],
    scentNotes: {
      top: ['Kashmiri Saffron', 'Sweet Orange Blossom'],
      heart: ['Warm Mysore Sandalwood', 'Cardamom Pod'],
      base: ['Earthy Cedar', 'Amber Resin']
    },
    usageInstructions: 'Wet skin and rub the soap between hands to build a creamy botanical lather. Massage onto body in circular motions, allow the herbal oils to absorb for 60 seconds, then rinse with warm water.',
    isBestseller: true,
    inStock: true
  },
  {
    id: 'soap-wild-turmeric-neem',
    name: 'Tenkasi Wild Turmeric & Neem Purifying Bar',
    tamilName: 'கஸ்தூரி மஞ்சள் & வேம்பு சுத்திகரிப்பு சோப்',
    category: 'soaps',
    categoryLabel: 'Bathing Soap',
    price: 165,
    originalPrice: 190,
    weightOrVolume: '125g',
    tag: 'Western Ghats Harvest',
    rating: 4.8,
    reviewCount: 112,
    image: '/assets/aistudio/image_20261201_215838_1_ba95a7f0.jpg',
    shortDescription: 'Antiseptic herbal powerhouse crafted with Kasturi Manjal from Western Ghats and fresh crushed neem.',
    fullDescription: 'Formulated for acne-prone, oily, or sensitive skin. Our Kasturi Manjal is wild-foraged from the organic foothills of Tenkasi and stone-ground together with cold-pressed neem seed oil to create an everyday detoxifying skin treatment.',
    ingredients: [
      'Wild Kasturi Manjal (Aromatic Turmeric)',
      'Cold-Pressed Neem Oil & Leaf Extract',
      'Cold-Pressed Gingelly (Sesame) Oil',
      'Pure Cocoa Butter',
      'Organic Tulsi (Holy Basil) Extract'
    ],
    benefits: [
      'Clears active back & chest acne gently',
      'Combats environmental pollution and daily bacteria',
      'Non-staining natural turmeric formula',
      'Promotes even-toned skin and healthy texture'
    ],
    scentNotes: {
      top: ['Fresh Holy Basil', 'Zesty Lime Peel'],
      heart: ['Spicy Kasturi Turmeric', 'Eucalyptus'],
      base: ['Earthy Neem Bark', 'Ground Vetiver']
    },
    usageInstructions: 'Lather onto wet skin, focusing on oily areas and shoulders. Rinse thoroughly. Store on a well-draining wooden soap dish to extend bar life.',
    isBestseller: false,
    inStock: true
  },
  {
    id: 'soap-damask-rose-vetiver',
    name: 'Damask Rose & Khus Root Cooling Bar',
    tamilName: 'பன்னீர் ரோஜா & வெட்டிவேர் சோப்',
    category: 'soaps',
    categoryLabel: 'Bathing Soap',
    price: 185,
    originalPrice: 220,
    weightOrVolume: '125g',
    tag: 'Cooling Summer Care',
    rating: 4.9,
    reviewCount: 96,
    image: '/assets/aistudio/image_20261201_214717_bd6c2242.jpg',
    shortDescription: 'Distilled Indian Damask rose petals paired with grounding Vetiver (Khus) for soothing hydration.',
    fullDescription: 'An opulent cooling bathing bar crafted with organic rose hydrosol, real pulverized rose petals, and aromatic vetiver grass roots. Ideal for cooling body heat, calming redness, and indulging the senses in royal botanical luxury.',
    ingredients: [
      'Fresh Damask Rose Distillate & Dried Petals',
      'Tenkasi Wild Vetiver (Khus) Root Infusion',
      'Extra Virgin Olive Oil',
      'Cold-Pressed Coconut Oil',
      'Pure Aloe Vera Gel'
    ],
    benefits: [
      'Naturally balances body heat and reduces skin redness',
      'Delivers lasting floral aromatherapeutic calmness',
      'Rich in antioxidants to protect delicate skin barriers',
      'Leaves skin silky, soft, and refreshed'
    ],
    scentNotes: {
      top: ['Dewy Morning Rose', 'Bergamot Zest'],
      heart: ['Damask Rose Petal', 'Jasmine Blossom'],
      base: ['Smoky Vetiver (Khus)', 'Warm Patchouli']
    },
    usageInstructions: 'Work into a creamy foam across hands or a natural loofah. Inhale the relaxing rose-vetiver aroma deeply while cleansing.',
    isBestseller: true,
    inStock: true
  },
  {
    id: 'soap-goatmilk-forest-honey',
    name: 'Raw Goat Milk & Mountain Honey Gentle Bar',
    tamilName: 'ஆட்டுப்பால் & மலைத்தேன் இயற்கை சோப்',
    category: 'soaps',
    categoryLabel: 'Bathing Soap',
    price: 210,
    originalPrice: 250,
    weightOrVolume: '125g',
    tag: 'Ultra-Nourishing',
    rating: 5.0,
    reviewCount: 84,
    image: '/assets/aistudio/image_20261201_215839_1_b86dca02.jpg',
    shortDescription: 'Unpasteurized Western Ghats forest honey and farm fresh goat milk for deeply moisturized skin.',
    fullDescription: 'Crafted especially for dry, sensitive, or eczema-prone skin. Pure goat milk delivers natural lactic acid for micro-gentle exfoliation, while wild raw forest honey acts as a natural humectant sealing moisture inside skin cells.',
    ingredients: [
      'Fresh Farm Goat Milk',
      'Raw Unfiltered Forest Honey from Tenkasi hills',
      'Sweet Almond Oil',
      'Cold-Pressed Coconut Oil',
      'Organic Oats Flour'
    ],
    benefits: [
      'Zero stinging or irritation on delicate skin',
      'Locks in moisture for 24-hour supple softness',
      'Gentle enough for infants and dry winters',
      'Rich in Vitamin A, selenium, and essential fatty acids'
    ],
    scentNotes: {
      top: ['Sweet Almond Nectar'],
      heart: ['Warm Honeycomb', 'Oat Cream'],
      base: ['Subtle Bourbon Vanilla', 'Golden Amber']
    },
    usageInstructions: 'Gently massage directly over face and body. The soothing oat and honey lather cleanses cleanly without leaving any residue.',
    isBestseller: false,
    inStock: true
  },
  {
    id: 'soap-pure-neem-tulsi',
    name: 'Pure Organic Neem & Holy Tulsi Detox Soap',
    tamilName: 'வேம்பு & துளசி மூலிகை குளியல் சோப்',
    category: 'soaps',
    categoryLabel: 'Bathing Soap',
    price: 145,
    originalPrice: 175,
    weightOrVolume: '125g',
    tag: 'Pure Neem Care',
    rating: 4.9,
    reviewCount: 134,
    image: '/assets/aistudio/image_20261201_220831_1_af0cc457.jpg',
    shortDescription: 'Concentrated cold-pressed Neem oil and crushed Tenkasi neem leaves blended with sacred Krishna Tulsi.',
    fullDescription: 'An everyday botanical shield crafted with 100% pure shade-dried neem leaf powder, cold-pressed neem kernel oil, and freshly distilled holy tulsi extract. Naturally purifies pores, calms skin breakouts, and protects against humidity-induced rashes without harsh triclosan or synthetic antiseptics.',
    ingredients: [
      'Fresh Shade-Dried Azadirachta Indica (Neem) Leaf Paste',
      'Cold-Pressed Virgin Neem Seed Oil',
      'Krishna Tulsi (Holy Basil) Leaf Extract',
      'Cold-Pressed Virgin Coconut Oil',
      'Unrefined Castor & Olive Oils',
      'Tenkasi Spring Water'
    ],
    benefits: [
      'Naturally combats acne, body blemishes, and fungal irritation',
      'Purifies clogged pores without over-drying the skin barrier',
      'Soothes heat rash and post-workout sweat sensitivity',
      '100% plant-derived antibacterial cleansing'
    ],
    scentNotes: {
      top: ['Crisp Crushed Neem Leaf', 'Camphor Mint'],
      heart: ['Sacred Krishna Tulsi', 'Green Lemongrass'],
      base: ['Earthy Herbal Bark', 'Cedarwood']
    },
    usageInstructions: 'Build a thick herbal foam in wet palms and massage across face, neck, and shoulders. Leave on skin for 45 seconds before rinsing with cool water.',
    isBestseller: true,
    inStock: true
  },
  {
    id: 'soap-royal-rose-petal',
    name: 'Royal Rose Petal & Shea Butter Soap',
    tamilName: 'பன்னீர் ரோஜா & ஷியா பட்டர் சோப்',
    category: 'soaps',
    categoryLabel: 'Bathing Soap',
    price: 170,
    originalPrice: 205,
    weightOrVolume: '125g',
    tag: 'Pure Rose Glow',
    rating: 4.9,
    reviewCount: 156,
    image: '/assets/aistudio/image_20261201_220831_a493c54c.jpg',
    shortDescription: 'Velvety cold-processed bar infused with fragrant Paneer Rose petals, raw shea butter, and rosehip oil.',
    fullDescription: 'Crafted from sun-kissed Tamil Nadu Paneer Rose petals macerated slowly in cold-pressed sweet almond and shea butter. Gentle natural rose tannins tone pores and soften dull skin while wrapping every bath in an unforgettable royal floral aroma.',
    ingredients: [
      'Organic Paneer Rose Petal Infusion & Micro-Petals',
      'Steam-Distilled Rose Hydrosol',
      'Unrefined African Shea Butter',
      'Cold-Pressed Sweet Almond Oil',
      'Rosehip Seed Oil & Vitamin E',
      'Virgin Coconut Oil'
    ],
    benefits: [
      'Deeply softens rough elbows, knees, and dry cheeks',
      'Restores dewy natural petal-soft rosy glow',
      'Rich in antioxidants that calm tired skin',
      'Luxurious lingering rose fragrance all morning'
    ],
    scentNotes: {
      top: ['Fresh Morning Rose Dew', 'Sweet Pink Grapefruit'],
      heart: ['Crushed Paneer Rose Petals', 'Geranium'],
      base: ['Creamy Shea Butter', 'Warm Sandalwood']
    },
    usageInstructions: 'Lather gently between hands or a soft muslin cloth. Ideal for morning and evening soothing baths.',
    isBestseller: true,
    inStock: true
  },
  {
    id: 'soap-fresh-aloe-vera',
    name: 'Fresh Aloe Vera & Cucumber Cooling Soap',
    tamilName: 'சோற்றுக்கற்றாழை & வெள்ளரி குளிர்ச்சி சோப்',
    category: 'soaps',
    categoryLabel: 'Bathing Soap',
    price: 155,
    originalPrice: 185,
    weightOrVolume: '125g',
    tag: 'Aloe Hydration',
    rating: 4.9,
    reviewCount: 121,
    image: '/assets/aistudio/image_20261201_220835_4b831a92.jpg',
    shortDescription: 'Hand-filleted organic Aloe Vera inner gel whipped with fresh cucumber juice and cooling mint.',
    fullDescription: 'Harvested from organically cultivated Aloe Barbadensis leaves near Tenkasi, our fresh aloe inner pulp replaces up to 40% of the liquid base in this ultra-hydrating soap. Paired with cool pressed cucumber and Vitamin E, it instantly calms sunburn, redness, and dehydrated skin.',
    ingredients: [
      '40% Fresh Hand-Filleted Organic Aloe Vera Inner Gel',
      'Cold-Pressed Cucumber Fruit Extract',
      'Natural Vitamin E (Tocopherol)',
      'Cold-Pressed Virgin Coconut Oil',
      'Extra Virgin Olive Oil',
      'Spearmint Essential Oil'
    ],
    benefits: [
      'Delivers intense soothing relief after sun exposure',
      'Hydrates parched and sensitive skin without greasiness',
      'Lightweight, ultra-creamy translucent botanical lather',
      'Gentle daily facial & body cleanser for every season'
    ],
    scentNotes: {
      top: ['Crisp Garden Cucumber', 'Cool Spearmint'],
      heart: ['Fresh Green Aloe', 'Water Lily'],
      base: ['Clean Botanical Musk', 'Green Tea']
    },
    usageInstructions: 'Rub lightly with water to create a silky hydrating veil. Rinse cleanly with cool or lukewarm water.',
    isBestseller: true,
    inStock: true
  },
  {
    id: 'soap-kuppaimeni-hibiscus',
    name: 'Tenkasi Kuppaimeni & Hibiscus Herbal Soap',
    tamilName: 'குப்பைமேனி & செம்பருத்தி பாரம்பரிய சோப்',
    category: 'soaps',
    categoryLabel: 'Bathing Soap',
    price: 160,
    originalPrice: 195,
    weightOrVolume: '125g',
    tag: 'Siddha Heritage',
    rating: 4.8,
    reviewCount: 88,
    image: '/assets/aistudio/image_20261201_221909_0d2256a0.jpg',
    shortDescription: 'Traditional Tamil Siddha skin-clearing botanical bar uniting Kuppaimeni leaves and red Sembaruthi hibiscus.',
    fullDescription: 'Honoring centuries-old Siddha skincare wisdom from southern Tamil Nadu, this earthy herbal bar blends fresh Kuppaimeni (Acalypha indica) leaf extract with antioxidant-rich red hibiscus petals and cold-pressed gingelly oil to clear stubborn blemishes and revitalize dull skin.',
    ingredients: [
      'Wild-Harvested Kuppaimeni (Acalypha Indica) Leaf Extract',
      'Shade-Dried Red Sembaruthi (Hibiscus) Petals',
      'Cold-Pressed Gingelly (Sesame) Oil',
      'Wild Kasturi Turmeric',
      'Cold-Pressed Virgin Coconut Oil'
    ],
    benefits: [
      'Time-tested Tamil remedy for uneven skin tone and dark spots',
      'Gently lifts away dead surface cells with hibiscus natural AHAs',
      'Soothes skin itching and seasonal dryness',
      'Restores healthy skin suppleness naturally'
    ],
    scentNotes: {
      top: ['Fresh Garden Herbs'],
      heart: ['Red Hibiscus Petal', 'Warm Sesame'],
      base: ['Earthy Botanical Roots', 'Wild Turf']
    },
    usageInstructions: 'Massage onto damp skin in gentle circular strokes. Enjoy the authentic aroma of Tamil countryside herbs.',
    isBestseller: false,
    inStock: true
  },
  {
    id: 'soap-charcoal-tea-tree',
    name: 'Activated Bamboo Charcoal & Tea Tree Soap',
    tamilName: 'மூங்கில் கரி & டீ ட்ரீ டீடாக்ஸ் சோப்',
    category: 'soaps',
    categoryLabel: 'Bathing Soap',
    price: 180,
    originalPrice: 215,
    weightOrVolume: '125g',
    tag: 'Deep Pore Detox',
    rating: 4.9,
    reviewCount: 109,
    image: '/assets/aistudio/image_20261201_221135_cd3d4352.jpg',
    shortDescription: 'Micro-fine activated bamboo charcoal paired with Australian tea tree and bentonite clay for city detox.',
    fullDescription: 'Specially formulated to draw out trapped city dust, excess sebum, and deep-seated blackheads without stripping moisture. Fine activated bamboo charcoal acts as a natural magnet for impurities while pure tea tree oil and raw shea butter leave skin clear, matte, and refreshed.',
    ingredients: [
      'Micro-Fine Activated Bamboo Charcoal',
      '100% Pure Melaleuca (Tea Tree) Essential Oil',
      'Mineral-Rich Bentonite Clay',
      'Cold-Pressed Virgin Coconut & Shea Butter',
      'Peppermint Leaf Extract'
    ],
    benefits: [
      'Unclogs stubborn blackheads and minimizes enlarged pores',
      'Controls excess T-zone oil and removes pollution buildup',
      'Natural peppermint cooling tingle after humid days',
      'No synthetic black dyes or harsh surfactants'
    ],
    scentNotes: {
      top: ['Crisp Peppermint', 'Eucalyptus'],
      heart: ['Pure Tea Tree Leaf', 'Rosemary'],
      base: ['Smoky Bamboo Wood', 'Clean Mineral Clay']
    },
    usageInstructions: 'Ideal for evening deep-cleansing facial and body wash. Massage softly for 30 seconds and rinse thoroughly.',
    isBestseller: false,
    inStock: true
  },
  {
    id: 'soap-avarampoo-multani',
    name: 'Avarampoo & Multani Mitti Golden Glow Soap',
    tamilName: 'ஆவாரம்பூ & முல்தானி மிட்டி பொலிவு சோப்',
    category: 'soaps',
    categoryLabel: 'Bathing Soap',
    price: 175,
    originalPrice: 210,
    weightOrVolume: '125g',
    tag: 'Bridal Glow Ritual',
    rating: 5.0,
    reviewCount: 95,
    image: '/assets/aistudio/image_20261201_221140_24f1c02c.jpg',
    shortDescription: 'Sun-dried golden Avarampoo blossoms with mineral-rich Multani Mitti and saffron butter for radiant skin.',
    fullDescription: 'Inspired by traditional Tamil bridal bath ubtans, bright yellow Avarampoo (Senna auriculata) flowers are dried in mountain breeze and slow-cured with soothing Multani Mitti clay and sweet almond oil to illuminate complexion and cool body heat naturally.',
    ingredients: [
      'Sun-Dried Tenkasi Avarampoo (Senna Auriculata) Blossoms',
      'Pure Refined Multani Mitti (Fuller’s Earth)',
      'Cold-Pressed Sweet Almond Oil',
      'Virgin Coconut Oil & Raw Honey',
      'Saffron & Cardamom Infusion'
    ],
    benefits: [
      'Enhances natural golden radiance and brightens dull skin',
      'Absorbs excess oil while softening skin texture',
      'Gentle micro-exfoliation from fine blossom powder',
      'Cools body warmth during tropical summers'
    ],
    scentNotes: {
      top: ['Sweet Honeyed Blossom'],
      heart: ['Warm Avarampoo Petals', 'Green Cardamom'],
      base: ['Mineral Earth', 'Velvet Almond']
    },
    usageInstructions: 'Work into a creamy golden lather and massage gently across face and arms. Rinse with cool water for an instant clean glow.',
    isBestseller: false,
    inStock: true
  },

  // Laundry Products
  {
    id: 'laundry-citrus-eucalyptus-liquid',
    name: 'Botanical Laundry Wash (Citrus & Eucalyptus)',
    tamilName: 'இயற்கை மூலிகை சலவை திரவம்',
    category: 'laundry',
    categoryLabel: 'Eco Laundry',
    price: 340,
    originalPrice: 395,
    weightOrVolume: '1000ml',
    tag: 'Eco Friendly',
    rating: 4.9,
    reviewCount: 165,
    image: '/assets/aistudio/image_20261201_214837_ae1c5a5e.jpg',
    shortDescription: 'Plant-based liquid laundry detergent powered by soapnuts (Reetha) and Nilgiri eucalyptus essential oil.',
    fullDescription: 'A completely biodegradable, non-toxic concentrated laundry detergent formulated with hand-extracted soapnuts, citrus bio-enzymes, and Nilgiri eucalyptus. Cuts through stubborn perspiration and grime while safeguarding cottons, linens, and baby clothes without chemical residues.',
    ingredients: [
      'Wild Soapnut (Sapindus mukorossi / Reetha) Extract',
      'Nilgiri Eucalyptus Globulus Essential Oil',
      'Cold-Pressed Lemon Peel Terpenes',
      'Coconut-Derived Glucosides',
      'Natural Baking Soda & Sea Salt'
    ],
    benefits: [
      'Zero phosphates, optical brighteners, bleach, or synthetic perfumes',
      'Safe for sensitive skin, infants, and cloth diapers',
      'Protects fabric fibers and preserves vibrant colors',
      'Greywater safe and 100% biodegradable in soil'
    ],
    scentNotes: {
      top: ['Crisp Lemon Peel', 'Wild Lime'],
      heart: ['Nilgiri Eucalyptus', 'Tea Tree Leaf'],
      base: ['Clean White Cotton', 'Fresh Rain']
    },
    usageInstructions: 'For machine wash: Use 30ml (1 capful) for normal load, 45ml for heavy soiled linens. Suitable for both Front Load and Top Load machines as well as hand soaking.',
    isBestseller: true,
    inStock: true
  },
  {
    id: 'laundry-herbal-washing-bar',
    name: 'Artisanal Herbal Laundry Washing Bar (Pack of 2)',
    tamilName: 'பாரம்பரிய கை சலவை சோப் (2 கட்டிகள்)',
    category: 'laundry',
    categoryLabel: 'Eco Laundry',
    price: 140,
    originalPrice: 170,
    weightOrVolume: '200g × 2',
    tag: 'Gentle on Hands',
    rating: 4.8,
    reviewCount: 78,
    image: '/assets/aistudio/image_20261201_215843_033decd1.jpg',
    shortDescription: 'Traditional coconut-oil hand laundry bars enriched with bio-enzymes and lemon zest for tough collars & stains.',
    fullDescription: 'Hand-milled with pure saponified coconut oil, natural lime extract, and neem, this solid laundry bar lifts collar stains and cuff grease effortlessly. Unlike harsh industrial laundry bars, it contains natural vegetable glycerin that keeps hands soft even after prolonged washing.',
    ingredients: [
      'Saponified Pure Coconut Oil',
      'Fresh Lemon & Orange Peel Extracts',
      'Bio-Enzyme Stain Lifters',
      'Neem Leaf Oil',
      'Mineral Washing Soda'
    ],
    benefits: [
      'Leaves hands completely free from peeling or roughness',
      'Effortlessly tackles collar grime, oil stains, and turmeric marks',
      'Gentle on traditional handloom saris, cotton dhotis, and baby wear',
      'Long-lasting solid formula that doesn’t turn mushy'
    ],
    scentNotes: {
      top: ['Zesty Fresh Lemon', 'Citrus Blossom'],
      heart: ['Clean Herbal Steam'],
      base: ['Natural Coconut Hearth']
    },
    usageInstructions: 'Rub directly onto wet collars, cuffs, or stained spots. Gently rub fabric against fabric, let sit for 5 minutes, then rinse with clean water.',
    isBestseller: false,
    inStock: true
  },
  {
    id: 'laundry-linen-lavender-mist',
    name: 'Lavender & Vetiver Linen Mist & Softener',
    tamilName: 'லாவெண்டர் & வெட்டிவேர் துணி நறுமண ஸ்ப்ரே',
    category: 'laundry',
    categoryLabel: 'Eco Laundry',
    price: 290,
    originalPrice: 340,
    weightOrVolume: '500ml',
    tag: 'Anti-Bacterial',
    rating: 4.9,
    reviewCount: 92,
    image: '/assets/aistudio/image_20261201_215838_bfe4c767.jpg',
    shortDescription: 'Plant-based fabric conditioning spray that softens linens, eliminates closet odors, and calms bedtime.',
    fullDescription: 'A versatile botanical finishing spray for fresh laundry, bed linens, pillows, and wardrobes. Blended with organic lavender hydrosol and earthy vetiver to naturally deter moths, smooth wrinkles, and infuse bedroom fabrics with gentle sleep-inducing serenity.',
    ingredients: [
      'Pure French Lavender Hydrosol',
      'Tenkasi Vetiver Root Water',
      'Plant-Derived Vegetable Glycerin',
      'Distilled Grain Alcohol (Preservative)',
      'Pure Lavender Essential Oil'
    ],
    benefits: [
      'Replaces toxic chemical fabric dryer sheets and synthetic sprays',
      'Smooths fabric wrinkles with a quick spritz before ironing or hanging',
      'Infuses bed linens with a calming sleep aroma',
      'Natural antimicrobial freshness'
    ],
    scentNotes: {
      top: ['Fresh French Lavender', 'Sweet Bergamot'],
      heart: ['Chamomile Flower', 'Linen Blossom'],
      base: ['Grounding Vetiver', 'Clean Cedar']
    },
    usageInstructions: 'Mist generously onto clean towels, bedsheets, or curtains from 20cm away. Can also be added to the final rinse cycle or spritzed while steam ironing.',
    isBestseller: false,
    inStock: true
  },

  // Pure Essential Oils
  {
    id: 'oil-nilgiri-eucalyptus',
    name: 'Nilgiri Therapeutic Eucalyptus Essential Oil',
    tamilName: 'நீலகிரி தைலம் (சுத்தமான யூகலிப்டஸ் எண்ணெய்)',
    category: 'oils',
    categoryLabel: 'Essential Oil',
    price: 320,
    originalPrice: 380,
    weightOrVolume: '30ml',
    tag: '100% Pure Steam-Distilled',
    rating: 4.9,
    reviewCount: 204,
    image: '/assets/aistudio/image_20261201_214917_08d764fb.jpg',
    shortDescription: 'Steam-distilled from high-altitude blue gum eucalyptus leaves in the Nilgiri hills. High cineole content.',
    fullDescription: 'Sourced from the pristine misty slopes of the Nilgiris, our eucalyptus oil is slowly steam-distilled to capture 80%+ pure cineole. Celebrated for centuries across South India for seasonal congestion relief, sinus clarity, headache massages, and invigorating household steam.',
    ingredients: [
      '100% Pure Eucalyptus Globulus Leaf Essential Oil (Undiluted, Therapeutic Grade)'
    ],
    benefits: [
      'Instant clearing for sinus congestion and respiratory ease',
      'Soothes tension headaches when blended with a carrier oil',
      'Purifies indoor air and acts as a natural mosquito deterrent',
      'Invigorates mental focus and relieves fatigue'
    ],
    scentNotes: {
      top: ['Intense Camphoraceous', 'Crisp Mint Leaf'],
      heart: ['Fresh Crushed Pine Needle', 'Woody Herbaceous'],
      base: ['Clean Mountain Forest']
    },
    usageInstructions: 'Steam Inhalation: Add 2–3 drops to a bowl of hot steaming water. Diffuser: Add 4–6 drops to ultrasonic room diffuser. Topical: Always dilute 2 drops in 1 teaspoon of coconut or sesame carrier oil before massaging onto temples or chest.',
    isBestseller: true,
    inStock: true
  },
  {
    id: 'oil-royal-mysore-sandalwood',
    name: 'Royal Mysore Sandalwood Essential Oil',
    tamilName: 'மைசூர் சந்தன எண்ணெய் (ஆயுர்வேத தரம்)',
    category: 'oils',
    categoryLabel: 'Essential Oil',
    price: 680,
    originalPrice: 799,
    weightOrVolume: '15ml',
    tag: 'Artisanal Reserve',
    rating: 5.0,
    reviewCount: 138,
    image: '/assets/aistudio/image_20261201_215012_f52332c5.jpg',
    shortDescription: 'Extracted from mature Santalum album heartwood. Deep, grounding, meditative, and soothing for skin.',
    fullDescription: 'The pinnacle of classical Indian aromatics. Extracted using traditional copper alembic steam distillation from ethical sustainable heartwood. Yields a rich, viscous golden oil that deepens with age, revered in temple ceremonies, luxury perfumery, and royal skincare elixirs.',
    ingredients: [
      '100% Pure Santalum Album (Sandalwood) Heartwood Oil'
    ],
    benefits: [
      'Promotes profound spiritual stillness and deep meditation',
      'Diminishes fine lines and dark blemishes when paired with face oil',
      'Exquisite, long-lasting natural royal perfume base note',
      'Deeply calming for nervous tension and emotional agitation'
    ],
    scentNotes: {
      top: ['Soft Warm Amber'],
      heart: ['Sweet Creamy Woods', 'Cardamom Smoke'],
      base: ['Rich Mysore Sandalwood', 'Precious Resins']
    },
    usageInstructions: 'Apply 1 drop diluted with jojoba or kumkumadi oil to the pulse points and collarbones as a personal signature aura. In meditation: diffuse 3 drops in peaceful silence.',
    isBestseller: true,
    inStock: true
  },
  {
    id: 'oil-lemongrass-bergamot',
    name: 'Western Ghats Lemongrass & Bergamot Oil',
    tamilName: 'எலுமிச்சைப் புல் & பெர்கமோட் எண்ணெய்',
    category: 'oils',
    categoryLabel: 'Essential Oil',
    price: 360,
    originalPrice: 420,
    weightOrVolume: '30ml',
    tag: 'Mood Uplifting',
    rating: 4.8,
    reviewCount: 89,
    image: '/assets/aistudio/image_20261201_215839_71e395ea.jpg',
    shortDescription: 'Freshly harvested tropical lemongrass stalks married with cold-pressed bergamot citrus.',
    fullDescription: 'An energizing, mood-elevating aromatherapy blend. The bright, sparkling sunshine note of Italian bergamot merges seamlessly with the earthy, sweet-tart depth of hand-cut Tenkasi lemongrass. Transforms any room into a fresh, cheerful temple sanctuary.',
    ingredients: [
      'Cymbopogon Citratus (Lemongrass) Leaf Oil',
      'Citrus Bergamia (Bergamot) Peel Oil'
    ],
    benefits: [
      'Dispels sluggishness, brain fog, and midday exhaustion',
      'Neutralizes food cooking odors and stale household smells',
      'Naturally discourages flies, gnats, and insects',
      'Stimulates creativity and positive emotional vibrations'
    ],
    scentNotes: {
      top: ['Sparkling Bergamot', 'Crisp Lemon Peel'],
      heart: ['Golden Lemongrass', 'Ginger Lily'],
      base: ['Warm Grassy Earth']
    },
    usageInstructions: 'Diffuser: Add 5–7 drops for active daytime energy. Cleaning: Add 3 drops to your floor mop water for an unforgettable royal fresh home ambiance.',
    isBestseller: false,
    inStock: true
  },
  {
    id: 'oil-french-lavender-cedarwood',
    name: 'Serene French Lavender & Himalayan Cedar Oil',
    tamilName: 'லாவெண்டர் & தேவதாரு இரவு எண்ணெய்',
    category: 'oils',
    categoryLabel: 'Essential Oil',
    price: 420,
    originalPrice: 490,
    weightOrVolume: '30ml',
    tag: 'Restful Sleep',
    rating: 4.9,
    reviewCount: 119,
    image: '/assets/aistudio/image_20261201_215838_2_598bb974.jpg',
    shortDescription: 'Sweet herbal floral lavender layered over warm grounded Himalayan cedarwood for restorative slumber.',
    fullDescription: 'Crafted for evenings of tranquility. True high-altitude lavender relaxes an overactive mind, while the woody warmth of Himalayan cedarwood slows the breathing cycle, easing you naturally into deep, restful slumber.',
    ingredients: [
      'Lavandula Angustifolia (True Lavender) Essential Oil',
      'Cedrus Deodara (Himalayan Cedarwood) Wood Oil'
    ],
    benefits: [
      'Accelerates natural onset of restful, restorative sleep',
      'Helps alleviate evening anxiety and bedtime restlessness',
      'Can be massaged onto soles of feet for reflexology relaxation',
      'Soothes minor skin irritations and insect bites when diluted'
    ],
    scentNotes: {
      top: ['Sweet Floral Lavender', 'Clary Sage'],
      heart: ['Crushed Herbs', 'Wild Chamomile'],
      base: ['Warm Himalayan Cedarwood', 'Soft Amber']
    },
    usageInstructions: 'Diffuse 4 drops in the bedroom 30 minutes before sleep. Rub 1 diluted drop onto pillow corners or wrists.',
    isBestseller: false,
    inStock: true
  },

  // Royal Gift Sets
  {
    id: 'set-golden-lion-heritage',
    name: 'AKMM Golden Lion Royal Heritage Hamper',
    tamilName: 'ஏ.கே.எம்.எம் ராஜ வம்ச பரிசுக் கூடை',
    category: 'gift-sets',
    categoryLabel: 'Gift Set',
    price: 990,
    originalPrice: 1250,
    weightOrVolume: 'Box of 5 Artisanal Items',
    tag: 'Collector Edition',
    rating: 5.0,
    reviewCount: 62,
    image: '/assets/aistudio/image_20261201_215113_386fd0a4.jpg',
    shortDescription: 'Exquisite royal gift chest containing 3 cold-processed soaps, Nilgiri Eucalyptus oil, and Lavender Linen Mist.',
    fullDescription: 'The ultimate signature collection from AKMM Classic. Presented in a handcrafted gold-foiled keepsake box stamped with our iconic Golden Lion crest. Includes: Royal Red Sandalwood Soap (125g), Damask Rose & Khus Soap (125g), Raw Goat Milk & Mountain Honey Soap (125g), Nilgiri Eucalyptus Essential Oil (30ml), and Lavender Linen Softener Mist (500ml).',
    ingredients: [
      'Includes 3 Full-Size Handcrafted Organic Soaps (375g total)',
      '1 Full-Size Nilgiri Therapeutic Eucalyptus Oil (30ml)',
      '1 Full-Size Lavender Linen Mist (500ml)',
      'Handcrafted natural pinewood soap drying tray included as complimentary gift'
    ],
    benefits: [
      'Complete royal personal care and aromatic sanctuary experience',
      'Ideal gift for weddings, housewarmings, festive celebrations, and VIPs',
      'Handsomely wrapped with silk crimson ribbon and golden lion wax seal motif',
      'Saves ₹260 compared to purchasing individual items'
    ],
    scentNotes: {
      top: ['Saffron & Damask Rose'],
      heart: ['Nilgiri Forest & Mysore Sandalwood'],
      base: ['Warm Cedarwood & Golden Honey']
    },
    usageInstructions: 'A complete morning-to-night royal wellness ritual for the body, home, and spirit.',
    isBestseller: true,
    inStock: true
  }
];

export const BRAND_STORY = {
  name: 'AKMM Classic',
  location: 'Tenkasi, Tamil Nadu, India',
  address: 'Vallam Main Road, Opposite to RK Mahal, Tenkasi, Tamil Nadu - 627809',
  phone: '7558828671',
  phoneFormatted: '+91 7558828671',
  whatsappUrl: 'https://wa.me/917558828671?text=Hello%20AKMM%20Classic!%20I%20would%20like%20to%20place%20an%20order%20for%20your%20organic%20products.',
  foundingYear: '2021',
  pillars: [
    {
      title: 'Foot-hill Organic Botanicals',
      desc: 'Sourced directly from native herbs, flowers, and trees nurtured by the pristine rainwater of the Western Ghats mountain range around Tenkasi.'
    },
    {
      title: '45-Day Slow Cold Curing',
      desc: 'Our bathing soaps are never boiled or mass-extruded. They cure naturally for six weeks, preserving active botanical enzymes and rich natural glycerin.'
    },
    {
      title: 'Pure Steam Distillation',
      desc: 'Every drop of our essential oils is extracted through gentle steam alembics without chemical solvents, artificial fragrance, or petroleum fillers.'
    },
    {
      title: 'Gentle Eco Laundry Science',
      desc: 'Harnessing the cleansing saponins of wild soapnuts and citrus bio-enzymes to protect garments, hands, and groundwater.'
    }
  ],
  certifications: [
    '100% Organic Ingredients',
    'Cold-Pressed Virgin Oils',
    'Zero Sulfates & Zero Parabens',
    'Cruelty-Free & Plant-Based',
    'Handcrafted in Tenkasi'
  ]
};

export interface OrganicIngredient {
  id: string;
  name: string;
  tamilName: string;
  botanicalName: string;
  origin: string;
  category: 'Purifying' | 'Hydrating' | 'Glow & Radiance' | 'Aromatherapy' | 'Base Oil';
  benefit: string;
  description: string;
  accentColor: string;
  searchKeyword: string;
}

export const ORGANIC_INGREDIENTS: OrganicIngredient[] = [
  {
    id: 'ing-neem',
    name: 'Wild Neem & Holy Tulsi',
    tamilName: 'வேம்பு & துளசி',
    botanicalName: 'Azadirachta indica & Ocimum tenuiflorum',
    origin: 'Tenkasi Organic Farms',
    category: 'Purifying',
    benefit: 'Antibacterial Skin Shield & Acne Clarity',
    description: 'Cold-pressed neem seed oil and shade-dried leaves deliver natural nimbin and azadirachtin to keep pores clean and blemish-free.',
    accentColor: '#3B6E24',
    searchKeyword: 'Neem'
  },
  {
    id: 'ing-aloe',
    name: 'Fresh Aloe Vera Gel',
    tamilName: 'சோற்றுக்கற்றாழை',
    botanicalName: 'Aloe barbadensis miller',
    origin: 'Western Ghats Foothills',
    category: 'Hydrating',
    benefit: 'Deep Cooling Moisture & Sun Soothing',
    description: 'Hand-filleted inner leaf gel rich in polysaccharides and Vitamin E restores hydration to sensitive, sun-exposed skin.',
    accentColor: '#2E8B57',
    searchKeyword: 'Aloe'
  },
  {
    id: 'ing-rose',
    name: 'Damask & Paneer Rose',
    tamilName: 'பன்னீர் ரோஜா இதழ்கள்',
    botanicalName: 'Rosa damascena',
    origin: 'Dindigul & Tenkasi Gardens',
    category: 'Hydrating',
    benefit: 'Gentle Toning, Calmness & Petal Glow',
    description: 'Fragrant fresh rose petals and hydrosol naturally balance skin pH, calm redness, and impart an uplifting floral aroma.',
    accentColor: '#D41450',
    searchKeyword: 'Rose'
  },
  {
    id: 'ing-sandalwood',
    name: 'Red Sandalwood & Saffron',
    tamilName: 'செஞ்சந்தனம் & குங்குமப்பூ',
    botanicalName: 'Pterocarpus santalinus & Crocus sativus',
    origin: 'Eastern & Western Reserves / Kashmir',
    category: 'Glow & Radiance',
    benefit: 'Complexion Brightening & Tan Removal',
    description: 'Cooling red sandalwood powder combined with pure saffron stigmas restores natural golden luminosity and even skin tone.',
    accentColor: '#A8321E',
    searchKeyword: 'Sandalwood'
  },
  {
    id: 'ing-turmeric',
    name: 'Wild Kasturi Manjal',
    tamilName: 'கஸ்தூரி மஞ்சள்',
    botanicalName: 'Curcuma aromatica',
    origin: 'Wild Western Ghats Harvest',
    category: 'Glow & Radiance',
    benefit: 'Non-Staining Antioxidant Radiance',
    description: 'Aromatic wild turmeric revered in South Indian bathing rituals for smoothing texture and boosting healthy skin immunity.',
    accentColor: '#D99A24',
    searchKeyword: 'Turmeric'
  },
  {
    id: 'ing-coconut-shea',
    name: 'Virgin Coconut & Shea Butter',
    tamilName: 'செக்கு தேங்காய் எண்ணெய் & ஷியா',
    botanicalName: 'Cocos nucifera & Vitellaria paradoxa',
    origin: 'Pollachi & Tenkasi Groves',
    category: 'Base Oil',
    benefit: 'Creamy Natural Glycerin Lather',
    description: 'Cold-pressed wooden chekku coconut oil forms the rich creamy base of every AKMM bar, preserving 100% natural glycerin.',
    accentColor: '#B87A14',
    searchKeyword: 'Coconut'
  },
  {
    id: 'ing-kuppaimeni',
    name: 'Kuppaimeni & Avarampoo',
    tamilName: 'குப்பைமேனி & ஆவாரம்பூ',
    botanicalName: 'Acalypha indica & Senna auriculata',
    origin: 'Rural Tamil Nadu Meadows',
    category: 'Purifying',
    benefit: 'Traditional Siddha Blemish Remedy',
    description: 'Time-honored Tamil medicinal herbs gently detoxify troubled skin and nourish hair & body with natural botanical enzymes.',
    accentColor: '#7A4C32',
    searchKeyword: 'Kuppaimeni'
  },
  {
    id: 'ing-eucalyptus',
    name: 'Nilgiri Eucalyptus & Reetha',
    tamilName: 'நீலகிரி தைலம் & பூந்திக்கொட்டை',
    botanicalName: 'Eucalyptus globulus & Sapindus mukorossi',
    origin: 'Nilgiri Blue Mountains',
    category: 'Aromatherapy',
    benefit: 'Therapeutic Breathing & Eco Laundry Power',
    description: 'Steam-distilled eucalyptus oil and wild soapnut saponins cleanse linens and clear sinuses naturally without harsh chemicals.',
    accentColor: '#256D4C',
    searchKeyword: 'Eucalyptus'
  }
];

