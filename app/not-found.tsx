import Link from "next/link";
import T from "@/components/T";

export default function NotFound() {
  return (
    <section className="empty">
      <h2>
        <T k="nf.title" />
      </h2>
      <p>
        <T k="nf.desc" />
      </p>
      <Link className="btn primary" href="/">
        <T k="nf.btn" />
      </Link>
    </section>
  );
}
