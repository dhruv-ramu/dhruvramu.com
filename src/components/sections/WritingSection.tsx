import Link from "next/link";
import { formatDate } from "@/lib/utils";
import type { Writing } from "@/lib/types";

const HOME_COUNT = 3;

export function WritingSection({ posts }: { posts: Writing[] }) {
  const recent = [...posts]
    .sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime())
    .slice(0, HOME_COUNT);

  if (recent.length === 0) return null;

  return (
    <section id="writing" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10 py-14 md:py-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">Writing</h2>
          {posts.length > recent.length && (
            <Link href="/writing" className="text-[15px] text-link shrink-0">
              All writing
            </Link>
          )}
        </div>

        <ul className="mt-8">
          {recent.map((post) => (
            <li key={post.slug} className="border-t border-line first:border-t-0">
              <Link
                href={`/writing/${post.slug}`}
                className="group grid grid-cols-1 md:grid-cols-[170px_1fr] gap-1 md:gap-8 py-5"
              >
                <span className="text-[15px] text-muted tabular-nums">
                  {formatDate(post.frontmatter.date)}
                </span>
                <span>
                  <span className="block text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                    {post.frontmatter.title}
                  </span>
                  {post.frontmatter.subtitle && (
                    <span className="block mt-1 text-[16px] text-ink-soft">
                      {post.frontmatter.subtitle}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
