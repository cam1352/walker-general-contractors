// 40 additional residential, commercial, infill, and specialty services
// Combined with the 10 core services in walkerData.js = 50 total services

const IMG = {
  commercial: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  restaurant: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  kitchen: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
  bath: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
  modernHome: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  interior: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  laneway: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  framing: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  exterior: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  basement: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
};

export const additionalServices = [
  {
    id: "restaurant-renovation",
    title: "Restaurant Renovations",
    category: "Commercial",
    icon: "ChefHat",
    summary: "Full-service restaurant build-outs, dining room redesigns, commercial ventilation, and health-authority compliant hospitality spaces across Vancouver.",
    features: [
      "Commercial hood & makeup air systems",
      "Vancouver Coastal Health compliance",
      "Custom bar millwork & banquette seating",
      "Fast-track scheduling to open on time"
    ],
    bgImage: IMG.restaurant
  },
  {
    id: "office-renovation",
    title: "Office Renovations",
    category: "Commercial",
    icon: "Building2",
    summary: "Modern corporate office renovations featuring glass boardrooms, acoustic wall slats, ergonomic lighting, and seamless IT infrastructure.",
    features: [
      "Demountable & frameless glass partitions",
      "Acoustic sound-dampening treatments",
      "Reception desks & custom breakrooms",
      "After-hours & phased occupancy builds"
    ],
    bgImage: IMG.commercial
  },
  {
    id: "retail-store-renovation",
    title: "Retail Store Renovations",
    category: "Commercial",
    icon: "Building2",
    summary: "High-impact retail store build-outs and storefront modernizations designed to elevate brand presence and foot traffic.",
    features: [
      "Custom display millwork & shelving",
      "Architectural track & accent lighting",
      "Durable commercial flooring systems",
      "Permit & mall landlord coordination"
    ],
    bgImage: IMG.commercial
  },
  {
    id: "medical-dental-clinic-fitout",
    title: "Medical & Dental Clinic Fit-Outs",
    category: "Commercial",
    icon: "Building2",
    summary: "Specialized healthcare, dental, and physiotherapy clinic construction with medical-grade plumbing, lead-lined walls, and ADA accessibility.",
    features: [
      "Dental chair plumbing & vacuum rough-ins",
      "Infection-control surfaces & cabinetry",
      "Wheelchair-accessible washrooms",
      "Soundproofed examination rooms"
    ],
    bgImage: IMG.commercial
  },
  {
    id: "cafe-bakery-buildout",
    title: "Cafe & Bakery Build-Outs",
    category: "Commercial",
    icon: "ChefHat",
    summary: "Turnkey coffee shop, bakery, and patisserie tenant improvements engineered for high-volume service flow and inviting ambiance.",
    features: [
      "Espresso bar plumbing & drainage",
      "Grease trap & commercial electrical",
      "Custom tile & wood counter fronts",
      "Patio seating & storefront glazing"
    ],
    bgImage: IMG.restaurant
  },
  {
    id: "commercial-kitchen-buildout",
    title: "Commercial Kitchen Build-Outs",
    category: "Commercial",
    icon: "ChefHat",
    summary: "Heavy-duty commercial kitchens and commissaries with stainless steel wall cladding, fire suppression, and walk-in cooler integration.",
    features: [
      "NFPA 96 exhaust & Ansul fire suppression",
      "Epoxy slip-resistant coved flooring",
      "3-phase power & gas line manifolds",
      "Walk-in cooler & freezer framing"
    ],
    bgImage: IMG.restaurant
  },
  {
    id: "commercial-tenant-improvements",
    title: "Commercial Tenant Improvements",
    category: "Commercial",
    icon: "Building2",
    summary: "End-to-end commercial tenant improvement (TI) contracting for landlords and business owners across North Vancouver and Greater Vancouver.",
    features: [
      "Base-building shell to turnkey finish",
      "Transparent fixed-price TI budgets",
      "Municipal occupancy permit sign-off",
      "HVAC balancing & life-safety updates"
    ],
    bgImage: IMG.commercial
  },
  {
    id: "salon-spa-buildout",
    title: "Salon & Wellness Spa Build-Outs",
    category: "Commercial",
    icon: "Bath",
    summary: "Tranquil, high-end hair salons, med-spas, and wellness studios with custom wash stations, ambient lighting, and luxury finishes.",
    features: [
      "Multi-station plumbing & hot water capacity",
      "Custom styling stations & millwork",
      "Acoustic privacy for treatment rooms",
      "Humidity-controlled ventilation"
    ],
    bgImage: IMG.bath
  },
  {
    id: "gym-fitness-studio-buildout",
    title: "Gym & Fitness Studio Build-Outs",
    category: "Commercial",
    icon: "Building2",
    summary: "Boutique fitness studios, yoga spaces, and commercial gyms built with shock-absorbing flooring, locker rooms, and high-CFM HVAC.",
    features: [
      "Rubber & sprung athletic flooring",
      "Reinforced walls for rigs & mirrors",
      "Luxury shower & locker room suites",
      "High-volume fresh-air HVAC systems"
    ],
    bgImage: IMG.commercial
  },
  {
    id: "strata-common-area-renovation",
    title: "Strata Lobby & Common Area Renovations",
    category: "Commercial",
    icon: "Building2",
    summary: "Lobby modernizations, hallway refreshes, amenity rooms, and envelope upgrades for Vancouver and North Shore strata corporations.",
    features: [
      "Minimal disruption to residents",
      "Commercial-grade carpet & stone tile",
      "LED architectural corridor lighting",
      "Strata council reporting & budgeting"
    ],
    bgImage: IMG.interior
  },
  {
    id: "laneway-houses",
    title: "Laneway Houses & Coach Houses",
    category: "Infill",
    icon: "Home",
    summary: "Turnkey backyard laneway homes and coach houses designed to maximize North Vancouver and Vancouver lot value and rental income.",
    features: [
      "Municipal infill zoning & FSR review",
      "Independent utility trenching & meters",
      "1.5-story vaulted architectural layouts",
      "BC 2-5-10 New Home Warranty"
    ],
    bgImage: IMG.laneway
  },
  {
    id: "home-additions",
    title: "Custom Home Additions",
    category: "Build",
    icon: "Home",
    summary: "Seamless rear, side, and cantilever home additions that expand your living space while blending flawlessly with existing architecture.",
    features: [
      "Engineered foundation tie-ins",
      "Matched rooflines & exterior cladding",
      "Expanded kitchens & family rooms",
      "Full structural & permit management"
    ],
    bgImage: IMG.modernHome
  },
  {
    id: "second-story-additions",
    title: "Second-Story Additions",
    category: "Build",
    icon: "Building2",
    summary: "Double your square footage by adding a full or partial upper floor to bungalows and split-level homes across Greater Vancouver.",
    features: [
      "Foundation & load-bearing reinforcement",
      "New primary suites & mountain-view decks",
      "Custom architectural staircase integration",
      "Complete roof replacement & insulation"
    ],
    bgImage: IMG.modernHome
  },
  {
    id: "condo-apartment-renovations",
    title: "Condo & Apartment Renovations",
    category: "Renovation",
    icon: "Building2",
    summary: "Luxury strata condo renovations in Lower Lonsdale, Downtown Vancouver, and Ambleside with full strata board compliance.",
    features: [
      "Strata approval & elevator booking",
      "Acoustic underlay flooring compliance",
      "Modern open kitchens & spa baths",
      "Dust containment & quiet-hour adherence"
    ],
    bgImage: IMG.interior
  },
  {
    id: "townhouse-renovations",
    title: "Townhouse Renovations",
    category: "Renovation",
    icon: "Home",
    summary: "Multi-level townhome modernizations optimizing vertical layouts, staircases, kitchens, and lower-level flex spaces.",
    features: [
      "Open-riser stair & glass railing upgrades",
      "Kitchen island & pantry expansions",
      "Primary ensuite & powder room remodels",
      "Strata bylaw & permit coordination"
    ],
    bgImage: IMG.interior
  },
  {
    id: "heritage-home-restoration",
    title: "Heritage Home Restoration",
    category: "Renovation",
    icon: "Home",
    summary: "Careful restoration of Vancouver character and heritage homes, preserving original woodwork while upgrading structure and mechanicals.",
    features: [
      "Custom-milled heritage trim & moldings",
      "Full knob-and-tube electrical replacement",
      "Foundation underpinning & seismic bracing",
      "Period-accurate exterior detailing"
    ],
    bgImage: IMG.exterior
  },
  {
    id: "post-and-beam-modernization",
    title: "Post-and-Beam Modernization",
    category: "Renovation",
    icon: "Hammer",
    summary: "Specialized North Shore mid-century post-and-beam renovations preserving exposed cedar beams while adding modern glass and efficiency.",
    features: [
      "Cedar ceiling & beam restoration",
      "Triple-pane floor-to-ceiling glazing",
      "High-efficiency roof insulation upgrades",
      "Hydronic radiant floor heating"
    ],
    bgImage: IMG.modernHome
  },
  {
    id: "garage-conversions",
    title: "Garage Conversions & Flex Studios",
    category: "Infill",
    icon: "Layers",
    summary: "Transform attached or detached garages into insulated home offices, art studios, guest suites, or backyard fitness spaces.",
    features: [
      "Concrete slab leveling & insulation",
      "Mini-split heat pump climate control",
      "Glass carriage doors & skylights",
      "Electrical sub-panel & plumbing rough-ins"
    ],
    bgImage: IMG.laneway
  },
  {
    id: "powder-room-renovations",
    title: "Powder Room Renovations",
    category: "Renovation",
    icon: "Bath",
    summary: "High-design guest powder rooms featuring wall-mounted faucets, stone vessel sinks, designer wallpaper, and dramatic backlit mirrors.",
    features: [
      "Floating custom vanities & stone slabs",
      "Wall-hung toilets & concealed tanks",
      "Feature tile & architectural sconces",
      "Fast 2-week turnaround"
    ],
    bgImage: IMG.bath
  },
  {
    id: "accessible-bathroom-renovations",
    title: "Accessible & Aging-in-Place Bathrooms",
    category: "Renovation",
    icon: "Bath",
    summary: "Safe, barrier-free luxury bathrooms designed for mobility and aging-in-place without sacrificing modern spa aesthetics.",
    features: [
      "Zero-threshold roll-in curbless showers",
      "Blocked walls for designer grab bars",
      "Slip-resistant heated porcelain tile",
      "Comfort-height fixtures & wide doorways"
    ],
    bgImage: IMG.bath
  },
  {
    id: "kitchen-cabinet-refacing",
    title: "Custom Kitchen Cabinetry & Millwork",
    category: "Specialty",
    icon: "ChefHat",
    summary: "Bespoke solid-wood, rift-sawn white oak, and matte lacquer kitchen cabinetry crafted to maximize storage and architectural style.",
    features: [
      "Soft-close Blum hardware throughout",
      "Pull-out spice racks & appliance garages",
      "Custom range hoods & island paneling",
      "Precision laser measurement & install"
    ],
    bgImage: IMG.kitchen
  },
  {
    id: "outdoor-kitchen-construction",
    title: "Outdoor Kitchens & Covered Patios",
    category: "Specialty",
    icon: "ChefHat",
    summary: "Four-season North Shore outdoor kitchens with built-in BBQs, granite counters, cedar-lined covered roofs, and overhead infrared heaters.",
    features: [
      "Natural gas BBQ & sink plumbing lines",
      "Weatherproof stainless cabinetry",
      "Cedar soffits with recessed heaters",
      "Architectural stone & paver patios"
    ],
    bgImage: IMG.exterior
  },
  {
    id: "deck-patio-construction",
    title: "Custom Decks & Cedar Pergolas",
    category: "Build",
    icon: "Hammer",
    summary: "Engineered multi-level composite and Western Red Cedar decks with frameless glass railings to frame North Vancouver views.",
    features: [
      "Trex composite & clear cedar decking",
      "Frameless tempered glass railings",
      "Waterproof vinyl membrane sundecks",
      "Integrated LED step & post lighting"
    ],
    bgImage: IMG.exterior
  },
  {
    id: "home-theatre-media-rooms",
    title: "Home Theatres & Media Rooms",
    category: "Specialty",
    icon: "Layers",
    summary: "Dedicated acoustic home cinemas with tiered seating platforms, starlight ceilings, concealed Atmos speakers, and wet bars.",
    features: [
      "STC-rated acoustic wall soundproofing",
      "Pre-wired 4K projection & Dolby Atmos",
      "Custom cabinetry & concession wet bars",
      "Automated Lutron dimming scenes"
    ],
    bgImage: IMG.basement
  },
  {
    id: "wine-cellar-construction",
    title: "Custom Wine Cellars",
    category: "Specialty",
    icon: "Layers",
    summary: "Climate-controlled glass and cedar wine cellars engineered with vapour barriers, silent cooling units, and architectural LED displays.",
    features: [
      "Closed-cell spray foam & vapour barrier",
      "Frameless thermal glass enclosures",
      "Custom white oak or metal racking",
      "Ducted whisper-quiet cooling systems"
    ],
    bgImage: IMG.interior
  },
  {
    id: "sauna-steam-room-install",
    title: "Custom Saunas & Steam Rooms",
    category: "Specialty",
    icon: "Bath",
    summary: "Private cedar Finnish saunas and tiled aromatherapy steam showers built into primary ensuites, basements, or backyard wellness zones.",
    features: [
      "Clear Western Red Cedar benching",
      "Sloped waterproof steam ceilings",
      "Harvia & MrSteam digital generators",
      "Chromotherapy LED accent lighting"
    ],
    bgImage: IMG.bath
  },
  {
    id: "mudroom-laundry-renovations",
    title: "Mudroom & Laundry Room Renovations",
    category: "Renovation",
    icon: "Layers",
    summary: "Hard-working North Shore mudrooms and laundry spaces with built-in gear lockers, dog wash stations, and quartz folding counters.",
    features: [
      "Custom ski & mountain-bike lockers",
      "Tiled pet wash stations with hand-sprayers",
      "Floor drains & waterproof tile bases",
      "Stacked washer/dryer cabinetry"
    ],
    bgImage: IMG.interior
  },
  {
    id: "custom-closet-organizers",
    title: "Walk-In Closets & Dressing Rooms",
    category: "Specialty",
    icon: "Layers",
    summary: "Boutique-style primary walk-in closets featuring center islands, glass-front wardrobe doors, and integrated LED strip lighting.",
    features: [
      "Custom melamine & wood veneer towers",
      "Velvet-lined jewelry & watch drawers",
      "Motion-activated LED closet lighting",
      "Full-height mirrors & seating benches"
    ],
    bgImage: IMG.interior
  },
  {
    id: "staircase-railing-remodels",
    title: "Custom Staircases & Glass Railings",
    category: "Specialty",
    icon: "Hammer",
    summary: "Architectural floating mono-stringer staircases, solid white oak treads, and frameless glass or matte black steel railings.",
    features: [
      "Structural steel mono-stringer framing",
      "Custom matched white oak stair treads",
      "12mm tempered frameless glass guards",
      "Recessed LED step accent lights"
    ],
    bgImage: IMG.interior
  },
  {
    id: "fireplace-feature-walls",
    title: "Fireplace & Architectural Feature Walls",
    category: "Specialty",
    icon: "Home",
    summary: "Floor-to-ceiling linear gas or electric fireplaces wrapped in book-matched porcelain slabs, architectural concrete, or fluted oak.",
    features: [
      "Valor & Montigo linear fireplace installs",
      "Large-format porcelain & marble surrounds",
      "Fluted white oak & built-in shelving",
      "Concealed TV wiring & soundbar niches"
    ],
    bgImage: IMG.interior
  },
  {
    id: "window-door-replacement",
    title: "Window & Folding Glass Door Upgrades",
    category: "Renovation",
    icon: "Home",
    summary: "High-efficiency triple-pane windows and multi-panel NanaWall/EuroLine folding glass doors engineered for coastal BC weather.",
    features: [
      "ENERGY STAR triple-pane glazing",
      "Structural header upgrades for wide spans",
      "Proper rain-screen flashing & air sealing",
      "Noise reduction & thermal comfort"
    ],
    bgImage: IMG.modernHome
  },
  {
    id: "roofing-skylight-install",
    title: "Roofing & Architectural Skylights",
    category: "Build",
    icon: "Home",
    summary: "Standing-seam metal roofs, torch-on flat roofs, and Velux vented skylights that flood Vancouver interiors with natural daylight.",
    features: [
      "Standing-seam metal & architectural shingle",
      "2-ply SBS torch-on flat roof membranes",
      "Rain-sensing motorized Velux skylights",
      "Continuous ridge ventilation & flashing"
    ],
    bgImage: IMG.exterior
  },
  {
    id: "waterproofing-drainage-systems",
    title: "Foundation Waterproofing & Drainage",
    category: "Build",
    icon: "Hammer",
    summary: "Exterior foundation excavation, Blueskin waterproofing membranes, and perimeter drain-tile replacements to keep basements bone-dry.",
    features: [
      "Perimeter drain tile & sump pump systems",
      "Dimple-board & elastomeric membranes",
      "Stormwater retention & rock-pit installs",
      "Camera inspection & municipal tie-ins"
    ],
    bgImage: IMG.framing
  },
  {
    id: "seismic-structural-retrofitting",
    title: "Seismic & Structural Retrofitting",
    category: "Build",
    icon: "Hammer",
    summary: "Engineered earthquake upgrades including plywood shear walls, foundation bolting, and structural steel moment frames.",
    features: [
      "P.Eng structural engineering stamps",
      "Simpson Strong-Tie hold-down anchors",
      "Load-bearing wall removal & steel beams",
      "Crawlspace & cripple-wall bracing"
    ],
    bgImage: IMG.framing
  },
  {
    id: "electrical-panel-ev-upgrades",
    title: "Electrical Upgrades & EV Chargers",
    category: "Specialty",
    icon: "Layers",
    summary: "200-amp and 400-amp service upgrades, whole-home rewiring, Lutron smart lighting, and Level 2 EV charger installations.",
    features: [
      "Licensed FSR master electricians",
      "BC Hydro service upgrade coordination",
      "Level 2 Tesla & universal EV chargers",
      "Smart home Lutron lighting & panels"
    ],
    bgImage: IMG.interior
  },
  {
    id: "plumbing-hydronic-heating",
    title: "Plumbing & Hydronic Radiant Heating",
    category: "Specialty",
    icon: "Layers",
    summary: "Complete PEX repipes, tankless Navien boilers, and multi-zone hydronic in-floor radiant heating for silent, even coastal warmth.",
    features: [
      "Multi-zone hydronic floor manifolds",
      "High-efficiency condensing boilers",
      "Poly-B pipe replacement & upgrades",
      "Master plumber permit & testing"
    ],
    bgImage: IMG.bath
  },
  {
    id: "hvac-heat-pump-install",
    title: "Heat Pumps, AC & HRV Ventilation",
    category: "Specialty",
    icon: "Layers",
    summary: "Cold-climate electric heat pumps, central air conditioning, and HEPA-filtered HRV systems for year-round indoor comfort.",
    features: [
      "CleanBC & FortisBC rebate-eligible units",
      "Whisper-quiet inverter outdoor condensers",
      "HRV fresh-air & wildfire-smoke filtration",
      "Ducted & ductless mini-split zoning"
    ],
    bgImage: IMG.modernHome
  },
  {
    id: "energy-step-code-retrofits",
    title: "BC Energy Step Code & Net Zero Retrofits",
    category: "Build",
    icon: "Home",
    summary: "Deep energy retrofits combining exterior mineral wool insulation, airtight membranes, and blower-door verified thermal performance.",
    features: [
      "EnerGuide energy advisor coordination",
      "Continuous exterior ROCKWOOL insulation",
      "Airtightness & blower-door verification",
      "CleanBC Better Homes rebate guidance"
    ],
    bgImage: IMG.modernHome
  },
  {
    id: "soundproofing-acoustic-upgrades",
    title: "Soundproofing & Acoustic Upgrades",
    category: "Specialty",
    icon: "Layers",
    summary: "Professional sound isolation for legal suites, home offices, condos, and media rooms using resilient channels and acoustic drywall.",
    features: [
      "Safe'n'Sound mineral wool insulation",
      "Resilient channel & Sonopan decoupling",
      "Double-layer 5/8\" Type X drywall",
      "Solid-core acoustic doors & seals"
    ],
    bgImage: IMG.basement
  },
  {
    id: "drywall-taping-plastering",
    title: "Drywall, Level 5 Finishing & Ceiling Smoothing",
    category: "Specialty",
    icon: "Layers",
    summary: "Popcorn ceiling removal, Level 5 gallery-smooth skim coating, and precision drywall framing for modern recessed lighting.",
    features: [
      "Asbestos-safe popcorn ceiling removal",
      "Level 5 smooth plaster skim finishes",
      "Shadow-gap & beadless drywall trims",
      "HEPA dust-extracted sanding"
    ],
    bgImage: IMG.interior
  }
];
