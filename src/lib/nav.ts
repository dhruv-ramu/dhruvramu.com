import { RESUME_PDF } from "./resume";

export const siteNav = [
  { href: "/#experience", label: "Experience", hash: true },
  { href: "/#work", label: "Work", hash: true },
  { href: "/writing", label: "Writing" },
  { href: "/#about", label: "About", hash: true },
  { href: RESUME_PDF, label: "Resume", external: true },
] as const;

/** Personal pages, linked from About and the footer rather than the main nav. */
export const personalNav = [
  { href: "/my-room", label: "My Room" },
  { href: "/slices", label: "Photos" },
] as const;

export type SiteNavHref = (typeof siteNav)[number]["href"];

/** Homepage anchor sections (one-pager) */
export const homeSections = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "writing", label: "Writing" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type HomeSectionId = (typeof homeSections)[number]["id"];

export function homeSectionHref(id: HomeSectionId) {
  return id === "home" ? "/#home" : `/#${id}`;
}
