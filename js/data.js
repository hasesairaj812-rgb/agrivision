/* ==========================================================================
   AgriVision — Structured Agricultural Knowledge Base
   Localized for Sangamner / Ahilyanagar, Maharashtra (India)
   All prices & costs are clearly marked indicative values for demonstration.
   ========================================================================== */

window.AGRIVISION_DATA = {
  crops: [
    {
      id: 'onion',
      name: 'Onion (Red)',
      localName: 'कांदा (लाल / रांगडा)',
      season: 'Rabi',
      image: 'assets/crop-onion.jpg',
      shortDesc: 'Signature cash crop of Sangamner–Nashik belt with strong storage and export value.',
      sowingWindow: 'Oct – Dec (Rabi) / Jun – Jul (Kharif)',
      durationDays: '110 – 130 days',
      soil: 'Well-drained loamy / black',
      soilMatch: ['loamy', 'black'],
      ph: '6.0 – 7.0',
      waterNeed: 'Medium (Drip best)',
      spacing: '15 cm × 10 cm',
      seedPerAcreKg: 3.5,
      npk: '40:20:20 kg/acre basal + split Nitrogen',
      yieldPerAcreQ: 110,
      costPerAcre: 36000,
      marketPriceQ: 2150,
      irrigation: 'Stop irrigation 15 days before harvest for better curing and storage life.',
      pests: [
        'Thrips (tiny silvery streaks) — use blue sticky traps + neem oil (3 ml/L).',
        'Purple blotch — ensure good drainage & spray Mancozeb or recommended fungicide on advisory.'
      ],
      harvestTip: 'Harvest when 50–70% of tops fall over naturally; cure bulbs in shade for 7–10 days.'
    },
    {
      id: 'sugarcane',
      name: 'Sugarcane',
      localName: 'ऊस (को-८६०३२)',
      season: 'Perennial',
      image: 'assets/crop-sugarcane.jpg',
      shortDesc: 'High-biomass commercial crop central to Sangamner cooperative sugar mills.',
      sowingWindow: 'Jan – Feb (Suru) / Oct – Nov (Pre-seasonal)',
      durationDays: '12 – 14 months',
      soil: 'Deep fertile black soil',
      soilMatch: ['black', 'loamy'],
      ph: '6.5 – 7.5',
      waterNeed: 'High (Sub-surface drip)',
      spacing: '120 cm × 30 cm',
      seedPerAcreKg: 2800,
      npk: '100:45:45 kg/acre in 4 split doses',
      yieldPerAcreQ: 450,
      costPerAcre: 54000,
      marketPriceQ: 315,
      irrigation: 'Use alternate-furrow or drip fertigation to save up to 40% water and boost sugar recovery.',
      pests: [
        'Early shoot borer — light earthing-up and Trichogramma cards.',
        'White grub — soil drenching / pheromone traps during monsoon emergence.'
      ],
      harvestTip: 'Harvest at peak brix reading (18–20%) and deliver fresh within 24 hours to avoid weight loss.'
    },
    {
      id: 'pomegranate',
      name: 'Pomegranate',
      localName: 'डाळिंब (भगवा)',
      season: 'Perennial',
      image: 'assets/crop-pomegranate.jpg',
      shortDesc: 'Dryland-friendly high-value orchard crop prized for ruby Bhagwa fruit quality.',
      sowingWindow: 'Jun – Aug (Plantation) / Bahar regulation',
      durationDays: '150 – 170 days/bahar',
      soil: 'Light to medium loamy',
      soilMatch: ['loamy', 'red', 'sandy'],
      ph: '6.5 – 7.5',
      waterNeed: 'Low – Medium (Drip)',
      spacing: '4.5 m × 3.0 m',
      seedPerAcreKg: 300,
      npk: 'Balanced fertigation + micronutrients (B, Zn)',
      yieldPerAcreQ: 58,
      costPerAcre: 72000,
      marketPriceQ: 6800,
      irrigation: 'Avoid sudden heavy irrigation after dry stress to prevent fruit cracking.',
      pests: [
        'Bacterial blight (telya) — prune infected twigs & maintain orchard sanitation.',
        'Fruit borer — bag young fruits or install pheromone traps.'
      ],
      harvestTip: 'Pick fruits with metallic ring sound when tapped and deep glossy red rind.'
    },
    {
      id: 'wheat',
      name: 'Wheat',
      localName: 'गहू (लोकवन / एचडी-२९६७)',
      season: 'Rabi',
      image: 'assets/crop-wheat.jpg',
      shortDesc: 'Reliable winter staple ideal for cool nights and moderate irrigation schedules.',
      sowingWindow: 'Nov 1 – Dec 15',
      durationDays: '115 – 125 days',
      soil: 'Heavy black to clay loam',
      soilMatch: ['black', 'loamy'],
      ph: '6.0 – 7.5',
      waterNeed: 'Medium (5–6 irrigations)',
      spacing: '22.5 cm row spacing',
      seedPerAcreKg: 42,
      npk: '48:24:16 kg/acre with CRI-stage top dressing',
      yieldPerAcreQ: 22,
      costPerAcre: 16500,
      marketPriceQ: 2680,
      irrigation: 'Crown Root Initiation (21 days) and flowering stages are most critical for grain yield.',
      pests: [
        'Aphids — encourage ladybird beetles or spot-spray neem extract.',
        'Rust disease — choose resistant varieties like Phule Samadhan.'
      ],
      harvestTip: 'Harvest once grain turns golden-hard with ~12–14% moisture for clean threshing.'
    },
    {
      id: 'tomato',
      name: 'Tomato',
      localName: 'टोमॅटो (हायब्रिड)',
      season: 'Kharif',
      image: 'assets/crop-tomato.jpg',
      shortDesc: 'Fast-cycle vegetable crop suited to staking, mulching, and drip fertigation.',
      sowingWindow: 'Jun – Jul / Oct – Nov / Feb',
      durationDays: '95 – 115 days',
      soil: 'Sandy loam to rich black',
      soilMatch: ['loamy', 'sandy', 'black'],
      ph: '6.0 – 6.8',
      waterNeed: 'Medium (Drip + mulch)',
      spacing: '90 cm × 45 cm',
      seedPerAcreKg: 0.15,
      npk: '50:30:30 kg/acre + Calcium nitrate sprays',
      yieldPerAcreQ: 160,
      costPerAcre: 46000,
      marketPriceQ: 1450,
      irrigation: 'Silver-black plastic mulch cuts evaporation by ~30% and suppresses weeds.',
      pests: [
        'Whitefly / Leaf curl virus — insect-proof nursery net + yellow sticky traps.',
        'Early blight — avoid overhead watering and ensure airflow through staking.'
      ],
      harvestTip: 'Pick at breaker-pink stage for distant mandi transport; firm red for local sales.'
    },
    {
      id: 'grapes',
      name: 'Grapes',
      localName: 'द्राक्षे (थॉमसन सीडलेस)',
      season: 'Perennial',
      image: 'assets/crop-grapes.jpg',
      shortDesc: 'Premium export-oriented vineyard crop thriving in sunny, low-humidity winters.',
      sowingWindow: 'Oct (Fruit pruning) / Apr (Foundation)',
      durationDays: '130 – 145 days after pruning',
      soil: 'Well-drained medium black',
      soilMatch: ['loamy', 'red', 'black'],
      ph: '6.5 – 7.5',
      waterNeed: 'Medium (Drip required)',
      spacing: '2.4 m × 1.2 m',
      seedPerAcreKg: 1300,
      npk: 'Soil-test guided NPK + Magnesium & Boron',
      yieldPerAcreQ: 95,
      costPerAcre: 115000,
      marketPriceQ: 5400,
      irrigation: 'Keep moisture steady during berry sizing; taper gently before sugar build-up.',
      pests: [
        'Downy mildew — proactive copper/bio-fungicide schedule during foggy mornings.',
        'Mealybug — stem-bark cleaning and biological predator release.'
      ],
      harvestTip: 'Verify 16–18° Brix sweetness using a refractometer before bunch harvesting.'
    },
    {
      id: 'soybean',
      name: 'Soybean',
      localName: 'सोयाबीन (JS-335 / फूले किमया)',
      season: 'Kharif',
      image: 'assets/crop-soybean.jpg',
      shortDesc: 'Nitrogen-fixing monsoon legume that improves soil health for the next Rabi crop.',
      sowingWindow: 'Jun 15 – Jul 10 (after 75–100 mm rain)',
      durationDays: '95 – 105 days',
      soil: 'Medium to heavy black',
      soilMatch: ['black', 'loamy'],
      ph: '6.0 – 7.0',
      waterNeed: 'Low (Rainfed + 1 protective)',
      spacing: '45 cm × 5 cm',
      seedPerAcreKg: 26,
      npk: '12:24:12 kg/acre + Rhizobium seed treatment',
      yieldPerAcreQ: 11,
      costPerAcre: 14000,
      marketPriceQ: 4750,
      irrigation: 'Protect crop at pod-filling stage if monsoon withdraws early.',
      pests: [
        'Girdle beetle & semilooper — bird perches + pheromone monitoring.',
        'Yellow mosaic — remove infected plants early to stop whitefly spread.'
      ],
      harvestTip: 'Harvest quickly once 90% of pods turn yellow-brown to prevent shattering losses.'
    },
    {
      id: 'bajra',
      name: 'Pearl Millet (Bajra)',
      localName: 'बाजरी (शांती / धनशक्ती)',
      season: 'Kharif',
      image: 'assets/crop-bajra.jpg',
      shortDesc: 'Climate-resilient dryland grain delivering food security and nutritious cattle fodder.',
      sowingWindow: 'Jun 20 – Jul 25',
      durationDays: '80 – 90 days',
      soil: 'Light sandy loam / shallow red',
      soilMatch: ['sandy', 'red', 'loamy'],
      ph: '5.5 – 7.5',
      waterNeed: 'Very Low (Drought hardy)',
      spacing: '45 cm × 15 cm',
      seedPerAcreKg: 1.8,
      npk: '24:12:12 kg/acre with FYM compost',
      yieldPerAcreQ: 13,
      costPerAcre: 9200,
      marketPriceQ: 2520,
      irrigation: 'One protective irrigation at grain-setting doubles yield in dry spells.',
      pests: [
        'Downy mildew — use certified treated hybrid seed.',
        'Shoot fly — sow early right after onset of monsoon.'
      ],
      harvestTip: 'Cut earheads when grain feels hard; sun-dry on clean tarpaulin before threshing.'
    },
    {
      id: 'cotton',
      name: 'Cotton',
      localName: 'कापूस',
      season: 'Zaid',
      image: 'assets/crop-cotton.jpg',
      shortDesc: 'Summer-to-monsoon fiber crop suited to deep black soil and integrated pest care.',
      sowingWindow: 'May (Irrigated) – Jun (Rainfed)',
      durationDays: '150 – 175 days',
      soil: 'Deep black cotton soil',
      soilMatch: ['black'],
      ph: '6.0 – 8.0',
      waterNeed: 'Medium (Drip preferred)',
      spacing: '120 cm × 45 cm',
      seedPerAcreKg: 0.9,
      npk: '48:24:24 kg/acre + Magnesium foliar spray',
      yieldPerAcreQ: 10,
      costPerAcre: 24000,
      marketPriceQ: 7150,
      irrigation: 'Critical irrigation at square formation and boll development prevents boll shedding.',
      pests: [
        'Pink bollworm — pheromone traps (5/acre) and avoid extending crop beyond Feb.',
        'Sucking pests — grow border trap crops like cowpea or marigold.'
      ],
      harvestTip: 'Pick dry fully opened bolls in morning hours; store separately by grade.'
    }
  ],

  calendar: [
    {
      month: 'Jan', season: 'Rabi', temp: '12° – 28°C',
      focus: 'Cool winter growth & vineyard ripening. Protect tender foliage from morning dew and fog.',
      sow: ['Suru sugarcane planting', 'Early summer groundnut prep'],
      irrigate: ['Light morning irrigation for wheat (CRI/booting)', 'Balanced drip for onion bulbs'],
      watch: ['Downy mildew in grapes', 'Onion thrips & purple blotch'],
      harvest: ['Kharif cotton final picking', 'Early Rabi vegetables']
    },
    {
      month: 'Feb', season: 'Rabi', temp: '15° – 31°C',
      focus: 'Bulb sizing in onion and grain filling in wheat as daytime temperatures begin rising.',
      sow: ['Summer tomato & cucumber nursery', 'Fodder maize'],
      irrigate: ['Maintain steady soil moisture in wheat', 'Stop onion water 15 days pre-harvest'],
      watch: ['Aphids in wheat', 'Mites in pomegranate orchards'],
      harvest: ['Grape export harvest begins', 'Early sown wheat & gram']
    },
    {
      month: 'Mar', season: 'Zaid', temp: '19° – 35°C',
      focus: 'Peak Rabi harvest and summer soil solarization to naturally suppress soil pests.',
      sow: ['Summer moong / cowpea', 'Fodder bajra'],
      irrigate: ['Deep drip scheduling during hot afternoons', 'Mulch young orchard basins'],
      watch: ['Fruit cracking in pomegranate', 'Stored onion rotting moisture check'],
      harvest: ['Main Rabi wheat & chickpea', 'Peak Rabi onion harvest']
    },
    {
      month: 'Apr', season: 'Zaid', temp: '22° – 38°C',
      focus: 'Post-harvest curing, farm equipment servicing, and foundation pruning in vineyards.',
      sow: ['Nursery beds for early tomato', 'Green manure (Dhaincha) planning'],
      irrigate: ['Night or early morning drip to cut evaporation', 'Check dripper clogging'],
      watch: ['Sunburn on pomegranate fruits', 'Pink bollworm carryover residue'],
      harvest: ['Late grape bunches', 'Summer leafy vegetables']
    },
    {
      month: 'May', season: 'Zaid', temp: '24° – 40°C',
      focus: 'Soil testing month! Deep summer ploughing and farmyard manure (FYM) mixing.',
      sow: ['Pre-monsoon irrigated cotton', 'Kharif onion nursery preparation'],
      irrigate: ['Critical survival watering for orchards', 'Repair farm ponds before rains'],
      watch: ['Termite & white grub pupae exposed by ploughing'],
      harvest: ['Summer moong pods', 'Dry onion grading & chawl storage']
    },
    {
      month: 'Jun', season: 'Kharif', temp: '23° – 34°C',
      focus: 'Monsoon onset! Sow Kharif crops only after 75–100 mm cumulative rainfall.',
      sow: ['Soybean (with Rhizobium treatment)', 'Bajra & Kharif tomato transplanting'],
      irrigate: ['Ensure open drainage channels to avoid waterlogging'],
      watch: ['Seedling damping-off in nurseries', 'Shoot fly in early bajra'],
      harvest: ['Early summer vegetables']
    },
    {
      month: 'Jul', season: 'Kharif', temp: '21° – 30°C',
      focus: 'Active vegetative growth, timely weeding (20–30 DAS), and gap filling.',
      sow: ['Late bajra', 'Pomegranate orchard new plantation'],
      irrigate: ['Rainfed crops — use supplemental drip only if dry spell > 12 days'],
      watch: ['Soybean girdle beetle & semilooper', 'Tomato whitefly / leaf curl'],
      harvest: ['Green fodder cuts']
    },
    {
      month: 'Aug', season: 'Kharif', temp: '21° – 29°C',
      focus: 'Flowering & pod-setting stage — critical for nutrient sprays and pest traps.',
      sow: ['Rangda onion nursery preparation', 'Rabi planning & seed sourcing'],
      irrigate: ['Protect flowering soybean & cotton if monsoon pauses'],
      watch: ['Bacterial blight (telya) in pomegranate', 'Fall armyworm in maize'],
      harvest: ['Early Kharif tomato pickings']
    },
    {
      month: 'Sep', season: 'Kharif', temp: '20° – 30°C',
      focus: 'Late monsoon showers replenish groundwater. Prepare beds for Rabi sowing.',
      sow: ['Pre-seasonal sugarcane prep', 'Marigold for festive market'],
      irrigate: ['One final protective irrigation for late soybean pod fill'],
      watch: ['Early blight in tomato', 'Bollworm pheromone count in cotton'],
      harvest: ['Bajra earheads', 'Early Kharif soybean']
    },
    {
      month: 'Oct', season: 'Rabi', temp: '18° – 31°C',
      focus: 'Major transition month — fruit pruning in grapes and Rabi land preparation.',
      sow: ['Rabi onion nursery & early transplanting', 'Pre-seasonal sugarcane'],
      irrigate: ['Pre-sowing irrigation for gram & wheat beds'],
      watch: ['Downy mildew after late showers', 'Sucking pests on cotton'],
      harvest: ['Main Kharif soybean harvest', 'Kharif onion digging']
    },
    {
      month: 'Nov', season: 'Rabi', temp: '14° – 29°C',
      focus: 'Prime Rabi sowing window! Ideal cool soil temperatures ensure strong germination.',
      sow: ['Wheat (Lokwan / HD-2967)', 'Rabi onion transplanting', 'Chickpea (Harbhara)'],
      irrigate: ['First CRI irrigation for wheat at Day 21', 'Light drip for new onion seedlings'],
      watch: ['Thrips in transplanted onion', 'Fruit borer in pomegranate'],
      harvest: ['First cotton pickings', 'Late tomato batches']
    },
    {
      month: 'Dec', season: 'Rabi', temp: '11° – 27°C',
      focus: 'Winter vegetative vigour — apply split nitrogen safely and monitor dew.',
      sow: ['Late wheat (before Dec 15)', 'Leafy winter greens'],
      irrigate: ['Schedule irrigation during midday sun during cold waves'],
      watch: ['Frost alert on tender grapes & tomatoes', 'Wheat rust scouting'],
      harvest: ['Pomegranate Mrig bahar picking', 'Mid-season cotton']
    }
  ],

  weatherFallback: {
    source: 'Demo · Sangamner',
    currentTemp: 26,
    condition: 'Clear & Breezy',
    humidity: 44,
    wind: 11,
    rainChance: 8,
    advisory: 'Low wind and dry foliage between 7:00–10:00 AM offer a good window for preventive bio-spraying on onion & wheat.',
    forecast: [
      { day: 'Today', icon: '☀️', desc: 'Sunny & clear', high: 28, low: 14 },
      { day: 'Wed', icon: '🌤️', desc: 'Partly cloudy', high: 29, low: 15 },
      { day: 'Thu', icon: '⛅', desc: 'Mild morning fog', high: 27, low: 13 },
      { day: 'Fri', icon: '☀️', desc: 'Bright & dry', high: 29, low: 14 },
      { day: 'Sat', icon: '🌬️', desc: 'Gentle NE breeze', high: 26, low: 12 }
    ]
  },

  mandiRates: [
    { crop: 'Onion (Red)', market: 'Sangamner APMC', category: 'Vegetable', price: 2150, change: 4.9, trend: [1950, 1980, 2020, 2010, 2080, 2110, 2150] },
    { crop: 'Pomegranate (Bhagwa)', market: 'Ahilyanagar APMC', category: 'Fruit', price: 6800, change: 2.3, trend: [6450, 6500, 6600, 6580, 6690, 6750, 6800] },
    { crop: 'Wheat (Lokwan)', market: 'Sangamner APMC', category: 'Grain', price: 2680, change: 0.8, trend: [2640, 2650, 2645, 2660, 2660, 2670, 2680] },
    { crop: 'Tomato (Hybrid)', market: 'Narayangaon APMC', category: 'Vegetable', price: 1450, change: -5.2, trend: [1620, 1600, 1560, 1530, 1510, 1490, 1450] },
    { crop: 'Soybean (Yellow)', market: 'Kopargaon APMC', category: 'Oilseed', price: 4750, change: 1.5, trend: [4620, 4640, 4660, 4690, 4680, 4720, 4750] },
    { crop: 'Cotton (Long Staple)', market: 'Rahuri APMC', category: 'Fiber', price: 7150, change: 0.0, trend: [7150, 7140, 7160, 7150, 7150, 7145, 7150] },
    { crop: 'Bajra (Desi)', market: 'Sangamner APMC', category: 'Grain', price: 2520, change: 1.2, trend: [2460, 2475, 2480, 2490, 2495, 2510, 2520] },
    { crop: 'Grapes (Green)', market: 'Nashik / Pimpalgaon', category: 'Fruit', price: 5400, change: 3.1, trend: [5100, 5150, 5180, 5240, 5300, 5360, 5400] }
  ],

  schemes: [
    {
      id: 'pm-kisan',
      name: 'PM-KISAN Samman Nidhi',
      scope: 'Central',
      category: ['small', 'marginal', 'all'],
      benefit: '₹6,000 / year directly to bank account',
      summary: 'Direct income support in three equal ₹2,000 installments for eligible landholding farmer families across India.',
      docs: 'Aadhaar, Land record (7/12 extract), Bank account linked with NPCI, e-KYC.',
      url: 'https://pmkisan.gov.in/'
    },
    {
      id: 'pmfby',
      name: 'PM Fasal Bima Yojana (PMFBY)',
      scope: 'Central',
      category: ['small', 'tenant', 'all'],
      benefit: 'Crop insurance at 1.5%–2% farmer premium',
      summary: 'Affordable financial shield against droughts, unseasonal rain, hailstorms, pests, and post-harvest crop loss.',
      docs: 'Aadhaar, 7/12 & 8A extract, Bank passbook, Sowing certificate (Peera Pahani).',
      url: 'https://pmfby.gov.in/'
    },
    {
      id: 'mahadbt',
      name: 'MahaDBT Farmer Portal',
      scope: 'Maharashtra',
      category: ['horticulture', 'small', 'all'],
      benefit: 'Up to 50%–80% subsidy on drip & machinery',
      summary: 'Single Maharashtra window for drip/sprinkler micro-irrigation, tractors, polyhouses, shade-nets, and onion storage sheds.',
      docs: 'Aadhaar, 7/12 & 8A, Caste certificate (if applicable), GST quotation for equipment.',
      url: 'https://mahadbt.maharashtra.gov.in/'
    },
    {
      id: 'namo-shetkari',
      name: 'Namo Shetkari Mahasanman Nidhi',
      scope: 'Maharashtra',
      category: ['small', 'marginal', 'all'],
      benefit: 'Additional ₹6,000 / year state support',
      summary: 'Maharashtra state top-up matching PM-KISAN, giving eligible farmers a combined ₹12,000 annual income boost.',
      docs: 'Active PM-KISAN registration, Aadhaar-seeded active bank account.',
      url: 'https://mahadbt.maharashtra.gov.in/'
    },
    {
      id: 'kcc',
      name: 'Kisan Credit Card (KCC)',
      scope: 'Central',
      category: ['tenant', 'dairy', 'all'],
      benefit: 'Crop loans at effective ~4% interest rate',
      summary: 'Timely working capital for seeds, fertilizers, dairy/fishery feed, and harvest costs with prompt-repayment interest subvention.',
      docs: 'Aadhaar, PAN, Land record or tenancy proof, Passport photos, Bank KYC.',
      url: 'https://www.myscheme.gov.in/schemes/kcc'
    },
    {
      id: 'enam',
      name: 'e-NAM National Agri Market',
      scope: 'Central',
      category: ['horticulture', 'youth', 'all'],
      benefit: 'Transparent online bidding across mandis',
      summary: 'Links APMC mandis nationwide so farmers can compare real prices, receive digital receipts, and get direct bank settlement.',
      docs: 'Farmer registration at local APMC, Bank account, Aadhaar, Contact number.',
      url: 'https://enam.gov.in/web/'
    }
  ],

  symptomChecker: {
    onion: {
      yellow: {
        issue: 'Nitrogen Deficiency or Root Rot',
        severity: 'Moderate',
        steps: [
          'Check field drainage immediately — avoid standing water around onion necks.',
          'Apply light balanced top-dressing (Urea + micronutrient mix) if roots are white and healthy.',
          'If basal plate is soft/brown, drench with Trichoderma viride bio-fungicide.'
        ]
      },
      silver: {
        issue: 'Onion Thrips Infestation',
        severity: 'High',
        steps: [
          'Place 10–12 blue sticky traps per acre at canopy height.',
          'Spray neem oil (10,000 ppm at 2 ml/L) during cool early morning hours.',
          'Rotate recommended systemic spray only if thrips count exceeds 30 per plant.'
        ]
      },
      spots: {
        issue: 'Purple Blotch / Fungal Blight',
        severity: 'High',
        steps: [
          'Avoid late evening overhead watering that prolongs leaf wetness.',
          'Ensure proper row airflow and remove heavily infected dry leaves.',
          'Consult local Krishi Seva Kendra for preventive Mancozeb / Azoxystrobin spray.'
        ]
      }
    },
    tomato: {
      yellow: {
        issue: 'Early Blight or Magnesium Deficiency',
        severity: 'Moderate',
        steps: [
          'Prune lower yellowing leaves touching wet soil to cut fungal splash.',
          'Spray 1% Magnesium sulphate if veins remain green while blades turn yellow.',
          'Keep mulch intact around root zone.'
        ]
      },
      curl: {
        issue: 'Leaf Curl Virus (Whitefly Spread)',
        severity: 'High',
        steps: [
          'Uproot and destroy severely stunted curled plants right away.',
          'Install yellow sticky traps (15/acre) to reduce whitefly population.',
          'Spray neem seed kernel extract (5%) every 7 days preventively.'
        ]
      },
      spots: {
        issue: 'Bacterial Spot / Late Blight',
        severity: 'High',
        steps: [
          'Stake plants off the ground for better sunlight penetration.',
          'Switch strictly to drip irrigation near the stem base.',
          'Follow local advisory for copper oxychloride preventive spray.'
        ]
      }
    },
    wheat: {
      yellow: {
        issue: 'Iron / Zinc Deficiency or Water Stress',
        severity: 'Low – Moderate',
        steps: [
          'Check moisture at 15 cm soil depth — irrigate if dry during CRI or tillering.',
          'Apply foliar spray of chelated Zinc (0.5%) if leaf tips show chlorosis.',
          'Top-dress recommended Nitrogen after irrigation.'
        ]
      },
      spots: {
        issue: 'Leaf / Yellow Rust',
        severity: 'High',
        steps: [
          'Inspect undersides of leaves for orange-yellow powdery pustules.',
          'Avoid excessive Nitrogen which encourages tender susceptible foliage.',
          'Next season plant rust-resistant varieties like Phule Samadhan.'
        ]
      },
      curl: {
        issue: 'Aphid Colonies on Earheads',
        severity: 'Moderate',
        steps: [
          'Do not rush harsh pesticides if ladybird beetles are visibly controlling aphids.',
          'Spray 5% neem oil emulsion on field borders first.',
          'Monitor grain-filling ears every 3 days during warm spells.'
        ]
      }
    },
    pomegranate: {
      spots: {
        issue: 'Bacterial Blight (Telya)',
        severity: 'High',
        steps: [
          'Prune and burn infected twigs/fruits outside the orchard immediately.',
          'Sterilize pruning secateurs with bleach/alcohol solution between trees.',
          'Follow strict orchard sanitation and rest-period nutrient balance.'
        ]
      },
      cracks: {
        issue: 'Irregular Moisture & Boron Deficiency',
        severity: 'Moderate',
        steps: [
          'Keep drip irrigation frequency uniform rather than heavy sudden watering.',
          'Apply foliar Boron spray (Solubor 1 g/L) at fruit development stage.',
          'Use organic mulch to buffer soil moisture swings.'
        ]
      },
      yellow: {
        issue: 'Wilt / Nematode Root Stress',
        severity: 'High',
        steps: [
          'Dig a small root pit to inspect knots or dark fungal vascular streaks.',
          'Enrich basin soil with neem cake + Trichoderma enriched FYM.',
          'Avoid deep root injury during weeding.'
        ]
      }
    }
  },

  helplines: [
    { name: 'Kisan Call Centre (Toll-Free)', detail: '24×7 Marathi / Hindi / English agri advisory', phone: '1800-180-1551' },
    { name: 'PM-KISAN Helpdesk', detail: 'Installment, e-KYC & bank seeding status', phone: '155261' },
    { name: 'Crop Insurance (PMFBY) Helpline', detail: 'Report crop loss within 72 hours of calamity', phone: '14447' },
    { name: 'MPKV Rahuri Agri University (Nearby)', detail: 'Seed tech, soil testing & Ahilyanagar KVK desk', phone: '02426-243223' },
    { name: 'Sangamner Taluka Agri Office', detail: 'Local MahaDBT verification & subsidy desk', phone: '02425-225312' }
  ],

  faqs: [
    {
      q: 'Are the weather and mandi prices live?',
      a: 'Weather includes a live one-click Open-Meteo fetch (no API key needed) for Sangamner coordinates. When offline, it automatically falls back to realistic local averages. Mandi rates are indicative reference values — always confirm daily rates at your local APMC or e-NAM before selling.'
    },
    {
      q: 'How does the Crop Profit Estimator calculate returns?',
      a: 'It converts your entered land area (Acres, Hectares, or Guntha) to acres, applies a realistic soil-compatibility and irrigation yield multiplier (drip typically boosts yield by ~15% and cuts water waste), estimates input cost, and subtracts total cost from expected market revenue.'
    },
    {
      q: 'Is my saved farm plan or question stored online?',
      a: 'No personal data leaves your browser. Bookmarked crops, saved government schemes, and your Ask-AgriVision notes are saved locally in your browser using localStorage — completely private and zero sign-up needed.'
    },
    {
      q: 'Can I switch the website between English and Marathi?',
      a: 'Yes! Click the “EN / मराठी” toggle in the top navigation bar at any time to switch major headings, navigation, labels, and disclaimers instantly.'
    },
    {
      q: 'Which crops are best suited for Sangamner & Ahilyanagar?',
      a: 'Red & Rangda onion, pomegranate (Bhagwa), sugarcane, grapes, wheat, soybean, bajra, tomato, and cotton are among the most productive regional choices depending on soil depth and water availability.'
    }
  ],

  fertilizers: [
    {
      id: 'urea', name: 'Neem-Coated Urea', localName: 'युरिया (निम कोटेड)', category: 'Nitrogen',
      npkRatio: '46-0-0', dosePerAcre: '45 – 90 kg / acre (split)',
      bestCrops: 'Wheat, Sugarcane, Onion, Cotton',
      applicationTiming: 'Apply in 2–3 split doses after light irrigation (CRI / vegetative stage).',
      approxPriceBag: 266,
      safetyTip: 'Never broadcast on dry hot soil or waterlogged beds — reduces nitrogen loss.'
    },
    {
      id: 'dap', name: 'DAP (Di-Ammonium Phosphate)', localName: 'डीएपी (१८:४६:०)', category: 'Phosphorus',
      npkRatio: '18-46-0', dosePerAcre: '40 – 50 kg / acre',
      bestCrops: 'Soybean, Wheat, Onion, Tomato',
      applicationTiming: 'Basal dose placed 4–5 cm beside/below seed at sowing or transplanting.',
      approxPriceBag: 1350,
      safetyTip: 'Avoid mixing DAP directly with lime or alkaline wood ash before application.'
    },
    {
      id: 'mop', name: 'MOP (Muriate of Potash)', localName: 'एमओपी / पोटॅश (०:०:६०)', category: 'Potassium',
      npkRatio: '0-0-60', dosePerAcre: '20 – 35 kg / acre',
      bestCrops: 'Onion, Pomegranate, Grapes, Sugarcane',
      applicationTiming: 'Basal dose or split fertigation during bulb/fruit sizing for firmness & shelf life.',
      approxPriceBag: 1700,
      safetyTip: 'Prefer SOP (0-0-50) over MOP in chloride-sensitive vineyards & saline soils.'
    },
    {
      id: 'ssp', name: 'Single Super Phosphate (SSP)', localName: 'एसएसपी (सिं. सुपर फॉस्फेट)', category: 'Phosphorus',
      npkRatio: '0-16-0 + 11% S', dosePerAcre: '100 – 150 kg / acre',
      bestCrops: 'Onion, Soybean, Groundnut, Bajra',
      applicationTiming: 'Incorporate into soil during final harrowing before sowing.',
      approxPriceBag: 450,
      safetyTip: 'Ideal source of Sulphur (11%) & Calcium (19%) for stronger onion pungency and oilseeds.'
    },
    {
      id: 'complex-102626', name: 'NPK 10:26:26 Complex', localName: '१०:२६:२६ संयुक्त खत', category: 'Complex NPK',
      npkRatio: '10-26-26', dosePerAcre: '50 – 75 kg / acre',
      bestCrops: 'Tomato, Onion, Pomegranate, Grapes',
      applicationTiming: 'Use as basal balanced starter or during early flowering transition.',
      approxPriceBag: 1470,
      safetyTip: 'Base exact quantity on a Soil Health Card test to avoid over-spending on Phosphorus.'
    },
    {
      id: 'vermicompost', name: 'Vermicompost / Well-Rotted FYM', localName: 'गांडूळ खत / शेणखत', category: 'Organic',
      npkRatio: '1.5-0.8-1.2', dosePerAcre: '1 – 2 tonnes / acre',
      bestCrops: 'All crops & fruit orchards',
      applicationTiming: 'Mix thoroughly into soil 15 days before sowing or around orchard drip zones.',
      approxPriceBag: 350,
      safetyTip: 'Improves soil microbes, water holding capacity, and boosts chemical fertilizer efficiency.'
    },
    {
      id: 'neem-cake', name: 'Neem Seed Cake', localName: 'निंबोळी पेंड', category: 'Organic',
      npkRatio: '4-1-1.5', dosePerAcre: '100 – 150 kg / acre',
      bestCrops: 'Pomegranate, Tomato, Onion, Grapes',
      applicationTiming: 'Basal soil mix around root zones before planting or bahar treatment.',
      approxPriceBag: 850,
      safetyTip: 'Naturally suppresses nematodes, white grubs, and soil-borne fungal stress.'
    },
    {
      id: 'micro-mix', name: 'Chelated Boron & Zinc Mix', localName: 'बोरॉन व झिंक सूक्ष्म अन्नद्रव्ये', category: 'Micronutrient',
      npkRatio: 'Zn 12% / B 20%', dosePerAcre: '100–250 g/acre foliar (1 g/L)',
      bestCrops: 'Pomegranate, Grapes, Tomato, Wheat',
      applicationTiming: 'Early morning foliar spray at flowering & fruit-set stages.',
      approxPriceBag: 520,
      safetyTip: 'Never exceed recommended foliar concentration; spray during cool hours (7–10 AM).'
    }
  ],

  climateZones: [
    {
      id: 'sangamner-kharif', region: 'Sangamner Rain-Shadow Belt', season: 'Kharif (Jun – Sep)',
      avgTempC: '21° – 32°C', rainfallMm: '380 – 520 mm', humidityRange: '65% – 85%',
      soilType: 'Medium black to light red soil', bestCrops: 'Soybean, Bajra, Kharif Tomato, Pomegranate',
      advisory: 'Sow only after 75–100 mm cumulative monsoon rain. Keep open field drainage and prepare farm ponds for dry spells.'
    },
    {
      id: 'sangamner-rabi', region: 'Pravara River Valley', season: 'Rabi (Oct – Feb)',
      avgTempC: '12° – 29°C', rainfallMm: '25 – 60 mm', humidityRange: '38% – 62%',
      soilType: 'Deep fertile black & loamy', bestCrops: 'Red Onion, Wheat, Chickpea, Grapes',
      advisory: 'Cool nights favor strong bulb sizing & grain fill. Watch for morning dew triggering downy mildew in grapes and thrips in onion.'
    },
    {
      id: 'sangamner-zaid', region: 'Eastern Ahilyanagar Dryland', season: 'Zaid (Mar – May)',
      avgTempC: '23° – 40°C', rainfallMm: '10 – 30 mm', humidityRange: '22% – 45%',
      soilType: 'Shallow sandy to deep black', bestCrops: 'Summer Moong, Cotton (May irrigated), Fodder',
      advisory: 'High evaporation demands early-morning/night drip irrigation and plastic/organic mulching. Best window for deep summer ploughing & soil testing.'
    },
    {
      id: 'sahyadri-foothill', region: 'Akole–Sahyadri Foothills', season: 'Annual Microclimate',
      avgTempC: '15° – 31°C', rainfallMm: '900 – 1400 mm', humidityRange: '55% – 88%',
      soilType: 'Lateritic / red loamy', bestCrops: 'Sugarcane, Vegetables, Rice, Orchards',
      advisory: 'Higher rainfall supports lush biomass and perennial water recharge; prioritize fungal prevention and raised-bed drainage.'
    }
  ]
};
