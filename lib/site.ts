/** Single place to edit business details. */
export const site = {
  name: "GEMSHINE",
  legalLine: "GEMSHINE – Integrated IT & Business Solutions",
  positioning: "Integrated IT & Business Solutions",
  tagline: "Transforming Businesses Through Innovative Technology Solutions.",
  supportTagline: "Your Trusted Partner in Digital Excellence.",
  url: "https://gemshine.tech",
  address: {
    street: "Kamaraj Road, Satchiyapuram (Near Ragland School)",
    city: "Sivakasi",
    region: "Tamil Nadu",
    postal: "626123",
    country: "India",
  },
  phone: "+91 89460 45544",
  phoneHref: "tel:+918946045544",
  email: "info@gemshine.tech",
  whatsapp: "918946045544",
  mapQuery: "Kamaraj Road, Satchiyapuram, Near Ragland School, Sivakasi, Tamil Nadu 626123",
  /** Paste full profile URLs. An empty value keeps the icon visible but unlinked. */
  social: { linkedin: "", instagram: "", facebook: "" },
};

/** Animated counters appear only when you add VERIFIED figures here, e.g. { value: 5, suffix: "", label: "Service areas" } */
export const verifiedStats: { value: number; suffix: string; label: string }[] = [];

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}, ${site.address.country}.`;
export const whatsappUrl = (text = "Hello GEMSHINE, I would like to know more about your services.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Services", id: "services" },
  { label: "Why GEMSHINE", id: "why" },
  { label: "Contact", id: "contact" },
];

export const services = [
  { key: "security", slug: "it-support-cyber-security-audit", href: "/services/it-support-cyber-security-audit/", title: "IT Support & Cyber Security Audit", items: ["IT Infrastructure Support", "Network Security", "Cyber Security Auditing", "System Administration", "IT Consultation", "Email Security & Phishing Attacks"] },
  { key: "web", slug: "web-development", href: "/services/web-development/", title: "Web Development", items: ["Corporate Website Development", "E-commerce Development", "Responsive Web Design", "Website Maintenance", "Custom Web Solutions"] },
  { key: "marketing", slug: "digital-marketing-brand-promotion", href: "/services/digital-marketing-brand-promotion/", title: "Digital Marketing & Brand Promotion", items: ["Digital Marketing", "Social Media Management", "Search Engine Optimization", "Brand Identity", "Online Promotion"] },
  { key: "iso", slug: "iso-certification-assistance", href: "/services/iso-certification-assistance/", title: "ISO Certification Assistance", items: ["ISO Certification Application Support", "Documentation Assistance", "Compliance Preparation", "Management System Documentation"] },
  { key: "policy", slug: "policy-documentation-support", href: "/services/policy-documentation-support/", title: "Policy & Documentation Support", items: ["IT Policy Creation", "Information Security Policies", "Company Documentation", "Standard Operating Procedures (SOP)", "Business Process Documentation"] },
] as const;
export type ServiceKey = (typeof services)[number]["key"];
