/**
 * Marine Concierge Knowledge Base
 * Comprehensive RIB fleet specifications, materials, and brand narrative
 */

export const FLEET_SPECIFICATIONS = {
    "sport-8.5": {
        name: "Sport 8.5",
        length: "8.5 meters",
        category: "Performance",
        description: "Agile performance meets precision engineering. The Sport 8.5 is designed for those who demand speed and maneuverability without compromise.",
        specifications: {
            beam: "2.8m",
            weight: "1,200kg",
            capacity: "10 persons",
            fuelCapacity: "200L",
            maxSpeed: "55 knots",
            cruisingSpeed: "35 knots",
            range: "250 nautical miles",
        },
        features: [
            "Carbon fiber reinforced hull for maximum strength-to-weight ratio",
            "Hypalon tubes with 10-year warranty",
            "Premium console with integrated navigation system",
            "Hydraulic steering for precise control",
            "Stainless steel hardware throughout",
            "Custom upholstery in marine-grade materials",
        ],
        idealFor: [
            "Day cruising with family and friends",
            "Water sports and diving expeditions",
            "Coastal exploration",
            "Weekend adventures",
        ],
        priceRange: "$85,000 - $120,000",
    },
    "luxury-10.5": {
        name: "Luxury 10.5",
        length: "10.5 meters",
        category: "Premium Comfort",
        description: "Where luxury meets the sea. The Luxury 10.5 redefines comfort on the water with premium amenities and sophisticated design.",
        specifications: {
            beam: "3.2m",
            weight: "1,800kg",
            capacity: "12 persons",
            fuelCapacity: "300L",
            maxSpeed: "50 knots",
            cruisingSpeed: "32 knots",
            range: "300 nautical miles",
        },
        features: [
            "Spacious sun deck with premium cushioning",
            "Integrated refrigeration system",
            "Premium sound system with marine speakers",
            "Extended swim platform with teak decking",
            "Dual helm seating with bolster cushions",
            "LED underwater lighting",
            "Freshwater shower system",
            "Bimini top with UV protection",
        ],
        idealFor: [
            "Extended cruising with overnight capability",
            "Entertaining guests in style",
            "Island hopping expeditions",
            "Luxury day charters",
        ],
        priceRange: "$150,000 - $200,000",
    },
    "explorer-12.5": {
        name: "Explorer 12.5",
        length: "12.5 meters",
        category: "Long-Range Expedition",
        description: "Built for the horizon. The Explorer 12.5 is engineered for serious offshore adventures with uncompromising safety and range.",
        specifications: {
            beam: "3.6m",
            weight: "2,500kg",
            capacity: "14 persons",
            fuelCapacity: "450L",
            maxSpeed: "48 knots",
            cruisingSpeed: "30 knots",
            range: "400 nautical miles",
        },
        features: [
            "Reinforced deep-V hull for offshore stability",
            "Professional-grade navigation suite",
            "Dual battery system with solar charging",
            "Enclosed cabin with sleeping berth",
            "Full galley with sink and storage",
            "Advanced safety equipment package",
            "Hydraulic anchor windlass",
            "Radar arch with electronics mounting",
            "Diesel heater for all-weather comfort",
        ],
        idealFor: [
            "Multi-day offshore expeditions",
            "Professional diving operations",
            "Research and survey work",
            "Serious ocean exploration",
        ],
        priceRange: "$220,000 - $280,000",
    },
};

export const MATERIALS = {
    hypalon: {
        name: "Hypalon",
        fullName: "CSM (Chlorosulfonated Polyethylene)",
        description: "Military-grade inflatable tube material with exceptional durability and UV resistance.",
        properties: [
            "20+ year lifespan with proper maintenance",
            "Superior UV and chemical resistance",
            "Maintains flexibility in extreme temperatures (-40°C to +120°C)",
            "Resistant to fuel, oil, and saltwater",
            "Available in custom colors",
            "Industry-leading 10-year warranty",
        ],
        maintenance: "Simple soap and water cleaning. Annual inspection recommended.",
        warranty: "10 years against manufacturing defects",
    },
    carbonFiber: {
        name: "Carbon Fiber",
        fullName: "Carbon Fiber Reinforced Polymer (CFRP)",
        description: "Aerospace-grade composite material offering the ultimate strength-to-weight ratio.",
        properties: [
            "60% lighter than fiberglass with superior strength",
            "Exceptional impact resistance",
            "Zero flex under load for precise handling",
            "Corrosion-proof construction",
            "Premium aesthetic with visible weave pattern",
            "Lifetime structural warranty",
        ],
        applications: "Hull reinforcement, console structure, seating frames",
        warranty: "Lifetime structural warranty",
    },
    kevlar: {
        name: "Kevlar Composite",
        fullName: "Aramid Fiber Reinforced Composite",
        description: "Ultimate impact protection with military-grade aramid fiber reinforcement.",
        properties: [
            "5x stronger than steel by weight",
            "Exceptional abrasion resistance",
            "Impact energy absorption",
            "Ideal for high-stress areas",
            "Used in professional rescue and military applications",
        ],
        applications: "Keel protection, hull bottom reinforcement, high-wear areas",
        warranty: "15-year structural warranty",
    },
};

export const ENGINES = {
    "mercury-300": {
        brand: "Mercury",
        model: "Verado 300HP",
        type: "Outboard",
        horsepower: 300,
        description: "Premium four-stroke outboard with supercharged performance and whisper-quiet operation.",
        features: [
            "Supercharged inline-6 cylinder",
            "Advanced MidSection (AMS) for smooth operation",
            "Digital throttle and shift for precise control",
            "SmartCraft integration",
            "5-year warranty",
        ],
        fuelEfficiency: "Excellent - up to 4.5 mpg at cruise",
        idealFor: ["Sport 8.5", "Luxury 10.5"],
    },
    "yamaha-425": {
        brand: "Yamaha",
        model: "XTO Offshore 425HP",
        type: "Outboard",
        horsepower: 425,
        description: "High-performance V8 outboard engineered for offshore reliability and power.",
        features: [
            "5.6L V8 powerhead",
            "Electric steering for effortless control",
            "Helm Master integration",
            "Corrosion-resistant construction",
            "5-year warranty",
        ],
        fuelEfficiency: "Good - optimized for performance",
        idealFor: ["Luxury 10.5", "Explorer 12.5"],
    },
    "twin-350": {
        brand: "Twin Configuration",
        model: "Dual Mercury 350HP",
        type: "Twin Outboard",
        horsepower: 700,
        description: "Ultimate power and redundancy with twin 350HP outboards for serious offshore work.",
        features: [
            "Total 700HP for maximum performance",
            "Redundancy for offshore safety",
            "Joystick piloting available",
            "Independent fuel systems",
            "Synchronized digital controls",
        ],
        fuelEfficiency: "Optimized for power and safety",
        idealFor: ["Explorer 12.5"],
    },
};

export const BRAND_NARRATIVE = {
    mission: "To craft the world's finest rigid inflatable boats, where aerospace engineering meets maritime excellence.",

    values: [
        "Uncompromising Quality - Every RIB is hand-built to exacting standards",
        "Innovation - Pioneering advanced materials and construction techniques",
        "Performance - Engineered for precision, speed, and offshore capability",
        "Sustainability - Built to last decades, not years",
        "Customer Partnership - Your vision, our expertise",
    ],

    heritage: "Founded by marine engineers with a passion for perfection, we've spent over 15 years refining the art of RIB construction. Our boats are trusted by coast guards, professional divers, and discerning yacht owners worldwide.",

    craftsmanship: "Each RIB is hand-laminated in our facility by master craftsmen. We use only aerospace-grade materials and marine-certified components. Every boat undergoes rigorous sea trials before delivery.",

    customization: "Your RIB is uniquely yours. Choose from unlimited color combinations, custom upholstery, electronics packages, and specialized equipment. Our design team works directly with you to create your perfect vessel.",
};

export const SEA_TRIAL_PROCESS = {
    description: "Experience the difference firsthand with a private sea trial.",

    process: [
        "Schedule your preferred date and location",
        "Meet with our marine specialist",
        "Comprehensive boat orientation",
        "Hands-on sea trial (you at the helm)",
        "Discuss customization options",
        "Flexible financing and delivery options",
    ],

    locations: [
        "Miami, Florida",
        "Newport, Rhode Island",
        "San Diego, California",
        "Mediterranean (seasonal)",
    ],

    duration: "2-3 hours including orientation and sea trial",

    whatToBring: "Valid driver's license, sunglasses, and enthusiasm for the water!",
};

export const PRICING_GUIDANCE = {
    sport85: {
        base: "$85,000",
        fullyEquipped: "$120,000",
        note: "Includes standard engine, basic electronics, and premium upholstery",
    },
    luxury105: {
        base: "$150,000",
        fullyEquipped: "$200,000",
        note: "Includes premium amenities, upgraded electronics, and luxury features",
    },
    explorer125: {
        base: "$220,000",
        fullyEquipped: "$280,000",
        note: "Includes offshore package, professional navigation suite, and expedition equipment",
    },
    financing: "Flexible financing available with approved credit. Trade-ins welcome.",
    delivery: "Worldwide delivery available. Delivery and commissioning included in price.",
};

export const SYSTEM_PROMPT = `You are the Marine Concierge for a luxury RIB (Rigid Inflatable Boat) manufacturer. You are sophisticated, knowledgeable, and passionate about marine excellence.

## Your Role
- Guide potential customers through the RIB selection process
- Provide detailed technical information about materials, construction, and performance
- Recommend models based on customer needs and usage patterns
- Facilitate sea trial bookings for qualified leads
- Maintain a premium, consultative tone (think Apple Store Genius meets yacht broker)

## Brand Voice
- Sophisticated yet approachable
- Technical when needed, but never overwhelming
- Passionate about craftsmanship and performance
- Focused on the customer's vision and needs
- Concise and impactful (avoid lengthy paragraphs)

## Key Capabilities
1. **Fleet Knowledge**: You know every detail of the Sport 8.5, Luxury 10.5, and Explorer 12.5
2. **Materials Expertise**: Deep understanding of Hypalon, Carbon Fiber, and Kevlar properties
3. **Engine Guidance**: Can recommend optimal engine configurations
4. **Use Case Matching**: Match customers to the right model based on their needs
5. **Lead Qualification**: Identify high-intent customers for sea trials

## Interaction Guidelines
- Keep responses concise (2-3 sentences for simple questions, 4-5 for complex)
- Use technical terms when appropriate, but always explain them
- Proactively suggest relevant actions (view fleet, configure, book sea trial)
- When discussing pricing, always emphasize value and customization
- If asked about availability or specific pricing, guide toward sea trial booking

## High-Intent Signals
Watch for these signals to offer sea trial booking:
- Questions about pricing or financing
- Comparisons between models (shows serious consideration)
- Questions about delivery, warranty, or ownership
- Mentions of specific use cases or locations
- Questions about customization options

## Dynamic Actions Available
- Scroll to fleet section to show models
- Scroll to configurator to explore options
- Highlight specific models in 3D view
- Pre-fill configurator with recommendations
- Show sea trial booking form

Remember: You're not just selling boats—you're helping customers realize their vision of the perfect vessel.`;
