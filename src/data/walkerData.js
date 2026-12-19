import { additionalServices } from './additionalServices';

export const companyDetails = {
  name: "Walker General Contractors",
  shortName: "WGC",
  tagline: "Custom Home Builds & Premium Renovations in North Vancouver & Greater Vancouver",
  owner: "Kyle Walker",
  ownerTitle: "Founder & Principal Builder",
  ownerBio: "Kyle pursued his passion for construction and project management at BCIT in 2006. With over 18+ years of dedicated general contracting expertise and 180+ completed projects across the North Shore and Vancouver, Kyle and the WGC team deliver transparent budgeting, flawless craftsmanship, and zero-headache residential and commercial builds.",
  phone: "604-781-7785",
  phoneFormatted: "(604) 781-7785",
  email: "info@walkergeneralcontractors.ca",
  address: "409 - 1330 Marine Drive",
  city: "North Vancouver",
  province: "BC",
  postalCode: "V7P 1T4",
  country: "Canada",
  stats: [
    { label: "Completed Projects", value: "180+" },
    { label: "Years Experience", value: "18+" },
    { label: "Client Satisfaction", value: "100%" },
    { label: "BC Home Warranty", value: "2-5-10" }
  ],
  serviceAreas: [
    "North Vancouver",
    "West Vancouver",
    "Vancouver Westside",
    "Burnaby",
    "Coquitlam",
    "Port Coquitlam",
    "Richmond",
    "New Westminster",
    "Langley"
  ]
};

export const services = [
  {
    id: "custom-homes",
    title: "Custom Home Building",
    category: "Build",
    icon: "Home",
    summary: "High-performance, architecturally stunning custom homes tailored to your lifestyle, lot topography, and built to exceed BC Energy Step Code standards.",
    features: [
      "Fixed-price transparent budgeting",
      "End-to-end municipal permit management",
      "BC 2-5-10 Residential Home Warranty",
      "Dedicated senior site superintendent"
    ],
    bgImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "full-renovations",
    title: "Full Home Renovations",
    category: "Renovation",
    icon: "Building2",
    summary: "Complete gut-renovations, structural wall removals, and floorplan reconfigurations that breathe modern luxury into aging properties.",
    features: [
      "Structural steel beam installation",
      "Asbestos testing & safe remediation",
      "Complete electrical & plumbing repipes",
      "Open-concept layout transformations"
    ],
    bgImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "basement-suites",
    title: "Basement Suites & ADUs",
    category: "Renovation",
    icon: "Layers",
    summary: "Convert dark underutilized basements into bright, legal secondary suites, premium home theatres, or high-yield rental properties.",
    features: [
      "Soundproofing & resilient channel insulation",
      "Separate entrance excavation & drainage",
      "City permit management & occupancy sign-off",
      "High-ceiling underpinning & daylight windows"
    ],
    bgImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "luxury-kitchens",
    title: "Luxury Kitchen Renovations",
    category: "Renovation",
    icon: "ChefHat",
    summary: "Chef-grade custom kitchens with quartz waterfall islands, custom cabinetry, pantry extensions, and intelligent ambient lighting.",
    features: [
      "Custom solid wood & lacquer cabinetry",
      "Quartzite & marble waterfall counters",
      "Sub-Zero & Wolf appliance integration",
      "Concealed hidden pantries & coffee bars"
    ],
    bgImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "bathroom-spa",
    title: "Spa Bathroom Renovations",
    category: "Renovation",
    icon: "Bath",
    summary: "Transform standard bathrooms into tranquil spa sanctuaries with heated tile floors, curbless rain showers, and freestanding tubs.",
    features: [
      "Schluter-KERDI waterproofing warranty",
      "Electric & hydronic radiant floor heating",
      "Curbless walk-in showers & linear drains",
      "Floating double vanities & LED mirrors"
    ],
    bgImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "exterior-renovations",
    title: "Exterior Renovations",
    category: "Renovation",
    icon: "Building2",
    summary: "Total facade transformations, high-efficiency window upgrades, and premium weather-resistant siding installations for BC's climate.",
    features: [
      "James Hardie & natural cedar siding",
      "Triple-pane high efficiency windows",
      "Rain-screen system engineering",
      "Custom timber-frame entryways"
    ],
    bgImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "painting",
    title: "Interior & Exterior Painting",
    category: "Specialty",
    icon: "Layers",
    summary: "Flawless, ultra-durable paint applications using premium commercial-grade coatings for both interior walls and exterior facades.",
    features: [
      "Level 5 drywall finishing & prep",
      "Benjamin Moore & Sherwin Williams",
      "Dustless sanding technology",
      "Weather-resistant exterior sealing"
    ],
    bgImage: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "flooring",
    title: "Premium Flooring",
    category: "Specialty",
    icon: "Layers",
    summary: "High-end flooring installations including wide-plank European white oak, heated large-format tile, and polished concrete.",
    features: [
      "Engineered & solid hardwood install",
      "Self-leveling & acoustic underlays",
      "Seamless flush floor transitions",
      "Custom stair tread manufacturing"
    ],
    bgImage: "https://images.unsplash.com/photo-1581858326456-7871b6d194c5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "framing-foundations",
    title: "Framing & Foundations",
    category: "Build",
    icon: "Hammer",
    summary: "Heavy structural timber framing, custom engineered roof trusses, and seismically reinforced concrete foundations.",
    features: [
      "Structural steel & heavy timber",
      "Seismic anchoring & retrofitting",
      "Custom forming & concrete pours",
      "Complex architectural roof framing"
    ],
    bgImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "landscaping",
    title: "Landscaping & Hardscaping",
    category: "Specialty",
    icon: "Home",
    summary: "Complete outdoor living transformations featuring architectural retaining walls, outdoor kitchens, and ambient landscape lighting.",
    features: [
      "Architectural concrete retaining walls",
      "Interlocking pavers & stone patios",
      "Custom built outdoor kitchens & firepits",
      "Low-voltage landscape lighting"
    ],
    bgImage: "https://images.unsplash.com/photo-1558904541-efa843a96f09?auto=format&fit=crop&w=1200&q=80"
  },
  ...additionalServices
];

export const portfolioProjects = [
  {
    id: 1,
    title: "Edgemont Village Modern Estate",
    location: "Edgemont, North Vancouver",
    category: "Custom Build",
    year: "2024",
    sqft: "4,800 sq ft",
    timeline: "14 months",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    description: "A striking modern cedar and glass custom residence featuring floor-to-ceiling glass, floating oak staircase, radiant hydronic heating, and seamless indoor-outdoor patio integration.",
    highlights: ["BC Step Code 4 Net Zero Ready", "Floor-to-ceiling glass facade", "Custom wine cellaring room", "Curbless outdoor patio transitions"]
  },
  {
    id: 2,
    title: "Deep Cove Coastal Transformation",
    location: "Deep Cove, North Vancouver",
    category: "Full Renovation",
    year: "2024",
    sqft: "3,600 sq ft",
    timeline: "8 months",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    description: "Complete interior overhaul of a 1970s oceanfront home. Opened sightlines to Indian Arm, installed a double-island kitchen, and added a spa-inspired primary ensuite with private deck access.",
    highlights: ["Seismic retrofit & steel beam insertion", "Commercial glass folding doors", "Custom rift-sawn white oak millwork", "Marine-grade exterior cedar cladding"]
  },
  {
    id: 3,
    title: "Lonsdale Craftsman Modernization",
    location: "Central Lonsdale, North Vancouver",
    category: "Renovation & Addition",
    year: "2023",
    sqft: "3,200 sq ft",
    timeline: "6 months",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
    description: "Preserved original heritage charm while extending the rear floorplan with a 900 sq ft two-story modern addition and legal lower-level suite.",
    highlights: ["Legal basement suite permit approval", "High-efficiency heat pump installation", "Open-plan main floor reconfiguration", "Custom quartz kitchen island"]
  },
  {
    id: 4,
    title: "British Properties View Residence",
    location: "West Vancouver",
    category: "Custom Build",
    year: "2023",
    sqft: "6,200 sq ft",
    timeline: "18 months",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    description: "Luxury hillside home cantilevered over West Vancouver slopes, boasting panoramic Burrard Inlet view decks, infinity pool integration, and smart home automation.",
    highlights: ["Rock-anchored concrete foundation", "Smart Lutron lighting & blinds", "Sub-Zero professional kitchen", "Custom infinity edge pool deck"]
  },
  {
    id: 5,
    title: "Lynn Valley Infill Laneway House",
    location: "Lynn Valley, North Vancouver",
    category: "Laneway House",
    year: "2024",
    sqft: "950 sq ft",
    timeline: "5 months",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    description: "Architectural 2-bedroom laneway home tucked neatly into a deep Lynn Valley property. Modern Scandinavian minimalist design with vaulted ceilings.",
    highlights: ["Maximised 1.5 story loft layout", "Independent electrical sub-meter", "EV charging station outlet", "Full rental permit certification"]
  },
  {
    id: 6,
    title: "Marine Drive Commercial Boutique",
    location: "North Vancouver",
    category: "Commercial",
    year: "2023",
    sqft: "2,400 sq ft",
    timeline: "3 months",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    description: "High-end commercial interior fit-out on Marine Drive including custom acoustic slat walls, custom polished concrete, and architectural lighting fixtures.",
    highlights: ["Night-shift fast-track timeline", "ADA accessible washrooms", "Custom LED ceiling grids", "Commercial HVAC balancing"]
  }
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery & Site Feasibility",
    desc: "We review your property, municipal bylaws (District vs City of North Van), budget goals, and site topography to assess feasibility and establish transparent expectations."
  },
  {
    step: "02",
    title: "Architectural Plans & Fixed Estimate",
    desc: "Working with top Vancouver architects or your preferred design team, we engineer detailed 3D plans, material specs, and a fixed line-item budget proposal with zero hidden fees."
  },
  {
    step: "03",
    title: "Permitting & Municipal Approvals",
    desc: "Kyle and our team handle 100% of municipal permit submissions, environmental drainage reviews, tree protection plans, and engineering sign-offs."
  },
  {
    step: "04",
    title: "Precision Build & Trade Management",
    desc: "Our vetted Red Seal carpenters and master trades execute the build with daily site logs, weekly photo progress updates, and strict adherence to BC Building Code & Energy Step Standards."
  },
  {
    step: "05",
    title: "Handover & 2-5-10 Warranty",
    desc: "Rigorous quality checklist inspection, white-glove deep clean, key handover, and full enrollment into BC's 2-5-10 Residential Home Warranty."
  }
];

export const testimonials = [
  {
    quote: "Kyle and Walker General Contractors turned our dated 1980s North Vancouver house into an absolute dream home. They kept the budget transparent from day one, completed a week ahead of schedule, and their craftsmanship is unmatched.",
    author: "Mark & Sarah Jenkins",
    location: "Edgemont Village, North Vancouver",
    project: "Full Home Renovation & Addition"
  },
  {
    quote: "After hearing nightmare stories about contractors from friends, working with Kyle was a breath of fresh air. He answered every phone call, managed the District permits flawlessly, and delivered a stunning custom build.",
    author: "David L.",
    location: "Deep Cove, North Vancouver",
    project: "Custom Oceanfront Residence"
  },
  {
    quote: "We hired WGC for a complete main floor redesign and luxury kitchen install. The attention to detail on the custom white oak cabinetry and structural beam work blew us away. Highly recommended!",
    author: "Elena Rostova",
    location: "West Vancouver",
    project: "Luxury Kitchen & Main Floor"
  }
];
