import type { Case, QuestionInput } from "../../types";

// ---------- deterministic randomness (so question ids stay stable) ----------
export type R = () => number;
function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
export function rng(seed: string): R {
  let a = hashSeed(seed);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle<T>(r: R, a: T[]): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
}
export const pick = <T,>(r: R, a: T[]): T => a[Math.floor(r() * a.length)];
export const take = <T,>(r: R, a: T[], n: number): T[] => shuffle(r, a).slice(0, n);
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// ---------- question builders ----------
export function mcq(r: R, prompt: string, answer: string, pool: string[], explanation: string, kase?: Case, hint?: string): QuestionInput {
  const wrong = shuffle(r, [...new Set(pool)].filter((x) => x !== answer)).slice(0, 3);
  return { id: "", type: "choice", prompt, options: shuffle(r, [answer, ...wrong]), answer, explanation, ...(hint ? { hint } : {}), ...(kase ? { case: kase } : {}) };
}
export function typ(prompt: string, answer: string, hint: string, explanation: string, kase?: Case, accept?: string[]): QuestionInput {
  return { id: "", type: "type", prompt, answer, explanation, ...(hint ? { hint } : {}), ...(accept ? { accept } : {}), ...(kase ? { case: kase } : {}) };
}

// ---------- nouns ----------
export type Gender = "m" | "f" | "n";
export type Cat = "person" | "thing" | "vehicle" | "place" | "surface" | "animal";
export type Noun = { de: string; g: Gender; pl: string; cat: Cat; gen?: string };
const N = (de: string, g: Gender, pl: string, cat: Cat, gen?: string): Noun => ({ de, g, pl, cat, gen });
export const NOUNS: Noun[] = [
  N("Mann", "m", "Männer", "person", "Mannes"), N("Lehrer", "m", "Lehrer", "person", "Lehrers"), N("Freund", "m", "Freunde", "person", "Freundes"), N("Bruder", "m", "Brüder", "person", "Bruders"), N("Vater", "m", "Väter", "person", "Vaters"),
  N("Frau", "f", "Frauen", "person"), N("Lehrerin", "f", "Lehrerinnen", "person"), N("Freundin", "f", "Freundinnen", "person"), N("Schwester", "f", "Schwestern", "person"), N("Mutter", "f", "Mütter", "person"),
  N("Kind", "n", "Kinder", "person", "Kindes"), N("Mädchen", "n", "Mädchen", "person", "Mädchens"),
  N("Tisch", "m", "Tische", "surface", "Tisches"), N("Stuhl", "m", "Stühle", "surface", "Stuhls"), N("Apfel", "m", "Äpfel", "thing", "Apfels"), N("Film", "m", "Filme", "thing", "Films"), N("Computer", "m", "Computer", "thing", "Computers"), N("Brief", "m", "Briefe", "thing", "Briefes"), N("Hund", "m", "Hunde", "animal", "Hundes"),
  N("Garten", "m", "Gärten", "place", "Gartens"), N("Park", "m", "Parks", "place", "Parks"), N("Bahnhof", "m", "Bahnhöfe", "place", "Bahnhofs"), N("Supermarkt", "m", "Supermärkte", "place", "Supermarkts"),
  N("Tasche", "f", "Taschen", "thing"), N("Lampe", "f", "Lampen", "thing"), N("Zeitung", "f", "Zeitungen", "thing"), N("Katze", "f", "Katzen", "animal"), N("Blume", "f", "Blumen", "thing"), N("Uhr", "f", "Uhren", "thing"),
  N("Wohnung", "f", "Wohnungen", "place"), N("Küche", "f", "Küchen", "place"), N("Schule", "f", "Schulen", "place"), N("Stadt", "f", "Städte", "place"), N("Bibliothek", "f", "Bibliotheken", "place"), N("Apotheke", "f", "Apotheken", "place"), N("Universität", "f", "Universitäten", "place"),
  N("Buch", "n", "Bücher", "thing", "Buches"), N("Bild", "n", "Bilder", "thing", "Bildes"), N("Fenster", "n", "Fenster", "thing", "Fensters"), N("Geschenk", "n", "Geschenke", "thing", "Geschenkes"), N("Handy", "n", "Handys", "thing", "Handys"),
  N("Haus", "n", "Häuser", "place", "Hauses"), N("Zimmer", "n", "Zimmer", "place", "Zimmers"), N("Hotel", "n", "Hotels", "place", "Hotels"), N("Kino", "n", "Kinos", "place", "Kinos"), N("Café", "n", "Cafés", "place", "Cafés"),
  N("Bett", "n", "Betten", "surface", "Bettes"), N("Sofa", "n", "Sofas", "surface", "Sofas"),
  N("Auto", "n", "Autos", "vehicle", "Autos"), N("Fahrrad", "n", "Fahrräder", "vehicle", "Fahrrads"), N("Bus", "m", "Busse", "vehicle", "Busses"), N("Zug", "m", "Züge", "vehicle", "Zuges"),
];
export const nounsOf = (...cats: Cat[]) => NOUNS.filter((n) => cats.includes(n.cat));

// ---------- article tables: index 0 nom, 1 akk, 2 dat, 3 gen ----------
export const CI: Record<Case, number> = { nom: 0, akk: 1, dat: 2, gen: 3 };
type Tbl = Record<Gender, string[]>;
export const DEF: Tbl = { m: ["der", "den", "dem", "des"], f: ["die", "die", "der", "der"], n: ["das", "das", "dem", "des"] };
const ENDINGS: Tbl = { m: ["", "en", "em", "es"], f: ["e", "e", "er", "er"], n: ["", "", "em", "es"] };
const DER_ENDINGS: Tbl = { m: ["er", "en", "em", "es"], f: ["e", "e", "er", "er"], n: ["es", "es", "em", "es"] };
export const ein = (stem: string): Tbl => {
  const st = stem === "euer" ? "eur" : stem;
  const mk = (g: Gender) => ENDINGS[g].map((e) => (stem === "euer" && e === "" ? "euer" : st + e));
  return { m: mk("m"), f: mk("f"), n: mk("n") };
};
export const derWord = (stem: string): Tbl => ({ m: DER_ENDINGS.m.map((e) => stem + e), f: DER_ENDINGS.f.map((e) => stem + e), n: DER_ENDINGS.n.map((e) => stem + e) });
export const IND = ein("ein");
export const KEIN = ein("kein");
export const DIES = derWord("dies");
export const WELCH = derWord("welch");
export const form = (t: Tbl, g: Gender, c: Case) => t[g][CI[c]];

// Adjective endings (singular). def = after der/die/das, ind = after ein/kein/mein.
export const ADJ_END: Record<"def" | "ind", Record<Case, Record<Gender, string>>> = {
  def: { nom: { m: "e", f: "e", n: "e" }, akk: { m: "en", f: "e", n: "e" }, dat: { m: "en", f: "en", n: "en" }, gen: { m: "en", f: "en", n: "en" } },
  ind: { nom: { m: "er", f: "e", n: "es" }, akk: { m: "en", f: "e", n: "es" }, dat: { m: "en", f: "en", n: "en" }, gen: { m: "en", f: "en", n: "en" } },
};
export const ADJ_ALL_ENDINGS = ["e", "er", "en", "es"];

// ---------- verbs ----------
export type Verb = { inf: string; comp: string; pres: string[]; pret: string[]; pp: string; aux: "haben" | "sein"; strong: boolean };
// pres/pret order: ich, du, er, wir, ihr, sie
type VOpts = { du?: string; er?: string; ich?: string; pret?: string; pp?: string; aux?: "haben" | "sein"; e?: boolean; s?: boolean };
function mk(inf: string, comp: string, o: VOpts = {}): Verb {
  const stem = inf.replace(/en$/, "");
  const e = o.e ?? /(t|d)$/.test(stem);
  const sEnd = o.s ?? /(s|ß|z|x)$/.test(stem);
  const ich = o.ich ?? stem + "e";
  const du = o.du ?? (sEnd ? stem + "t" : stem + (e ? "est" : "st"));
  const er = o.er ?? stem + (e ? "et" : "t");
  const ihr = stem + (e ? "et" : "t");
  const pres = [ich, du, er, inf, ihr, inf];
  let pret: string[];
  if (o.pret) {
    const p = o.pret;
    const pl = p.endsWith("e") ? p + "n" : p + "en";
    pret = [p, "", p, pl, "", pl]; // du and ihr are not practised for strong verbs
  } else {
    const t = stem + (e ? "ete" : "te");
    pret = [t, t.replace(/e$/, "") + "est", t, t + "n", t.replace(/e$/, "") + "et", t + "n"];
  }
  const pp = o.pp ?? "ge" + stem + (e ? "et" : "t");
  return { inf, comp, pres, pret, pp, aux: o.aux ?? "haben", strong: Boolean(o.pret) };
}
export const VERBS: Verb[] = [
  mk("machen", "die Hausaufgaben"), mk("lernen", "Deutsch"), mk("wohnen", "in Berlin"), mk("spielen", "Fußball"), mk("kaufen", "Brot"), mk("kochen", "Suppe"),
  mk("fragen", "den Lehrer"), mk("hören", "Musik"), mk("brauchen", "Hilfe"), mk("arbeiten", "im Büro"), mk("tanzen", "im Club", { pp: "getanzt" }),
  mk("besuchen", "die Eltern", { pp: "besucht" }), mk("studieren", "Informatik", { pp: "studiert" }), mk("reisen", "nach Spanien", { aux: "sein", pp: "gereist" }),
  mk("sprechen", "Deutsch", { du: "sprichst", er: "spricht", pret: "sprach", pp: "gesprochen" }),
  mk("lesen", "ein Buch", { du: "liest", er: "liest", pret: "las", pp: "gelesen" }),
  mk("fahren", "nach Hause", { du: "fährst", er: "fährt", pret: "fuhr", pp: "gefahren", aux: "sein" }),
  mk("schlafen", "lange", { du: "schläfst", er: "schläft", pret: "schlief", pp: "geschlafen" }),
  mk("essen", "Pizza", { du: "isst", er: "isst", pret: "aß", pp: "gegessen" }),
  mk("geben", "viel Geld", { du: "gibst", er: "gibt", pret: "gab", pp: "gegeben" }),
  mk("nehmen", "den Bus", { du: "nimmst", er: "nimmt", pret: "nahm", pp: "genommen" }),
  mk("sehen", "einen Film", { du: "siehst", er: "sieht", pret: "sah", pp: "gesehen" }),
  mk("laufen", "im Park", { du: "läufst", er: "läuft", pret: "lief", pp: "gelaufen", aux: "sein" }),
  mk("helfen", "dem Nachbarn", { du: "hilfst", er: "hilft", pret: "half", pp: "geholfen" }),
  mk("treffen", "Freunde", { du: "triffst", er: "trifft", pret: "traf", pp: "getroffen" }),
  mk("gehen", "nach Hause", { pret: "ging", pp: "gegangen", aux: "sein" }),
  mk("kommen", "aus Indien", { pret: "kam", pp: "gekommen", aux: "sein" }),
  mk("bleiben", "zu Hause", { pret: "blieb", pp: "geblieben", aux: "sein" }),
  mk("schreiben", "einen Brief", { pret: "schrieb", pp: "geschrieben" }),
  mk("trinken", "Wasser", { pret: "trank", pp: "getrunken" }),
  mk("finden", "den Schlüssel", { pret: "fand", pp: "gefunden" }),
  mk("bringen", "das Buch", { pret: "brachte", pp: "gebracht" }),
  mk("denken", "an die Prüfung", { pret: "dachte", pp: "gedacht" }),
  mk("fliegen", "nach Berlin", { pret: "flog", pp: "geflogen", aux: "sein" }),
  mk("wissen", "die Antwort", { ich: "weiß", du: "weißt", er: "weiß", pret: "wusste", pp: "gewusst" }),
];
// wissen: ihr wisst
VERBS[VERBS.length - 1].pres[4] = "wisst";
export const PERSONS = ["ich", "du", "er", "wir", "ihr", "sie"] as const;
export const PERSON_LABEL = ["ich", "du", "er", "wir", "ihr", "sie (they)"];
export const vreg = (inf: string) => VERBS.find((v) => v.inf === inf)!;

// auxiliaries and modals: ich, du, er, wir, ihr, sie
export const HABEN = ["habe", "hast", "hat", "haben", "habt", "haben"];
export const SEIN = ["bin", "bist", "ist", "sind", "seid", "sind"];
export const HATTE = ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"];
export const WAR = ["war", "warst", "war", "waren", "wart", "waren"];
export const WERDEN = ["werde", "wirst", "wird", "werden", "werdet", "werden"];
export const MODALS: Record<string, { pres: string[]; pret: string[]; comps: string[] }> = {
  können: { pres: ["kann", "kannst", "kann", "können", "könnt", "können"], pret: ["konnte", "konntest", "konnte", "konnten", "konntet", "konnten"], comps: ["gut schwimmen", "Deutsch sprechen", "Klavier spielen", "heute kommen"] },
  müssen: { pres: ["muss", "musst", "muss", "müssen", "müsst", "müssen"], pret: ["musste", "musstest", "musste", "mussten", "musstet", "mussten"], comps: ["heute arbeiten", "früh aufstehen", "viel lernen", "zum Arzt gehen"] },
  dürfen: { pres: ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"], pret: ["durfte", "durftest", "durfte", "durften", "durftet", "durften"], comps: ["hier parken", "heute länger bleiben", "ins Kino gehen", "mitkommen"] },
  wollen: { pres: ["will", "willst", "will", "wollen", "wollt", "wollen"], pret: ["wollte", "wolltest", "wollte", "wollten", "wolltet", "wollten"], comps: ["Pizza essen", "nach Deutschland fahren", "Informatik studieren", "ins Kino gehen"] },
  sollen: { pres: ["soll", "sollst", "soll", "sollen", "sollt", "sollen"], pret: ["sollte", "solltest", "sollte", "sollten", "solltet", "sollten"], comps: ["mehr schlafen", "den Arzt anrufen", "früher kommen", "die Hausaufgaben machen"] },
  möchten: { pres: ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"], pret: [], comps: ["einen Kaffee trinken", "Deutsch lernen", "eine Pizza bestellen", "nach Hause gehen"] },
};
export const SUBJ_FORMS: { label: string; idx: number }[] = [
  { label: "ich", idx: 0 }, { label: "du", idx: 1 }, { label: "er", idx: 2 }, { label: "wir", idx: 3 }, { label: "ihr", idx: 4 }, { label: "sie (they)", idx: 5 },
];
export const subjText = (label: string) => label.replace(" (they)", "");
export const subjCap = (label: string) => cap(subjText(label));

export const MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

// unique questions by prompt+answer
export function uniq(qs: QuestionInput[]): QuestionInput[] {
  const seen = new Set<string>();
  return qs.filter((q) => {
    const k = q.prompt + "|" + q.answer;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
