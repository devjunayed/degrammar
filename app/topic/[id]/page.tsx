import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TopicHead from "@/components/TopicHead";
import TopicView from "@/components/TopicView";
import T from "@/components/T";
import { getTopic, topics } from "@/lib/topics";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return topics.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const t = getTopic(id);
  return { title: t ? `${t.title} · Grammatik-Training` : "Grammatik-Training" };
}

export default async function TopicPage({ params }: Props) {
  const { id } = await params;
  const topic = getTopic(id);
  if (!topic) notFound();
  return (
    <>
      <nav className="back">
        <Link href="/">
          <T k="back.all" />
        </Link>
      </nav>
      <TopicHead id={topic.id} level={topic.level} title={topic.title} summary={topic.summary} />
      <TopicView topic={topic} />
    </>
  );
}
