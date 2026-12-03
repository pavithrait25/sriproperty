const propertiesData = [
  {
    id: 1,
    title: "Luxury Villa",
    category: "Luxury Villas",
    purpose: "buy",
    location: "Hosur",
    city: "Hosur",
    fullAddress: "Sri Property, Hosur, Tamil Nadu, India",
    price: 8500000,
    priceFormatted: "₹85 Lakhs",
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3450,
    parking: "2 Covered Cars + 2 Bikes",
    featured: true,
    tag: "Exclusive",
    rating: 4.9,
    description: "Nestled in an elite gated enclave in Hosur, this luxury architectural villa provides contemporary opulence combined with tranquil living. Boasts imported marble flooring, custom modular kitchen, expansive private garden, double-height ceilings, home theater room, and automated climate control.",
    amenities: [
      "Private Swimming Pool",
      "Landscaped Garden",
      "24/7 Gated Security & CCTV",
      "Solar Power Backup",
      "Clubhouse & Gym Access",
      "Modular Italian Kitchen",
      "Rainwater Harvesting"
    ],
    agent: {
      name: "Owner Pavithra",
      phone: "+91 9566750694",
      rawPhone: "919566750694",
      email: "contact@sriproperties.com",
      role: "Property Owner & Lead Consultant"
    },
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 2,
    title: "Modern 3BHK Apartment",
    category: "Apartments",
    purpose: "buy",
    location: "Bengaluru",
    city: "Bengaluru",
    fullAddress: "Sri Property, Electronic City / Hosur Road Corridor, Bengaluru, India",
    price: 6500000,
    priceFormatted: "₹65 Lakhs",
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 1850,
    parking: "1 Reserved Basement Car Parking",
    featured: true,
    tag: "Hot Deal",
    rating: 4.8,
    description: "A premium high-rise apartment offering panoramic city views. Designed for urban professionals with seamless connectivity to tech corridors, featuring high-speed elevators, smart security systems, wide balconies, and world-class recreation facilities.",
    amenities: [
      "Infinity Swimming Pool",
      "Fully Equipped Gymnasium",
      "Children's Play Area",
      "100% Power Backup",
      "EV Charging Stations",
      "Rooftop Jogging Track",
      "Intercom & Video Door Phone"
    ],
    agent: {
      name: "Owner Pavithra",
      phone: "+91 9566750694",
      rawPhone: "919566750694",
      email: "contact@sriproperties.com",
      role: "Property Owner & Lead Consultant"
    },
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 3,
    title: "Premium Independent House",
    category: "Independent Houses",
    purpose: "buy",
    location: "Hosur",
    city: "Hosur",
    fullAddress: "Sri Property, Hosur, Tamil Nadu, India",
    price: 5500000,
    priceFormatted: "₹55 Lakhs",
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 2100,
    parking: "Covered Car Port + Garden Space",
    featured: true,
    tag: "Prime Location",
    rating: 4.7,
    description: "Built according to 100% Vaastu compliance, this elegant independent home offers generous living spaces, private terrace, borewell plus municipal water connection, and top-tier construction quality close to top Hosur schools and markets.",
    amenities: [
      "100% Vaastu Compliant",
      "Private Open Terrace",
      "Individual Borewell & Kaveri Water",
      "Teakwood Doors and Trim",
      "CCTV Surveillance Pre-wired",
      "Perimeter Compound Wall"
    ],
    agent: {
      name: "Owner Pavithra",
      phone: "+91 9566750694",
      rawPhone: "919566750694",
      email: "contact@sriproperties.com",
      role: "Property Owner & Lead Consultant"
    },
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598228723793-52759bba239c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 4,
    title: "Luxury Apartment",
    category: "Apartments",
    purpose: "buy",
    location: "Chennai",
    city: "Chennai",
    fullAddress: "Sri Property, OMR / ECR Gateway, Chennai, Tamil Nadu, India",
    price: 9500000,
    priceFormatted: "₹95 Lakhs",
    bedrooms: 3,
    bathrooms: 4,
    areaSqFt: 2400,
    parking: "2 Covered Basement Spaces",
    featured: true,
    tag: "Sea Breeze View",
    rating: 4.9,
    description: "Super-luxury seaside corridor residence in Chennai with bespoke interiors, imported fittings, wraparound viewing deck, and exclusive clubhouse access. Minutes away from IT expressways and cultural hubs.",
    amenities: [
      "Infinity Sea-view Deck",
      "Clubhouse & Squash Court",
      "Multi-tier 24/7 Security",
      "Designer False Ceilings",
      "Centralized Water Softener Plant",
      "High Speed Elevators"
    ],
    agent: {
      name: "Owner Pavithra",
      phone: "+91 9566750694",
      rawPhone: "919566750694",
      email: "contact@sriproperties.com",
      role: "Property Owner & Lead Consultant"
    },
    images: [
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502005229762-ee1b2b92e596?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 5,
    title: "Commercial Property",
    category: "Commercial Properties",
    purpose: "buy",
    location: "Hosur",
    city: "Hosur",
    fullAddress: "Sri Property, Prime Main Road Commercial Hub, Hosur, Tamil Nadu, India",
    price: 12000000,
    priceFormatted: "₹1.2 Crore",
    bedrooms: 0,
    bathrooms: 4,
    areaSqFt: 4800,
    parking: "Customer & Staff Parking (10+ slots)",
    featured: true,
    tag: "High ROI",
    rating: 4.8,
    description: "Exceptional commercial showroom and corporate office building situated on Hosur's highest traffic arterial roadway. Excellent visibility, high footfall, fire safety compliant, ready for immediate retail, banking, or clinic setup.",
    amenities: [
      "Highway Frontage & Grand Glass Facade",
      "Dedicated Heavy Lift / Goods Lift",
      "Three-Phase Heavy Power Connection",
      "Spacious Customer Parking",
      "Fire Safety NOC & Sprinklers",
      "High Rental Yield Potential"
    ],
    agent: {
      name: "Owner Pavithra",
      phone: "+91 9566750694",
      rawPhone: "919566750694",
      email: "contact@sriproperties.com",
      role: "Property Owner & Lead Consultant"
    },
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 6,
    title: "Modern Rental House",
    category: "Rental Properties",
    purpose: "rent",
    location: "Hosur",
    city: "Hosur",
    fullAddress: "Sri Property, Hosur, Tamil Nadu, India",
    price: 15000,
    priceFormatted: "₹15,000 / month",
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1250,
    parking: "Dedicated Car & Bike Parking",
    featured: true,
    tag: "Ready to Move",
    rating: 4.6,
    description: "Charming, well-ventilated 2BHK family home ready for immediate occupancy in a quiet residential neighborhood of Hosur. Features modular storage, peaceful neighborhood, 24-hr water, and easy access to schools and markets.",
    amenities: [
      "24/7 Water Supply",
      "Semi-Furnished with Wardrobes",
      "Dedicated Car Parking",
      "Private Balcony",
      "Geysers & LED Lighting Installed",
      "Peaceful Residential Colony"
    ],
    agent: {
      name: "Owner Pavithra",
      phone: "+91 9566750694",
      rawPhone: "919566750694",
      email: "contact@sriproperties.com",
      role: "Property Owner & Lead Consultant"
    },
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 7,
    title: "Scenic Residential Villa Plot",
    category: "Residential Plots",
    purpose: "buy",
    location: "Hosur",
    city: "Hosur",
    fullAddress: "Sri Property, Gated Layout, Hosur, Tamil Nadu, India",
    price: 3200000,
    priceFormatted: "₹32 Lakhs",
    bedrooms: 0,
    bathrooms: 0,
    areaSqFt: 1500,
    parking: "Ample Internal Road Width",
    featured: false,
    tag: "DTCP Approved",
    rating: 4.8,
    description: "Premium DTCP-approved residential plot in an upscale gated community with 40-foot wide blacktop roads, underground drainage, water connections to each plot, and lush avenue plantation.",
    amenities: [
      "DTCP & RERA Approved",
      "Underground Drainage & Electricity",
      "Compound Wall with Grand Arch",
      "Children's Park & Jogging Track",
      "Clear Title with Bank Loan Assistance"
    ],
    agent: {
      name: "Owner Pavithra",
      phone: "+91 9566750694",
      rawPhone: "919566750694",
      email: "contact@sriproperties.com",
      role: "Property Owner & Lead Consultant"
    },
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 8,
    title: "Executive 3BHK Penthouse",
    category: "Apartments",
    purpose: "rent",
    location: "Bengaluru",
    city: "Bengaluru",
    fullAddress: "Sri Property, Koramangala / HSR Layout, Bengaluru, Karnataka, India",
    price: 45000,
    priceFormatted: "₹45,000 / month",
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 2200,
    parking: "2 Covered Basement Car Parks",
    featured: false,
    tag: "Furnished",
    rating: 4.9,
    description: "Exquisite furnished penthouse apartment equipped with Italian furniture, private terrace garden, dedicated workspace, and modular appliances. Available for family and executive lease.",
    amenities: [
      "Private Rooftop Terrace",
      "Fully Furnished Designer Interiors",
      "High Speed Fiber Optic Internet",
      "Clubhouse & Swimming Pool",
      "24/7 Power Backup"
    ],
    agent: {
      name: "Owner Pavithra",
      phone: "+91 9566750694",
      rawPhone: "919566750694",
      email: "contact@sriproperties.com",
      role: "Property Owner & Lead Consultant"
    },
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];

const testimonialsData = [
  {
    id: 1,
    name: "R. Karthik & Deepa",
    role: "Hosur Homeowners",
    rating: 5,
    avatar: "profile 1.jpg",
    comment: "Finding our dream luxury villa in Hosur was effortless thanks to Sri Properties and Pavithra ma'am. Transparent documentation, spot-on pricing, and personal care made this our best investment decision."
  },
  {
    id: 2,
    name: "Suresh Sundaram",
    role: "Tech Entrepreneur (Bengaluru)",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    comment: "The team at Sri Properties understood my requirements immediately. We purchased a prime 3BHK flat on the Bengaluru-Hosur highway. The legal verification was 100% spotless. Highly recommended!"
  },
  {
    id: 3,
    name: "Meenakshi Ramanathan",
    role: "NRI Investor (Chennai)",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    comment: "As an NRI, property management and honest advice are essential. Sri Properties provided virtual tours, regular updates, and closed our Hosur commercial asset deal smoothly. Reliable and deeply professional."
  },
  {
    id: 4,
    name: "Venkatesh Prasad",
    role: "Industrialist",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    comment: "We acquired prime commercial space in Hosur. Sri Properties facilitated clear negotiations and fast registration without any hidden surprises. Truly trustworthy!"
  }
];

// Helper to get favorites from localStorage
function getFavorites() {
  try {
    const favs = localStorage.getItem('sri_properties_favs');
    return favs ? JSON.parse(favs) : [];
  } catch (e) {
    return [];
  }
}

function toggleFavorite(id) {
  let favs = getFavorites();
  const index = favs.indexOf(id);
  if (index > -1) {
    favs.splice(index, 1);
  } else {
    favs.push(id);
  }
  localStorage.setItem('sri_properties_favs', JSON.stringify(favs));
  return favs.includes(id);
}

function isFavorite(id) {
  return getFavorites().includes(id);
}
