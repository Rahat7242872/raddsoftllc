import type { ProjectKey } from "./service-content";

export type Project = {
  name: string;
  category: string;
  summary: string;
  features: string[];
  href: string;
  linkLabel: string;
  external: boolean;
  image?: string;
};

// Real work only: add a project here once it can be shown publicly.
export const projects: Record<ProjectKey, Project> = {
  nezopay: {
    name: "NezoPay",
    category: "Fintech App",
    summary: "A US dollar wallet for sending money to Bangladesh, India, and Pakistan, on Android and the web.",
    features: ["Payouts to mobile wallets and bank accounts", "Identity checks before the first transfer", "Exchange rates and transfer status in the app"],
    href: "https://www.nezopay.com/",
    linkLabel: "Visit NezoPay",
    external: true,
    image: "/projects/nezopay.webp",
  },
  lurive: {
    name: "Lurive",
    category: "E-commerce Website",
    summary: "An online shop in Bangladesh for skincare, makeup, and women's fashion, with cash on delivery.",
    features: ["Product search, categories, and wishlist", "Advisor that suggests products from a customer's needs", "Shopping experience in Bangla and English"],
    href: "https://www.lurive.net/",
    linkLabel: "Visit the live store",
    external: true,
    image: "/projects/lurive.webp",
  },
  fazuha: {
    name: "Fazuha Éclat",
    category: "E-commerce Website",
    summary:
      "An online store for a US-registered brand selling beauty, accessories, pet, home, and health products.",
    features: ["Product categories and featured collections", "Cart and customer login", "Responsive storefront with WhatsApp contact"],
    href: "https://www.fazuhaeclat.com/",
    linkLabel: "Visit the live store",
    external: true,
    image: "/logo/fazuhaproject.png",
  },
  scanner: {
    name: "Radd Scanner",
    category: "Mobile App",
    summary:
      "Our own free document scanner and PDF tool. Scans and files are processed on the phone, with no account and no ads.",
    features: ["Document, QR, and barcode scanning", "PDF merge, split, and compress", "Text recognition on the device"],
    href: "/radd-scanner/privacy",
    linkLabel: "Read how it protects data",
    external: false,
  },
};
