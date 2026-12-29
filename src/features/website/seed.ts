/** The text currently on the website, used until the admin saves a change. */
import type { Item, SectionData } from "./types";

type Row = Record<string, string | string[]>;

const items = (key: string, rows: Row[]): Item[] =>
  rows.map((row, index) => ({ ...row, id: `${key}-${index + 1}`, visible: true }));

const pairs = (rows: [string, string][]) => rows.map(([title, text]) => ({ title, text }));

const service = (title: string, slug: string, summary: string, bullets: string[]) => ({ title, slug, summary, bullets });
const bullets = ["A named lead and a clear plan", "Regular reporting on progress", "Documentation your team keeps"];

export const seed: Record<string, SectionData> = {
  settings: {
    companyName: "PDS Global", legalName: "PDS Global Inc.", tagline: "Connecting Global Futures",
    logo: "/logo.png", phone: "+92 308 987 8888", email: "info@pdsglobal.co",
    address: "602, 6th Floor, Sapphire Residency, River Gardens, Islamabad",
    hours: "Monday to Friday, 4 PM to 5 AM Pakistan time", regions: "United States",
    linkedin: "https://www.linkedin.com/company/pdsglobalinc/",
    footerText: "We build and run the infrastructure behind growing organizations. Regions served: United States.",
    copyright: "© PDS Global. All rights reserved.",
  },
  navigation: items("navigation", [
    { label: "Home", link: "/" }, { label: "What we do", link: "/services" }, { label: "About", link: "/about" },
    { label: "Industries", link: "/industries" }, { label: "How we work", link: "/approach" },
    { label: "FAQ", link: "/faq" }, { label: "Contact", link: "/contact" },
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
  team: items("team", [
    { title: "Danish Sardar", role: "CEO" }, { title: "Muhammad Hur Rehman", role: "General Manager" },
    { title: "Tabish Abbasi", role: "Team Lead" }, { title: "Hassan Zahid", role: "Team Lead" },
  ]),
  servicesPage: {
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
    heading: "The industries we support",
    intro: "Operations support for US businesses, shaped around how your sector works.",
    reasons: pairs([
      ["US business hours", "Our teams work when you and your customers do, Monday to Friday."],
      ["A dedicated team", "People assigned to your work, inside your systems wherever that suits you."],
      ["Built to scale", "Every engagement is set up to grow as you grow."],
    ]),
  },
  approachPage: {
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
  contact: {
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
    heading: "Talk to the people who would run it with you",
    text: "Book a short call, or phone us at +92 308 987 8888.",
    primaryButton: "Talk to Us", secondaryButton: "Call Now",
    footerHeading: "Let’s build what’s next, together.", footerButton: "Start a conversation",
  },
  pages: [],
};
