import CaseChart from "@/components/CaseChart";
import Dashboard from "@/components/Dashboard";
import T from "@/components/T";
import { topics } from "@/lib/topics";

export default function Home() {
  const meta = topics.map((t) => ({ id: t.id, level: t.level, title: t.title, summary: t.summary, count: t.questions.length }));
  return (
    <>
      <section className="hero">
        <div>
          <h1>
            <T k="home.title" />
          </h1>
          <p className="lede">
            <T k="home.lede" />
          </p>
        </div>
        <CaseChart />
      </section>
      <Dashboard topics={meta} />
    </>
  );
}
