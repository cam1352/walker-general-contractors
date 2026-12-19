// High-click-keyword, localized FAQs for Location Pages, Locations Directory, and Service Pages

export function getLocationFaqs(mainLocation, subLocation) {
  const area = subLocation || mainLocation || 'North Vancouver';
  const city = mainLocation || 'North Vancouver';
  const locationLabel = subLocation && subLocation !== mainLocation
    ? `${subLocation}, ${mainLocation}`
    : city;

  return [
    {
      id: `loc-cost-${area}`,
      question: `How much does a home renovation or custom home build cost in ${locationLabel}?`,
      answer: `In ${locationLabel}, full home renovations typically range from $180 to $450+ per sq ft depending on structural changes and finishing grade, while custom home builds in ${city} generally start around $380 to $650+ per sq ft. Walker General Contractors provides transparent, fixed line-item quotes with zero hidden fees after an on-site walkthrough in ${area}.`
    },
    {
      id: `loc-permits-${area}`,
      question: `Do you handle ${city} building permits and zoning approvals in ${area}?`,
      answer: `Yes. Navigating municipal bylaws, tree protection rules, and development/building permits in ${city} can be complex. Kyle Walker and our project management team handle 100% of permit drawings, engineering stamps, and city inspections in ${area} so your project stays fully compliant with the BC Building Code.`
    },
    {
      id: `loc-best-gc-${area}`,
      question: `Why hire Walker General Contractors as your general contractor in ${area}?`,
      answer: `Led by BCIT Construction & Business Management graduate Kyle Walker, Walker General Contractors brings 18+ years of local experience and 180+ completed builds across ${city} and Greater Vancouver. We combine Red Seal carpenters, strict weekly scheduling, and full BC 2-5-10 Home Warranty coverage.`
    },
    {
      id: `loc-laneway-${area}`,
      question: `Can I build a laneway house, coach house, or legal basement suite in ${locationLabel}?`,
      answer: `Many residential lots in ${area} qualify for a legal secondary suite, coach house, or laneway home under current ${city} and BC provincial infill housing rules. We perform a free property feasibility check to confirm setbacks, FSR/lot coverage, and utility connections before you spend money on drawings.`
    },
    {
      id: `loc-timeline-${area}`,
      question: `How long does a kitchen, bathroom, or full home remodel take in ${area}?`,
      answer: `Typical timelines in ${locationLabel} are 4–6 weeks for a luxury bathroom renovation, 6–10 weeks for a custom kitchen remodel, 5–8 months for a full home renovation or laneway house, and 12–16 months for a ground-up custom home build. We provide a locked milestone schedule before demolition begins.`
    },
    {
      id: `loc-warranty-${area}`,
      question: `Are your ${area} renovations and custom builds licensed, insured, and warrantied?`,
      answer: `Absolutely. Walker General Contractors is a licensed BC Residential Builder carrying full commercial general liability insurance, WorkSafeBC coverage for all trades, and 2-5-10 Year Home Warranty protection on eligible builds in ${locationLabel}.`
    }
  ];
}

export const locationsDirectoryFaqs = [
  {
    id: 'dir-areas',
    question: 'Which cities and neighborhoods does Walker General Contractors serve in Greater Vancouver?',
    answer: 'Headquartered on Marine Drive in North Vancouver, Walker General Contractors serves North Vancouver (DNV & CNV), West Vancouver, Vancouver Westside & Eastside, Burnaby, Coquitlam, Port Coquitlam, Richmond, New Westminster, Langley, and Surrey—covering over 150 Lower Mainland neighborhoods.'
  },
  {
    id: 'dir-permits',
    question: 'Do building permit timelines differ between North Vancouver, West Vancouver, and City of Vancouver?',
    answer: 'Yes. Permit review timelines vary significantly by municipality—typically 4–8 weeks for straightforward renovations in North Vancouver, 8–12 weeks in West Vancouver, and 10–16+ weeks for custom home development and building permits. Our team prepares complete, code-compliant submissions to prevent costly municipal delays.'
  },
  {
    id: 'dir-free-quote',
    question: 'Do you offer free on-site renovation estimates across the Lower Mainland?',
    answer: 'Yes. Kyle Walker or a senior WGC estimator will visit your property anywhere in our Greater Vancouver service area to evaluate structural feasibility, discuss your vision, and provide a clear, transparent budget range.'
  },
  {
    id: 'dir-step-code',
    question: 'Are your custom homes and renovations compliant with the BC Energy Step Code?',
    answer: 'Yes. Every new build and major envelope upgrade we complete across the North Shore and Lower Mainland is engineered to meet or exceed current BC Energy Step Code 4 & 5 requirements, including high-efficiency heat pumps, triple-pane glazing, and coastal rain-screen protection.'
  },
  {
    id: 'dir-strata',
    question: 'Do you work on strata condo renovations as well as detached homes?',
    answer: 'Yes. We regularly complete luxury condo and townhome renovations in Lower Lonsdale, Downtown Vancouver, Ambleside, and Burnaby—handling strata council approval packages, elevator bookings, insurance certificates, and quiet-hour compliance.'
  }
];

const serviceFaqsMap = {
  'custom-homes': [
    {
      id: 'srv-ch-cost',
      question: 'How much does it cost to build a custom home in North Vancouver & West Vancouver?',
      answer: 'Custom home construction in North Vancouver and West Vancouver typically ranges from $380 to $550/sq ft for executive finishes and $650–$850+/sq ft for ultra-luxury hillside estates with mass timber, floor-to-ceiling glazing, and smart home automation. We provide a transparent line-item budget before breaking ground.'
    },
    {
      id: 'srv-ch-steep',
      question: 'Do you specialize in steep-slope and hillside custom home lots on the North Shore?',
      answer: 'Yes. Many lots in Edgemont, Deep Cove, Grousewoods, and the British Properties have steep grades or rock outcrops. Our team coordinates geotechnical engineers, rock-anchored concrete foundations, and advanced perimeter drainage built for coastal BC rainfall.'
    },
    {
      id: 'srv-ch-stepcode',
      question: 'Are your custom homes built to BC Energy Step Code 4 & 5 / Net Zero Ready standards?',
      answer: 'Yes. We build high-performance envelopes with continuous exterior insulation, rain-screen siding, airtight detailing, and hydronic or heat-pump mechanical systems that satisfy BC Energy Step Code 4 and 5 requirements.'
    },
    {
      id: 'srv-ch-warranty',
      question: 'Does a custom home built by Walker General Contractors include a 2-5-10 Home Warranty?',
      answer: 'Every new custom home we build is enrolled in BC’s mandatory 2-5-10 Year Residential Home Warranty: 2 years on labour and materials, 5 years on the building envelope, and 10 years on major structural components.'
    },
    {
      id: 'srv-ch-design',
      question: 'Can you work with my architect, or provide design-build floor plans?',
      answer: 'Both. We collaborate seamlessly with your chosen Vancouver architect or connect you with our trusted architectural and structural engineering partners for a streamlined turnkey design-build experience.'
    }
  ],
  'full-renovations': [
    {
      id: 'srv-fr-cost',
      question: 'What is the average cost of a full home renovation in Vancouver?',
      answer: 'A complete gut renovation in North Vancouver or Vancouver typically ranges from $180 to $350+ per sq ft depending on structural wall removals, kitchen/bath count, and mechanical upgrades. We lock in a fixed-price scope so there are no surprise cost overruns.'
    },
    {
      id: 'srv-fr-structural',
      question: 'Can you remove load-bearing walls to create an open-concept main floor?',
      answer: 'Yes. Removing load-bearing walls and installing flush structural steel beams or engineered LVLs is one of our most requested upgrades for 1960s–1990s Vancouver homes. We handle all structural engineering stamps and city inspections.'
    },
    {
      id: 'srv-fr-livein',
      question: 'Can we live in our home during a full renovation?',
      answer: 'For partial or phased renovations, we set up dust-containment zip walls and negative air filtration. For whole-home gut renovations involving plumbing, electrical, and structural work, moving out temporarily is safer, faster, and typically saves 15–20% on overall schedule.'
    },
    {
      id: 'srv-fr-heritage',
      question: 'Do you modernize heritage and mid-century post-and-beam homes?',
      answer: 'Yes. We specialize in upgrading North Shore post-and-beam and Vancouver character homes—preserving signature architectural woodwork while completely updating seismic stability, electrical panels, insulation, and glazing.'
    },
    {
      id: 'srv-fr-timeline',
      question: 'How long does a full house remodel take from permits to move-in?',
      answer: 'Once municipal permits are issued, most full home renovations take 5 to 8 months depending on square footage and custom millwork lead times. You receive weekly progress updates directly from Kyle Walker and your site lead.'
    }
  ],
  'laneway-houses': [
    {
      id: 'srv-lw-cost',
      question: 'How much does it cost to build a laneway house or coach house in North Vancouver & Vancouver?',
      answer: 'Turnkey laneway houses and coach houses (600–1,000+ sq ft) typically range from $320 to $500+ per sq ft all-in, including excavation, independent utility hookups, framing, and modern interior finishes.'
    },
    {
      id: 'srv-lw-roi',
      question: 'What is the rental ROI on a North Vancouver or Vancouver laneway house?',
      answer: 'Modern 2-bedroom laneway homes in North Vancouver and Vancouver routinely command $2,800 to $3,800+ per month in rental income while significantly increasing overall property resale value.'
    },
    {
      id: 'srv-lw-qualify',
      question: 'How do I know if my lot qualifies for a laneway house or ADU?',
      answer: 'Qualification depends on lot width, depth, lane access, zoning (RS/R1-1), and existing FSR. Contact Walker General Contractors for a fast, complimentary lot feasibility check.'
    },
    {
      id: 'srv-lw-timeline',
      question: 'How long does it take to build a laneway house?',
      answer: 'Construction typically takes 5 to 7 months once building permits are approved. Because we manage excavation, utility trenching, framing, and finishing under one roof, there are no gaps between trades.'
    }
  ],
  'kitchen-remodels': [
    {
      id: 'srv-kt-cost',
      question: 'How much does a luxury kitchen renovation cost in North Vancouver?',
      answer: 'Custom kitchen renovations in North Vancouver and West Vancouver generally range from $45,000 for a high-end refresh to $95,000–$160,000+ for full structural reconfigurations with custom white oak cabinetry, waterfall quartzite islands, and Sub-Zero/Wolf appliances.'
    },
    {
      id: 'srv-kt-timeline',
      question: 'How long will my kitchen be out of commission during a remodel?',
      answer: 'Most kitchen renovations take 6 to 10 weeks from demolition to final appliance commissioning. We order custom cabinetry, stone slabs, and fixtures in advance so your kitchen downtime is kept to an absolute minimum.'
    },
    {
      id: 'srv-kt-permits',
      question: 'Do I need a permit for a kitchen renovation in Vancouver?',
      answer: 'Cosmetic updates usually do not require a building permit, but moving plumbing lines, upgrading electrical circuits, or removing load-bearing walls does. We handle all required municipal plumbing, electrical, and building permits.'
    },
    {
      id: 'srv-kt-millwork',
      question: 'Do you build custom cabinetry and hidden walk-in pantries?',
      answer: 'Yes. We partner with premier Lower Mainland millwork shops to craft custom rift-sawn oak, walnut, and matte lacquer cabinetry, concealed pantry doors, and built-in coffee bars tailored to your exact space.'
    }
  ],
  'bathroom-spa': [
    {
      id: 'srv-bt-cost',
      question: 'How much does a spa bathroom renovation cost in Vancouver & North Van?',
      answer: 'Quality bathroom renovations typically range from $25,000 to $45,000 for main/guest baths and $45,000 to $80,000+ for luxury primary ensuites featuring curbless walk-in rain showers, heated tile floors, freestanding tubs, and custom floating vanities.'
    },
    {
      id: 'srv-bt-waterproof',
      question: 'How do you prevent leaks and moisture issues in coastal BC bathrooms?',
      answer: 'Every Walker General Contractors shower and wet room is waterproofed using industry-leading Schluter-KERDI membrane systems, flood-tested prior to tiling, and paired with quiet, high-CFM humidity-sensing ventilation.'
    },
    {
      id: 'srv-bt-timeline',
      question: 'How long does a complete bathroom remodel take?',
      answer: 'A full bathroom gut-and-rebuild typically takes 4 to 6 weeks, including plumbing/electrical rough-ins, waterproofing, heated floor installation, precision large-format tiling, and custom glass installation.'
    }
  ],
  'basement-suites': [
    {
      id: 'srv-bs-cost',
      question: 'How much does it cost to build a legal basement suite in North Vancouver?',
      answer: 'Converting an unfinished basement into a legal 1- or 2-bedroom secondary suite typically costs between $95,000 and $180,000+ depending on square footage, kitchen/bath finishes, separate entrance excavation, and electrical panel upgrades.'
    },
    {
      id: 'srv-bs-sound',
      question: 'How do you soundproof a legal basement suite?',
      answer: 'We install acoustic Safe’n’Sound mineral wool insulation, resilient metal sound channels, and double-layer Type X fire-rated drywall to meet BC Building Code fire separation and maximize acoustic privacy between floors.'
    },
    {
      id: 'srv-bs-legal',
      question: 'What is required to make a basement suite 100% legal in Vancouver or North Van?',
      answer: 'Legal secondary suites require proper ceiling heights, egress windows, interconnected smoke/CO alarms, fire-rated drywall separation, dedicated HVAC/heating controls, and final municipal occupancy inspection—all managed end-to-end by our team.'
    }
  ]
};

export function getServiceFaqs(serviceId, serviceTitle) {
  if (serviceFaqsMap[serviceId]) {
    return serviceFaqsMap[serviceId];
  }

  return [
    {
      id: `srv-gen-cost-${serviceId}`,
      question: `How much does ${serviceTitle} cost in Vancouver & North Vancouver?`,
      answer: `Pricing for ${serviceTitle.toLowerCase()} depends on square footage, structural scope, and finishing selections. Walker General Contractors provides a transparent, itemized quote after a complimentary on-site consultation.`
    },
    {
      id: `srv-gen-permits-${serviceId}`,
      question: `Does Walker General Contractors handle permits for ${serviceTitle}?`,
      answer: `Yes. Our team manages all municipal permit applications, drawings, and inspections across North Vancouver, West Vancouver, and Greater Vancouver.`
    },
    {
      id: `srv-gen-warranty-${serviceId}`,
      question: `What warranty is included with ${serviceTitle}?`,
      answer: `All projects completed by Kyle Walker and Walker General Contractors are backed by our workmanship guarantee, full liability insurance, WorkSafeBC coverage, and BC 2-5-10 Home Warranty where applicable.`
    }
  ];
}
