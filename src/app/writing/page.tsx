import type { Metadata } from "next";
import { getAllWriting } from "@/lib/content";
import { WritingArchive } from "@/components/WritingArchive";

export const metadata: Metadata = {
  title: "Writing",
  alternates: { canonical: "/writing" },
  description:
    "Writing by Dhruv Ramu on healthcare, AI in medicine, research and ideas.",
};

export default function WritingPage() {
  const posts = getAllWriting();
  return <WritingArchive posts={posts} />;
}
