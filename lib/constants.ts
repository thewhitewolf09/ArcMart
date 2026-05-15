export const NAV_LINKS = [
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/suppliers', label: 'For Suppliers' },
  { href: '/service-providers', label: 'For Professionals' },
  { href: '/about', label: 'About' },
] as const

export const HERO_STATS = [
  { value: 1200, label: 'On the Waitlist', suffix: '+' },
  { value: 150, label: 'Verified Suppliers', suffix: '+' },
  { value: 80, label: 'Professionals', suffix: '+' },
] as const

export const PROBLEMS = [
  {
    icon: 'AlertTriangle',
    title: 'No price transparency',
    description:
      "You never know if you're being overcharged until it's too late. Quotes are guesswork.",
  },
  {
    icon: 'Shuffle',
    title: 'Fragmented vendors',
    description:
      "Tiles here, plumbing there, electrician from a friend's referral. Zero coordination.",
  },
  {
    icon: 'ShieldOff',
    title: 'Zero accountability',
    description:
      'Contractors disappear. Suppliers ghost. No recourse, no records, no recourse.',
  },
  {
    icon: 'GitBranch',
    title: 'Design meets execution gap',
    description:
      'Beautiful plans from architects that nobody maps to actual procurement or budgets.',
  },
] as const

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Generate Your Plan',
    description:
      'AI creates 2D + 3D floor plans based on your plot size, budget and requirements. Free for up to 3 variants.',
    icon: 'Cpu',
  },
  {
    step: '02',
    title: 'Discover Verified Suppliers',
    description:
      'Click any element in your plan — tiles, fittings, windows — and instantly see verified local suppliers with real price ranges.',
    icon: 'Store',
  },
  {
    step: '03',
    title: 'Book Trusted Professionals',
    description:
      'Hire verified plumbers, electricians, contractors and more. Escrow-backed payments. Rated and accountable.',
    icon: 'BadgeCheck',
  },
] as const

export const AUDIENCES = [
  {
    icon: 'Home',
    title: 'Homeowners',
    description:
      'Planning a new build or renovation? Get your plan, find suppliers, hire professionals — all in one place.',
    href: '/join',
  },
  {
    icon: 'Package',
    title: 'Material Suppliers',
    description:
      'Reach high-intent homeowners actively planning their build. Verified listings. Real leads.',
    href: '/suppliers',
  },
  {
    icon: 'HardHat',
    title: 'Service Professionals',
    description:
      'Get a steady stream of local jobs. Plumbers, electricians, painters, contractors — all welcome.',
    href: '/service-providers',
  },
  {
    icon: 'Building2',
    title: 'Real Estate Consultants',
    description:
      'Connect with homeowners at the exact moment they are making property decisions.',
    href: '/join',
  },
] as const

export const FEATURES = [
  {
    icon: 'Cpu',
    title: 'AI Floor Plan Generator',
    description: '2D and 3D plans generated in seconds from your requirements.',
  },
  {
    icon: 'MousePointerClick',
    title: 'Clickable Plan Commerce',
    description: 'Every element in your plan links to real, verified suppliers.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Verified Supplier Network',
    description: 'GST verified, rated, and response-guaranteed suppliers only.',
  },
  {
    icon: 'IndianRupee',
    title: 'Transparent Pricing',
    description: 'Real market rate ranges — not vague estimates or ballparks.',
  },
  {
    icon: 'Lock',
    title: 'Escrow-Backed Payments',
    description: 'Money is protected until work is confirmed complete.',
  },
  {
    icon: 'FileText',
    title: 'Detailed BoQ Reports',
    description: 'Line-item cost breakdowns for contractor negotiations.',
  },
] as const

export const EARLY_ACCESS_BULLETS = [
  'Free AI floor plan generation (up to 3 variants)',
  'Priority access at launch',
  'Free detailed BoQ report for first 500 signups',
] as const

export const MARQUEE_ITEMS = [
  'Floor Plans',
  'Verified Tiles',
  'Plumbing Suppliers',
  'Electrical Contractors',
  'Interior Designers',
  'Civil Labour',
  'Real Estate Consultants',
  'Modular Kitchen',
  'Bathroom Fittings',
  'Painters',
  'Architects',
  'Sanitary Ware',
  'Structural Engineers',
  'Vastu Consultants',
] as const

export const FAQS = [
  {
    question: 'When will ArcMart launch?',
    answer:
      "We're targeting a launch in select cities by late 2026. Early waitlist members will be the first to get access — often weeks before the public launch.",
  },
  {
    question: 'Is the AI floor plan really free?',
    answer:
      "Yes. During early access, homeowners on the waitlist get up to 3 AI-generated floor plan variants at no cost. This is our way of showing you what ArcMart can do before you spend a rupee.",
  },
  {
    question: 'How are suppliers verified?',
    answer:
      "All suppliers on ArcMart go through GST verification, business registration checks, and a review of their product catalogue. We also track response rates and ratings from homeowners post-launch.",
  },
  {
    question: 'How does payment protection work?',
    answer:
      "ArcMart uses an escrow model — your payment is held securely and released to the supplier or professional only after you confirm the work or delivery is complete to your satisfaction.",
  },
  {
    question: 'Which cities will be available at launch?',
    answer:
      "We're starting with Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, and Chennai. More cities will follow rapidly based on waitlist demand — sign up and help us prioritize your city.",
  },
  {
    question: "I'm a supplier — what does early access mean for me?",
    answer:
      "Early suppliers get 6 months of free listing (worth up to ₹9,999), priority placement in search results, and direct access to our team to shape the supplier experience before launch.",
  },
  {
    question: "I'm a plumber/electrician — how do I get jobs through ArcMart?",
    answer:
      "Sign up as a Service Professional. We'll match you with homeowners in your area who need your trade. No bidding wars — you get genuine job leads with escrow-backed payment assurance.",
  },
  {
    question: 'Is there a mobile app?',
    answer:
      "A mobile app for iOS and Android is in development alongside the web platform. Waitlist members will get early beta access to the app when it's ready.",
  },
] as const

export const BLOG_POSTS = [
  {
    slug: 'estimate-construction-cost-1000-sqft-delhi',
    title: 'How to estimate construction cost for a 1,000 sqft house in Delhi',
    excerpt:
      'Breaking down the real numbers behind building a home in Delhi NCR — from civil work to finishing, with current 2026 rates.',
    date: '2026-04-15',
    readTime: '8 min read',
    category: 'Cost Guides',
  },
  {
    slug: '5-things-check-before-hiring-contractor-india',
    title: '5 things to check before hiring a contractor in India',
    excerpt:
      'Most homeowners skip these checks and end up with disputes. Here is a simple checklist that protects your money and your home.',
    date: '2026-04-08',
    readTime: '6 min read',
    category: 'Homeowner Tips',
  },
  {
    slug: 'vastu-tips-modern-home-layouts',
    title: 'Vastu tips for modern home layouts',
    excerpt:
      'Applying Vastu principles does not have to conflict with contemporary design. Here is how to balance both intelligently.',
    date: '2026-03-28',
    readTime: '5 min read',
    category: 'Design',
  },
  {
    slug: 'justdial-contractor-quote-full-story',
    title: "Why your JustDial contractor quote doesn't tell the full story",
    excerpt:
      'The quote you get from directory listings is often a foot-in-the-door price. We explain what gets added later — and how to avoid it.',
    date: '2026-03-20',
    readTime: '7 min read',
    category: 'Industry Insights',
  },
  {
    slug: 'understanding-boq-before-you-build',
    title: 'Understanding the Bill of Quantities (BoQ) before you build',
    excerpt:
      'A BoQ is the single most important document in your construction project. Here is what it includes, and why you need one before talking to any contractor.',
    date: '2026-03-10',
    readTime: '9 min read',
    category: 'Cost Guides',
  },
  {
    slug: 'arcmart-escrow-payment-protects-homeowners',
    title: "How ArcMart's escrow payment system protects homeowners",
    excerpt:
      'Prepaying contractors is a risk most homeowners take without knowing it. Our escrow model changes that — here is exactly how it works.',
    date: '2026-03-01',
    readTime: '5 min read',
    category: 'Platform',
  },
] as const

export const SUPPLIER_TIERS = [
  {
    name: 'Basic',
    price: '₹1,999',
    period: '/month',
    features: [
      'Verified supplier badge',
      'Up to 50 leads/month',
      'Basic analytics dashboard',
      'Standard search placement',
    ],
    cta: 'Get Started Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '₹4,999',
    period: '/month',
    features: [
      'Everything in Basic',
      'Unlimited leads',
      'Priority search placement',
      'Plan-contextual visibility',
      'Response rate badge',
      'Dedicated account support',
    ],
    cta: 'Join Waitlist',
    highlighted: true,
  },
  {
    name: 'Elite',
    price: '₹9,999',
    period: '/month',
    features: [
      'Everything in Pro',
      'Top-of-category placement',
      'Homepage feature slots',
      'Advanced analytics & insights',
      'Early access to new features',
      'Quarterly business review',
    ],
    cta: 'Join Waitlist',
    highlighted: false,
  },
] as const

export const CITIES = [
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Lucknow',
  'Other',
] as const

export const PROJECT_TYPES = [
  'New Build',
  'Renovation',
  'Interior Only',
] as const

export const PLOT_SIZES = [
  'Below 500 sqft',
  '500–1000 sqft',
  '1000–1500 sqft',
  '1500–2500 sqft',
  'Above 2500 sqft',
] as const

export const BUDGET_RANGES = [
  'Below Rs.10L',
  'Rs.10–25L',
  'Rs.25–50L',
  'Rs.50–80L',
  'Above Rs.80L',
] as const

export const TIMELINES = [
  '0–3 months',
  '3–6 months',
  '6–12 months',
  'Just exploring',
] as const

export const TRADES = [
  'Plumber',
  'Electrician',
  'Painter',
  'Civil Labour',
  'Mason',
  'Carpenter',
  'Interior Contractor',
  'Civil Contractor',
  'Other',
] as const

export const BUSINESS_CATEGORIES = [
  'Tiles & Flooring',
  'Bathroom Fittings',
  'Kitchen Fittings',
  'Doors & Windows',
  'Paints',
  'Electrical',
  'Plumbing Materials',
  'Roofing',
  'Modular Kitchen',
  'False Ceiling',
  'Other',
] as const

export const TEAM_SIZES = ['Solo', '2–5', '5–15', '15–50', '50+'] as const

export const AVG_PROJECT_SIZES = [
  'Below Rs.5L',
  'Rs.5–15L',
  'Rs.15–50L',
  'Rs.50L+',
] as const
