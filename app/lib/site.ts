export const siteConfig = {
  name: "Raddsoft LLC",
  // The live site redirects the bare domain to www, so canonicals must use www.
  url: "https://www.raddsoftllc.com",
  tagline: "Build Smarter. Grow Faster. Stay Secure.",
  description:
    "Raddsoft LLC delivers AI agents and automation, digital marketing, cybersecurity, web, app, and e-commerce development, and USA business formation worldwide.",
  email: "support@raddsoftllc.com",
  phoneDisplay: "+1 (332) 232-9769",
  phoneHref: "tel:+13322329769",
  whatsappNumber: "13322329769",
  social: {
    // Paste the full page address, e.g. "https://www.facebook.com/your-page".
    // The Facebook links stay hidden while this is empty.
    facebook: "" as string,
  },
  address: {
    street: "1001 S Main St STE 500",
    city: "Kalispell",
    region: "MT",
    postalCode: "59901",
    country: "US",
  },
  hours: "Monday - Friday, 9:00 AM - 6:00 PM",
  stats: {
    projects: "50+",
    clients: "50+",
    satisfaction: "99%",
    support: "24/7",
  },
} as const;

export const serviceGroups = [
  {
    title: "AI & Security",
    links: [
      { title: "AI Digital Marketing", href: "/services/ai-digital-marketing", summary: "SEO, AI search, and paid ads" },
      { title: "AI Automation", href: "/services/ai-automation", summary: "n8n workflows and chatbots" },
      { title: "AI Agents & Assistants", href: "/services/ai-agents", summary: "Assistants trained on your data" },
      { title: "Cybersecurity", href: "/services/cybersecurity", summary: "Audits, hardening, monitoring" },
    ],
  },
  {
    title: "Build",
    links: [
      { title: "Web Development", href: "/services/web-development", summary: "Websites and online stores" },
      { title: "E-commerce Development", href: "/services/ecommerce-development", summary: "Stores, checkout, and payments" },
      { title: "Software Development", href: "/services/software-development", summary: "CRM, ERP, and SaaS products" },
      { title: "Mobile App Development", href: "/services/mobile-app-development", summary: "iOS and Android apps" },
    ],
  },
  {
    title: "Design, Run & Grow",
    links: [
      { title: "UI/UX Design", href: "/services/ui-ux-design", summary: "Research, interfaces, prototypes" },
      { title: "Cloud & DevOps", href: "/services/cloud-devops", summary: "Hosting, deployment, scaling" },
      { title: "USA Business Formation", href: "/services/business-setup", summary: "LLC, EIN, and bank setup" },
      { title: "Digital Marketing", href: "/services/digital-marketing", summary: "Social, email, and campaigns" },
    ],
  },
] as const;

export const serviceLinks = serviceGroups.flatMap((group) => [...group.links]);

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
