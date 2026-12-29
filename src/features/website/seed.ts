/** The text currently on the website, used until the admin saves a change. */
import type { Item, SectionData } from "./types";

type Row = Record<string, string | string[] | Record<string, string | boolean>[]>;

const items = (key: string, rows: Row[]): Item[] =>
  rows.map((row, index) => ({ ...row, id: `${key}-${index + 1}`, visible: true }));

const pairs = (rows: [string, string][]) => rows.map(([title, text]) => ({ title, text }));

const service = (title: string, slug: string, summary: string, bullets: string[]) => ({ title, slug, summary, bullets });
const links = (rows: [string, string, string][]) =>
  rows.map(([label, description, link]) => ({ label, description, link, visible: true }));

const bullets = ["A named lead and a clear plan", "Regular reporting on progress", "Documentation your team keeps"];

export const seed: Record<string, SectionData> = {
  settings: {
    headerCall: "Call us", headerButton: "Talk to Us", footerExplore: "Explore", footerContact: "Contact", backToTop: "Back to top",
    companyName: "PDS Global", legalName: "PDS Global Inc.", tagline: "Connecting Global Futures",
    logo: "/logo.png", phone: "+92 308 987 8888", email: "info@pdsglobal.co",
    address: "602, 6th Floor, Sapphire Residency, River Gardens, Islamabad",
    hours: "Monday to Friday, 4 PM to 5 AM Pakistan time", regions: "United States",
    linkedin: "https://www.linkedin.com/company/pdsglobalinc/",
    footerText: "We build and run the infrastructure behind growing organizations. Regions served: United States.",
    copyright: "© PDS Global. All rights reserved.",
    footerLinks: [
      { label: "Home", link: "/" }, { label: "What we do", link: "/services" }, { label: "About", link: "/about" },
      { label: "Industries", link: "/industries" }, { label: "How we work", link: "/approach" },
      { label: "FAQ", link: "/faq" }, { label: "Contact", link: "/contact" },
    ],
  },
  menu: items("menu", [
    { label: "Home", link: "/", heading: "", children: [] },
    { label: "What we do", link: "/services", heading: "Every kind of business support, under one roof", children: links([
      ["IT Enabled Services (ITES)", "Business processes run by our teams through technology, for clients abroad", "/services/it-enabled-services"],
      ["Sales and Customer Support", "Trained teams that find and close new business and look after existing customers", "/services/sales-customer-support"],
      ["Managed Services", "Ongoing outsourced operations with a dedicated team and regular reporting", "/services/managed-services"],
      ["Logistics Operations Partner", "Dispatch and day-to-day operations support for trucking and logistics companies", "/services/logistics-operations"],
      ["Back Office Services", "Data entry, documentation, billing and admin work handled behind the scenes", "/services/back-office"],
    ]) },
    { label: "About", link: "/about", heading: "The people and principles behind the work", children: links([
      ["Our Story", "Who we are, how we started and what we stand for", "/about/our-story"],
      ["Our Values", "The principles behind how we work with clients and with each other", "/about/our-values"],
      ["Our Team", "The people who run your day-to-day", "/about/our-team"],
      ["Locations", "Where we operate and the hours we cover", "/about/locations"],
      ["Careers", "Join a growing team", "/about/careers"],
    ]) },
    { label: "More", link: "/industries", heading: "Everything else about PDS Global", children: links([
      ["Industries", "Sectors we work with", "/industries"],
      ["How we work", "From first call to results", "/approach"],
      ["FAQ", "Answers to common questions", "/faq"],
      ["Contact", "Talk to our team", "/contact"],
    ]) },
  ]),
  home: {
    badge: "Connecting Global Futures", headline: "Operations support,", highlight: "built to scale.",
    intro: "IT enabled services, managed services, and customer support for US businesses.",
    heroImage: "/site/hero.png", primaryButton: "Talk to Us", secondaryButton: "About us",
    highlights: [
      { value: "$21 million+", label: "Revenue generated for our clients" },
      { value: "Since 2021", label: "Years of working" },
    ],
    stats: [{ value: "2021", label: "Working since" }, { value: "United States", label: "Country served" }],
    servicesEyebrow: "Services", servicesHeading: "Everything behind a growing business",
    approachEyebrow: "How we engage", approachHeading: "Work with us the way that fits",
    stepsEyebrow: "How it works", stepsHeading: "From first call to results",
  },
  services: items("services", [
    service("IT Enabled Services (ITES)", "it-enabled-services", "Business processes run by our teams through technology, for clients abroad.",
      ["Business processes run end to end", "Technology-based delivery", "Teams serving clients abroad"]),
    service("Sales and Customer Support", "sales-customer-support", "Trained teams that find and close new business and look after existing customers.",
      ["Finding new business", "Closing sales", "Looking after existing customers"]),
    service("Managed Services", "managed-services", "Ongoing outsourced operations with a dedicated team and regular reporting.",
      ["Ongoing outsourced operations", "A dedicated team", "Regular reporting"]),
    service("Logistics Operations Partner", "logistics-operations", "Dispatch and day-to-day operations support for trucking and logistics companies.",
      ["Dispatch support", "Day-to-day operations support", "Built for trucking and logistics companies"]),
    service("Back Office Services", "back-office", "Data entry, documentation, billing and admin work handled behind the scenes.",
      ["Data entry and documentation", "Billing", "Admin work"]),
  ]),
  industries: items("industries", [
    { title: "Professional Services", slug: "professional-services", summary: "Operations support for firms that want their people focused on client work." },
    { title: "Technology and Software", slug: "technology", summary: "Sales, support and back office teams for software and technology companies." },
    { title: "E-commerce", slug: "e-commerce", summary: "Customer support and back office work for online sellers." },
    { title: "Fintech", slug: "fintech", summary: "Customer support and operations teams for financial technology companies." },
    { title: "Logistics and Trucking", slug: "logistics", summary: "Dispatch and day-to-day operations support for trucking and logistics companies." },
  ]),
  approach: items("approach", [
    { title: "Advisory", slug: "advisory", summary: "Short, focused work: a plan, a review or a playbook.", bullets },
    { title: "Embedded team", slug: "embedded", summary: "A dedicated team working as part of yours, month to month.", bullets },
    { title: "Program partner", slug: "program", summary: "End-to-end ownership of a defined program or project.", bullets },
  ]),
  steps: items("steps", [
    { title: "Discover", text: "We learn your business, goals and constraints in a short working session." },
    { title: "Design", text: "We agree a plan, the people involved and how success will be measured." },
    { title: "Deploy", text: "Our team starts work inside your day-to-day, using your systems and your brand." },
    { title: "Deliver", text: "You get regular reports, clear results and a team that keeps improving the numbers." },
  ]),
  about: {
    storyEyebrow: "Our story", storyHeading: "Who we are", valuesEyebrow: "Why PDS Global", valuesHeading: "What you can expect", teamEyebrow: "Leadership", teamHeading: "The people behind the work",
    heading: "About PDS Global",
    intro: "Connecting Global Futures. We build and run the infrastructure behind growing organizations.",
    story: "Since 2021, PDS Global has helped US businesses run smarter, faster and leaner. We are an operations partner that takes on the work behind the work: IT enabled services, managed services, sales and customer support, back office operations and logistics support. Our teams cover US business hours, Monday to Friday, so nothing waits while you are away. We pair dependable processes with people who care about results, and we build every engagement to scale as you grow. The outcome speaks for itself: more than $21 million in revenue generated for our clients.",
    values: pairs([
      ["Accountable", "One lead owns each outcome, and you always know who it is."],
      ["Transparent", "Plain reporting on what is working and what is not."],
      ["Built to last", "Systems and playbooks your own team can keep using."],
      ["Global in outlook", "Experience across regions, partners and ways of working."],
    ]),
  },
  aboutPages: items("aboutPages", [
    { title: "Our Story", slug: "our-story", summary: "Who we are, how we started and what we stand for.",
      bullets: ["When and why we started", "The regions we cover", "The organizations we partner with"] },
    { title: "Our Values", slug: "our-values", summary: "The principles behind how we work with clients and with each other.",
      bullets: ["Accountable: one lead owns each outcome", "Transparent: plain reporting, good or bad", "Built to last: playbooks your team can keep"] },
    { title: "Our Team", slug: "our-team", summary: "The people who run your day-to-day.",
      bullets: ["Experienced leads for every program", "Trained, supervised and coached teams", "Quality checks on every account"] },
    { title: "Locations", slug: "locations", summary: "Where we operate and the hours we cover.",
      bullets: ["Our office in Islamabad", "Coverage of US business hours, Monday to Friday", "Serving clients in the United States"] },
    { title: "Careers", slug: "careers", summary: "Join a growing team.",
      bullets: ["Open roles and how to apply", "Training and career growth", "Life at our company"] },
  ]),
  team: items("team", [
    { title: "Danish Sardar", role: "CEO" }, { title: "Muhammad Hur Rehman", role: "General Manager" },
    { title: "Tabish Abbasi", role: "Team Lead" }, { title: "Hassan Zahid", role: "Team Lead" },
  ]),
  servicesPage: {
    listEyebrow: "Capabilities", listHeading: "How we can help", includedEyebrow: "Every engagement", includedHeading: "What is always included", modelsEyebrow: "Ways to work together", modelsHeading: "Choose the model that fits",
    heading: "Teams for every part of your business",
    intro: "We can cover a single shift, manage a department or build a team around the way you work.",
    included: pairs([
      ["A named lead", "One accountable person from kickoff to handover."],
      ["Clear reporting", "Plain, regular updates on progress and results."],
      ["Your systems, your brand", "We work inside your tools wherever that suits you."],
      ["Playbooks you keep", "Everything we build is documented for your team."],
    ]),
  },
  industriesPage: {
    listEyebrow: "Where we work", listHeading: "Five sectors, one approach", reasonsEyebrow: "Why it matters", reasonsHeading: "Support that fits the way you work", servicesEyebrow: "Across every sector", servicesHeading: "Services across industries",
    heading: "The industries we support",
    intro: "Operations support for US businesses, shaped around how your sector works.",
    reasons: pairs([
      ["US business hours", "Our teams work when you and your customers do, Monday to Friday."],
      ["A dedicated team", "People assigned to your work, inside your systems wherever that suits you."],
      ["Built to scale", "Every engagement is set up to grow as you grow."],
    ]),
  },
  approachPage: {
    stepsEyebrow: "The process", stepsHeading: "Four stages", modelsEyebrow: "Engagement models", modelsHeading: "Work with us the way that fits", commitmentsEyebrow: "Our commitments", commitmentsHeading: "What you can count on",
    heading: "A clear process from first call to results",
    intro: "Every engagement follows the same four stages, so you always know what happens next.",
    commitments: pairs([
      ["A plan before work starts", "Goals, team and measures of success agreed up front."],
      ["Regular check-ins", "A fixed rhythm of reviews, so nothing drifts."],
      ["Honest reporting", "What is working and what is not, in plain language."],
      ["A clean handover", "Documentation and training so your team can carry on."],
    ]),
  },
  faq: items("faq", [
    { title: "What does PDS Global do?", answer: "We are an operations partner for US businesses. Our teams handle IT enabled services, managed services, sales and customer support, back office operations and logistics support." },
    { title: "Who do you work with?", answer: "US businesses in professional services, technology and software, e-commerce, fintech, and logistics and trucking." },
    { title: "How do engagements start?", answer: "With a short discovery call. We then agree a plan, a team and the measures of success before any work begins." },
    { title: "Do you work inside our systems?", answer: "Yes. Our teams work in your tools and under your brand wherever that suits you best." },
    { title: "Where are you based, and where do you work?", answer: "602, 6th Floor, Sapphire Residency, River Gardens, Islamabad. Regions served: United States." },
  ]),
  faqPage: {
    heading: "Questions, answered", intro: "Not here? Get in touch and we will reply quickly.",
    listEyebrow: "Common questions", listHeading: "Good to know", nextEyebrow: "Next steps", nextHeading: "Where to go from here",
    cards: [
      { title: "View services", text: "Explore what each service includes.", link: "/services" },
      { title: "See how we work", text: "The four stages of every engagement.", link: "/approach" },
      { title: "Ask us directly", text: "A short call is the quickest answer.", link: "/contact" },
    ],
    helpEyebrow: "Still unsure?", helpHeading: "We are happy to talk it through",
    helpText: "Reach us during Monday to Friday, 4 PM to 5 AM Pakistan time, or send a message and we will come back to you.",
  },
  detailPages: {
    overview: "Overview", serviceIncludes: "What this includes", industryHelp: "How we help in", approachGet: "What you get",
    stepsEyebrow: "How it works", stepsHeading: "Four stages, start to finish", exploreLabel: "Keep exploring",
    otherServices: "Other services", otherIndustries: "Other industries", otherApproach: "Other ways to work together", moreAbout: "More about us",
  },
  contact: {
    nameLabel: "Name", companyLabel: "Company", emailLabel: "Email", messageLabel: "How can we help?", emailTitle: "Email", phoneTitle: "Phone", officeTitle: "Office", stepsEyebrow: "What happens next", stepsHeading: "Three simple steps", regionsEyebrow: "Where we work", regionsHeading: "Regions served", regionsText: "United States. Working across time zones is part of how we operate.",
    heading: "Talk to us",
    intro: "Tell us a little about your business and we will set up a short call.",
    formButton: "Send message",
    nextSteps: pairs([
      ["We reply", "A named person responds, usually within one business day."],
      ["A short call", "We learn about your goals and where you need support."],
      ["A clear proposal", "A plan, a team and a way to measure success."],
    ]),
  },
  cta: {
    footerCall: "Call us",
    heading: "Talk to the people who would run it with you",
    text: "Book a short call, or phone us at +92 308 987 8888.",
    primaryButton: "Talk to Us", secondaryButton: "Call Now",
    footerHeading: "Let’s build what’s next, together.", footerButton: "Start a conversation",
  },
};
