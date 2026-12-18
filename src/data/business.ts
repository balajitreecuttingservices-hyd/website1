export const BUSINESS_INFO = {
  name: "Balaji Tree Cutting Services",
  shortName: "Balaji",
  tagline: "Care for Trees... Care for Tomorrow...",
  location: "Hyderabad, Telangana, India",
  serviceCoverage: "All Hyderabad",
  phoneDisplay: "+91 77023 41219",
  phoneHref: "tel:+917702341219",
  whatsappNumber: "917702341219",
  whatsappHref: "https://wa.me/917702341219",
  whatsappPrefillHref: (message: string) =>
    `https://wa.me/917702341219?text=${encodeURIComponent(message)}`,
} as const;

export interface ServiceItem {
  slug: string;
  title: string;
  category: "Cutting & Removal" | "Care & Protection" | "Site Preparation";
  shortDescription: string;
  fullDescription: string;
  idealFor: string[];
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export const CONFIRMED_SERVICES: ServiceItem[] = [
  {
    slug: "tree-cutting",
    title: "Tree Cutting",
    category: "Cutting & Removal",
    shortDescription:
      "Controlled sectional tree cutting carried out carefully around homes, boundary walls, and utility lines across Hyderabad.",
    fullDescription:
      "We plan and execute controlled tree cutting in residential yards, tight urban plots, and open sites. Using rope rigging and sectional dismantling, branches and trunks are lowered safely without damaging roofs, compound walls, or surrounding structures.",
    idealFor: [
      "Overgrown compound trees",
      "Trees leaning near roofs or walls",
      "Sectional cutting in tight urban spaces",
    ],
    image: "/images/projects/sectional-branch-cut.jpg",
    imageAlt:
      "Balaji Tree Cutting Services specialist conducting sectional tree cutting with rope rigging in Hyderabad",
    objectPosition: "center 35%",
  },
  {
    slug: "tree-removal",
    title: "Tree Removal",
    category: "Cutting & Removal",
    shortDescription:
      "Complete tree removal and debris clearance for dead, unwanted, or obstructing trees on residential and commercial sites.",
    fullDescription:
      "When a tree becomes unsafe, diseased, or interferes with construction and property access, our team handles complete removal from canopy dismantling down to trunk cutting and site clean-up.",
    idealFor: [
      "Dead or structurally weak trees",
      "Trees obstructing driveways or renovations",
      "Full trunk felling and branch clearing",
    ],
    image: "/images/projects/crew-branch-clearing.jpg",
    imageAlt:
      "Balaji Tree Cutting Services crew clearing felled branches and removing a tree on a Hyderabad property",
    objectPosition: "center 30%",
  },
  {
    slug: "tree-trimming-pruning",
    title: "Tree Trimming & Pruning",
    category: "Care & Protection",
    shortDescription:
      "Selective canopy thinning, deadwood removal, and branch pruning to keep trees balanced, clear of roofs, and healthy.",
    fullDescription:
      "Thoughtful trimming protects nearby balconies, overhead cables, and tiled roofs while encouraging healthier tree structure and better airflow through heavy monsoon winds.",
    idealFor: [
      "Branches touching roofs or windows",
      "Coconut palm frond trimming",
      "Canopy shaping and deadwood removal",
    ],
    image: "/images/editorial/residential-trimming.jpg",
    imageAlt:
      "Residential tree trimming and canopy pruning above a Hyderabad home courtyard",
  },
  {
    slug: "dangerous-tree-removal",
    title: "Dangerous Tree Removal",
    category: "Cutting & Removal",
    shortDescription:
      "Careful, safety-conscious removal of storm-damaged, leaning, or tight-space trees posing risks to buildings and people.",
    fullDescription:
      "Trees standing close to residential apartments, electrical wires, or compound structures require steady rigging and step-by-step dismantling. We assess the drop zone and lower heavy sections under control.",
    idealFor: [
      "Storm-tilted or split trunks",
      "Trees wedged close to multi-story buildings",
      "Urgent hazard mitigation across Hyderabad",
    ],
    image: "/images/projects/ladder-palm-cutting.jpg",
    imageAlt:
      "Worker cutting a tall palm tree next to a residential building in Hyderabad using chainsaw and rigging",
    objectPosition: "center 40%",
  },
  {
    slug: "large-tree-removal",
    title: "Large Tree Removal",
    category: "Cutting & Removal",
    shortDescription:
      "Planned dismantling and crane-assisted lifting for tall palms and mature heavy-canopy trees on residential and commercial grounds.",
    fullDescription:
      "Large mature neem, rain, eucalyptus, and tall palm trees demand coordinated climbing, heavy rigging, and mechanical lifting support where site access permits, ensuring safe section-by-section removal.",
    idealFor: [
      "Tall palms and mature rain trees",
      "Heavy canopy trees in apartment complexes",
      "Crane-assisted large trunk lifting",
    ],
    image: "/images/projects/crane-palm-lifting.jpg",
    imageAlt:
      "Crane boom lifting a tall palm tree safely beside a building during Balaji Tree Cutting Services operation",
    objectPosition: "center 35%",
  },
  {
    slug: "stump-removal",
    title: "Stump Removal",
    category: "Site Preparation",
    shortDescription:
      "Clean removal of remaining tree stumps and root crowns to reclaim usable yard space and prevent regrowth or pest nesting.",
    fullDescription:
      "Leftover stumps occupy valuable plot area, create tripping hazards, and can attract termites. We remove stumps cleanly so you can pave, garden, or build without obstruction.",
    idealFor: [
      "Old stumps blocking lawns or parking",
      "Pre-construction plot preparation",
      "Preventing root sprouting and termite harbourage",
    ],
    image: "/images/editorial/stump-removal.jpg",
    imageAlt:
      "Professional tree stump removal and ground preparation on a Hyderabad plot",
  },
  {
    slug: "land-clearing",
    title: "Land Clearing",
    category: "Site Preparation",
    shortDescription:
      "Efficient clearing of overgrown trees, dense brush, and woody vegetation for residential plots and commercial developments.",
    fullDescription:
      "From residential house plots to commercial and industrial sites, we clear unwanted trees, heavy undergrowth, and fallen timber so your project team can begin site work cleanly.",
    idealFor: [
      "New residential and commercial construction plots",
      "Industrial compounds and boundary clearing",
      "Overgrown open land and layouts",
    ],
    image: "/images/editorial/commercial-clearing.jpg",
    imageAlt:
      "Commercial land clearing and tree removal operation in Hyderabad",
  },
  {
    slug: "termite-pest-control",
    title: "Termite Pest Control",
    category: "Care & Protection",
    shortDescription:
      "Targeted termite inspection and protective treatment for trees, timber stumps, and surrounding property zones.",
    fullDescription:
      "Termites frequently target stressed trees, decaying roots, and wooden structures nearby. We provide focused termite pest control to safeguard healthy trees and prevent infestations from spreading around your premises.",
    idealFor: [
      "Trees showing bark mud-tubes or termite activity",
      "Perimeter protection around garden stumps",
      "Residential and commercial tree care",
    ],
    image: "/images/projects/foliage-canopy-work.jpg",
    imageAlt:
      "Tree inspection and termite pest control care for mature urban trees in Hyderabad",
    objectPosition: "center 35%",
  },
  {
    slug: "tree-replantation",
    title: "Tree Replantation",
    category: "Care & Protection",
    shortDescription:
      "Responsible tree replantation and sapling establishment to restore greenery and balance urban landscapes after clearing.",
    fullDescription:
      "True to our motto — Care for Trees, Care for Tomorrow — we assist homeowners, communities, and commercial properties with transplanting viable trees where suitable or planting new native saplings.",
    idealFor: [
      "Post-clearing residential and society greening",
      "Transplanting manageable trees within a site",
      "Commercial campus tree replantation drives",
    ],
    image: "/images/editorial/tree-replantation.jpg",
    imageAlt:
      "Tree replantation and sapling care in Hyderabad by Balaji Tree Cutting Services",
  },
];

export const CLIENT_PROJECT_PHOTOS = [
  {
    id: "crane-palm-lifting",
    src: "/images/projects/crane-palm-lifting.jpg",
    title: "Crane-Assisted Palm Removal",
    category: "Large Tree Removal",
    alt: "Mechanical crane lifting an intact palm tree safely near a multi-story building in Hyderabad",
  },
  {
    id: "apartment-canopy-rigging",
    src: "/images/projects/apartment-canopy-rigging.jpg",
    title: "Apartment Canopy Rigging",
    category: "Residential & Apartments",
    alt: "Climber rigging and cutting a tall tree canopy adjacent to an apartment building",
  },
  {
    id: "crew-branch-clearing",
    src: "/images/projects/crew-branch-clearing.jpg",
    title: "Team Site Clearing & Chainsaw Work",
    category: "Tree Removal",
    alt: "Balaji Tree Cutting Services four-person team cutting and clearing felled branches on a lawn",
  },
  {
    id: "chainsaw-truck-site",
    src: "/images/projects/chainsaw-truck-site.jpg",
    title: "Trunk Sectioning & Field Vehicle",
    category: "Equipment & Field Work",
    alt: "Chainsaw operator cutting a palm trunk alongside the Telangana utility pickup truck",
  },
  {
    id: "ladder-palm-cutting",
    src: "/images/projects/ladder-palm-cutting.jpg",
    title: "Tight-Space Residential Palm Cutting",
    category: "Dangerous Tree Removal",
    alt: "Operator cutting a tall palm trunk from a ladder beside a residential house",
  },
  {
    id: "residential-canopy-ropes",
    src: "/images/projects/residential-canopy-ropes.jpg",
    title: "Controlled Rope Lowering Near Home",
    category: "Tree Cutting",
    alt: "Climber high in a neem tree using guide ropes beside a residential building",
  },
  {
    id: "tall-tree-climber",
    src: "/images/projects/tall-tree-climber.jpg",
    title: "High-Elevation Canopy Work",
    category: "Tree Trimming & Pruning",
    alt: "Trained climber positioned in a tall tree canopy with safety rigging ropes",
  },
  {
    id: "rigged-trunk-lowering",
    src: "/images/projects/rigged-trunk-lowering.jpg",
    title: "Sectional Palm Trunk Rigging",
    category: "Large Tree Removal",
    alt: "Tall palm trunk section secured with overhead rigging rope during dismantling",
  },
  {
    id: "sectional-branch-cut",
    src: "/images/projects/sectional-branch-cut.jpg",
    title: "Sectional Limb Dismantling",
    category: "Tree Cutting",
    alt: "Tree trunk with clean sectional branch cuts and rigging ropes",
  },
  {
    id: "coconut-palm-climbing",
    src: "/images/projects/coconut-palm-climbing.jpg",
    title: "Coconut Palm Crown Maintenance",
    category: "Tree Trimming & Pruning",
    alt: "Climber trimming fronds at the crown of a tall coconut palm tree",
  },
];

export const WHY_CHOOSE_VALUES = [
  {
    title: "Professional Approach",
    description:
      "Every tree cutting or removal job begins with an on-site assessment of tree lean, surrounding roofs, compound walls, and overhead lines.",
  },
  {
    title: "Reliable Service Across Hyderabad",
    description:
      "Prompt communication, clear scheduling, and dependable execution for residential homeowners, apartment associations, and commercial properties.",
  },
  {
    title: "Suitable Equipment",
    description:
      "Chainsaws, climbing harnesses, heavy-duty rigging ropes, ladders, and mechanical lifting support matched to the height and complexity of each tree.",
  },
  {
    title: "Safety-Conscious Operations",
    description:
      "Controlled sectional dismantling and rope-guided lowering protect nearby structures, vehicles, walkways, and people on site.",
  },
  {
    title: "Customer-Focused Assistance",
    description:
      "Direct communication on phone or WhatsApp with transparent discussion of your requirements before work begins.",
  },
  {
    title: "Convenient Enquiry Process",
    description:
      "Reach us directly by phone, send photos on WhatsApp for quick evaluation, or submit the website enquiry form in under a minute.",
  },
];

export const HYDERABAD_AREAS = [
  "Hyderabad",
  "Secunderabad",
  "Kukatpally",
  "Gachibowli",
  "Madhapur",
  "Kondapur",
  "Miyapur",
  "LB Nagar",
  "Uppal",
  "Shamshabad",
];
