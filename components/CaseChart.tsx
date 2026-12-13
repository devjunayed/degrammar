// The signature element: the four cases of "der Mann", always in their colors.
const rows = [
  ["der", "den", "dem", "des"],
  ["die", "die", "der", "der"],
  ["das", "das", "dem", "des"],
];
const heads = [
  { label: "Nominativ", c: "c-nom" },
  { label: "Akkusativ", c: "c-akk" },
  { label: "Dativ", c: "c-dat" },
  { label: "Genitiv", c: "c-gen" },
];
const genders = ["Maskulin", "Feminin", "Neutrum"];

export default function CaseChart() {
  return (
    <div className="case-chart" role="img" aria-label="Definite articles in the four cases">
      <div className="cc-row cc-head">
        <span />
        {heads.map((h) => (
          <span key={h.label} className={h.c}>
            {h.label}
          </span>
        ))}
      </div>
      {rows.map((r, i) => (
        <div className="cc-row" key={genders[i]}>
          <span className="cc-gender">{genders[i]}</span>
          {r.map((cell, j) => (
            <span key={j} className={`cc-cell ${heads[j].c}`}>
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
