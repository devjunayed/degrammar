"use client";
import Rich, { Legend, tagsIn } from "./Rich";
import { BN_TOPIC } from "@/lib/data/bn";
import { useI18n } from "@/lib/i18n";
import type { Block, Case, Role } from "@/lib/types";

const SHORT = 22; // only short cells (articles, endings) get the column's case color
const ROLE_KEY: Partial<Record<Role, "role.conj" | "role.time" | "role.cause" | "role.manner" | "role.place" | "role.verb">> = {
  conj: "role.conj", time: "role.time", cause: "role.cause", manner: "role.manner", place: "role.place", verb: "role.verb",
};
const ROLE_PLAIN: Partial<Record<Role, string>> = { nom: "Nominativ", akk: "Akkusativ", dat: "Dativ", gen: "Genitiv" };

export default function Lesson({ blocks, topicId }: { blocks: Block[]; topicId: string }) {
  const { t, tr, lang } = useI18n();
  const roleLabel = (r: Role) => (ROLE_KEY[r] ? t(ROLE_KEY[r]!) : ROLE_PLAIN[r] ?? "");

  function TableBlock({ b }: { b: Extract<Block, { type: "table" }> }) {
    const cls = (i: number): Case | null => b.cases?.[i] ?? null;
    const tags = tagsIn(b.rows.flat());
    return (
      <figure className="table-block">
        {b.title && <figcaption className="block-title">{tr(b.title)}</figcaption>}
        <div className="table-wrap" tabIndex={0} role="region" aria-label={tr(b.title) || t("table.aria")}>
          <table>
            <thead>
              <tr>
                {b.head.map((h, i) => (
                  <th key={i} scope="col" className={cls(i) ? `case-th c-${cls(i)}` : ""}>
                    {tr(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, i) => {
                    const k = cls(i);
                    if (i === 0 && b.head[0] === "")
                      return (
                        <th key={i} scope="row">
                          <Rich text={tr(cell)} />
                        </th>
                      );
                    return (
                      <td key={i} className={k && cell.length <= SHORT ? `case-td c-${k}` : ""}>
                        <Rich text={tr(cell)} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Legend tags={tags} />
        {b.note && <p className="table-note">{tr(b.note)}</p>}
      </figure>
    );
  }

  return (
    <div className="lesson-blocks">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "short":
            return (
              <p key={i} className="short">
                <span>{t("short.label")}</span>
                {lang === "bn" ? BN_TOPIC[topicId]?.short ?? tr(b.body) : b.body}
              </p>
            );
          case "text":
            return (
              <section key={i} className="block">
                {b.heading && <h3 className="block-title">{tr(b.heading)}</h3>}
                <p>
                  <Rich text={tr(b.body)} />
                </p>
              </section>
            );
          case "table":
            return <TableBlock key={i} b={b} />;
          case "examples":
            return (
              <section key={i} className="block">
                {b.title && <h3 className="block-title">{tr(b.title)}</h3>}
                <Legend tags={tagsIn(b.items.map((e) => e.de))} />
                <ul className="examples">
                  {b.items.map((e) => (
                    <li key={e.de}>
                      <span className="de" lang="de">
                        <Rich text={e.de} />
                      </span>
                      <span className="en">{tr(e.en)}</span>
                      {e.note && <span className="note">{tr(e.note)}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            );
          case "slots":
            return (
              <section key={i} className="block">
                <h3 className="block-title">{tr(b.title)}</h3>
                <div className="slots">
                  {b.rows.map((row, r) => (
                    <div key={r} className="slots-group">
                      {row.label && <p className="slots-label">{tr(row.label)}</p>}
                      <div className="slots-row">
                        {row.cells.map((c, j) => (
                          <div key={j} className={`slot slot-${c.role}`}>
                            <span className="slot-t" lang="de">
                              {c.t}
                            </span>
                            <span className="slot-l">{c.tag ? tr(c.tag) : roleLabel(c.role)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {b.note && <p className="table-note">{tr(b.note)}</p>}
              </section>
            );
          case "compare":
            return (
              <section key={i} className="block">
                {b.title && <h3 className="block-title">{tr(b.title)}</h3>}
                <Legend tags={tagsIn(b.rows.flatMap((r) => [r.good, r.bad]))} />
                <ul className="compare">
                  {b.rows.map((r) => (
                    <li key={r.good}>
                      <p className="ok" lang="de">
                        <span aria-label={t("right")}>✓</span>
                        <Rich text={r.good} />
                      </p>
                      <p className="no" lang="de">
                        <span aria-label={t("wrong")}>✗</span>
                        <Rich text={r.bad} />
                      </p>
                      {r.why && <p className="why">{tr(r.why)}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            );
          case "timeline":
            return (
              <section key={i} className="block">
                <h3 className="block-title">{tr(b.title)}</h3>
                <div className="timeline">
                  {(["past", "now", "future"] as const).map((w) => (
                    <div key={w} className={`tl-col tl-${w}`}>
                      <p className="tl-when">{t(`when.${w}` as const)}</p>
                      <ul>
                        {b.points
                          .filter((p) => p.when === w)
                          .map((p) => (
                            <li key={p.ex}>
                              <strong>{tr(p.tense)}</strong>
                              <span lang="de">
                                <Rich text={p.ex} />
                              </span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "flow":
            return (
              <section key={i} className="block">
                <h3 className="block-title">{tr(b.title)}</h3>
                <ol className="flow">
                  {b.steps.map((s, j) => (
                    <li key={j}>
                      <span className="flow-ask">{tr(s.ask)}</span>
                      <span className="flow-yes">{tr(s.yes)}</span>
                    </li>
                  ))}
                  <li className="flow-end">{tr(b.end)}</li>
                </ol>
              </section>
            );
          case "tip":
            return (
              <p key={i} className="callout tip">
                <strong>{t("tip")}</strong> <Rich text={tr(b.body)} />
              </p>
            );
          case "warn":
            return (
              <p key={i} className="callout warn">
                <strong>{t("warn")}</strong> <Rich text={tr(b.body)} />
              </p>
            );
        }
      })}
    </div>
  );
}
