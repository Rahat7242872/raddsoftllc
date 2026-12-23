const formationFeatures = [
  "US Company Formation (LLC or Corp)",
  "1 Year Registered Agent & Business Address",
  "Mail Forwarding Service (10 forwards/year)",
  "Employer Identification Number (EIN)",
  "Custom Operating Agreement",
  "Digital Bank Account Setup (Mercury, Relay)",
  "Basic US Tax Advisory",
  "ITIN Application Support (if needed)",
  "30-Minute Business Consultation",
];

const amazonFeatures = [
  "US LLC Formation (Articles of Organization)",
  "Certificate of Formation",
  "Registered Agent Service (1 Year)",
  "Unique US Business Address",
  "EIN (Employer Identification Number)",
  "US Business Bank Account Setup",
  "Seller Permit (Sales Tax Permit)",
  "Resale Certificate",
  "US Phone Number Setup",
  "Amazon Seller Account Creation",
  "E-commerce Website Development Included",
  "Unlimited Professional Business Email Setup",
  "Basic Compliance Guidance",
  "30 Days Support",
];

export type FormationPackage = {
  id: string;
  name: string;
  price: string;
  note?: string;
  badge?: string;
};

export const packageGroups: { id: "formation" | "amazon"; name: string; features: string[]; packages: FormationPackage[] }[] = [
  {
    id: "formation",
    name: "Company formation",
    features: formationFeatures,
    packages: [
      { id: "basic", name: "USA Basic", price: "$149", note: "+ State Fee", badge: "Popular Starter" },
      { id: "wyoming", name: "Wyoming LLC", price: "$249", badge: "Best Value" },
      { id: "texas", name: "Texas LLC", price: "$399", badge: "High Growth" },
    ],
  },
  {
    id: "amazon",
    name: "Amazon seller",
    features: amazonFeatures,
    packages: [
      { id: "amazon-florida", name: "Florida Amazon", price: "$639", note: "All Inclusive" },
      { id: "amazon-wyoming", name: "Wyoming Amazon", price: "$649", note: "All Inclusive" },
      { id: "amazon-texas", name: "Texas Amazon", price: "$849", note: "All Inclusive" },
    ],
  },
];

export const singleServices = [
  { id: "ein", title: "EIN Registration", description: "US tax ID for bank accounts and operations.", price: 149 },
  { id: "itin", title: "ITIN Application Support", description: "Help applying as a non-resident taxpayer.", price: 249 },
  { id: "agent", title: "US Registered Agent", description: "Official registered agent address for your LLC.", price: 99 },
  { id: "bank", title: "Business Bank Opening", description: "Mercury, Relay, or Airwallex application support.", price: 69 },
  { id: "payments", title: "Stripe / PayPal Setup", description: "Payment gateway setup through your US entity.", price: 79 },
  { id: "amazon", title: "Amazon Seller Account", description: "US or UK marketplace account creation.", price: 99 },
  { id: "tax", title: "Sales Tax Permit", description: "State registration to collect sales tax.", price: 49 },
  { id: "resale", title: "Resale Certificate", description: "Buy inventory wholesale without sales tax.", price: 59 },
  { id: "tax-resale", title: "Sales Tax + Resale Cert", description: "Both registrations in one bundle.", price: 89 },
  { id: "lease", title: "Virtual Lease Agreement", description: "Address lease for US business requirements.", price: 69 },
  { id: "duns", title: "D-U-N-S Number", description: "Business credit profile registration.", price: 50 },
] as const;
