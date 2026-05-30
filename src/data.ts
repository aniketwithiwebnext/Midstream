export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  industriesServed: string[];
  imageUrl: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "construction" | "maintenance" | "inspection" | "support";
  location: string;
  description: string;
  scope: string;
  outcome: string;
  imageUrl: string;
}

export interface TeamMember {
  name: string;
  role: string;
  experience: string;
  imageUrl: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "pipeline-construction",
    title: "Pipeline Construction",
    description: "End-to-end mainline pipeline installation for natural gas, crude oil, and refined petroleum products. We handle specialized fabrication, horizontal directional drilling (HDD), and demanding rights-of-way terrains with absolute precision.",
    benefits: [
      "Rigorous structural and weld integrity exceeding ASME B31.8 / B31.4",
      "Advanced horizontal drilling to minimize overland ecological impacts",
      "Robust scheduling and state-of-the-art heavy machinery mobilization",
      "Complete post-construction restoration and erosion stabilization"
    ],
    industriesServed: ["Upstream Producers", "Midstream Natural Gas Distributors", "Local Utility Providers", "Chemical Plants"],
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pipeline-maintenance",
    title: "Pipeline Maintenance",
    description: "Proactive, multi-tier right-of-way maintenance and immediate anomaly remediation. From structural sleeve installs to comprehensive sandblasting, high-durability recoatings, and cathodic system repairs.",
    benefits: [
      "24/7/365 emergency incident response and local mobilization",
      "Corrosion mitigation utilizing state-of-the-art cathodic protection checks",
      "Targeted class location upgrades and pipeline depth-of-cover adjustments",
      "Minimal downtime via live-line hot-tapping and bypass implementations"
    ],
    industriesServed: ["Long-haul Pipeline Operators", "Refineries", "Municipal Gas Systems"],
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pipeline-inspection",
    title: "Pipeline Inspection",
    description: "Comprehensive diagnostics and non-destructive testing (NDT). We conduct rigorous hydrostatic testing, dye penetrant, ultrasonic testing, and correlate high-resolution in-line inspection (ILI) smart pig data.",
    benefits: [
      "Certified ASNT Level II & III inspectors on-staff",
      "Extreme-precision defect detection (metal loss, cracks, gouges, dents)",
      "Detailed weld quality assessment via digital radiography and phased array UT",
      "Hydrotesting compliance records certified for PHMSA/DOT submittals"
    ],
    industriesServed: ["Regulatory Compliance Officers", "Asset Managers", "Risk Underwriters"],
    imageUrl: "https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "integrity-management",
    title: "Integrity Management",
    description: "High-level risk profiling and comprehensive integrity plans. We evaluate operational databases, design cathodic profiles, formulate action items for High Consequence Areas (HCAs), and ensure regulatory compliance.",
    benefits: [
      "Fully customized HCA (High Consequence Area) assessment algorithms",
      "Maximum regulatory compliance with CFR 49 Parts 192 & 195",
      "Enhanced asset life elongation with data-driven pressure management",
      "Proactive anomaly validation and preventive maintenance planning templates"
    ],
    industriesServed: ["Corporate Energy Compliance Units", "Legal & Insurance Risk Teams"],
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "energy-infrastructure",
    title: "Energy Infrastructure Support",
    description: "Specialized terminal, station, and storage support services. Construction and revamp of metering runs, compressor stations, pump manifolds, and tank facility piping nodes.",
    benefits: [
      "Turnkey civil, mechanical, and electrical instrumentation integration",
      "ASME-certified structural and heavy-wall process piping fabrication",
      "Incorporate modern automated ESD (Emergency Shutdown) valving controls",
      "Renewable biogas and hydrogen blending system preparation"
    ],
    industriesServed: ["Terminal Hubs", "Compressor Stations", "Biogas & Alternate Fuel Producers"],
    imageUrl: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "project-management",
    title: "Project Management",
    description: "Complete engineering oversight and capital-project lifecycle ownership. From initial front-end engineering design (FEED) through safety planning, procurement, scheduling, and direct subcontractor management.",
    benefits: [
      "Rigorous adherence to PMBOK budget and milestone controls",
      "Complete documentation, permit acquisition, and daily transparent reporting",
      "Comprehensive stakeholder coordinate management for minimal friction",
      "Integrated materials traceability from steel mill to final underground weld"
    ],
    industriesServed: ["Capital Project Investors", "Government Infrastructure Portfolios"],
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "consulting-services",
    title: "Consulting Services",
    description: "Strategic advisement on regulatory audits, feasibility studies, class locations, and ecological mitigation strategies. We assist firms in preparing for PHMSA audits and drafting standard operating procedures (SOP).",
    benefits: [
      "Highly experienced consulting engineers with deep regulatory background",
      "Comprehensive pre-audit review to proactively discover compliance gaps",
      "Detailed pipeline feasibility routing and right-of-way cost estimation",
      "Drafting modern Operations, Maintenance, and Emergency (O&M) plans"
    ],
    industriesServed: ["Startups", "Public Utilities", "Acquisition Financing Firms"],
    imageUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800"
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "gulf-coast-expressway",
    title: "Gulf Coast Interconnect Expansion",
    category: "construction",
    location: "Sarasota / Bradenton Region, FL",
    description: "Comprehensive fabrication and layout of a high-pressure 24-inch natural gas backup line to reinforce local utility feed reliability for municipal growth.",
    scope: "Installed 8 miles of heavy-wall steel piping, navigated 3 horizontal directional drills (HDDs) under local standard water crossings, and tied into an active regulator terminal.",
    outcome: "Completed exactly 12 days ahead of schedule, with zero recordable health or safety incidents, and 100% radiographic weld pass rate.",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "tampa-bay-integrity",
    title: "Tampa Bay Terminal Line Rehabilitation",
    category: "maintenance",
    location: "Tampa Bay District, FL",
    description: "Targeted anomaly repairs and recoating of aging industrial transmission lines using composite wraps and high-performance epoxy shields.",
    scope: "Excavated 14 prioritized dig sites, verified metallography defects, applied carbon composite structural sleeves, and sandblasted/recoated 2,400 pipeline feet.",
    outcome: "Restored full structural pressure rating capacity, avoided service interruption via continuous inline bypass, and registered 100% DOT safety compliance.",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "florida-south-inspections",
    title: "High-Resolution smart-pig anomaly check",
    category: "inspection",
    location: "Central & South Florida Corridor",
    description: "Comprehensive non-destructive evaluation and correlation validation for over 120 miles of active liquid refinery feed infrastructure.",
    scope: "Conducted launch and trap execution, collected MFL (Magnetic Flux Leakage) data, excavated and physical-verified 32 separate anomalous hot points using UT Phased Array.",
    outcome: "Successfully pinpointed critical sub-surface corrosion spots, providing operators with perfect actionable mitigation maps preventing future spills.",
    imageUrl: "https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bradenton-station-build",
    title: "Mid-American Gas Compressor Station",
    category: "support",
    location: "Bradenton Industrial Hub, FL",
    description: "Turnkey mechanical construction and technical piping installation for a modern clean-energy gas compression facility.",
    scope: "Constructed structural foundations, heavy manifold systems, gas scrubbing tanks, custom meter runs, and complex computerized instrumentation automation dashboards.",
    outcome: "Facilitated over 450 Million Cubic Feet/day of increased regional natural gas energy throughput, with optimal safety emergency shutdowns.",
    imageUrl: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=800"
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Arthur Brooks",
    role: "President & Lead Integrity Engineer",
    experience: "28+ years of technical midstream construction and regulatory consultation oversight.",
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Marsha Vance, P.E.",
    role: "Director of Technical Project Engineering",
    experience: "15+ years overseeing petrochemical plant terminal manifold layouts and advanced HDD designs.",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Hassan Al-Jamil",
    role: "QA/QC Compliance & Safety Director",
    experience: "20+ years of PHMSA audit readiness preparation and military-style occupational hazard containment.",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Midstream Pipeline delivered our Sarasota expansion project 12 days early. Their attention to safety guidelines, meticulous radiographic weld logging, and ecological sensitivity was absolutely elite.",
    author: "Gregory Ross, P.E.",
    role: "Chief Distribution Engineer",
    company: "Gulf Energy Partners"
  },
  {
    quote: "When we were scheduled for a sudden regulatory audit, Midstream Pipeline's consulting division thoroughly reviewed our documentation, pinpointed critical gaps, and ensured 100% compliance.",
    author: "Evelyn Sterling",
    role: "VP of Asset Integrity",
    company: "Sun State Petrochemical"
  }
];

export const SAFETY_STATS = [
  { label: "TRIR (Total Recordable Incident Rate)", value: "0.00", desc: "Industry-leading baseline perfect track record" },
  { label: "Safe Man-Hours Logged", value: "350K+", desc: "Continuous operations without lost-time injuries" },
  { label: "Regulatory Audits Passed", value: "100%", desc: "Full alignment with PHMSA, DOT & EPA standards" },
  { label: "Certified Welder Rate", value: "100%", desc: "Every single technician is highly vetted & ASME qualified" }
];
