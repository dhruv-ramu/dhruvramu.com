import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { MDXContent } from "@/lib/mdx";
import { Container } from "@/components/Container";
import { PageTransition } from "@/components/PageTransition";
import { Tag } from "@/components/Tag";
import { Button } from "@/components/Button";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { PaperStamp } from "@/components/PaperStamp";

function renderImageCaption(caption: string, linkUrl?: string) {
  if (!linkUrl) return caption;
  const match = caption.match(/paper/i);
  if (!match || match.index === undefined) return caption;
  const start = match.index;
  const end = start + match[0].length;
  return (
    <>
      {caption.slice(0, start)}
      <a
        href={linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-transparent hover:decoration-current text-muted hover:text-ink transition-colors duration-200 underline-offset-2"
      >
        {caption.slice(start, end)}
      </a>
      {caption.slice(end)}
    </>
  );
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.frontmatter.title,
    description: project.frontmatter.summary,
    openGraph: {
      title: project.frontmatter.title,
      description: project.frontmatter.summary,
      type: "article",
      ...(project.frontmatter.image && {
        images: [{ url: project.frontmatter.image }],
      }),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { frontmatter, content } = project;

  return (
    <PageTransition>
      <Container narrow className="py-12 md:py-20">
        <Link
          href="/#projects"
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted hover:text-ink transition-colors"
        >
          ← All projects
        </Link>

        <header className="mt-8 md:mt-12">
          <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-ink leading-[1.05]">
            {frontmatter.title}
          </h1>
          {frontmatter.subtitle && (
            <p className="mt-4 font-body text-xl md:text-2xl italic text-muted">
              {frontmatter.subtitle}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted border-y border-line py-4">
            <span>{formatDate(frontmatter.date)}</span>
            <span>{frontmatter.category}</span>
            <span>{frontmatter.status}</span>
            {frontmatter.role && <span>{frontmatter.role}</span>}
          </div>

          {frontmatter.tools && (
            <div className="mt-4 flex flex-wrap gap-2">
              {frontmatter.tools.map((tool) => (
                <Tag key={tool}>{tool}</Tag>
              ))}
            </div>
          )}
        </header>

        {frontmatter.image ? (
          <figure className="relative mt-10">
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-line bg-paper-deep">
              <Image
                src={frontmatter.image}
                alt={frontmatter.imageAlt ?? frontmatter.title}
                fill
                className="object-cover object-center"
                sizes="(min-width: 768px) 720px, 100vw"
                priority
              />
            </div>
            {frontmatter.stampLabel && frontmatter.stampUrl && (
              <PaperStamp
                label={frontmatter.stampLabel}
                eyebrow={frontmatter.stampEyebrow}
                sublabel={frontmatter.stampSublabel}
                url={frontmatter.stampUrl}
                className="absolute right-3 top-3 z-10 md:right-5 md:top-5"
              />
            )}
            {frontmatter.imageCaption && (
              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {renderImageCaption(frontmatter.imageCaption, frontmatter.imageCaptionLinkUrl)}
              </figcaption>
            )}
          </figure>
        ) : (
          <PhotoPlaceholder
            variant="hero"
            label="Project figure"
            caption={frontmatter.title}
            className="mt-10"
          />
        )}

        <article className="prose-article mt-12 md:mt-16">
          <MDXContent source={content} />
        </article>

        {frontmatter.links && frontmatter.links.length > 0 && (
          <div className="mt-12 pt-8 border-t border-line flex flex-wrap gap-4">
            {frontmatter.links.map((link) => {
              const isPrimary = /\.pdf$/i.test(link.url) || /read paper/i.test(link.label);
              return (
                <Button
                  key={link.url}
                  href={link.url}
                  external
                  variant={isPrimary ? "primary" : "secondary"}
                >
                  {link.label}
                </Button>
              );
            })}
          </div>
        )}
      </Container>
    </PageTransition>
  );
}
