export const imageAssets = {
  hero: "/images/hero/enterprise-data-center.png",
  about: "/images/about/engineers-cloud-architecture.png",
  cloud: "/images/cloud/cloud-operations-center.png",
  network: "/images/network/network-engineer-server-room.png",
  security: "/images/security/security-operations-center.png",
  development: "/images/development/enterprise-web-development.png",
  meeting: "/images/office/client-technology-meeting.png",
  career: "/images/career/technology-professionals.png",
  ceo: "/images/team/ceo-portrait.png",
  cto: "/images/team/cto-portrait.png",
  cloudArchitect: "/images/team/cloud-architect-portrait.png",
  cyberSecurityLead: "/images/team/cyber-security-lead-portrait.png",
  architecture: "/images/architecture/enterprise-cloud-architecture.png",
};

export const solutionPages = [
  {
    title: "Cloud Infrastructure",
    href: "/solutions/cloud",
    image: imageAssets.cloud,
    description: "Cloud VPS, dedicated server, managed cloud, backup, disaster recovery, and high availability architecture.",
    benefits: ["High availability", "Scalable capacity", "Managed backup", "Disaster recovery"],
  },
  {
    title: "Network Infrastructure",
    href: "/solutions/network",
    image: imageAssets.network,
    description: "Enterprise LAN, WAN, VPN, firewall, WiFi enterprise, and network monitoring for distributed operations.",
    benefits: ["Secure connectivity", "Branch reliability", "Central monitoring", "Firewall policy"],
  },
  {
    title: "Cyber Security",
    href: "/solutions/security",
    image: imageAssets.security,
    description: "Security audit, vulnerability assessment, firewall management, endpoint security, and threat monitoring.",
    benefits: ["Risk visibility", "Threat monitoring", "Access control", "Incident readiness"],
  },
  {
    title: "Web Development",
    href: "/solutions/web",
    image: imageAssets.development,
    description: "Corporate website, enterprise web application, CMS, API integration, SEO, and performance optimization.",
    benefits: ["Premium UX", "Fast performance", "SEO foundation", "API ready"],
  },
  {
    title: "Server Management",
    href: "/solutions/server",
    image: imageAssets.hero,
    description: "Linux and Windows server administration, database tuning, security patching, and backup recovery.",
    benefits: ["Stable operations", "Patch management", "Database tuning", "Recovery plan"],
  },
  {
    title: "Managed IT Services",
    href: "/solutions/managed-services",
    image: imageAssets.career,
    description: "Monitoring, maintenance, helpdesk, server support, SLA support, and technical consulting.",
    benefits: ["24/7 monitoring", "Responsive helpdesk", "SLA support", "Continuous maintenance"],
  },
];

export type TechnologyLogo = {
  name: string;
  slug: string;
  description: string;
};

export const technologyCategories = [
  {
    label: "Web Engineering",
    key: "web",
    items: [
      { name: "React", slug: "react", description: "Modern frontend framework for building scalable user interfaces." },
      { name: "Next.js", slug: "nextdotjs", description: "Production web framework for high-performance enterprise applications." },
      { name: "Node.js", slug: "nodedotjs", description: "Runtime platform for scalable backend and API services." },
      { name: "TypeScript", slug: "typescript", description: "Typed JavaScript for reliable application engineering." },
      { name: "PostgreSQL", slug: "postgresql", description: "Enterprise-grade relational database for critical workloads." },
      { name: "MongoDB", slug: "mongodb", description: "Document database for flexible digital platforms." },
    ],
  },
  {
    label: "Cloud Platform",
    key: "cloud",
    items: [
      { name: "AWS", slug: "amazonaws", description: "Enterprise cloud platform for scalable infrastructure." },
      { name: "Microsoft Azure", slug: "microsoftazure", description: "Cloud platform for enterprise workloads and hybrid infrastructure." },
      { name: "Google Cloud", slug: "googlecloud", description: "Cloud services for data, applications, and infrastructure modernization." },
      { name: "DigitalOcean", slug: "digitalocean", description: "Cloud platform for fast deployment and managed infrastructure." },
      { name: "Cloudflare", slug: "cloudflare", description: "Global network services for performance, DNS, and edge security." },
    ],
  },
  {
    label: "Infrastructure",
    key: "infrastructure",
    items: [
      { name: "Linux", slug: "linux", description: "Reliable operating system foundation for servers and infrastructure." },
      { name: "Docker", slug: "docker", description: "Container platform for consistent application delivery." },
      { name: "Kubernetes", slug: "kubernetes", description: "Container orchestration for scalable cloud-native operations." },
      { name: "Nginx", slug: "nginx", description: "High-performance web server and reverse proxy for production systems." },
      { name: "GitHub", slug: "github", description: "Source control and DevOps collaboration for engineering teams." },
    ],
  },
  {
    label: "Security",
    key: "security",
    items: [
      { name: "Fortinet", slug: "fortinet", description: "Enterprise firewall and secure network protection platform." },
      { name: "Cloudflare Security", slug: "cloudflare", description: "Edge security, DDoS protection, and secure access services." },
      { name: "CrowdStrike", slug: "crowdstrike", description: "Endpoint detection and response for enterprise threat protection." },
      { name: "Palo Alto Networks", slug: "paloaltonetworks", description: "Enterprise cybersecurity platform for network and cloud protection." },
    ],
  },
  {
    label: "Network",
    key: "network",
    items: [
      { name: "Cisco", slug: "cisco", description: "Enterprise networking solutions for secure connectivity." },
      { name: "Fortinet", slug: "fortinet", description: "Secure networking, firewall, and SD-WAN infrastructure." },
      { name: "MikroTik", slug: "mikrotik", description: "Routing and network infrastructure for branch connectivity." },
      { name: "Ubiquiti", slug: "ubiquiti", description: "Wireless and network systems for modern business environments." },
    ],
  },
] satisfies Array<{ label: string; key: string; items: TechnologyLogo[] }>;

export const partnerLogos = [
  { name: "AWS Partner", slug: "amazonaws", description: "Cloud infrastructure and scalable workload deployment." },
  { name: "Microsoft Partner", slug: "microsoftazure", description: "Enterprise cloud and hybrid infrastructure ecosystem." },
  { name: "Cloudflare Partner", slug: "cloudflare", description: "Edge network, performance, DNS, and security capability." },
  { name: "Cisco Partner", slug: "cisco", description: "Enterprise networking and secure connectivity ecosystem." },
  { name: "Fortinet Partner", slug: "fortinet", description: "Firewall, secure networking, and cyber protection ecosystem." },
] satisfies TechnologyLogo[];

export const technologyByKey = Object.fromEntries(
  technologyCategories.map((category) => [category.key, category.items])
) as Record<string, TechnologyLogo[]>;

export const industrySolutions = [
  ["Finance", "Security and reliability for regulated financial platforms.", imageAssets.security],
  ["Healthcare", "Protected digital infrastructure for sensitive healthcare data.", imageAssets.cloud],
  ["Manufacturing", "Operational connectivity for factory, plant, and IoT systems.", imageAssets.network],
  ["Education", "Scalable digital campus and learning platforms.", imageAssets.development],
  ["Government", "Secure public service infrastructure and operations.", imageAssets.meeting],
];

export const leadership = [
  {
    name: "Adrian Pratama",
    position: "Chief Executive Officer",
    image: imageAssets.ceo,
    expertise: "Enterprise technology strategy, executive partnership, and digital infrastructure growth.",
  },
  {
    name: "Bima Hartono",
    position: "Chief Technology Officer",
    image: imageAssets.cto,
    expertise: "Cloud architecture, infrastructure governance, platform engineering, and delivery standards.",
  },
  {
    name: "Raka Wijaya",
    position: "Cloud Architect",
    image: imageAssets.cloudArchitect,
    expertise: "Scalable cloud design, migration planning, reliability engineering, and managed infrastructure.",
  },
  {
    name: "Dimas Mahendra",
    position: "Cyber Security Lead",
    image: imageAssets.cyberSecurityLead,
    expertise: "Security operations, threat monitoring, vulnerability management, and access control strategy.",
  },
];
