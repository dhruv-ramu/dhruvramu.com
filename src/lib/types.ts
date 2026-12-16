export interface ContentLink {
  label: string;
  url: string;
}

export interface BaseContent {
  title: string;
  subtitle?: string;
  date: string;
  category: string;
  tags: string[];
  featured?: boolean;
  order?: number;
  summary: string;
  status: string;
}

export interface ProjectFrontmatter extends BaseContent {
  tools: string[];
  /** Shorter title for homepage cards. */
  shortTitle?: string;
  /** One-sentence description for homepage cards. */
  short?: string;
  /** Key results line for homepage cards. */
  highlight?: string;
  links?: ContentLink[];
  role?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageCaptionLinkUrl?: string;
  stampLabel?: string;
  stampEyebrow?: string;
  stampSublabel?: string;
  stampUrl?: string;
}

export type WritingFrontmatter = BaseContent & {
  image?: string;
  imageAlt?: string;
};

export interface BookFrontmatter {
  title: string;
  author: string;
  status: "reading" | "reviewed" | "notes" | string;
  rating?: number;
  note?: string;
  reviewSlug?: string;
  theme?: string;
  date?: string;
}

export interface ContentItem<T> {
  slug: string;
  frontmatter: T;
  content: string;
}

export type Project = ContentItem<ProjectFrontmatter>;
export type Writing = ContentItem<WritingFrontmatter>;
export type Book = ContentItem<BookFrontmatter>;
