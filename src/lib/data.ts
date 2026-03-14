export const siteConfig = {
  name: "Fix-It Right Plumbing",
  phone: "1300 349 489",
  email: "info@fixitrightplumbing.com.au",
  tagline: "Professional Plumbing Services in Melbourne, Geelong & Canberra",
  license: "VIC License #48934",
};

export const stats = {
  reviews: "3,384+",
  rating: "4.9",
  calloutFee: "$0",
  yearsExperience: "15+",
};

export const services = [
  {
    id: "emergency-plumbing",
    name: "Emergency Plumbing",
    shortName: "Emergency",
    description: "24/7 emergency plumbing services for urgent repairs. We're available around the clock to handle burst pipes, severe leaks, and plumbing emergencies.",
    icon: "AlertCircle",
    featured: true,
  },
  {
    id: "blocked-drains",
    name: "Blocked Drains",
    shortName: "Blocked Drains",
    description: "Professional drain clearing using high-pressure water jetting and CCTV inspection. We clear blockages fast and identify underlying issues.",
    icon: "Droplets",
    featured: true,
  },
  {
    id: "hot-water-systems",
    name: "Hot Water Systems",
    shortName: "Hot Water",
    description: "Installation, repair, and replacement of all hot water system types including electric, gas, solar, and heat pump systems.",
    icon: "Flame",
    featured: true,
  },
  {
    id: "leak-detection",
    name: "Leak Detection",
    shortName: "Leak Detection",
    description: "Advanced leak detection technology to find hidden leaks without damaging your property. We locate and repair leaks quickly.",
    icon: "Search",
    featured: true,
  },
  {
    id: "gas-fitting",
    name: "Gas Fitting",
    shortName: "Gas Fitting",
    description: "Licensed gas fitters for all gas appliance installations, repairs, and safety checks. Ensuring your gas systems are safe and compliant.",
    icon: "Gauge",
    featured: true,
  },
  {
    id: "toilet-repairs",
    name: "Toilet Repairs",
    shortName: "Toilet Repairs",
    description: "Expert toilet repairs and replacements. We fix running toilets, blocked toilets, cistern issues, and complete toilet installations.",
    icon: "Bath",
    featured: true,
  },
  {
    id: "pipe-relining",
    name: "Pipe Relining",
    shortName: "Pipe Relining",
    description: "No-dig pipe repair solution that restores damaged pipes from the inside. Saves time, money, and minimizes disruption to your property.",
    icon: "Wrench",
    featured: false,
  },
  {
    id: "sewer-repairs",
    name: "Sewer Repairs",
    shortName: "Sewer Repairs",
    description: "Complete sewer line repairs and replacements. We handle tree root intrusion, collapsed pipes, and sewer blockages.",
    icon: "Construction",
    featured: false,
  },
  {
    id: "drain-cleaning",
    name: "Drain Cleaning",
    shortName: "Drain Cleaning",
    description: "Professional drain cleaning services to prevent blockages and maintain healthy plumbing systems throughout your property.",
    icon: "Sparkles",
    featured: false,
  },
  {
    id: "tap-repairs",
    name: "Tap Repairs",
    shortName: "Tap Repairs",
    description: "Repair and replacement of dripping taps, mixer taps, and outdoor taps. We fix leaks and improve water efficiency.",
    icon: "Droplet",
    featured: false,
  },
  {
    id: "bathroom-plumbing",
    name: "Bathroom Plumbing",
    shortName: "Bathroom",
    description: "Complete bathroom plumbing services including renovations, installations, and repairs for showers, baths, basins, and more.",
    icon: "ShowerHead",
    featured: false,
  },
  {
    id: "kitchen-plumbing",
    name: "Kitchen Plumbing",
    shortName: "Kitchen",
    description: "Kitchen plumbing installation and repairs including sinks, dishwashers, garbage disposals, and water filtration systems.",
    icon: "UtensilsCrossed",
    featured: false,
  },
];

export const serviceAreas = [
  {
    id: "melbourne",
    name: "Melbourne",
    state: "VIC",
    slug: "plumber-melbourne",
    description: "Servicing all Melbourne suburbs with fast, reliable plumbing services. From the CBD to outer suburbs, we've got Melbourne covered.",
    suburbs: ["CBD", "South Melbourne", "North Melbourne", "St Kilda", "Richmond", "Carlton", "Fitzroy", "Brunswick", "Footscray", "Doncaster"],
  },
  {
    id: "geelong",
    name: "Geelong",
    state: "VIC",
    slug: "plumber-geelong",
    description: "Local Geelong plumbers providing expert services across the Geelong region. Fast response times and local knowledge.",
    suburbs: ["Geelong CBD", "Newtown", "Belmont", "Highton", "Geelong West", "Corio", "Bell Park", "Norlane", "Lara", "Ocean Grove"],
  },
  {
    id: "canberra",
    name: "Canberra",
    state: "ACT",
    slug: "plumber-canberra",
    description: "Trusted Canberra plumbers serving the ACT region. Professional plumbing services for homes and businesses across Canberra.",
    suburbs: ["Civic", "Belconnen", "Woden", "Tuggeranong", "Gungahlin", "Fyshwick", "Kingston", "Manuka", "Braddon", "Turner"],
  },
];

export const reviews = [
  {
    id: 1,
    name: "Sarah M.",
    location: "Melbourne",
    rating: 5,
    text: "Excellent service! The plumber arrived within an hour of my call and fixed our blocked drain quickly. Very professional and reasonably priced. Highly recommend!",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "James T.",
    location: "Geelong",
    rating: 5,
    text: "Had a burst pipe emergency at 2am and they were at my door within 45 minutes. Saved us from major water damage. Can't thank them enough!",
    date: "1 month ago",
  },
  {
    id: 3,
    name: "Michelle K.",
    location: "Canberra",
    rating: 5,
    text: "Great experience from start to finish. They replaced our old hot water system and the new one works perfectly. Fair pricing and clean workmanship.",
    date: "3 weeks ago",
  },
  {
    id: 4,
    name: "David L.",
    location: "Melbourne",
    rating: 5,
    text: "Very impressed with the professionalism and expertise. They used CCTV to find a hidden leak and fixed it without digging up our yard. Amazing technology!",
    date: "1 week ago",
  },
  {
    id: 5,
    name: "Emma R.",
    location: "Geelong",
    rating: 5,
    text: "The team was punctual, friendly, and efficient. They explained everything clearly and didn't try to upsell unnecessary services. Will definitely use again!",
    date: "2 months ago",
  },
  {
    id: 6,
    name: "Robert P.",
    location: "Canberra",
    rating: 5,
    text: "Outstanding service for our gas fitting needs. Licensed, insured, and very thorough with safety checks. Peace of mind knowing it's done right.",
    date: "1 month ago",
  },
];

export const faqs = [
  {
    question: "Do you offer 24/7 emergency plumbing services?",
    answer: "Yes, we provide 24/7 emergency plumbing services across Melbourne, Geelong, and Canberra. Our team is available around the clock to handle urgent plumbing issues like burst pipes, severe leaks, blocked drains, and gas emergencies.",
  },
  {
    question: "What is your call-out fee?",
    answer: "We offer $0 call-out fees for standard appointments during business hours. For after-hours and emergency call-outs, a small fee may apply. We always provide upfront pricing before any work begins.",
  },
  {
    question: "Are your plumbers licensed and insured?",
    answer: "Absolutely! All our plumbers are fully licensed, insured, and experienced professionals. We maintain all required certifications and stay up-to-date with industry standards and regulations.",
  },
  {
    question: "How quickly can you respond to emergencies?",
    answer: "For emergencies, we aim to arrive within 60 minutes in metro areas. Our rapid response team is strategically located across Melbourne, Geelong, and Canberra to ensure fast service when you need it most.",
  },
  {
    question: "Do you provide free quotes?",
    answer: "Yes, we provide free, no-obligation quotes for all plumbing work. We believe in transparent pricing and will explain all costs upfront before starting any job.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash, credit cards, debit cards, EFTPOS, and bank transfers. Payment is due upon completion of the work unless other arrangements have been made.",
  },
  {
    question: "Do you offer warranties on your work?",
    answer: "Yes, we stand behind our work with comprehensive warranties. Labor is typically warranted for 12 months, and manufacturer warranties apply to all parts and fixtures we install.",
  },
  {
    question: "Can you help with bathroom and kitchen renovations?",
    answer: "Yes, our team handles all plumbing aspects of bathroom and kitchen renovations. From rough-ins to final fixtures, we work with your builder or can recommend trusted contractors.",
  },
];

export const whyChooseUs = [
  {
    title: "24/7 Emergency",
    description: "Available round-the-clock",
    icon: "Clock",
  },
  {
    title: "Licensed & Insured",
    description: "Qualified professionals",
    icon: "Shield",
  },
  {
    title: "3,384+ Reviews",
    description: "Trusted by thousands",
    icon: "Star",
  },
  {
    title: "$0 Call-Out Fee",
    description: "During business hours",
    icon: "DollarSign",
  },
];

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Locations", href: "#", hasDropdown: true },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const footerLinks = {
  services: [
    { name: "Emergency Plumbing", href: "/services#emergency-plumbing" },
    { name: "Blocked Drains", href: "/services#blocked-drains" },
    { name: "Hot Water Systems", href: "/services#hot-water-systems" },
    { name: "Leak Detection", href: "/services#leak-detection" },
    { name: "Gas Fitting", href: "/services#gas-fitting" },
    { name: "All Services", href: "/services" },
  ],
  areas: [
    { name: "Plumber Melbourne", href: "/plumber-melbourne" },
    { name: "Plumber Geelong", href: "/plumber-geelong" },
    { name: "Plumber Canberra", href: "/plumber-canberra" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Reviews", href: "/#reviews" },
    { name: "FAQ", href: "/#faq" },
  ],
};
