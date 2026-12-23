import {
  Activity, BarChart3, Building2, Calculator, Cloud, Code2, CreditCard, FileText, Gauge, GraduationCap, HeartPulse,
  Landmark, Layers, LifeBuoy, Mail, MapPin, Megaphone, MessagesSquare, PenTool, Search, Share2, ShoppingCart,
  Smartphone, Target, Truck, UserCheck, Webhook,
} from "lucide-react";
import { businessExtras, digitalExtras, softwareExtras, webExtras, type ServicePageContent } from "./service-content";

export const webDevelopment: ServicePageContent = {
  ...webExtras,
  name: "Web Development",
  path: "/services/web-development",
  seo: {
    title: "Web Design & Development Services",
    description: "Custom business websites, ecommerce stores, and web applications built with React, Next.js, and Tailwind CSS. Fast, responsive, and SEO-ready.",
    keywords: ["web development company", "Next.js developer", "React developer", "ecommerce website", "custom web application", "website redesign"],
  },
  badge: "Websites & Web Applications",
  heading: { lead: "Professional Web Development That", accent: "Earns Its Keep" },
  intro: "We build business websites, booking portals, and web applications with React, Next.js, and Tailwind CSS. They load fast, read well on any screen, and are ready for search.",
  primaryCta: "Build My Website",
  capabilities: {
    eyebrow: "What We Build",
    title: "Websites Shaped Around Your Business",
    description: "From a five-page company site to a full customer portal.",
    items: [
      { icon: Layers, title: "Custom Web Applications", description: "Front end and back end designed around the way your team works." },
      { icon: ShoppingCart, title: "E-commerce Solutions", description: "Online stores and marketplaces with a short, clear checkout." },
      { icon: Building2, title: "Real Estate Portals", description: "Map search, property filters, and listing calendars." },
      { icon: HeartPulse, title: "Healthcare Platforms", description: "Privacy-focused portals for appointments and lab reports." },
      { icon: Truck, title: "Logistics & Fleet Systems", description: "Dispatch panels, route planning, and live parcel maps." },
      { icon: UserCheck, title: "Service Provider Hubs", description: "Client onboarding and scheduling for service marketplaces." },
      { icon: Search, title: "SEO Foundations", description: "Clean structure, metadata, and sitemaps from day one." },
      { icon: Gauge, title: "Speed Improvements", description: "Lighter pages and images that load quickly on mobile data." },
      { icon: LifeBuoy, title: "Maintenance & Support", description: "Updates, monitoring, and help after launch." },
    ],
  },
  benefits: {
    title: "A Site That Works as Hard as You Do",
    description: "Good design gets attention. Good engineering keeps it.",
    items: [
      { title: "Fast on real phones", description: "We test on small screens and slow connections as well as office Wi-Fi." },
      { title: "Easy to find", description: "Search engines can read, index, and understand every page." },
      { title: "Simple to extend", description: "Reusable components make the next page quicker to build than the last." },
    ],
  },
};

export const softwareDevelopment: ServicePageContent = {
  ...softwareExtras,
  name: "Software Development",
  path: "/services/software-development",
  seo: {
    title: "Custom Software & App Development",
    description: "Custom CRM, ERP, SaaS, AI, web, and mobile app development for startups and growing companies, with cloud deployment and long-term support.",
    keywords: ["custom software development", "CRM development", "ERP software", "SaaS development", "business software company"],
  },
  badge: "Custom Business Software",
  heading: { lead: "Custom Software Development for", accent: "How You Really Work" },
  intro: "When spreadsheets and off-the-shelf tools stop keeping up, we build the system that fits: CRMs, ERPs, SaaS products, and the apps around them.",
  primaryCta: "Discuss My System",
  capabilities: {
    eyebrow: "Engineering Services",
    title: "One Team From Plan to Production",
    description: "Bring us an idea, a rough spec, or a system that needs rescuing.",
    items: [
      { icon: Code2, title: "Custom Software", description: "Secure systems built for your process and ready to grow." },
      { icon: Smartphone, title: "Web & Mobile Apps", description: "One product across browsers, iOS, and Android." },
      { icon: Webhook, title: "API Integration", description: "Payments, shipping, accounting, and other tools connected." },
      { icon: Cloud, title: "Cloud & DevOps", description: "Automated deployments and hosting sized to demand." },
      { icon: LifeBuoy, title: "Maintenance & Support", description: "Fixes, updates, and performance work over time." },
      { icon: PenTool, title: "Consultation & Strategy", description: "Honest advice on architecture, tools, and what to build first." },
    ],
  },
  benefits: {
    title: "Why Build Your Own",
    description: "The right system removes work you stopped noticing.",
    items: [
      { title: "One source of truth", description: "Teams stop copying the same data between files." },
      { title: "Your rules, built in", description: "Approvals, pricing, and permissions follow your policy." },
      { title: "Growth without per-seat surprises", description: "You choose where it runs and what it costs to operate." },
    ],
  },
};

export const digitalMarketing: ServicePageContent = {
  ...digitalExtras,
  name: "Digital Marketing",
  path: "/services/digital-marketing",
  seo: {
    title: "Digital Marketing, SEO & Paid Ads",
    description: "Grow traffic and leads with SEO, Google Ads, Facebook Ads, social media, email marketing, and clear reporting built around your revenue goals.",
    keywords: ["digital marketing agency", "SEO services", "Google Ads management", "Facebook Ads management", "social media marketing"],
  },
  badge: "Social, Email, Search & Ads",
  heading: { lead: "Digital Marketing That Turns", accent: "Attention Into Customers" },
  intro: "We run the channels that bring people in and the follow-up that brings them back, then show you in plain numbers what worked.",
  primaryCta: "Grow My Brand",
  capabilities: {
    eyebrow: "Channels We Run",
    title: "Every Channel With a Clear Job",
    description: "You do not need all of them. We help you pick.",
    items: [
      { icon: Search, title: "SEO & Content", description: "Keyword research, technical audits, and pages worth ranking." },
      { icon: Target, title: "Paid Ads", description: "Google, Meta, and LinkedIn campaigns aimed at real conversions." },
      { icon: Share2, title: "Social Media", description: "Regular posts and replies on Facebook, Instagram, and LinkedIn." },
      { icon: Megaphone, title: "Conversion Work", description: "Landing page tests that get more from the traffic you have." },
      { icon: Mail, title: "Email Marketing", description: "Welcome series and offers triggered by what customers do." },
      { icon: BarChart3, title: "Analytics", description: "GA4, Tag Manager, and dashboards you can read in a minute." },
    ],
  },
  benefits: {
    title: "Marketing Without the Mystery",
    description: "You should always know what you paid for.",
    items: [
      { title: "Goals before tactics", description: "We agree on what a good month looks like, then choose channels." },
      { title: "Steady publishing", description: "A calendar keeps your brand active when your team is busy." },
      { title: "Reports in plain words", description: "What changed, why it changed, and what we suggest next." },
    ],
  },
};

export const businessSetup: ServicePageContent = {
  ...businessExtras,
  name: "USA Business Formation",
  path: "/services/business-setup",
  seo: {
    title: "USA LLC Formation & Business Setup",
    description: "Start your US company from anywhere. LLC formation, EIN, registered agent, business address, bank account setup, and Amazon seller packages from $149.",
    keywords: ["USA LLC formation", "Wyoming LLC", "EIN registration", "US company for non-residents", "registered agent", "Amazon seller account"],
  },
  badge: "Company Setup From Anywhere",
  heading: { lead: "Launch Your Company", accent: "in the United States" },
  intro: "We help founders around the world form a US company, get an EIN, and set up the address, bank, and payment accounts they need to start selling.",
  primaryCta: "Start My Company",
  capabilities: {
    eyebrow: "What We Handle",
    title: "The Paperwork, Start to Finish",
    description: "Choose a package below, or pick only the services you need.",
    items: [
      { icon: FileText, title: "LLC or Corporation", description: "Formation documents prepared and filed with the state." },
      { icon: Calculator, title: "EIN & ITIN", description: "Applications for your company and personal tax numbers." },
      { icon: MapPin, title: "Address & Registered Agent", description: "A US business address with mail forwarding." },
      { icon: Landmark, title: "Business Banking", description: "Application support for Mercury, Relay, and others." },
      { icon: CreditCard, title: "Payment Gateways", description: "Stripe and PayPal setup through your US entity." },
      { icon: ShoppingCart, title: "Amazon Selling", description: "Seller account, permits, and resale certificate." },
    ],
  },
  benefits: {
    title: "Built for Founders Abroad",
    description: "You do not need to fly in or know the forms.",
    items: [
      { title: "One clear price", description: "Package prices are listed, and state fees are shown where they are extra." },
      { title: "A person to ask", description: "Message us on WhatsApp when a form or request is confusing." },
      { title: "Ready for what comes next", description: "The same team can build your website, store, and marketing." },
    ],
  },
};

export const industries = [
  { name: "E-commerce", icon: ShoppingCart, description: "Marketplaces, fashion stores, and local grocery apps.", modules: ["Product catalog", "Seller accounts", "Cart and checkout", "Order tracking"] },
  { name: "Digital Wallet", icon: CreditCard, description: "Money transfers, QR payments, and bill payments.", modules: ["Wallet balance", "Identity checks", "Transfer history", "Limits and alerts"] },
  { name: "Booking & Ride", icon: MapPin, description: "Ride sharing, taxi dispatch, hotels, and appointments.", modules: ["Live availability", "Driver matching", "Trip tracking", "Ratings"] },
  { name: "Food Delivery", icon: Truck, description: "Customer, driver, and restaurant apps that work together.", modules: ["Menu manager", "Live order board", "Driver app", "Payouts"] },
  { name: "Healthcare", icon: HeartPulse, description: "Telemedicine, patient portals, and online pharmacy.", modules: ["Appointments", "Patient records", "Lab reports", "Access logs"] },
  { name: "Education", icon: GraduationCap, description: "Online courses, school systems, and exam portals.", modules: ["Course builder", "Live classes", "Attendance", "Exams and grades"] },
  { name: "Business SaaS", icon: Activity, description: "CRM, ERP, inventory, point of sale, and HR.", modules: ["Sales pipeline", "Stock control", "Invoices", "Staff roles"] },
  { name: "Social Networks", icon: MessagesSquare, description: "Real-time chat, communities, and voice or video calls.", modules: ["Profiles", "Group chat", "Calls", "Moderation"] },
];
