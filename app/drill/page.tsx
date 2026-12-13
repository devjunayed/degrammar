import Link from "next/link";
import DrillView from "@/components/DrillView";
import T from "@/components/T";
import { topics } from "@/lib/topics";

export const metadata = { title: "Drill · Grammatik-Training" };

export default function DrillPage() {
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
          <T k="drill.title" />
        </h1>
        <p className="lede">
          <T k="drill.lede" />
        </p>
      </header>
      <DrillView titles={titles} />
    </>
  );
}
