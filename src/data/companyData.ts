import { CompanyData } from '../types';

/**
 * Viscon Engineering & Tech - Core Company Configuration Data
 * 
 * Edit any text, image, contact details, service description, or social link in this file
 * to instantly update the entire website.
 * 
 * Images:
 * You can replace the Unsplash URLs below with relative local paths like "/assets/images/my-image.jpg"
 * once you upload your image files into the assets/images/ directory.
 */
export const companyData: CompanyData = {
  companyName: "Viscon Engineering & Tech",
  tagline: "Building the Future with Quality & Innovation",
  industry: "Engineering, Construction & Procurement",
  foundedYear: "2018",
  
  shortIntro: "Viscon Engineering & Tech is a leading engineering, construction, and procurement firm dedicated to delivering premium, high-quality, and cost-effective structural solutions for public and private sector clients.",
  
  detailedIntro: "Viscon Engineering & Tech stands at the forefront of modern engineering, construction, and procurement. From iconic residential homes to complex road networks, civil works, and bridges, we execute projects with unmatched architectural beauty, structural integrity, and timeline precision. Additionally, our comprehensive procurement division supplies cement, steel, machinery, electrical and hardware components to complex multi-billion dollar construction grids, making us a single-window partner for complete construction and supply requirements.",
  
  // Contact Details
  phone: "+1 (555) 123-4567",
  phoneRaw: "15551234567", // numeric for tel: link
  whatsapp: "+1 (555) 987-6543",
  whatsappRaw: "15559876543", // numeric for whatsapp API link
  email: "info@visconengineering.com",
  address: "452 Industrial Parkway, Suite A, Metropolis, NY 10001",
  officeHours: "Mon - Sat: 8:00 AM - 6:00 PM (Sunday Closed)",
  
  // Placeholder Google Maps Embed (Highly readable style)
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.1583091352!2d-74.11976321159844!3d40.69766374859258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1689254848354!5m2!1sen!2sus",

  socialLinks: {
    facebook: "https://facebook.com/visconengineering",
    linkedin: "https://linkedin.com/company/visconengineering",
    instagram: "https://instagram.com/visconengineering",
    youtube: "https://youtube.com/c/visconengineering"
  },

  // EmailJS integration (User can replace with their real EmailJS keys)
  emailJS: {
    serviceId: "service_viscon_default",
    templateId: "template_viscon_default",
    publicKey: "user_placeholder_key"
  },

  // Hero Section Slides
  hero: {
    title: "Building the Future with Quality & Innovation",
    subtitle: "Turnkey Civil Engineering, Construction, and Global Procurement Services Engineered for Longevity.",
    backgroundImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop",
    additionalSlides: [
      {
        title: "Masterclass Infrastructure & Civil Works",
        subtitle: "Constructing highways, major roads, and suspension bridges with extreme environmental resistance.",
        image: "https://images.unsplash.com/photo-1545624446-52c67e42358c?q=80&w=1600&auto=format&fit=crop"
      },
      {
        title: "Industrial & Commercial Powerhouses",
        subtitle: "High-yield commercial plazas, industrial warehouses, and modern architectural masterpieces.",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"
      }
    ]
  },

  mission: "To deliver superior construction, structural engineering, and procurement solutions through state-of-the-art engineering practices, uncompromised safety guidelines, cost efficiency, and timely project handovers.",
  
  vision: "To be globally recognized as a premier engineering and general procurement contracting force, fostering innovative construction standards and building enduring structures that elevate societies.",

  history: [
    { year: "2018", title: "Inception & Core Civil Projects", description: "Established as Viscon Engineering & Tech, starting with local residential and road maintenance works in Metropolis." },
    { year: "2020", title: "Expansion into Procurement", description: "Launched our dedicated procurement wing supplying raw construction materials to major infrastructure grids." },
    { year: "2022", title: "Commercial Landmark & Bridge Works", description: "Successfully commissioned our first multi-span bridge project and commercial plaza development." },
    { year: "2025", title: "Turnkey Industrial Developments", description: "Recognized as a Grade-A contractor executing smart-factory industrial campuses and high-density residential towers." }
  ],

  // Animated Statistics Counter data
  stats: [
    { id: "stat-1", label: "Projects Completed", value: 340, suffix: "+", iconName: "Briefcase" },
    { id: "stat-2", label: "Happy Clients", value: 180, suffix: "+", iconName: "Users" },
    { id: "stat-3", label: "Professional Engineers", value: 45, suffix: "+", iconName: "Award" },
    { id: "stat-4", label: "Years of Experience", value: 8, suffix: "+", iconName: "Calendar" }
  ],

  // Core values
  coreValues: [
    { id: "v-1", title: "Uncompromising Quality", description: "We adhere strictly to international building codes, utilizing premium materials and double-layer testing.", iconName: "ShieldAlert" },
    { id: "v-2", title: "Safety First Philosophy", description: "Our zero-accident workplace protocol ensures the physical security of our engineers, laborers, and visitors.", iconName: "ShieldCheck" },
    { id: "v-3", title: "On-Time Handover", description: "We utilize dynamic scheduling software and buffer control systems to complete complex milestones on or before target.", iconName: "Clock" },
    { id: "v-4", title: "Sustainable Engineering", description: "Integrating green architectural designs, carbon-neutral concrete recipes, and waste recycling modules.", iconName: "Leaf" }
  ],

  // Detailed Service Cards
  services: [
    {
      id: "house-construction",
      title: "House Construction",
      shortDescription: "Custom luxury residences, multi-unit apartments, and smart smart-villas engineered to perfection.",
      longDescription: "We build your dream home using structural concrete frame designs, thermal insulation, elegant layout, and state-of-the-art interior design. Our residential services encompass full turnkey construction from excavation, structural casting, masonry, luxury plastering, to smart home systems integration.",
      iconName: "Home",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "commercial-building",
      title: "Commercial Building Construction",
      shortDescription: "Cutting-edge office towers, corporate hubs, and technology parks.",
      longDescription: "Our commercial construction department specializes in designing high-load structural columns, reinforced glass curtain walls, centralized HVAC ducting, robust escape planning, and multi-layered fire extinguishing systems.",
      iconName: "Building2",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "plaza-construction",
      title: "Plaza Construction",
      shortDescription: "Modern shopping plazas, retail centers, and multi-tier complexes.",
      longDescription: "Designing open-span commercial floors, escalators and elevators shafts, safe parking basements, large-span architectural glass domes, and complex utility distributions for hundreds of micro-shops.",
      iconName: "Building",
      image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "road-construction",
      title: "Road Construction",
      shortDescription: "Highways, expressways, urban asphalt roads, and drainage systems.",
      longDescription: "We offer sub-grade preparation, heavy-compaction crushing, high-durability bituminous concrete surfacing, stormwater channelization, lane markings, and crash barrier installations meeting supreme transit standards.",
      iconName: "Milestone",
      image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "bridge-construction",
      title: "Bridge Construction",
      shortDescription: "Reinforced concrete, arch, and cable-stayed suspension bridges.",
      longDescription: "Specialized bridge construction covering deep-pile foundations (underwater cofferdams), high-tension concrete prestressing, seismic isolation bearings, steel girder launchings, and structural fatigue analysis.",
      iconName: "Compass",
      image: "https://images.unsplash.com/photo-1545624446-52c67e42358c?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "industrial-construction",
      title: "Industrial Construction",
      shortDescription: "Heavy factories, storage warehouses, assembly plants, and refineries.",
      longDescription: "Providing steel-portal frame structural systems, heavy machinery foundation pads, vibration-isolated testing zones, high-load industrial flooring, overhead crane rails, and specialized ventilation modules.",
      iconName: "Factory",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "civil-engineering",
      title: "Civil Engineering",
      shortDescription: "Slope protection, retaining structures, grading, and site drainage.",
      longDescription: "Geotechnical site testing, retaining wall construction, cellular confinement soil grids, complex earthworks balancing, water reservoirs, and large-diameter underground sewer pipe installations.",
      iconName: "Wrench",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "architectural-design",
      title: "Architectural Design",
      shortDescription: "3D exterior elevations, modern spatial floor plans, and landscaping.",
      longDescription: "Drafting state-of-the-art elevations, custom spatial planning maximizing natural daylight and ventilation, gorgeous landscape plans, and real-time photorealistic 3D rendering walkthroughs.",
      iconName: "PenTool",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "structural-engineering",
      title: "Structural Engineering",
      shortDescription: "Seismic calculations, concrete rebar framing, and steel drafting.",
      longDescription: "Delivering fully verified structural calculations, rebar sizing blueprints, finite element analysis (FEA), load distribution reports, and official engineering drawings for government and private approvals.",
      iconName: "Grid",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "renovation",
      title: "Renovation",
      shortDescription: "Structural rehabilitation, commercial extensions, and modern retrofits.",
      longDescription: "Restoring heritage buildings, core concrete injection repairs, commercial interior remodels, and adding extra functional levels to existing concrete frames safely with load testing.",
      iconName: "Wrench",
      image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "interior-finishing",
      title: "Interior Finishing",
      shortDescription: "Premium false ceilings, Italian tiles, wood paneling, and painting.",
      longDescription: "High-end gypsum/wooden false ceiling layouts, luxury Italian marble, vinyl, porcelain tile installations, custom wall panels, bespoke built-in cabinetry, and precision paint finishing.",
      iconName: "Layout",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "procurement-services",
      title: "Procurement Services",
      shortDescription: "Comprehensive supply-chain and global procurement management.",
      longDescription: "B2B material supply contracts, international quality verification (ASTM/ISO), heavy-machinery importing, bulk electrical, and custom construction material procurement services.",
      iconName: "ShoppingCart",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "material-supply",
      title: "Material Supply",
      shortDescription: "Bulk cement, high-grade steel rebar, aggregates, and bricks.",
      longDescription: "Sourcing premium Grade 53 Portland cement, ASTM A615 Grade 60 steel rebar, aggregate sands, crushed limestone, structural clay bricks, and precast concrete beams directly to sites.",
      iconName: "Truck",
      image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "project-management",
      title: "Project Management",
      shortDescription: "Cost estimation, on-site supervision, and timeline auditing.",
      longDescription: "Dedicated PMP-certified site managers, daily safety briefing management, rigorous cash flow monitoring, quantity takeoff calculations, material wastage control, and stakeholder dashboard updates.",
      iconName: "Calendar",
      image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?q=80&w=600&auto=format&fit=crop"
    }
  ],

  // Featured and filterable projects gallery
  projects: [
    {
      id: "proj-1",
      name: "The Grand Vista Villa",
      category: "Houses",
      location: "Beverly Hills Heights",
      completionYear: "2025",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop",
      description: "A 12,000 sq ft smart luxury residence featuring concrete spatial framing, high-end seismic dampening, custom infinity pool cantilever, and double-insulated solar glass facades."
    },
    {
      id: "proj-2",
      name: "Apex Commercial Plaza",
      category: "Plazas",
      location: "Metropolis Downtown Center",
      completionYear: "2024",
      image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=800&auto=format&fit=crop",
      description: "A premium 7-story commercial plaza utilizing large-span post-tensioned slabs, composite structural columns, modern parking basement, and a beautiful central architectural glass dome."
    },
    {
      id: "proj-3",
      name: "Metropolitan Bypass Expressway",
      category: "Roads",
      location: "East-West Connecting Corridor",
      completionYear: "2025",
      image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=800&auto=format&fit=crop",
      description: "Construction of 18 km high-load asphalt expressway including soil stabilization, sub-base preparation, comprehensive storm drainage channels, and computerized LED highway lighting."
    },
    {
      id: "proj-4",
      name: "Infinity Arch suspension Bridge",
      category: "Bridges",
      location: "River Cross Industrial Route",
      completionYear: "2023",
      image: "https://images.unsplash.com/photo-1545624446-52c67e42358c?q=80&w=800&auto=format&fit=crop",
      description: "An iconic modern suspension arch bridge spanning 320 meters. Designed with high-strength prestressed steel cables, seismic isolation elastomeric bearings, and deep water-pile cofferdams."
    },
    {
      id: "proj-5",
      name: "EcoPower Industrial Assembly Plant",
      category: "Industrial Projects",
      location: "Metropolis High-Tech Zone",
      completionYear: "2024",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop",
      description: "A 45,000 sq ft manufacturing facility with reinforced high-load floor beds to absorb machine vibration, overhead 15-ton gantry crane rails, and solar energy generation roof panels."
    },
    {
      id: "proj-6",
      name: "Serene Heights Residence",
      category: "Villas",
      location: "Lakeside Valley Estates",
      completionYear: "2025",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
      description: "An elegant, carbon-neutral lakeside villa featuring timber-composite columns, premium thermal insulation, rainwater harvesting integration, and luxury interior woodwork."
    },
    {
      id: "proj-7",
      name: "North Star Tech Corporate Tower",
      category: "Commercial Buildings",
      location: "Wall Street Extension",
      completionYear: "2026",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
      description: "A state-of-the-art office skyscraper containing energy-efficient smart building glass, structural double-H steel frame structures, and a 3-tier parking deck."
    }
  ],

  // Dedicated Procurement category list
  procurement: [
    {
      id: "proc-1",
      name: "Structural Raw Materials",
      category: "Raw Materials",
      description: "Bulk supply of foundation materials sourced directly from premium cement plants and iron foundries.",
      items: ["Portland Cement (Grade 43/53)", "Deformed Steel Rebar (Grade 40/60/ASTM)", "High-Strength Clay Bricks", "River Sand & Silica Sand", "Crushed Aggregates (all sizes)"]
    },
    {
      id: "proc-2",
      name: "Electrical & Plumbing Infrastructure",
      category: "Electrical & Plumbing",
      description: "Commercial and residential grades of cables, conduit systems, and heavy-duty piping lines.",
      items: ["Single & Multi-Core Electrical Cables", "PVC & Galvanized Steel Conduit Pipes", "Submersible Pumps & Motors", "Sanitary PEX & PPR Plumbing Pipes", "Main Distribution Boards & Circuit Breakers"]
    },
    {
      id: "proc-3",
      name: "Finishing & Hardware Requirements",
      category: "Finishing & Hardware",
      description: "Bespoke architectural finishes, paints, tiles, and hardware fixtures.",
      items: ["Premium Emulsion & Weather-Shield Paint", "Porcelain, Ceramic, and Marble Tiles", "Heavy-Duty Door Hardware & Locks", "Gypsum and Acoustic Ceiling Tiles", "High-End Sanitary & Kitchen Fittings"]
    },
    {
      id: "proc-4",
      name: "Machinery, Equipment & Safety Gear",
      category: "Equipment & Machinery",
      description: "On-site heavy machinery leasing, power tools, and high-standard personal protective equipment (PPE).",
      items: ["Concrete Mixers & Vibrators", "Scaffolding & Acrow Props systems", "Industrial Power Tools & Generators", "Safety Helmets, Boots, and Harnesses", "Fire Retardant Apparel & Arc Welding gear"]
    }
  ],

  // Why choose us points
  whyChooseUs: [
    { id: "wy-1", title: "Experienced Engineers", description: "Our leadership consists of civil engineers, project management professionals (PMPs), and LEED experts with average 15+ years on site.", iconName: "Award" },
    { id: "wy-2", title: "Quality Construction", description: "Strict ISO-9001:2015 QA/QC checks on all steel bars, concrete slump, and structural concrete curing timelines.", iconName: "BadgeCheck" },
    { id: "wy-3", title: "On-Time Project Delivery", description: "Our tracking software breaks milestones down hourly, achieving an impressive 98.4% on-schedule project completion rate.", iconName: "CalendarDays" },
    { id: "wy-4", title: "Affordable Pricing", description: "We offer completely transparent, competitive pricing matrices with fully detailed BOQ/takeoff reports.", iconName: "BadgeDollarSign" },
    { id: "wy-5", title: "Modern Equipment", description: "We own modern heavy fleets: concrete pump trucks, dynamic pile drivers, automated pavers, and laser levels.", iconName: "Hammer" },
    { id: "wy-6", title: "Customer Satisfaction", description: "We maintain a seamless communication log, sharing weekly drone videos and structural reports directly with client portals.", iconName: "Heart" },
    { id: "wy-7", title: "Professional Team", description: "Full stack of architectural designers, mechanical/electrical/plumbing (MEP) operators, and site supervisors.", iconName: "Users" },
    { id: "wy-8", title: "Safety Standards", description: "Strict OSHA compliance on site, double harness requirements, fully-insulated tools, and regular fire drills.", iconName: "ShieldAlert" },
    { id: "wy-9", title: "Latest Engineering Technology", description: "Using Building Information Modeling (BIM), finite-element structures analysis, and satellite-guided level grading.", iconName: "Cpu" }
  ],

  // Responsive Image Gallery (with categories for Lightbox)
  gallery: [
    { id: "gal-1", title: "Excavation and Rebar Laying", category: "Foundation", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop" },
    { id: "gal-2", title: "Sleek Office Skyscraper Glass", category: "Commercial", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" },
    { id: "gal-3", title: "Modern Villa Interior Finish", category: "Residential", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop" },
    { id: "gal-4", title: "Highway Bitumen Paving Site", category: "Infrastructure", image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=800&auto=format&fit=crop" },
    { id: "gal-5", title: "Suspension Bridge Cable Anchor", category: "Infrastructure", image: "https://images.unsplash.com/photo-1545624446-52c67e42358c?q=80&w=800&auto=format&fit=crop" },
    { id: "gal-6", title: "Heavy Industrial Plant Skeletal Frame", category: "Industrial", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop" },
    { id: "gal-7", title: "Custom Designed Living Space", category: "Residential", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop" },
    { id: "gal-8", title: "Precision Architectural Blueprints", category: "Design", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop" }
  ],

  // Real client reviews and rating
  testimonials: [
    {
      id: "test-1",
      name: "Marcus Aurelius Vance",
      role: "Managing Director",
      company: "Apex Properties Group",
      review: "Viscon Engineering delivered our commercial shopping complex two weeks ahead of schedule. Their attention to concrete rebar placement, structural design, and daily safety briefings was flawless. Highly recommended for commercial contracts.",
      rating: 5,
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "test-2",
      name: "Evelyn Sophia Bennett",
      role: "Chief Architect",
      company: "Aura Design Studio",
      review: "As an architect, finding contractors who strictly respect layout dimensions and complex curves is a challenge. Viscon's custom steel fabrication, and structural engineering department turned our lakeside villa designs into a jaw-dropping physical masterpiece.",
      rating: 5,
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "test-3",
      name: "Alexander K. Ramirez",
      role: "Procurement Director",
      company: "National Grid Builders",
      review: "We contracted Viscon for bulk cement, electrical fittings, and steel supply for three state highway sectors. Their materials passed all laboratory tensile tests instantly, and their logistics department delivered 500+ tons flawlessly under tight deadlines.",
      rating: 5,
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop"
    }
  ],

  // Frequently Asked Questions
  faqs: [
    {
      id: "faq-1",
      question: "Do you handle both government and private-sector construction contracts?",
      answer: "Yes. Viscon Engineering & Tech is fully registered as a Grade-A contractor authorized to execute high-volume municipal civil contracts, commercial high-rise projects, industrial factories, and premium custom residential villas."
    },
    {
      id: "faq-2",
      question: "What safety protocols are followed on your construction sites?",
      answer: "We strictly enforce OSHA and ISO safety directives. Every site features certified safety officers, mandatory double-lanyard harnesses above 6 feet, hard hats, high-visibility vest protocols, pre-work risk briefings, and continuous scaffolding testing."
    },
    {
      id: "faq-3",
      question: "How does your procurement and supply model work for material deliveries?",
      answer: "We maintain direct supply partnerships with major steel foundries, cement plants, and electrical importers. We can supply direct bulk material shipments or set up scheduled recurring deliveries integrated into your project's Gantt charts to eliminate material downtime."
    },
    {
      id: "faq-4",
      question: "Do you offer architectural rendering and structural engineering approval services?",
      answer: "Yes, we have a fully-fledged, in-house team of licensed architects and structural engineers. We provide comprehensive 3D visualization, detailed floor layouts, rebar schedules, and structural calculations backed by official stamps ready for municipality submission."
    },
    {
      id: "faq-5",
      question: "How is billing and project tracking managed?",
      answer: "We offer transparent, phase-wise billing aligned with pre-agreed project milestones (e.g., Foundation, Plinth Level, Slab Castings, Finishing). Clients receive weekly progress updates containing site photos and detailed quantity reports."
    }
  ]
};
