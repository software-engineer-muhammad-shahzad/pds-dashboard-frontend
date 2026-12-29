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
    ],
  },
  {
    key: "navigation", kind: "collection", itemName: "menu link", titleField: "label",
    label: "Menu", description: "Links in the website's top menu.",
    fields: [text("label", "Label"), text("link", "Link"), visible],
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
    fields: [text("heading", "Heading"), long("intro", "Intro"), long("story", "Who we are"), titled("values", "What you can expect")],
  },
  {
    key: "team", kind: "collection", itemName: "person", titleField: "title",
    label: "Leadership", description: "People shown on the About page.",
    fields: [text("title", "Name"), text("role", "Job title"), image("photo", "Photo (optional)"), visible],
  },
  {
    key: "servicesPage", kind: "single", label: "Services page", description: "Heading and what is always included.",
    fields: [text("heading", "Heading"), long("intro", "Intro"), titled("included", "Always included")],
  },
  {
    key: "industriesPage", kind: "single", label: "Industries page", description: "Heading and why it matters.",
    fields: [text("heading", "Heading"), long("intro", "Intro"), titled("reasons", "Why it matters")],
  },
  {
    key: "approachPage", kind: "single", label: "How we work page", description: "Heading and commitments.",
    fields: [text("heading", "Heading"), long("intro", "Intro"), titled("commitments", "What you can count on")],
  },
  {
    key: "faq", kind: "collection", itemName: "question", titleField: "title",
    label: "FAQ", description: "Questions and answers.",
    fields: [text("title", "Question"), long("answer", "Answer"), visible],
  },
  {
    key: "contact", kind: "single", label: "Contact page", description: "Heading, form and next steps.",
    fields: [text("heading", "Heading"), long("intro", "Intro"), text("formButton", "Form button"), titled("nextSteps", "What happens next")],
  },
  {
    key: "cta", kind: "single", label: "Call-to-action banners", description: "Banners at the bottom of pages.",
    fields: [text("heading", "Heading"), long("text", "Text"), text("primaryButton", "Main button"),
      text("secondaryButton", "Second button"), text("footerHeading", "Footer banner heading"), text("footerButton", "Footer banner button")],
  },
  {
    key: "pages", kind: "collection", itemName: "page", titleField: "title",
    label: "Custom pages", description: "Add brand new pages built from blocks.",
    fields: [text("title", "Title"), text("slug", "Page address (slug)"), long("intro", "Intro"),
      group("blocks", "Content blocks", [text("heading", "Heading"), long("body", "Text"), image("image", "Picture")]), visible],
  },
];

export function findSection(key: string) {
  return sections.find((section) => section.key === key);
}
