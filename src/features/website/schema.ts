/**
 * Everything the admin can edit on the website. To make something new editable,
 * add a field or a section here (and its starting value in seed.ts).
 */
import type { Field, Section, SimpleField } from "./types";

const text = (name: string, label: string): SimpleField => ({ name, label, type: "text" });
const long = (name: string, label: string): SimpleField => ({ name, label, type: "textarea" });
const lines = (name: string, label: string): SimpleField => ({ name, label, type: "lines" });
const image = (name: string, label: string): SimpleField => ({ name, label, type: "image" });
const visible: SimpleField = { name: "visible", label: "Show on website", type: "toggle" };
const group = (name: string, label: string, fields: SimpleField[]): Field => ({ name, label, type: "group", fields });
const titled = (name: string, label: string) => group(name, label, [text("title", "Title"), long("text", "Text")]);
const figures = (name: string, label: string) => group(name, label, [text("value", "Value"), text("label", "Label")]);

export const sections: Section[] = [
  {
    key: "settings", kind: "single", label: "Company & footer", description: "Name, logo, contact details, footer.",
    fields: [
      text("companyName", "Company name"), text("legalName", "Legal name"), text("tagline", "Tagline"),
      image("logo", "Logo"), text("phone", "Phone"), text("email", "Email"), long("address", "Office address"),
      text("hours", "Business hours"), text("regions", "Regions served"), text("linkedin", "LinkedIn URL"),
      long("footerText", "Footer text"), text("copyright", "Copyright line"),
      group("footerLinks", "Footer links", [text("label", "Name"), text("link", "Link")]),
      text("headerCall", "Header: call link"), text("headerButton", "Header: main button"), text("footerExplore", "Footer: links heading"), text("footerContact", "Footer: contact heading"), text("backToTop", "Footer: back to top"),
    ],
  },
  {
    key: "menu", kind: "collection", itemName: "menu tab", titleField: "label",
    label: "Menu & submenus", description: "Top menu tabs and the links inside each dropdown.",
    fields: [text("label", "Tab name"), text("link", "Link (also used by View all)"), text("heading", "Dropdown heading"),
      group("children", "Dropdown links", [text("label", "Name"), text("description", "Short description"), text("link", "Link"), visible]),
      visible],
  },
  {
    key: "home", kind: "single", label: "Home page", description: "Hero, figures and section headings.",
    fields: [
      text("badge", "Small label"), text("headline", "Headline"), text("highlight", "Highlighted part of headline"),
      long("intro", "Text under headline"), image("heroImage", "Hero picture"),
      text("primaryButton", "Main button"), text("secondaryButton", "Second button"),
      figures("highlights", "Figures on the picture"), figures("stats", "Facts below the hero"),
      text("servicesEyebrow", "Services: small label"), text("servicesHeading", "Services: heading"),
      text("approachEyebrow", "Engagement: small label"), text("approachHeading", "Engagement: heading"),
      text("stepsEyebrow", "Process: small label"), text("stepsHeading", "Process: heading"),
    ],
  },
  {
    key: "services", kind: "collection", itemName: "service", titleField: "title",
    label: "Services", description: "Each service and its own page.",
    fields: [text("title", "Title"), text("slug", "Page address (slug)"), long("summary", "Description"),
      lines("bullets", "What this includes (one per line)"), image("image", "Picture"), visible],
  },
  {
    key: "industries", kind: "collection", itemName: "industry", titleField: "title",
    label: "Industries", description: "Industry pages and the home page strip.",
    fields: [text("title", "Name"), text("slug", "Page address (slug)"), long("summary", "Description"),
      image("image", "Picture"), visible],
  },
  {
    key: "approach", kind: "collection", itemName: "engagement model", titleField: "title",
    label: "Ways to work", description: "Advisory, embedded team, program partner.",
    fields: [text("title", "Name"), text("slug", "Page address (slug)"), long("summary", "Description"),
      lines("bullets", "What you get (one per line)"), visible],
  },
  {
    key: "steps", kind: "collection", itemName: "step", titleField: "title",
    label: "Process steps", description: "The stages from first call to results.",
    fields: [text("title", "Title"), long("text", "Text"), visible],
  },
  {
    key: "about", kind: "single", label: "About page", description: "Story and what clients can expect.",
    fields: [text("heading", "Heading"), long("intro", "Intro"), long("story", "Who we are"), titled("values", "What you can expect"),
      text("storyEyebrow", "Story: small label"), text("storyHeading", "Story: heading"), text("valuesEyebrow", "Expectations: small label"), text("valuesHeading", "Expectations: heading"), text("teamEyebrow", "Leadership: small label"), text("teamHeading", "Leadership: heading"),],
  },
  {
    key: "aboutPages", kind: "collection", itemName: "about page", titleField: "title",
    label: "About sub-pages", description: "Our Story, Our Values, Our Team, Locations, Careers.",
    fields: [text("title", "Title"), text("slug", "Page address (slug)"), long("summary", "Description"),
      lines("bullets", "Overview points (one per line)"), image("image", "Picture"), visible],
  },
  {
    key: "team", kind: "collection", itemName: "person", titleField: "title",
    label: "Leadership", description: "People shown on the About page.",
    fields: [text("title", "Name"), text("role", "Job title"), image("photo", "Photo (optional)"), visible],
  },
  {
    key: "servicesPage", kind: "single", label: "Services page", description: "Heading and what is always included.",
    fields: [text("heading", "Heading"), long("intro", "Intro"), titled("included", "Always included"),
      text("listEyebrow", "Services list: small label"), text("listHeading", "Services list: heading"), text("includedEyebrow", "Included: small label"), text("includedHeading", "Included: heading"), text("modelsEyebrow", "Models: small label"), text("modelsHeading", "Models: heading"),],
  },
  {
    key: "industriesPage", kind: "single", label: "Industries page", description: "Heading and why it matters.",
    fields: [text("heading", "Heading"), long("intro", "Intro"), titled("reasons", "Why it matters"),
      text("listEyebrow", "Industry list: small label"), text("listHeading", "Industry list: heading"), text("reasonsEyebrow", "Reasons: small label"), text("reasonsHeading", "Reasons: heading"), text("servicesEyebrow", "Services: small label"), text("servicesHeading", "Services: heading"),],
  },
  {
    key: "approachPage", kind: "single", label: "How we work page", description: "Heading and commitments.",
    fields: [text("heading", "Heading"), long("intro", "Intro"), titled("commitments", "What you can count on"),
      text("stepsEyebrow", "Process: small label"), text("stepsHeading", "Process: heading"), text("modelsEyebrow", "Models: small label"), text("modelsHeading", "Models: heading"), text("commitmentsEyebrow", "Commitments: small label"), text("commitmentsHeading", "Commitments: heading"),],
  },
  {
    key: "faq", kind: "collection", itemName: "question", titleField: "title",
    label: "FAQ", description: "Questions and answers.",
    fields: [text("title", "Question"), long("answer", "Answer"), visible],
  },
  {
    key: "faqPage", kind: "single", label: "FAQ page", description: "Heading, next steps and help text.",
    fields: [text("heading", "Heading"), long("intro", "Intro"), text("listEyebrow", "Questions: small label"), text("listHeading", "Questions: heading"),
      text("nextEyebrow", "Next steps: small label"), text("nextHeading", "Next steps: heading"),
      group("cards", "Next step cards", [text("title", "Title"), long("text", "Text"), text("link", "Link")]),
      text("helpEyebrow", "Help: small label"), text("helpHeading", "Help: heading"), long("helpText", "Help: text")],
  },
  {
    key: "detailPages", kind: "single", label: "Detail page headings", description: "Headings repeated on each service, industry and about page.",
    fields: [text("overview", "Overview label"), text("serviceIncludes", "Service: heading"), text("industryHelp", "Industry: heading (before the name)"),
      text("approachGet", "Ways to work: heading"), text("stepsEyebrow", "Process: small label"), text("stepsHeading", "Process: heading"),
      text("exploreLabel", "Bottom list: small label"), text("otherServices", "Services: bottom heading"), text("otherIndustries", "Industries: bottom heading"),
      text("otherApproach", "Ways to work: bottom heading"), text("moreAbout", "About: bottom heading")],
  },
  {
    key: "contact", kind: "single", label: "Contact page", description: "Heading, form and next steps.",
    fields: [text("heading", "Heading"), long("intro", "Intro"), text("formButton", "Form button"), titled("nextSteps", "What happens next"),
      text("nameLabel", "Form: name box"), text("companyLabel", "Form: company box"), text("emailLabel", "Form: email box"), text("messageLabel", "Form: message box"), text("emailTitle", "Details: email title"), text("phoneTitle", "Details: phone title"), text("officeTitle", "Details: office title"), text("stepsEyebrow", "Next steps: small label"), text("stepsHeading", "Next steps: heading"), text("regionsEyebrow", "Regions: small label"), text("regionsHeading", "Regions: heading"), text("regionsText", "Regions: text"),],
  },
  {
    key: "cta", kind: "single", label: "Contact banners", description: "The 'contact us' strips at the bottom of pages.",
    fields: [text("heading", "Heading"), long("text", "Text"), text("primaryButton", "Main button"),
      text("secondaryButton", "Second button"), text("footerHeading", "Footer banner heading"), text("footerButton", "Footer banner button"),
      text("footerCall", "Footer banner second button"),],
  },
];

/** Mirrors the website's own menu, so things are easy to find. */
export const sectionGroups = [
  { title: "Home", keys: ["home"] },
  { title: "What we do", keys: ["servicesPage", "services"] },
  { title: "About", keys: ["about", "aboutPages", "team"] },
  { title: "More", keys: ["industriesPage", "industries", "approachPage", "approach", "steps", "faqPage", "faq", "contact"] },
  { title: "Site-wide", keys: ["settings", "menu", "cta", "detailPages"] },
];

export function findSection(key: string) {
  return sections.find((section) => section.key === key);
}
