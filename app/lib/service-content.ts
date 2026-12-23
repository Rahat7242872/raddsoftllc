import {
  Boxes,
  Component,
  Database,
  Eye,
  Gauge,
  GitBranch,
  Globe,
  Languages,
  Mic,
  MousePointerClick,
  Package,
  Server,
  ShoppingCart,
  Truck,
  Users,
  Wrench,
  Activity,
  BarChart3,
  Bell,
  Bot,
  Bug,
  CalendarCheck,
  ClipboardCheck,
  Cloud,
  CloudOff,
  Contact,
  CreditCard,
  DatabaseBackup,
  Filter,
  KeyRound,
  Layers,
  Mail,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Palette,
  PenTool,
  RefreshCw,
  Search,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Target,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type Item = { title: string; description: string };
export type Faq = { question: string; answer: string };
export type ProjectKey = "nezopay" | "lurive" | "fazuha" | "scanner";

/** Sections every service page shares: process, deliverables, FAQ, and the quote form. */
export type ServiceExtrasContent = {
  /** Must match an option in the consultation form. */
  formService: string;
  process: { title: string; steps: Item[] };
  deliverables: { title: string; items: string[] };
  project?: ProjectKey;
  faqs: Faq[];
  quote: { title: string; description: string };
};

export type ServicePageContent = ServiceExtrasContent & {
  name: string;
  path: string;
  seo: { title: string; description: string; keywords: string[] };
  badge: string;
  heading: { lead: string; accent: string };
  intro: string;
  primaryCta: string;
  notice?: Item;
  capabilities: { eyebrow: string; title: string; description: string; items: (Item & { icon: LucideIcon })[] };
  benefits: { title: string; description: string; items: Item[] };
};

export const formServices = [
  "AI Digital Marketing",
  "AI Automation",
  "AI Agents & Assistants",
  "Cybersecurity",
  "Web Development",
  "E-commerce Development",
  "UI/UX Design",
  "Cloud & DevOps",
  "Software Development",
  "Mobile App Development",
  "Digital Marketing",
  "USA LLC Formation",
  "EIN & ITIN Services",
  "Business Bank Account",
  "Amazon Seller Setup",
];

export const aiMarketing: ServicePageContent = {
  name: "AI Digital Marketing",
  formService: "AI Digital Marketing",
  path: "/services/ai-digital-marketing",
  seo: {
    title: "AI Digital Marketing, SEO & AI Search Visibility",
    description:
      "AI-assisted marketing strategy, content, SEO, answer engine optimization, Google Ads, and Meta Ads, with conversion tracking and clear reporting.",
    keywords: ["AI digital marketing", "answer engine optimization", "AI search visibility", "SEO services", "Google Ads", "Meta Ads"],
  },
  badge: "AI-Assisted Growth Marketing",
  heading: { lead: "Get Found on Google and", accent: "in AI Answers" },
  intro:
    "Your customers now search on Google, ask AI assistants, and scroll social feeds. We plan, create, and measure marketing across all three, using AI for speed and people for judgment.",
  primaryCta: "Plan My Campaign",
  capabilities: {
    eyebrow: "What We Do",
    title: "Search, Ads, Content, and Measurement",
    description: "Start with one channel or have us run the whole program.",
    items: [
      { icon: Sparkles, title: "AI Marketing Strategy", description: "Audience, competitor, and keyword research turned into a channel plan with priorities." },
      { icon: PenTool, title: "AI Content Creation", description: "Articles, ad copy, and social posts drafted with AI, then edited and fact-checked by a person." },
      { icon: Search, title: "SEO", description: "Technical fixes, on-page work, and content that match what your buyers search for." },
      { icon: MessagesSquare, title: "Answer Engine Optimization", description: "Direct answers, FAQs, and structured data that make your pages easy to quote." },
      { icon: Bot, title: "AI Search Visibility", description: "Checks on how AI assistants describe your brand, and work on the sources they draw from." },
      { icon: Target, title: "Google Ads", description: "Search, Shopping, and remarketing campaigns built around real conversions." },
      { icon: Megaphone, title: "Meta Ads", description: "Facebook and Instagram campaigns with creative testing and clear audience structure." },
      { icon: Filter, title: "Conversion Optimization", description: "Landing page and form improvements so more of your existing traffic turns into leads." },
      { icon: BarChart3, title: "Analytics & Reporting", description: "GA4, Tag Manager, and pixel setup, with reports that explain what changed and why." },
    ],
  },
  benefits: {
    title: "What Changes for Your Business",
    description: "Marketing you can follow without a glossary.",
    items: [
      { title: "One plan, not five vendors", description: "SEO, ads, and content share the same goals and the same data." },
      { title: "Faster testing", description: "AI helps us draft more variations, so good ideas surface sooner." },
      { title: "Spend you can trace", description: "Conversions are tracked back to the campaign that produced them." },
    ],
  },
  process: {
    title: "How a Campaign Comes Together",
    steps: [
      { title: "Audit", description: "We review your site, tracking, rankings, and past campaigns." },
      { title: "Plan", description: "You get target keywords, audiences, channels, and a budget split." },
      { title: "Create", description: "We produce the pages, content, and ads, and you approve them." },
      { title: "Launch", description: "Campaigns go live after tracking has been tested." },
      { title: "Improve", description: "We cut what fails, extend what works, and report the results." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: [
      "Marketing and technical SEO audit",
      "Keyword and audience plan",
      "Content calendar and finished content",
      "Google Ads and Meta Ads campaign setup",
      "FAQ and structured data markup",
      "Conversion tracking and performance reports",
    ],
  },
  project: "fazuha",
  faqs: [
    { question: "What is answer engine optimization?", answer: "Answer engine optimization (AEO) means structuring your content so search engines and AI assistants can lift a clear answer from it. It relies on direct answers, FAQs, structured data, and trustworthy sources, and it works alongside SEO." },
    { question: "Can you guarantee a first-page ranking?", answer: "No. Google and AI assistants control their own results, so nobody can guarantee a position. We commit to the work, show you what was done, and report how your visibility and leads change." },
    { question: "Is the content written entirely by AI?", answer: "No. AI helps with research and first drafts. A person edits each piece for accuracy, tone, and usefulness before you approve it." },
    { question: "Is ad spend included in your fee?", answer: "Ad spend is separate from our service fee and goes to Google or Meta. Your quote shows both, so you can see the full cost before starting." },
  ],
  quote: { title: "Tell Us What You Want to Grow", description: "Share your website and main goal. We will suggest where to start and what it would cost." },
};

export const aiAutomation: ServicePageContent = {
  name: "AI Automation",
  formService: "AI Automation",
  path: "/services/ai-automation",
  seo: {
    title: "AI Automation, Chatbots & n8n Workflows",
    description:
      "n8n workflows, AI chatbots, CRM integration, WhatsApp and email automation, appointment scheduling, and API integrations that remove repetitive work.",
    keywords: ["AI automation agency", "n8n workflows", "AI chatbot development", "WhatsApp automation", "CRM integration", "marketing automation"],
  },
  badge: "AI Marketing Automation",
  heading: { lead: "Let Your Systems Do", accent: "the Busywork" },
  intro:
    "We connect your website, WhatsApp, email, CRM, and calendar into workflows that answer leads, update records, and follow up, so your team can spend its time on customers.",
  primaryCta: "Automate My Workflow",
  capabilities: {
    eyebrow: "Automation Services",
    title: "From One Workflow to a Full Pipeline",
    description: "We work with the tools you already use wherever they offer an integration.",
    items: [
      { icon: Workflow, title: "n8n Workflows", description: "Multi-step automations with branching, retries, and error alerts." },
      { icon: Bot, title: "AI Chatbots", description: "Assistants trained on your own content that hand over to a person when needed." },
      { icon: Target, title: "Lead Generation", description: "Forms, ads, and chats captured, enriched, and scored in one place." },
      { icon: Contact, title: "CRM Integration", description: "Contacts, deals, and notes kept in sync without copy and paste." },
      { icon: MessageCircle, title: "WhatsApp Automation", description: "Replies, reminders, and updates through the WhatsApp Business Platform." },
      { icon: Mail, title: "Email Automation", description: "Welcome series, follow-ups, and re-engagement triggered by what people do." },
      { icon: CalendarCheck, title: "Appointment Scheduling", description: "Booking links, confirmations, and reminders tied to your calendar." },
      { icon: Filter, title: "Sales Pipeline Automation", description: "Stage changes, tasks, and nudges so no deal goes quiet." },
      { icon: Webhook, title: "API & Webhook Integrations", description: "Custom connections for tools that do not talk to each other yet." },
    ],
  },
  benefits: {
    title: "Why Teams Automate",
    description: "The gains come from consistency as much as speed.",
    items: [
      { title: "Quicker first replies", description: "New leads get an answer right away, including outside office hours." },
      { title: "Cleaner data", description: "Records update themselves, so reports reflect what happened." },
      { title: "People stay in control", description: "Sensitive steps can wait for human approval before anything is sent." },
    ],
  },
  process: {
    title: "How We Automate a Process",
    steps: [
      { title: "Map", description: "We write down the process as it runs today, including exceptions." },
      { title: "Prioritize", description: "We pick the steps that save the most time with the least risk." },
      { title: "Build", description: "We create the workflow and connect your accounts securely." },
      { title: "Test", description: "We run real examples and failure cases before going live." },
      { title: "Support", description: "We watch for errors and adjust as your process changes." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: [
      "Process map with recommended automations",
      "Working workflows in your own accounts",
      "Chatbot setup with human handover rules",
      "Error alerts and activity logs",
      "Documentation in plain language",
      "Training session for your team",
    ],
  },
  faqs: [
    { question: "What is n8n?", answer: "n8n is a workflow automation tool that links apps, databases, and AI models. It can run in the cloud or on your own server, which helps when you need control over where data is processed." },
    { question: "Which tools can you connect?", answer: "Most tools with an API, webhook, or existing n8n integration can be connected. That covers many popular CRMs, email platforms, calendars, spreadsheets, and stores. We confirm your list before quoting." },
    { question: "Will a chatbot give customers wrong answers?", answer: "AI can make mistakes. We limit the bot to your approved content, test it with real questions, and send uncertain or sensitive conversations to a person." },
    { question: "Are there ongoing costs?", answer: "Some tools charge for usage, such as AI models, WhatsApp messaging, or hosting. We list these separately in your quote so they are clear from the start." },
  ],
  quote: { title: "Which Task Should Disappear First?", description: "Describe one repetitive job and the tools involved. We will tell you if it can be automated and how." },
};

export const cybersecurity: ServicePageContent = {
  name: "Cybersecurity",
  formService: "Cybersecurity",
  path: "/services/cybersecurity",
  seo: {
    title: "Cybersecurity Services for Websites & Servers",
    description:
      "Website security audits, WordPress protection, malware cleanup, server hardening, Cloudflare WAF, API assessments, and authorized penetration testing.",
    keywords: ["website security audit", "WordPress security", "malware removal", "Cloudflare WAF setup", "penetration testing", "server hardening"],
  },
  badge: "Website, Server & API Security",
  heading: { lead: "Find the Gaps Before", accent: "Attackers Do" },
  intro:
    "We audit, harden, and monitor websites, servers, and APIs. You get a prioritized list of real risks, help fixing them, and a recovery plan for the day something goes wrong.",
  primaryCta: "Request a Security Review",
  notice: {
    title: "Security testing requires written authorization",
    description:
      "We test only systems you own or are allowed to test, within a scope and schedule agreed in writing. No provider can promise 100% protection. Our work lowers your risk and helps you detect and recover from incidents faster.",
  },
  capabilities: {
    eyebrow: "Security Services",
    title: "Protection Across Your Whole Stack",
    description: "Book a single audit, or combine services for ongoing coverage.",
    items: [
      { icon: ClipboardCheck, title: "Website Security Audits", description: "Configuration, access, dependencies, and common web vulnerabilities reviewed and ranked." },
      { icon: ShieldCheck, title: "WordPress Protection", description: "Hardened logins, plugin review, safe updates, and firewall rules." },
      { icon: Bug, title: "Malware Detection & Cleanup", description: "We find and remove malicious code, then close the route it used." },
      { icon: ServerCog, title: "Server Hardening", description: "Access rules, patching, firewalls, and unused services brought under control." },
      { icon: Cloud, title: "Cloudflare WAF", description: "Firewall rules, bot controls, and rate limits tuned to your traffic." },
      { icon: KeyRound, title: "API Security Assessments", description: "Authentication, permissions, data exposure, and rate limiting checked endpoint by endpoint." },
      { icon: Target, title: "Authorized Penetration Testing", description: "Controlled testing within a signed scope, with evidence and fixes." },
      { icon: Activity, title: "Security Monitoring", description: "Uptime, file change, and login alerts routed to the right person." },
      { icon: DatabaseBackup, title: "Backup & Disaster Recovery", description: "Separate backups with restore tests, so recovery is a known procedure." },
    ],
  },
  benefits: {
    title: "What Good Security Gives You",
    description: "Fewer surprises, and a plan for the ones that remain.",
    items: [
      { title: "Clear priorities", description: "Findings are ranked by risk, so you fix what matters first." },
      { title: "Customer confidence", description: "You can explain how data is protected when clients ask." },
      { title: "Faster recovery", description: "Tested backups and written steps shorten downtime." },
    ],
  },
  process: {
    title: "How an Engagement Works",
    steps: [
      { title: "Authorize", description: "We agree on scope, timing, and contacts, and you sign off in writing." },
      { title: "Assess", description: "We review and test the systems in scope." },
      { title: "Report", description: "You receive findings with evidence, severity, and fixes." },
      { title: "Remediate", description: "We fix the issues or guide your developers through them." },
      { title: "Verify", description: "We retest the fixes and set up monitoring if you need it." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: [
      "Signed scope and authorization document",
      "Findings report ranked by severity",
      "Plain-language summary for decision makers",
      "Step-by-step remediation guidance",
      "Retest results for fixed issues",
      "Backup and recovery checklist",
    ],
  },
  faqs: [
    { question: "Why do you need written authorization?", answer: "Testing a system without permission can be illegal, even with good intentions. A signed scope protects both sides and states which systems we may test, when, and how." },
    { question: "Can you guarantee my site will never be hacked?", answer: "No, and nobody honestly can. New vulnerabilities appear all the time. We reduce the likelihood and impact of an attack and help you prepare to recover." },
    { question: "My site is infected right now. What should I do?", answer: "Message us on WhatsApp and avoid deleting files, because they can show how the attacker got in. If you have a clean backup, keep it separate from the live server, and change passwords from a device you trust." },
    { question: "Will testing take my website offline?", answer: "We plan tests to avoid disruption and leave out denial-of-service testing unless it is explicitly agreed. Some risk always remains, so we schedule around busy hours and confirm backups first." },
  ],
  quote: { title: "Request a Security Review", description: "Tell us what you run and what worries you. Please do not send passwords or access keys through this form." },
};

export const mobileApps: ServicePageContent = {
  name: "Mobile App Development",
  formService: "Mobile App Development",
  path: "/services/mobile-app-development",
  seo: {
    title: "Mobile App Development for iOS & Android",
    description:
      "iOS and Android app development for startups and growing companies: product design, React Native apps, payments, offline use, app store launch, and support.",
    keywords: ["mobile app development", "React Native developer", "iOS app development", "Android app development", "food delivery app"],
  },
  badge: "iOS & Android Apps",
  heading: { lead: "Turn Your Idea Into an App", accent: "People Keep" },
  intro:
    "We design, build, and launch mobile apps for customers, drivers, and teams, along with the admin panel and backend that keep them running.",
  primaryCta: "Discuss My App",
  capabilities: {
    eyebrow: "App Services",
    title: "Everything Behind a Reliable App",
    description: "Design, code, backend, and store launch handled by one team.",
    items: [
      { icon: Palette, title: "Product & UI Design", description: "User flows and clickable prototypes you can test before any code is written." },
      { icon: Layers, title: "Cross-Platform Apps", description: "One React Native codebase for iOS and Android to control cost." },
      { icon: Smartphone, title: "Device Features", description: "Camera, GPS, biometrics, and scanning where the product needs them." },
      { icon: CreditCard, title: "Payments", description: "Card, wallet, and in-app purchase flows that follow store rules." },
      { icon: Bell, title: "Push Notifications", description: "Useful, well-timed messages with user preferences respected." },
      { icon: CloudOff, title: "Offline Support", description: "Key screens keep working when the connection does not." },
      { icon: ServerCog, title: "Backend & Admin Panel", description: "APIs, roles, and dashboards for the team running the service." },
      { icon: Store, title: "App Store Launch", description: "Listings, screenshots, privacy details, and review submissions." },
      { icon: RefreshCw, title: "Maintenance", description: "Updates for new OS versions, crash fixes, and new features." },
    ],
  },
  benefits: {
    title: "Built to Be Used Every Day",
    description: "An app earns its place on a phone by being quick and dependable.",
    items: [
      { title: "Start small", description: "We scope a first release around the one job users need most." },
      { title: "See progress early", description: "Test builds arrive on your phone throughout development." },
      { title: "Room to grow", description: "The backend is planned so new features do not mean a rewrite." },
    ],
  },
  process: {
    title: "From Sketch to App Store",
    steps: [
      { title: "Define", description: "We agree on users, core features, and what waits for version two." },
      { title: "Prototype", description: "You try a clickable design and request changes." },
      { title: "Develop", description: "We build in stages and share test versions." },
      { title: "Submit", description: "We prepare the listings and handle store review feedback." },
      { title: "Evolve", description: "We fix, measure, and extend the app after launch." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: [
      "Clickable prototype and UI design",
      "iOS and Android builds",
      "Backend API and admin panel",
      "App Store and Google Play submission",
      "Test builds during development",
      "Handover documentation",
    ],
  },
  project: "nezopay",
  faqs: [
    { question: "Should I build native or cross-platform?", answer: "Cross-platform suits most business apps because one codebase serves iOS and Android. Native is worth the extra cost for heavy graphics or deep hardware use. We will recommend one after hearing your feature list." },
    { question: "How much does an app cost?", answer: "It depends on the number of screens, user roles, integrations, and the backend. We quote after a short scoping call. Our Food Delivery package on the home page is an example of a fixed-price offer." },
    { question: "Can you guarantee app store approval?", answer: "No. Apple and Google make the final decision. We follow their guidelines, prepare the submission, and handle requested changes." },
    { question: "Can you take over an existing app?", answer: "Often, yes. We review the code and accounts first, then tell you whether to improve what exists or rebuild parts of it." },
  ],
  quote: { title: "Tell Us About Your App", description: "Who is it for, and what should it do first? A few sentences are enough to begin." },
};

export const aiAgents: ServicePageContent = {
  name: "AI Agents & Assistants",
  formService: "AI Agents & Assistants",
  path: "/services/ai-agents",
  seo: {
    title: "AI Agents & Custom AI Assistants",
    description: "Custom AI assistants trained on your documents and connected to your tools, with source links, permission limits, and handover to your team.",
    keywords: ["AI agent development", "custom AI assistant", "AI chatbot for business", "RAG development", "AI knowledge base"],
  },
  badge: "Custom AI Assistants",
  heading: { lead: "Give Your Team an Assistant That", accent: "Knows Your Business" },
  intro: "We build AI agents that answer from your own documents, take approved actions in your tools, and pass the conversation to a person when they should.",
  primaryCta: "Plan My AI Agent",
  capabilities: {
    eyebrow: "What We Build",
    title: "Assistants With a Clear Job",
    description: "The best agents do a few things well, with limits you can explain.",
    items: [
      { icon: MessagesSquare, title: "Customer Support Agents", description: "Answers on your site or WhatsApp, drawn from your policies and product details." },
      { icon: Database, title: "Knowledge Assistants", description: "Staff ask a question and get an answer linked to the source document." },
      { icon: ShoppingCart, title: "Shopping Advisors", description: "Product suggestions based on needs, budget, and what is in stock." },
      { icon: Workflow, title: "Task Agents", description: "Create tickets, update records, or draft replies through approved actions." },
      { icon: Mic, title: "Voice Assistants", description: "Spoken conversations for booking, routing, and common questions." },
      { icon: Languages, title: "Multilingual Chat", description: "One assistant that replies in the languages your customers use." },
      { icon: KeyRound, title: "Access Controls", description: "Each user sees only the information they are allowed to see." },
      { icon: Eye, title: "Testing & Review", description: "Test questions, conversation logs, and regular accuracy checks." },
      { icon: Webhook, title: "Tool Connections", description: "Links to your CRM, store, calendar, or internal API." },
    ],
  },
  benefits: {
    title: "Useful, With Guardrails",
    description: "AI can be wrong, so we design for that from the first day.",
    items: [
      { title: "Answers you can check", description: "Responses can link to the page or file they came from." },
      { title: "Limits on every action", description: "The agent uses only the tools and data you approve." },
      { title: "A person within reach", description: "Unclear or sensitive requests move to your team with the full context." },
    ],
  },
  process: {
    title: "How We Build an Agent",
    steps: [
      { title: "Focus", description: "We choose one job and define what a good answer looks like." },
      { title: "Prepare", description: "We clean up and organize the content it will use." },
      { title: "Connect", description: "We add tools, permissions, and handover rules." },
      { title: "Evaluate", description: "We test with real questions, including tricky ones." },
      { title: "Refine", description: "We review conversations and improve weak answers." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: ["Agent for your site, app, or WhatsApp", "Organized knowledge base", "Test set with expected answers", "Permission and handover rules", "Conversation logs for review", "Guide for updating content"],
  },
  project: "lurive",
  faqs: [
    { question: "How is an AI agent different from a chatbot?", answer: "A basic chatbot follows a script. An AI agent understands free-form questions, looks up information, and can take approved actions such as creating a ticket or checking an order." },
    { question: "Will my data be used to train AI models?", answer: "That depends on the AI provider and plan. We go through the provider's data terms with you before building and can recommend options with stricter data controls." },
    { question: "What if the agent does not know the answer?", answer: "We set it up to say so and offer a person instead of guessing. No AI system is right every time, which is why testing and review are part of the project." },
    { question: "What do I need to get started?", answer: "A list of common questions and the documents that answer them. Help articles, policies, and past support replies all work well." },
  ],
  quote: { title: "What Should Your Agent Handle?", description: "Tell us who will use it and the questions they ask most often." },
};

export const ecommerce: ServicePageContent = {
  name: "E-commerce Development",
  formService: "E-commerce Development",
  path: "/services/ecommerce-development",
  seo: {
    title: "E-commerce Website Development",
    description: "Online stores built with Next.js, Shopify, or WooCommerce: product catalogs, fast checkout, payments, delivery, order management, and analytics.",
    keywords: ["ecommerce website development", "online store development", "Shopify developer", "WooCommerce developer", "Next.js ecommerce"],
  },
  badge: "Online Stores & Marketplaces",
  heading: { lead: "Build a Store That Makes", accent: "Buying Easy" },
  intro: "From product search to delivery updates, we build online stores that load fast, work on every phone, and stay simple for your team to run.",
  primaryCta: "Build My Store",
  capabilities: {
    eyebrow: "Store Services",
    title: "Everything From Catalog to Delivery",
    description: "Launch a new store, or improve the one you have.",
    items: [
      { icon: Store, title: "Custom Storefronts", description: "A design built around your brand and products." },
      { icon: Search, title: "Search & Filters", description: "Help shoppers reach the right product in a few taps." },
      { icon: CreditCard, title: "Payments", description: "Cards, local wallets, and cash on delivery where they are available." },
      { icon: Truck, title: "Delivery & Tracking", description: "Shipping rules, courier connections, and order updates." },
      { icon: Package, title: "Inventory & Orders", description: "One admin panel for stock, orders, and returns." },
      { icon: Users, title: "Multi-Vendor Marketplaces", description: "Seller accounts, commissions, and product approval." },
      { icon: Mail, title: "Cart Recovery", description: "Reminders for shoppers who agreed to hear from you." },
      { icon: BarChart3, title: "Sales Analytics", description: "See which products, pages, and campaigns bring in orders." },
      { icon: RefreshCw, title: "Store Migration", description: "Move products, customers, and links to a new platform." },
    ],
  },
  benefits: {
    title: "Good for Shoppers, Simple for Staff",
    description: "A store has to work on both sides of the counter.",
    items: [
      { title: "Less friction", description: "Clear pages and a short checkout give shoppers fewer reasons to leave." },
      { title: "Less manual work", description: "Orders, stock, and customer messages stay in step." },
      { title: "Ready to add more", description: "New products, payment methods, and regions fit without starting over." },
    ],
  },
  process: {
    title: "How We Launch Your Store",
    steps: [
      { title: "Plan", description: "We map products, payments, delivery, and taxes." },
      { title: "Design", description: "You review the home, product, and checkout pages." },
      { title: "Build", description: "We set up the store and import your products." },
      { title: "Test", description: "We place trial orders through every payment route." },
      { title: "Launch", description: "We go live, watch the first orders, and train your team." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: ["Mobile-ready online store", "Admin panel for products and orders", "Payment and delivery setup", "Order emails and notifications", "Product SEO and analytics", "Training for your team"],
  },
  project: "lurive",
  faqs: [
    { question: "Shopify, WooCommerce, or custom?", answer: "Shopify is quick to launch and maintain. WooCommerce suits teams already using WordPress. A custom build fits unusual products, rules, or marketplaces. We recommend one after hearing how you sell." },
    { question: "Can you add local payment methods?", answer: "Usually, if the provider offers an API or plugin and approves your business. Approval is always the provider's decision." },
    { question: "Can you move my current store?", answer: "Yes. We move products, customers, and order history where the platforms allow it, and set up redirects to protect your existing links." },
    { question: "What does an online store cost?", answer: "It depends on the platform, number of products, and integrations. Our current e-commerce offer is listed on the home page, and we quote custom stores after a short call." },
  ],
  quote: { title: "Tell Us What You Sell", description: "Share your products, target country, and current store if you have one." },
};

export const uiux: ServicePageContent = {
  name: "UI/UX Design",
  formService: "UI/UX Design",
  path: "/services/ui-ux-design",
  seo: {
    title: "UI/UX Design for Websites & Apps",
    description: "User research, wireframes, interface design, clickable prototypes, design systems, and accessibility reviews for websites, apps, and dashboards.",
    keywords: ["UI/UX design services", "web design agency", "app design", "design system", "clickable prototype"],
  },
  badge: "Product & Interface Design",
  heading: { lead: "Design People Understand", accent: "at First Glance" },
  intro: "We turn rough ideas and confusing screens into interfaces that feel obvious, look like your brand, and are ready for developers to build.",
  primaryCta: "Improve My Design",
  capabilities: {
    eyebrow: "Design Services",
    title: "From First Sketch to Final Screen",
    description: "Hire us for one stage or the complete design.",
    items: [
      { icon: Users, title: "User Research", description: "Interviews and reviews that show where people get stuck." },
      { icon: GitBranch, title: "User Flows", description: "The shortest sensible path through each task." },
      { icon: PenTool, title: "Wireframes", description: "Quick layouts that settle structure before style." },
      { icon: Palette, title: "Interface Design", description: "Color, type, and components that fit your brand." },
      { icon: MousePointerClick, title: "Clickable Prototypes", description: "Try the product before paying to build it." },
      { icon: Component, title: "Design Systems", description: "Reusable parts that keep every screen consistent." },
      { icon: Eye, title: "Accessibility Reviews", description: "Contrast, keyboard use, and labels checked against WCAG." },
      { icon: Gauge, title: "UX Audits", description: "A ranked list of fixes for your current site or app." },
      { icon: Smartphone, title: "Mobile Design", description: "Touch-friendly layouts for small screens." },
    ],
  },
  benefits: {
    title: "Why Design Comes First",
    description: "Changing a prototype costs far less than changing code.",
    items: [
      { title: "Fewer rebuilds", description: "Problems show up while they are still easy to fix." },
      { title: "One clear look", description: "Every screen follows the same rules, whoever builds it." },
      { title: "Smoother handover", description: "Developers get sizes, states, and assets without guessing." },
    ],
  },
  process: {
    title: "How a Design Takes Shape",
    steps: [
      { title: "Listen", description: "We learn your goals, users, and limits." },
      { title: "Structure", description: "We draw flows and wireframes together." },
      { title: "Style", description: "We explore the look and agree on a direction." },
      { title: "Prototype", description: "You click through the design and give feedback." },
      { title: "Hand Over", description: "We deliver files and answer developer questions." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: ["User flows and wireframes", "Mobile and desktop screen designs", "Clickable prototype", "Colors, type, and component library", "Exported icons and images", "Developer handover notes"],
  },
  project: "nezopay",
  faqs: [
    { question: "What is the difference between UI and UX?", answer: "UX is how a product works: its steps, structure, and ease of use. UI is how it looks and responds: color, type, buttons, and motion. Good products need both." },
    { question: "Can you redesign only part of my product?", answer: "Yes. Many projects start with one important flow, such as signup or checkout, and expand from there." },
    { question: "Do you also build the design?", answer: "Yes. Our web and mobile teams can build it, or we can hand the files to your own developers." },
    { question: "What do you need from us?", answer: "Your goals, any brand files, and access to the current product if there is one. Examples of designs you like also help." },
  ],
  quote: { title: "Show Us What Needs Work", description: "Share a link or describe the screens you need, and tell us what frustrates your users." },
};

export const cloudDevops: ServicePageContent = {
  name: "Cloud & DevOps",
  formService: "Cloud & DevOps",
  path: "/services/cloud-devops",
  seo: {
    title: "Cloud & DevOps Services",
    description: "Cloud setup, migration, Docker, automated deployments, monitoring, backups, and cost reviews for websites, apps, and business software.",
    keywords: ["DevOps services", "cloud migration", "CI/CD pipeline setup", "Docker deployment", "cloud hosting management"],
  },
  badge: "Hosting, Deployment & Monitoring",
  heading: { lead: "Ship Updates Often and", accent: "Sleep at Night" },
  intro: "We set up cloud infrastructure, automatic deployments, and alerts, so releases become routine and problems are caught early.",
  primaryCta: "Review My Setup",
  capabilities: {
    eyebrow: "Cloud Services",
    title: "Infrastructure That Keeps Up",
    description: "Sized for your real traffic and budget.",
    items: [
      { icon: Cloud, title: "Cloud Setup", description: "Accounts, networks, and access arranged properly from the start." },
      { icon: Server, title: "Cloud Migration", description: "Move from old hosting with a tested plan and a way back." },
      { icon: GitBranch, title: "Automated Deployment", description: "Code is tested and released the same way every time." },
      { icon: Boxes, title: "Docker Containers", description: "Apps that run the same on a laptop and in production." },
      { icon: Gauge, title: "Scaling & Performance", description: "Caching, load balancing, and capacity that follow demand." },
      { icon: Activity, title: "Monitoring & Alerts", description: "Know about errors and slowdowns before customers write in." },
      { icon: DatabaseBackup, title: "Backups", description: "Scheduled copies and practiced restores." },
      { icon: Globe, title: "Domains, DNS & CDN", description: "Records, certificates, and global delivery handled with care." },
      { icon: Wrench, title: "Cost Reviews", description: "Find idle services and oversized servers on your bill." },
    ],
  },
  benefits: {
    title: "What a Solid Setup Changes",
    description: "Reliable systems are mostly good habits, automated.",
    items: [
      { title: "Calmer releases", description: "Small, tested updates replace risky big ones." },
      { title: "Quicker diagnosis", description: "Logs and alerts point to the cause." },
      { title: "Costs you can explain", description: "You know what each service does and why you pay for it." },
    ],
  },
  process: {
    title: "How We Improve Your Infrastructure",
    steps: [
      { title: "Review", description: "We study your hosting, costs, and past incidents." },
      { title: "Design", description: "We propose a setup that suits your size." },
      { title: "Automate", description: "We script servers, tests, and deployments." },
      { title: "Migrate", description: "We move in stages and keep a rollback ready." },
      { title: "Watch", description: "We tune alerts, performance, and spending." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: ["Infrastructure review and plan", "Cloud environment in your account", "Automated deployment pipeline", "Monitoring dashboard and alerts", "Backup and restore procedure", "Documentation for your team"],
  },
  faqs: [
    { question: "Which cloud provider should I use?", answer: "It depends on your software, region, budget, and team. Many small sites do well on a managed platform, while larger systems may need more control. We compare the options for your case." },
    { question: "Will migration cause downtime?", answer: "We plan to keep it short by running both setups side by side and switching at a quiet time. Some systems need a brief maintenance window, and we tell you in advance." },
    { question: "Can you promise 100% uptime?", answer: "No. Every provider has outages. We reduce weak points, set up alerts, and prepare a recovery plan." },
    { question: "Who owns the cloud account?", answer: "We recommend that you own the account and billing, and give us the access needed for the work." },
  ],
  quote: { title: "Tell Us What You Run Today", description: "Describe your hosting, traffic, and biggest headache. Please do not include passwords or keys." },
};

export const webExtras: ServiceExtrasContent = {
  formService: "Web Development",
  process: {
    title: "How We Build Your Website",
    steps: [
      { title: "Discover", description: "We learn your goals, audience, content, and must-have features." },
      { title: "Design", description: "You review page layouts before development begins." },
      { title: "Develop", description: "We build with Next.js, React, and Tailwind CSS." },
      { title: "Launch", description: "We test speed, forms, and mobile layouts, then go live." },
      { title: "Maintain", description: "We handle updates, monitoring, and improvements." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: [
      "Responsive design for phone, tablet, and desktop",
      "Production website or web application",
      "On-page SEO, sitemap, and metadata",
      "Contact forms and analytics setup",
      "Launch and domain configuration",
      "Guidance on updating your content",
    ],
  },
  faqs: [
    { question: "How long does a website take?", answer: "It depends on the number of pages, integrations, and how quickly content is ready. We include a schedule with your quote once the scope is clear." },
    { question: "Can you redesign my existing website?", answer: "Yes. We review your current pages, keep what performs, and set up redirects so existing links and search rankings are protected as far as possible." },
    { question: "Can I update the site myself?", answer: "Yes, if you want that. Tell us which content changes often and we will include an admin panel or content management system in the scope." },
    { question: "Do you provide hosting?", answer: "We can deploy to a hosting provider that suits your project and help you set up the account. Hosting and domain fees are listed separately in your quote." },
  ],
  quote: { title: "Get a Website Quote", description: "Tell us what the site needs to do and share any examples you like." },
};

export const softwareExtras: ServiceExtrasContent = {
  formService: "Software Development",
  process: {
    title: "How We Deliver Software",
    steps: [
      { title: "Requirements", description: "We document users, workflows, and rules with your team." },
      { title: "Architecture", description: "We choose the stack, data model, and integrations." },
      { title: "Iterations", description: "You see working features at regular checkpoints." },
      { title: "Release", description: "We test, migrate data, and deploy to the cloud." },
      { title: "Support", description: "We monitor, fix, and extend the system." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: [
      "Written requirements and technical plan",
      "Web, mobile, or internal application",
      "Role-based access and admin tools",
      "API and third-party integrations",
      "Automated deployment pipeline",
      "Technical documentation and training",
    ],
  },
  project: "nezopay",
  faqs: [
    { question: "Should we buy software or build it?", answer: "Buy when an existing product covers your process well. Build when workarounds cost you more than the software would, or when the process is what sets you apart. We will say so if buying makes more sense." },
    { question: "Can you integrate with our current systems?", answer: "Usually. We check whether each system offers an API, database access, or file export, and confirm the approach before quoting." },
    { question: "Can we start with a smaller version?", answer: "Yes. We often suggest a first release that covers the main workflow, so you can learn from real use before investing further." },
    { question: "Who owns the source code?", answer: "Ownership and licensing are written into your service agreement before work starts, so both sides know the terms." },
  ],
  quote: { title: "Discuss Your System", description: "Describe the process you want to improve and who will use the software." },
};

export const digitalExtras: ServiceExtrasContent = {
  formService: "Digital Marketing",
  process: {
    title: "How We Run Your Marketing",
    steps: [
      { title: "Review", description: "We look at your channels, audience, and past results." },
      { title: "Strategy", description: "We choose channels and set measurable targets." },
      { title: "Setup", description: "We configure campaigns, pixels, and tracking." },
      { title: "Publish", description: "Content, emails, and ads go out on schedule." },
      { title: "Report", description: "You see results and the next steps we recommend." },
    ],
  },
  deliverables: {
    title: "What You Receive",
    items: [
      "Channel strategy and content calendar",
      "Social media posts and creative",
      "Ad campaign setup and management",
      "Email sequences",
      "GA4 and pixel integration",
      "Regular performance reports",
    ],
  },
  project: "fazuha",
  faqs: [
    { question: "Which channel should I start with?", answer: "Paid search suits people already looking for your service. Social works for discovery, and email for repeat business. We recommend a starting point after reviewing your audience and budget." },
    { question: "How soon will I see results?", answer: "Ads can bring traffic soon after launch, while SEO and content usually build over months. Timing depends on your market, budget, and starting point." },
    { question: "Do you also handle AI search and SEO automation?", answer: "Yes. Our AI Digital Marketing service covers answer engine optimization, AI search visibility, and AI-assisted content." },
  ],
  quote: { title: "Plan Your Next Campaign", description: "Share your website, audience, and goal, and we will suggest a starting plan." },
};

export const businessExtras: ServiceExtrasContent = {
  formService: "USA LLC Formation",
  process: {
    title: "How Your US Company Gets Set Up",
    steps: [
      { title: "Choose", description: "We help you compare states and packages for your situation." },
      { title: "Collect", description: "You send the owner and business details we need." },
      { title: "File", description: "We submit the formation documents to the state." },
      { title: "Register", description: "We apply for your EIN and prepare the operating agreement." },
      { title: "Operate", description: "We support your bank, payment, and seller account applications." },
    ],
  },
  deliverables: {
    title: "Documents and Setup",
    items: [
      "State formation documents",
      "Registered agent and business address",
      "Employer Identification Number (EIN)",
      "Operating agreement",
      "Bank account application support",
      "Optional ITIN, permits, and seller setup",
    ],
  },
  faqs: [
    { question: "Can I form a US LLC if I do not live in the United States?", answer: "Yes. US states generally allow non-resident owners to form an LLC, and you do not need US citizenship. Requirements vary by state and by your own country, so we review your situation first." },
    { question: "Can you guarantee bank or Stripe approval?", answer: "No. Banks, payment providers, and marketplaces make their own decisions. We help you prepare a complete application that matches your company documents." },
    { question: "Does a US LLC need to file a BOI report?", answer: "No. Under the FinCEN final rule in effect since August 14, 2026, companies formed in the United States are exempt from beneficial ownership (BOI) reporting. Foreign companies registered to do business in a US state may still have to report." },
    { question: "Which state should I choose?", answer: "It depends on where you will operate, annual costs, and your business type. Wyoming, Texas, and Florida are the options in our packages, and we can compare them with you." },
    { question: "Do you provide legal or tax advice?", answer: "We handle filings and setup support. For legal opinions or complex tax questions, speak with a licensed attorney or CPA who knows your situation." },
  ],
  quote: { title: "Start Your US Company", description: "Tell us your country, business type, and preferred state if you have one. Please leave out passport and tax ID numbers." },
};
