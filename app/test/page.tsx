import Link from "next/link";
import T from "@/components/T";
import TestView from "@/components/TestView";
import { topics } from "@/lib/topics";

export const metadata = { title: "Level test · Grammatik-Training" };

export default function TestPage() {
  const titles = Object.fromEntries(topics.map((t) => [t.id, t.title]));
  return (
    <>
      <nav className="back">
        <Link href="/">
          <T k="back.all" />
        </Link>
      </nav>
      <header className="page-head">
        <h1>
          <T k="test.title" />
        </h1>
      </header>
      <TestView titles={titles} />
    </>
  );
}
