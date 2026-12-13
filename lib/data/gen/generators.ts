import type { Case, QuestionInput } from "../../types";
import {
  ADJ_ALL_ENDINGS, ADJ_END, CI, DEF, DIES, HABEN, HATTE, IND, KEIN, MODALS, MONTHS, NOUNS, PERSONS, SEIN, VERBS, WAR, WELCH, WERDEN,
  cap, ein, form, mcq, nounsOf, pick, rng, shuffle, take, typ, uniq, type Cat, type Gender, type Noun, type R, type Verb,
} from "./core";

const CASE_NAME: Record<Case, string> = { nom: "Nominativ", akk: "Akkusativ", dat: "Dativ", gen: "Genitiv" };
const GENDER_WORD: Record<Gender, string> = { m: "masculine", f: "feminine", n: "neuter" };
type Tbl = Record<Gender, string[]>;

// ---------------------------------------------------------------- case drills
type Frame = { pre: string; post: string; c: Case; cats: Cat[]; why: string };
const P: Cat[] = ["person"];
const T: Cat[] = ["thing", "animal"];
export const FRAMES: Frame[] = [
  { pre: "Ich besuche ", post: " morgen.", c: "akk", cats: P, why: "besuchen takes the Akkusativ." },
  { pre: "Wir kennen ", post: " gut.", c: "akk", cats: P, why: "kennen takes the Akkusativ." },
  { pre: "Er liebt ", post: ".", c: "akk", cats: P, why: "lieben takes the Akkusativ." },
  { pre: "Das Geschenk ist für ", post: ".", c: "akk", cats: P, why: "für always takes the Akkusativ." },
  { pre: "Wir warten auf ", post: ".", c: "akk", cats: P, why: "warten auf takes the Akkusativ." },
  { pre: "Sie fragt ", post: " nach dem Weg.", c: "akk", cats: P, why: "fragen takes the Akkusativ." },
  { pre: "Ich kaufe ", post: " heute.", c: "akk", cats: T, why: "kaufen takes the Akkusativ." },
  { pre: "Wir brauchen ", post: ".", c: "akk", cats: T, why: "brauchen takes the Akkusativ." },
  { pre: "Ich suche ", post: " schon lange.", c: "akk", cats: T, why: "suchen takes the Akkusativ." },
  { pre: "Sie findet ", post: " nicht.", c: "akk", cats: T, why: "finden takes the Akkusativ." },
  { pre: "Ich helfe ", post: ".", c: "dat", cats: P, why: "helfen always takes the Dativ." },
  { pre: "Er dankt ", post: " für die Hilfe.", c: "dat", cats: P, why: "danken takes the Dativ." },
  { pre: "Das Buch gehört ", post: ".", c: "dat", cats: P, why: "gehören takes the Dativ." },
  { pre: "Wir gratulieren ", post: " zum Geburtstag.", c: "dat", cats: P, why: "gratulieren takes the Dativ." },
  { pre: "Ich wohne bei ", post: ".", c: "dat", cats: P, why: "bei always takes the Dativ." },
  { pre: "Sie geht zu ", post: ".", c: "dat", cats: P, why: "zu always takes the Dativ." },
  { pre: "Ich spreche mit ", post: ".", c: "dat", cats: P, why: "mit always takes the Dativ." },
  { pre: "Ich fahre mit ", post: " zur Arbeit.", c: "dat", cats: ["vehicle"], why: "mit always takes the Dativ." },
  { pre: "Sie kommt gerade aus ", post: ".", c: "dat", cats: ["place"], why: "aus always takes the Dativ." },
  { pre: "", post: " wohnt hier.", c: "nom", cats: P, why: "The subject is in the Nominativ." },
  { pre: "Heute kommt ", post: " zu uns.", c: "nom", cats: P, why: "The subject is in the Nominativ, even after the verb." },
  { pre: "", post: " ist neu.", c: "nom", cats: ["thing", "place", "vehicle"], why: "The subject is in the Nominativ." },
];
export const WFRAMES: Frame[] = [
  { pre: "Ich lege das Buch auf ", post: ".", c: "akk", cats: ["surface"], why: "legen = movement (wohin?) → Akkusativ." },
  { pre: "Er stellt die Lampe auf ", post: ".", c: "akk", cats: ["surface"], why: "stellen = movement (wohin?) → Akkusativ." },
  { pre: "Die Katze springt auf ", post: ".", c: "akk", cats: ["surface"], why: "springen auf = movement (wohin?) → Akkusativ." },
  { pre: "Ich hänge die Lampe über ", post: ".", c: "akk", cats: ["surface"], why: "hängen (transitive) = movement (wohin?) → Akkusativ." },
  { pre: "Wir gehen in ", post: ".", c: "akk", cats: ["place"], why: "gehen in = movement (wohin?) → Akkusativ." },
  { pre: "Sie fährt in ", post: ".", c: "akk", cats: ["place"], why: "fahren in = movement (wohin?) → Akkusativ." },
  { pre: "Ich stelle das Auto vor ", post: ".", c: "akk", cats: ["place"], why: "stellen = movement (wohin?) → Akkusativ." },
  { pre: "Wir setzen uns neben ", post: ".", c: "akk", cats: P, why: "sich setzen = movement (wohin?) → Akkusativ." },
  { pre: "Das Buch liegt auf ", post: ".", c: "dat", cats: ["surface"], why: "liegen = position (wo?) → Dativ." },
  { pre: "Die Lampe steht auf ", post: ".", c: "dat", cats: ["surface"], why: "stehen = position (wo?) → Dativ." },
  { pre: "Die Lampe hängt über ", post: ".", c: "dat", cats: ["surface"], why: "hängen (intransitive) = position (wo?) → Dativ." },
  { pre: "Die Katze schläft unter ", post: ".", c: "dat", cats: ["surface"], why: "schlafen = position (wo?) → Dativ." },
  { pre: "Wir sind in ", post: ".", c: "dat", cats: ["place"], why: "sein = position (wo?) → Dativ." },
  { pre: "Er arbeitet in ", post: ".", c: "dat", cats: ["place"], why: "arbeiten in = position (wo?) → Dativ." },
  { pre: "Das Auto steht vor ", post: ".", c: "dat", cats: ["place"], why: "stehen = position (wo?) → Dativ." },
  { pre: "Ich sitze neben ", post: ".", c: "dat", cats: P, why: "sitzen = position (wo?) → Dativ." },
];
const NEG_FRAMES: Frame[] = [
  { pre: "Ich habe ", post: ".", c: "akk", cats: ["thing", "animal"], why: "A noun without article is negated with kein (declined like ein)." },
  { pre: "Wir brauchen ", post: " heute.", c: "akk", cats: ["thing"], why: "A noun with ein or no article is negated with kein." },
  { pre: "Hier gibt es ", post: ".", c: "akk", cats: ["thing", "place"], why: "es gibt takes the Akkusativ; kein negates the noun." },
  { pre: "", post: " ist hier.", c: "nom", cats: ["thing", "place"], why: "Subject (Nominativ): kein is declined like ein." },
];
const GIBT_FRAMES: Frame[] = [
  { pre: "Im Zimmer gibt es ", post: ".", c: "akk", cats: ["thing"], why: "es gibt takes the Akkusativ." },
  { pre: "In unserer Stadt gibt es ", post: ".", c: "akk", cats: ["place", "thing"], why: "es gibt takes the Akkusativ." },
  { pre: "Hier gibt es ", post: " nicht.", c: "akk", cats: ["place", "thing"], why: "es gibt takes the Akkusativ." },
  { pre: "In der Straße gibt es ", post: ".", c: "akk", cats: ["place", "animal"], why: "es gibt takes the Akkusativ." },
];

type Variant = { get: (g: Gender, c: Case) => string; label?: string };
function drill(seed: string, count: number, frames: Frame[], variant: (r: R) => Variant, kindName: string, typedEvery = 4): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  for (let i = 0; i < count * 3 && out.length < count * 2; i++) {
    const f = pick(r, frames);
    const noun = pick(r, nounsOf(...f.cats));
    const v = variant(r);
    const g = noun.g;
    const fix = (s: string) => (f.pre === "" ? cap(s) : s);
    const answer = fix(v.get(g, f.c));
    const pool: string[] = [];
    (["nom", "akk", "dat", "gen"] as Case[]).forEach((c) => pool.push(fix(v.get(g, c))));
    (["m", "f", "n"] as Gender[]).forEach((gg) => pool.push(fix(v.get(gg, f.c))));
    const prompt = `${f.pre}___ ${noun.de}${f.post}${v.label ? ` (${v.label})` : ""}`;
    const why = `${f.why} ${noun.de} is ${GENDER_WORD[g]} (${DEF[g][0]} ${noun.de}), ${CASE_NAME[f.c]} → ${answer}.`;
    out.push(i % typedEvery === typedEvery - 1 ? typ(prompt, answer, "", why, f.c) : mcq(r, prompt, answer, pool, why, f.c));
  }
  return uniq(out);
}
const tblVariant = (t: Tbl): ((r: R) => Variant) => () => ({ get: (g, c) => form(t, g, c) });

const OWNERS: [string, string][] = [["ich", "mein"], ["du", "dein"], ["er", "sein"], ["sie, she", "ihr"], ["wir", "unser"], ["ihr, you all", "euer"], ["sie, they", "ihr"], ["Sie, formal", "Ihr"]];
const possVariant = (): ((r: R) => Variant) => (r) => {
  const [label, stem] = pick(r, OWNERS);
  const t = ein(stem);
  return { get: (g, c) => form(t, g, c), label: `owner: ${label}` };
};

// ---------------------------------------------------------------- verbs
const sp = (label: string) => label;
const personText = (i: number) => (i === 5 ? "sie" : PERSONS[i]);
const personHint = (v: string, i: number) => (i === 5 ? `${v}, sie = they` : v);

function praesens(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  for (const v of VERBS) for (const i of take(r, [0, 1, 2, 3, 4, 5], 2)) {
    const a = v.pres[i];
    out.push(typ(`${cap(personText(i))} ___ ${v.comp}.`, a, personHint(v.inf, i), `${v.inf} → ${PERSONS[i]} ${a}.`));
  }
  return take(r, uniq(out), 60);
}
const SEIN_C = ["müde", "Student", "aus Indien", "in Berlin", "zu Hause", "krank", "pünktlich"];
const HABEN_C = ["Hunger", "ein Auto", "Zeit", "Durst", "zwei Kinder", "einen Hund", "Glück"];
function seinHaben(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  for (let i = 0; i < 6; i++) {
    for (const c of take(r, SEIN_C, 2)) out.push(typ(`${cap(personText(i))} ___ ${c}.`, SEIN[i], personHint("sein", i), `sein → ${PERSONS[i]} ${SEIN[i]}.`));
    for (const c of take(r, HABEN_C, 2)) out.push(typ(`${cap(personText(i))} ___ ${c}.`, HABEN[i], personHint("haben", i), `haben → ${PERSONS[i]} ${HABEN[i]}.`));
  }
  return uniq(out);
}
function modalConj(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  for (const [m, d] of Object.entries(MODALS)) for (const i of [0, 1, 2, 3, 4, 5]) {
    const c = pick(r, d.comps);
    out.push(typ(`${cap(personText(i))} ___ ${c}.`, d.pres[i], personHint(m, i), `${m} → ${PERSONS[i]} ${d.pres[i]}. The infinitive goes to the end.`));
  }
  return take(r, uniq(out), 40);
}
function praeteritum(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const add = (inf: string, forms: string[], idxs: number[], comp: string) => {
    for (const i of idxs) if (forms[i]) out.push(typ(`Gestern ___ ${personText(i)} ${comp}.`, forms[i], personHint(inf, i), `${inf} → ${PERSONS[i]} ${forms[i]} (Präteritum).`));
  };
  add("sein", WAR, [0, 1, 2, 3, 4, 5], "müde");
  add("sein", WAR, [0, 2, 3], "krank");
  add("haben", HATTE, [0, 1, 2, 3, 4, 5], "keine Zeit");
  add("haben", HATTE, [0, 2, 3], "großen Hunger");
  for (const [m, d] of Object.entries(MODALS)) if (d.pret.length) for (const i of take(r, [0, 1, 2, 3, 4, 5], 2)) add(m, d.pret, [i], pick(r, d.comps));
  for (const v of VERBS) add(v.inf, v.pret, take(r, v.strong ? [0, 2, 3, 5] : [0, 1, 2, 3, 4, 5], 2), v.comp);
  return take(r, uniq(out), 70);
}
function perfekt(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  for (const v of VERBS) {
    const i = pick(r, [0, 2, 3, 5]);
    const aux = v.aux === "haben" ? HABEN : SEIN;
    const other = v.aux === "haben" ? SEIN : HABEN;
    const pool = [aux[i], other[i], aux[(i + 2) % 6], other[(i + 3) % 6]];
    out.push(mcq(r, `${cap(personText(i))} ___ letzte Woche ${v.comp} ${v.pp}.`, aux[i], pool, `${v.inf} takes ${v.aux} in the Perfekt: ${v.aux === "sein" ? "movement or change of state" : "no movement from A to B"}.`, undefined, v.inf));
    out.push(typ(`Ich ${aux[0]} gestern ${v.comp} ___. (${v.inf})`, v.pp, "Partizip II", `${v.inf} → ${v.pp}.`));
  }
  return uniq(out);
}
function plusquam(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  for (const v of VERBS) {
    const i = pick(r, [0, 2, 3, 5]);
    const aux = v.aux === "haben" ? HATTE : WAR;
    const other = v.aux === "haben" ? WAR : HATTE;
    out.push(mcq(r, `Als der Zug kam, ___ ${personText(i)} schon ${v.comp} ${v.pp}.`, aux[i], [aux[i], other[i], aux[(i + 1) % 6], other[(i + 2) % 6]], `${v.inf} takes ${v.aux}, so the Plusquamperfekt is ${aux[i]} + Partizip II.`, undefined, personHint(v.inf, i)));
  }
  return uniq(out);
}
function futur(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  for (const i of [0, 1, 2, 3, 4, 5]) for (const v of take(r, VERBS, 4)) out.push(typ(`${cap(personText(i))} ___ morgen ${v.comp} ${v.inf}.`, WERDEN[i], personHint("werden", i), `werden → ${PERSONS[i]} ${WERDEN[i]}, the infinitive ${v.inf} goes to the end.`));
  return take(r, uniq(out), 28);
}
const WE = ["wäre", "wärst", "wäre", "wären", "wärt", "wären"];
const HA = ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"];
const WU = ["würde", "würdest", "würde", "würden", "würdet", "würden"];
const KO = ["könnte", "könntest", "könnte", "könnten", "könntet", "könnten"];
const MU = ["müsste", "müsstest", "müsste", "müssten", "müsstet", "müssten"];
function konj2(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const P2 = ["ich", "du", "er", "wir", "ihr", "sie"];
  for (const i of [0, 1, 2, 3, 4, 5]) {
    out.push(typ(`Wenn ${personText(i)} reich ___, würde ich viel reisen.`, WE[i], personHint("sein", i), `sein → Konjunktiv II ${P2[i]} ${WE[i]}.`));
    out.push(typ(`Wenn ${personText(i)} mehr Zeit ___, würde ich lesen.`, HA[i], personHint("haben", i), `haben → Konjunktiv II ${P2[i]} ${HA[i]}.`));
    out.push(typ(`Wenn ${personText(i)} Deutsch sprechen ___, wäre alles einfacher.`, KO[i], personHint("können", i), `können → Konjunktiv II ${P2[i]} ${KO[i]}.`));
    out.push(typ(`${cap(personText(i))} ___ gern ein Eis essen. (Wunsch: werden)`, WU[i], personHint("werden", i), `würde + infinitive: ${P2[i]} ${WU[i]}.`));
    out.push(typ(`Wenn ${personText(i)} früher aufstehen ___, wäre das besser. (müssen)`, MU[i], personHint("müssen", i), `müssen → Konjunktiv II ${P2[i]} ${MU[i]}.`));
  }
  return out;
}
function modalPast(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  for (const [m, d] of Object.entries(MODALS)) if (d.pret.length) for (const i of [0, 1, 2, 3, 4, 5]) {
    const c = pick(r, d.comps);
    out.push(typ(`Gestern ___ ${personText(i)} ${c}. (${m})`, d.pret[i], personHint("Präteritum", i), `${m} → Präteritum ${PERSONS[i]} ${d.pret[i]}.`));
  }
  for (const [m, d] of Object.entries(MODALS)) if (d.pret.length) {
    const [obj, inf] = [pick(r, ["Pizza", "heute", "gestern"]), pick(r, ["kommen", "arbeiten", "gehen"])];
    out.push(mcq(r, `Ich habe ${obj === "Pizza" ? "nicht" : "leider nicht"} ${inf} ___. (${m})`, m, [m, d.pret[0], "ge" + m.replace(/en$/, "t"), d.pres[0]], `In the Perfekt a modal verb with another verb uses a double infinitive: ... ${inf} ${m}.`));
  }
  return uniq(out);
}
function trennbare(seed: string): QuestionInput[] {
  const r = rng(seed);
  const S: { inf: string; pre: string; base: string; comp: string; pp: string; aux: "haben" | "sein"; forms: string[] }[] = [
    { inf: "aufstehen", pre: "auf", base: "stehen", comp: "um 7 Uhr", pp: "aufgestanden", aux: "sein", forms: ["stehe", "stehst", "steht", "stehen", "steht", "stehen"] },
    { inf: "einkaufen", pre: "ein", base: "kaufen", comp: "im Supermarkt", pp: "eingekauft", aux: "haben", forms: ["kaufe", "kaufst", "kauft", "kaufen", "kauft", "kaufen"] },
    { inf: "anrufen", pre: "an", base: "rufen", comp: "meine Mutter", pp: "angerufen", aux: "haben", forms: ["rufe", "rufst", "ruft", "rufen", "ruft", "rufen"] },
    { inf: "mitkommen", pre: "mit", base: "kommen", comp: "zum Konzert", pp: "mitgekommen", aux: "sein", forms: ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"] },
    { inf: "abholen", pre: "ab", base: "holen", comp: "die Kinder", pp: "abgeholt", aux: "haben", forms: ["hole", "holst", "holt", "holen", "holt", "holen"] },
    { inf: "aufräumen", pre: "auf", base: "räumen", comp: "das Zimmer", pp: "aufgeräumt", aux: "haben", forms: ["räume", "räumst", "räumt", "räumen", "räumt", "räumen"] },
    { inf: "ankommen", pre: "an", base: "kommen", comp: "in Berlin", pp: "angekommen", aux: "sein", forms: ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"] },
    { inf: "einsteigen", pre: "ein", base: "steigen", comp: "in den Bus", pp: "eingestiegen", aux: "sein", forms: ["steige", "steigst", "steigt", "steigen", "steigt", "steigen"] },
    { inf: "mitbringen", pre: "mit", base: "bringen", comp: "einen Kuchen", pp: "mitgebracht", aux: "haben", forms: ["bringe", "bringst", "bringt", "bringen", "bringt", "bringen"] },
    { inf: "einladen", pre: "ein", base: "laden", comp: "meine Freunde", pp: "eingeladen", aux: "haben", forms: ["lade", "lädst", "lädt", "laden", "ladet", "laden"] },
    { inf: "umziehen", pre: "um", base: "ziehen", comp: "nach Köln", pp: "umgezogen", aux: "sein", forms: ["ziehe", "ziehst", "zieht", "ziehen", "zieht", "ziehen"] },
    { inf: "aufmachen", pre: "auf", base: "machen", comp: "die Tür", pp: "aufgemacht", aux: "haben", forms: ["mache", "machst", "macht", "machen", "macht", "machen"] },
    { inf: "fernsehen", pre: "fern", base: "sehen", comp: "am Abend", pp: "ferngesehen", aux: "haben", forms: ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"] },
    { inf: "ausgeben", pre: "aus", base: "geben", comp: "viel Geld", pp: "ausgegeben", aux: "haben", forms: ["gebe", "gibst", "gibt", "geben", "gebt", "geben"] },
    { inf: "abfahren", pre: "ab", base: "fahren", comp: "um acht Uhr", pp: "abgefahren", aux: "sein", forms: ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"] },
  ];
  const out: QuestionInput[] = [];
  for (const s of S) {
    const i = pick(r, [0, 1, 2, 3, 4]);
    const verb = `${s.forms[i]}`;
    out.push(typ(`${cap(personText(i))} ${verb} ${s.comp} ___. (${s.inf})`, s.pre, "the prefix", `${s.inf} is separable: the prefix ${s.pre} goes to the end.`));
    out.push(typ(`${s.aux === "haben" ? "Ich habe" : "Ich bin"} gestern ${s.comp} ___. (${s.inf})`, s.pp, "Partizip II", `${s.inf} → ${s.pp} (ge- between prefix and stem).`));
    out.push(typ(`Ich muss ${s.comp} ___. (${s.inf})`, s.inf, "infinitive", `With a modal verb a separable verb stays together as an infinitive.`));
    out.push(mcq(r, "Which sentence is correct?", `${cap(personText(i))} ${verb} ${s.comp} ${s.pre}.`, [`${cap(personText(i))} ${verb} ${s.comp} ${s.pre}.`, `${cap(personText(i))} ${verb} ${s.pre} ${s.comp}.`, `${cap(personText(i))} ${s.pre}${verb} ${s.comp}.`, `${cap(personText(i))} ${s.inf} ${s.comp}.`], `The prefix of ${s.inf} goes to the end of the main clause.`));
  }
  return uniq(out);
}

// ---------------------------------------------------------------- nouns & adjectives
function plural(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  NOUNS.forEach((n, i) => {
    const art = DEF[n.g][0];
    const prompt = `${art} ${n.de} → die ___`;
    if (i % 3 === 2) {
      const wrong = [n.de + "s", n.de + "e", n.de + "n", n.de + "er", n.de + "en"];
      out.push(mcq(r, `Plural of ${art} ${n.de}:`, n.pl, [n.pl, ...wrong], `${art} ${n.de} → die ${n.pl}.`));
    } else out.push(typ(prompt, n.pl, "plural", `${art} ${n.de} → die ${n.pl}.`));
  });
  return out;
}
const ADJ = ["neu", "alt", "groß", "klein", "gut", "schön", "jung", "lang", "kurz", "warm", "kalt", "schnell", "freundlich", "interessant", "modern"];
function adjektive(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const ADJ_FRAMES: { pre: string; post: string; c: Case; cats: Cat[] }[] = [
    { pre: "Das ist ", post: ".", c: "nom", cats: ["person", "thing"] },
    { pre: "Ich sehe ", post: ".", c: "akk", cats: ["person", "thing", "animal"] },
    { pre: "Wir kaufen ", post: ".", c: "akk", cats: ["thing"] },
    { pre: "Ich helfe ", post: ".", c: "dat", cats: ["person"] },
    { pre: "Ich fahre mit ", post: ".", c: "dat", cats: ["vehicle"] },
    { pre: "Sie wohnt in ", post: ".", c: "dat", cats: ["place"] },
  ];
  for (let i = 0; i < 120 && out.length < 90; i++) {
    const f = pick(r, ADJ_FRAMES);
    if (f.c === "nom" && f.pre === "Das ist " && false) continue;
    const n = pick(r, nounsOf(...f.cats));
    const adj = pick(r, ADJ);
    const kind: "def" | "ind" = r() < 0.5 ? "def" : "ind";
    if (kind === "ind" && f.c === "dat" && false) continue;
    const art = kind === "def" ? form(DEF as Tbl, n.g, f.c) : form(IND, n.g, f.c);
    const end = ADJ_END[kind][f.c][n.g];
    const prompt = `${f.pre}${art} ___ ${n.de}${f.post}`;
    const why = `${kind === "def" ? "After der/die/das" : "After ein"}, ${GENDER_WORD[n.g]} ${CASE_NAME[f.c]}: ${adj}${end}.`;
    out.push(i % 2 ? typ(prompt, adj + end, adj, why, f.c) : mcq(r, prompt, adj + end, ADJ_ALL_ENDINGS.map((e) => adj + e), why, f.c, adj));
  }
  return uniq(out);
}
const PERS: { label: string; nom: string; akk: string; dat: string }[] = [
  { label: "ich", nom: "ich", akk: "mich", dat: "mir" }, { label: "du", nom: "du", akk: "dich", dat: "dir" }, { label: "er", nom: "er", akk: "ihn", dat: "ihm" },
  { label: "sie, she", nom: "sie", akk: "sie", dat: "ihr" }, { label: "es", nom: "es", akk: "es", dat: "ihm" }, { label: "wir", nom: "wir", akk: "uns", dat: "uns" },
  { label: "ihr", nom: "ihr", akk: "euch", dat: "euch" }, { label: "sie, they", nom: "sie", akk: "sie", dat: "ihnen" }, { label: "Sie, formal", nom: "Sie", akk: "Sie", dat: "Ihnen" },
];
const ALLPRON = [...new Set(PERS.flatMap((p) => [p.nom, p.akk, p.dat]))];
function pronomen(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const A = [["Ich sehe", "."], ["Wir kennen", " gut."], ["Er besucht", " morgen."], ["Ich liebe", "."], ["Sie fragt", " nach dem Weg."], ["Wir brauchen", " heute."], ["Er hört", " nicht."]];
  const D = [["Ich helfe", "."], ["Wir danken", " für die Hilfe."], ["Das Buch gehört", "."], ["Er antwortet", " nicht."], ["Wir gratulieren", " zum Geburtstag."], ["Das Auto gefällt", " sehr."]];
  const verbOf = (pre: string) => pre.split(" ")[1];
  for (const p of PERS) {
    for (const [pre, post] of take(r, A, 3)) if (!(p.label === "ich" && pre.startsWith("Ich")) && !(p.label === "wir" && pre.startsWith("Wir")) && !(p.label === "er" && pre.startsWith("Er")) && !(p.label === "sie, she" && pre.startsWith("Sie"))) {
      const pool = ALLPRON;
      out.push(mcq(r, `${pre} ___${post} (${p.label})`, p.akk, pool, `${verbOf(pre)} takes the Akkusativ: ${p.label} → ${p.akk}.`, "akk"));
    }
    if (p.label !== "es") for (const [pre, post] of take(r, D, 3)) if (!(p.label === "ich" && pre.startsWith("Ich")) && !(p.label === "wir" && pre.startsWith("Wir")) && !(p.label === "er" && pre.startsWith("Er"))) {
      out.push(mcq(r, `${pre} ___${post} (${p.label})`, p.dat, ALLPRON, `${verbOf(pre)} takes the Dativ: ${p.label} → ${p.dat}.`, "dat"));
    }
  }
  const typed = take(r, out, 14).map((q, i) => typ(q.prompt, q.answer, "", q.explanation, q.case));
  return uniq([...out, ...typed]);
}
function reflexiv(seed: string): QuestionInput[] {
  const r = rng(seed);
  const AKK = ["mich", "dich", "sich", "uns", "euch", "sich"];
  const DAT = ["mir", "dir", "sich", "uns", "euch", "sich"];
  const A: [string, string, string[]][] = [
    ["freuen", "auf den Urlaub", ["freue", "freust", "freut", "freuen", "freut", "freuen"]],
    ["interessieren", "für Musik", ["interessiere", "interessierst", "interessiert", "interessieren", "interessiert", "interessieren"]],
    ["erinnern", "an den Sommer", ["erinnere", "erinnerst", "erinnert", "erinnern", "erinnert", "erinnern"]],
    ["treffen", "morgen", ["treffe", "triffst", "trifft", "treffen", "trefft", "treffen"]],
    ["beeilen", "heute sehr", ["beeile", "beeilst", "beeilt", "beeilen", "beeilt", "beeilen"]],
    ["entschuldigen", "bei dem Lehrer", ["entschuldige", "entschuldigst", "entschuldigt", "entschuldigen", "entschuldigt", "entschuldigen"]],
  ];
  const D: [string, string, string[]][] = [
    ["waschen", "die Hände", ["wasche", "wäschst", "wäscht", "waschen", "wascht", "waschen"]],
    ["putzen", "die Zähne", ["putze", "putzt", "putzt", "putzen", "putzt", "putzen"]],
    ["kaufen", "ein neues Handy", ["kaufe", "kaufst", "kauft", "kaufen", "kauft", "kaufen"]],
  ];
  const out: QuestionInput[] = [];
  for (const [inf, rest, f] of A) for (const i of take(r, [0, 1, 2, 3, 4, 5], 4)) out.push(mcq(r, `${cap(personText(i))} ${f[i]} ___ ${rest}. (sich ${inf})`, AKK[i], [...AKK, ...DAT], `sich ${inf}: the reflexive pronoun for ${PERSONS[i]} is ${AKK[i]} (Akkusativ).`, "akk"));
  for (const [inf, rest, f] of D) for (const i of [0, 1, 2, 3]) out.push(mcq(r, `${cap(personText(i))} ${f[i]} ___ ${rest}. (sich ${inf})`, DAT[i], [...AKK, ...DAT], `With another Akkusativ object (${rest}) the reflexive pronoun is Dativ: ${DAT[i]}.`, "dat"));
  return uniq(out);
}
function komparativ(seed: string): QuestionInput[] {
  const r = rng(seed);
  const A: [string, string, string][] = [["schnell", "schneller", "schnellsten"], ["klein", "kleiner", "kleinsten"], ["groß", "größer", "größten"], ["alt", "älter", "ältesten"], ["jung", "jünger", "jüngsten"], ["kalt", "kälter", "kältesten"], ["warm", "wärmer", "wärmsten"], ["lang", "länger", "längsten"], ["kurz", "kürzer", "kürzesten"], ["hoch", "höher", "höchsten"], ["teuer", "teurer", "teuersten"], ["billig", "billiger", "billigsten"], ["schön", "schöner", "schönsten"], ["stark", "stärker", "stärksten"], ["leicht", "leichter", "leichtesten"], ["interessant", "interessanter", "interessantesten"]];
  const out: QuestionInput[] = [];
  const pairs = ["Mein Bruder ist ___ als ich.", "Das Hotel ist ___ als das Café.", "Meine Schwester ist ___ als mein Bruder.", "Dieses Auto ist ___ als das Fahrrad."];
  for (const [p, k, s] of A) {
    out.push(typ(pick(r, pairs), k, `${p}, Komparativ`, `${p} → ${k} (+ als).`));
    out.push(typ(pick(r, ["Das ist am ___ von allen.", "Mein Freund ist am ___ in der Klasse."]), s, `${p}, Superlativ`, `${p} → am ${s}.`));
    out.push(mcq(r, `Er ist so ${p} ___ ich.`, "wie", ["wie", "als", "denn", "dass"], "Equal comparison: so … wie."));
  }
  const irr: [string, string, string, string][] = [["gut", "besser", "Er spricht ___ Deutsch als ich.", "gut → besser"], ["gern", "lieber", "Ich trinke ___ Tee als Kaffee.", "gern → lieber"], ["viel", "mehr", "Sie hat ___ Geld als ich.", "viel → mehr"]];
  for (const [a, k, s, e] of irr) out.push(typ(s, k, `${a}, Komparativ`, `${e} (irregular).`));
  out.push(typ("Das ist am ___. (gut)", "besten", "Superlativ", "gut → am besten."), typ("Ich lese am ___ Krimis. (gern)", "liebsten", "Superlativ", "gern → am liebsten."), typ("Er hat am ___ Zeit. (viel)", "meisten", "Superlativ", "viel → am meisten."));
  return uniq(out);
}
const IMP: [string, string, string, string, string[], string][] = [
  ["kommen", "Komm", "Kommt", "Kommen", [], "bitte schnell"], ["machen", "Mach", "Macht", "Machen", ["Mache"], "bitte die Hausaufgaben"], ["gehen", "Geh", "Geht", "Gehen", ["Gehe"], "bitte nach Hause"],
  ["warten", "Warte", "Wartet", "Warten", [], "bitte hier"], ["lesen", "Lies", "Lest", "Lesen", [], "bitte den Text"], ["sprechen", "Sprich", "Sprecht", "Sprechen", [], "bitte langsam"],
  ["essen", "Iss", "Esst", "Essen", [], "bitte Gemüse"], ["nehmen", "Nimm", "Nehmt", "Nehmen", [], "bitte den Bus"], ["geben", "Gib", "Gebt", "Geben", [], "mir bitte das Buch"],
  ["helfen", "Hilf", "Helft", "Helfen", [], "mir bitte"], ["fahren", "Fahr", "Fahrt", "Fahren", [], "bitte vorsichtig"], ["schlafen", "Schlaf", "Schlaft", "Schlafen", [], "bitte gut"],
  ["schreiben", "Schreib", "Schreibt", "Schreiben", ["Schreibe"], "bitte einen Brief"], ["arbeiten", "Arbeite", "Arbeitet", "Arbeiten", [], "bitte ruhig"], ["sein", "Sei", "Seid", "Seien", [], "bitte pünktlich"],
  ["sehen", "Sieh", "Seht", "Sehen", [], "bitte hin"], ["treffen", "Triff", "Trefft", "Treffen", [], "bitte eine Entscheidung"],
];
function imperativ(seed: string): QuestionInput[] {
  const out: QuestionInput[] = [];
  for (const [inf, du, ihr, sie, alt, comp] of IMP) {
    const tail = comp.startsWith("mir") || comp.startsWith("bitte") ? comp : comp;
    out.push(typ(`___ ${tail}! (${inf}, du)`, du, "du-Imperativ", `${inf} → ${du}! (du-form without -st${alt.length ? "; the final -e is optional" : ""}).`, undefined, alt));
    out.push(typ(`___ ${tail}! (${inf}, ihr)`, ihr, "ihr-Imperativ", `${inf} → ${ihr}! (same as the ihr-form).`));
    out.push(typ(`___ Sie ${tail}! (${inf})`, sie, "Sie-Imperativ", `${inf} → ${sie} Sie! (infinitive + Sie).`));
  }
  return out;
}
const NDECL: [string, string, string][] = [["Student", "Studenten", "Studenten"], ["Kollege", "Kollegen", "Kollegen"], ["Junge", "Jungen", "Jungen"], ["Mensch", "Menschen", "Menschen"], ["Herr", "Herrn", "Herrn"], ["Nachbar", "Nachbarn", "Nachbarn"], ["Kunde", "Kunden", "Kunden"], ["Tourist", "Touristen", "Touristen"], ["Polizist", "Polizisten", "Polizisten"], ["Name", "Namen", "Namens"]];
function nDekl(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  for (const [nom, obl, gen] of NDECL) {
    out.push(typ(`Ich kenne den ___. (der ${nom})`, obl, "Akkusativ", `${nom} is an n-noun: Akkusativ → ${obl}.`, "akk"));
    out.push(typ(`Wir helfen dem ___. (der ${nom})`, obl, "Dativ", `${nom} is an n-noun: Dativ → ${obl}.`, "dat"));
    out.push(typ(`Das ist das Auto des ___. (der ${nom})`, gen, "Genitiv", `${nom} is an n-noun: Genitiv → ${gen}.`, "gen"));
    out.push(mcq(r, `Ich sehe den ___ im Park.`, obl, [obl, nom, nom + "s", nom + "e"], `${nom} is an n-noun: the Akkusativ ends in ${obl.replace(nom.replace(/e$/, ""), "")}.`, "akk"));
  }
  return uniq(out);
}
function genitiv(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const F: [string, string][] = [["Das ist das Auto ", "."], ["Das ist die Tasche ", "."], ["Wegen ", " bleiben wir zu Hause."], ["Trotz ", " gehen wir spazieren."], ["Wegen ", " ist er spät."]];
  for (let i = 0; i < 80; i++) {
    const n = pick(r, NOUNS);
    const [pre, post] = pick(r, F);
    const noun = n.g === "f" ? n.de : n.gen ?? n.de;
    const ans = DEF[n.g][3];
    out.push(mcq(r, `${pre}___ ${noun}${post}`, ans, ["des", "der", "dem", "den", "die"], `${pre.includes("Auto") ? "Possession takes" : pre.trim().split(" ")[0] + " takes"} the Genitiv. ${n.de} is ${GENDER_WORD[n.g]} → ${ans}.`, "gen"));
  }
  for (let i = 0; i < 6; i++) {
    const n = pick(r, NOUNS);
    out.push(mcq(r, `Das sind die Spiele ___ ${n.pl}.`, "der", ["des", "der", "dem", "den", "die"], "Plural Genitiv: der.", "gen"));
  }
  return uniq(out);
}
const RP: Record<string, string[]> = { m: ["der", "den", "dem", "dessen"], f: ["die", "die", "der", "deren"], n: ["das", "das", "dem", "dessen"], p: ["die", "die", "denen", "deren"] };
function relativ(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const PF: { c: Case; build: (n: Noun) => string; why: string; cats: Cat[] }[] = [
    { c: "nom", cats: ["person"], build: () => ", ___ hier wohnt.", why: "subject of wohnt → Nominativ" },
    { c: "nom", cats: ["thing", "vehicle"], build: () => ", ___ dort steht.", why: "subject of steht → Nominativ" },
    { c: "akk", cats: ["person"], build: () => ", ___ ich gut kenne.", why: "object of kenne → Akkusativ" },
    { c: "akk", cats: ["thing", "vehicle"], build: () => ", ___ ich gestern gekauft habe.", why: "object of gekauft → Akkusativ" },
    { c: "dat", cats: ["person"], build: () => ", ___ ich oft helfe.", why: "helfen → Dativ" },
    { c: "dat", cats: ["person"], build: () => ", mit ___ ich arbeite.", why: "mit → Dativ" },
    { c: "gen", cats: ["person", "thing"], build: () => ", ___ Auto kaputt ist.", why: "'whose' → Genitiv" },
  ];
  for (let i = 0; i < 70; i++) {
    const f = pick(r, PF);
    const n = pick(r, nounsOf(...f.cats));
    const plural = r() < 0.2 && f.c !== "nom";
    const key = plural ? "p" : n.g;
    const ans = RP[key][CI[f.c]];
    const head = plural ? `Das sind die ${n.pl}` : `Das ist ${DEF[n.g][0]} ${n.de}`;
    out.push(mcq(r, `${head}${f.build(n)}`, ans, ["der", "die", "das", "den", "dem", "dessen", "deren", "denen"], `${plural ? "Plural" : GENDER_WORD[n.g]} noun, ${f.why}: ${ans}.`, f.c));
  }
  return uniq(out);
}
function fragewoerter(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const W: [string, string, Case][] = [["wer", "Nominativ", "nom"], ["wen", "Akkusativ", "akk"], ["wem", "Dativ", "dat"], ["wessen", "Genitiv", "gen"]];
  const S: [string, number][] = [["___ kommt morgen?", 0], ["___ wohnt hier?", 0], ["___ hat angerufen?", 0], ["___ siehst du?", 1], ["___ kennst du?", 1], ["___ besuchst du?", 1], ["___ liebst du?", 1], ["___ hilfst du?", 2], ["___ dankst du?", 2], ["___ gehört das Buch?", 2], ["___ gefällt das Auto?", 2], ["___ antwortest du?", 2], ["___ Auto ist das?", 3], ["___ Tasche liegt hier?", 3], ["___ Handy ist das?", 3]];
  for (const [s, k] of S) out.push(mcq(r, s, W[k][0], ["wer", "wen", "wem", "wessen"], `${W[k][1]}: ${W[k][0]}.`, W[k][2]));
  out.push(...drill(seed + "w", 20, FRAMES.filter((f) => f.c !== "nom").map((f) => ({ ...f, post: f.post })), () => ({ get: (g, c) => form(WELCH, g, c), label: "welcher" }), "welcher"));
  return uniq(out);
}
function ortsPrep(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const CITY = ["Berlin", "München", "Hamburg", "Köln", "Dhaka", "Wien", "Paris", "London", "Rom", "Deutschland", "Polen", "Indien", "Bangladesch", "Österreich", "Frankreich", "Spanien", "Italien"];
  const PEOPLE = ["meiner Freundin", "meinem Bruder", "dem Arzt", "der Lehrerin", "meinen Eltern", "Anna", "meiner Mutter"];
  for (const c of CITY) {
    out.push(mcq(r, `Ich fahre ___ ${c}.`, "nach", ["nach", "in", "zu", "bei"], "City or country without article, wohin? → nach."));
    out.push(mcq(r, `Ich wohne ___ ${c}.`, "in", ["nach", "in", "zu", "aus"], "City or country without article, wo? → in."));
    out.push(mcq(r, `Ich komme ___ ${c}.`, "aus", ["aus", "von", "nach", "in"], "City or country without article, woher? → aus."));
  }
  for (const p of PEOPLE) {
    out.push(mcq(r, `Ich gehe ___ ${p}.`, "zu", ["zu", "nach", "in", "bei"], "A person as destination (wohin?) → zu."));
    out.push(mcq(r, `Ich wohne ___ ${p}.`, "bei", ["zu", "bei", "von", "in"], "At a person's place (wo?) → bei."));
    out.push(mcq(r, `Ich komme gerade ___ ${p}.`, "von", ["von", "aus", "zu", "bei"], "Coming from a person (woher?) → von."));
  }
  const CA: [string, string, string, string][] = [["die Schweiz", "der Schweiz", "die Schweiz", "der Schweiz"], ["die Türkei", "der Türkei", "die Türkei", "der Türkei"], ["die USA", "den USA", "die USA", "den USA"], ["der Iran", "dem Iran", "den Iran", "dem Iran"]];
  for (const [nom, wo, wohin, woher] of CA) {
    const name = nom.replace(/^(die|der) /, "");
    out.push(mcq(r, `Ich fahre in ___ ${name}.`, wohin.split(" ")[0], ["die", "den", "der", "dem"], `${nom}: wohin? in + Akkusativ → in ${wohin}.`, "akk"));
    out.push(mcq(r, `Ich wohne in ___ ${name}.`, wo.split(" ")[0], ["die", "den", "der", "dem"], `${nom}: wo? in + Dativ → in ${wo}.`, "dat"));
    out.push(mcq(r, `Ich komme aus ___ ${name}.`, woher.split(" ")[0], ["die", "den", "der", "dem"], `${nom}: woher? aus + Dativ → aus ${woher}.`, "dat"));
  }
  return uniq(out);
}
function verbLast(seed: string, conjs: [string, string][], count: number): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const S: [string, number][] = [["er", 2], ["sie", 2], ["wir", 3], ["ihr", 4], ["du", 1], ["ich", 0], ["die Kinder", 5]];
  for (let i = 0; i < count * 2 && out.length < count; i++) {
    const [intro, conj] = pick(r, conjs);
    const [s, idx] = pick(r, S);
    const v = pick(r, VERBS);
    out.push(typ(`${intro} ${conj} ${s} ${v.comp} ___. (${v.inf})`, v.pres[idx], `${v.inf}, ${s}`, `After ${conj} the conjugated verb goes to the end: ${v.pres[idx]}.`));
  }
  return uniq(out);
}
const VL_CONJ: [string, string][] = [["Ich weiß,", "dass"], ["Ich glaube,", "dass"], ["Ich bleibe hier,", "weil"], ["Ich bleibe hier,", "obwohl"], ["Ich rufe an,", "wenn"], ["Ich frage mich,", "ob"], ["Sie sagt,", "dass"]];
const VL_TEMP: [string, string][] = [["Ich warte,", "bis"], ["Ich putze mir die Zähne,", "bevor"], ["Ich höre Musik,", "während"], ["Ich rufe an,", "wenn"]];
const VL_COND: [string, string][] = [["Ich komme,", "wenn"], ["Ruf mich an,", "falls"], ["Wir bleiben hier,", "wenn"]];
const VL_IND: [string, string][] = [["Ich weiß nicht,", "ob"], ["Ich frage mich,", "warum"], ["Kannst du mir sagen,", "wann"], ["Ich möchte wissen,", "wie oft"], ["Wissen Sie,", "ob"]];

function satzstellung(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const TM = ["Heute", "Morgen", "Jetzt", "Am Montag", "Am Abend", "Im Sommer", "Oft"];
  for (let i = 0; i < 28; i++) {
    const v = pick(r, VERBS);
    const [s, idx] = pick(r, [["er", 2], ["wir", 3], ["ich", 0], ["sie", 5], ["du", 1]] as [string, number][]);
    const t = pick(r, TM);
    const a = `${t} ${v.pres[idx]} ${s} ${v.comp}.`;
    const bad1 = `${t} ${s} ${v.pres[idx]} ${v.comp}.`;
    const bad2 = `${t} ${s} ${v.comp} ${v.pres[idx]}.`;
    out.push(mcq(r, "Which sentence is correct?", a, [a, bad1, bad2], "The verb stays in position 2; the subject moves behind it."));
    const [intro, j] = pick(r, [["Ich glaube,", "dass"], ["Ich bleibe hier,", "weil"], ["Ich frage mich,", "ob"]] as [string, string][]);
    const c = `${intro} ${j} ${s} ${v.comp} ${v.pres[idx]}.`;
    const c1 = `${intro} ${j} ${s} ${v.pres[idx]} ${v.comp}.`;
    const c2 = `${intro} ${j} ${v.pres[idx]} ${s} ${v.comp}.`;
    if (i % 2) out.push(mcq(r, "Which sentence is correct?", c, [c, c1, c2], `After ${j} the verb goes to the end of the clause.`));
  }
  return uniq(out);
}
function mittelfeld(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const DAT_PR: Record<Gender, string> = { m: "ihm", f: "ihr", n: "ihm" };
  const AKK_PR: Record<Gender, string> = { m: "ihn", f: "sie", n: "es" };
  const V = ["gebe", "zeige", "schicke", "bringe", "schenke"];
  const recv = nounsOf("person");
  const thing = nounsOf("thing");
  for (let i = 0; i < 30; i++) {
    const v = pick(r, V);
    const rn = pick(r, recv);
    const tn = pick(r, thing);
    const rd = `${DEF[rn.g][2]} ${rn.de}`;
    const ap = AKK_PR[tn.g];
    const dp = DAT_PR[rn.g];
    const a = `Ich ${v} ${ap} ${rd}.`;
    out.push(mcq(r, "Which sentence is correct?", a, [a, `Ich ${v} ${rd} ${ap}.`], "A pronoun object comes before a noun object."));
    const b = `Ich ${v} ${ap} ${dp}.`;
    out.push(mcq(r, "Which sentence is correct?", b, [b, `Ich ${v} ${dp} ${ap}.`], "Two pronouns: Akkusativ first, then Dativ."));
  }
  const T = ["morgen", "heute", "jetzt", "nächste Woche"], M = ["mit dem Zug", "mit dem Bus", "mit dem Fahrrad", "allein"], K = ["wegen der Arbeit", "wegen des Kurses", "wegen des Wetters"], L = ["nach Berlin", "in die Stadt", "nach Hause", "zur Universität"];
  for (let i = 0; i < 16; i++) {
    const [t, m, k, l] = [pick(r, T), pick(r, M), pick(r, K), pick(r, L)];
    const a = `Ich fahre ${t} ${k} ${m} ${l}.`;
    out.push(mcq(r, "Which is the neutral order (Te-Ka-Mo-Lo)?", a, [a, `Ich fahre ${l} ${m} ${k} ${t}.`, `Ich fahre ${m} ${t} ${l} ${k}.`], "Te-Ka-Mo-Lo: time, reason, manner, place."));
  }
  return uniq(out);
}
function ordinalsClock(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const ST = ["erst", "zweit", "dritt", "viert", "fünft", "sechst", "siebt", "acht", "neunt", "zehnt", "elft", "zwölft", "dreizehnt", "vierzehnt", "fünfzehnt", "sechzehnt", "siebzehnt", "achtzehnt", "neunzehnt", "zwanzigst", "einundzwanzigst", "zweiundzwanzigst", "dreiundzwanzigst", "vierundzwanzigst", "fünfundzwanzigst", "sechsundzwanzigst", "siebenundzwanzigst", "achtundzwanzigst", "neunundzwanzigst", "dreißigst", "einunddreißigst"];
  for (let n = 1; n <= 31; n++) {
    const m = pick(r, MONTHS);
    out.push(typ(`Heute ist der ___ ${m}. (${n}.)`, ST[n - 1] + "e", "ordinal + e", `${n}. → ${ST[n - 1]}e (nominative after der).`, "nom"));
    if (n % 2) out.push(typ(`Mein Geburtstag ist am ___ ${pick(r, MONTHS)}. (${n}.)`, ST[n - 1] + "en", "ordinal + en", `am + Dativ: ${n}. → ${ST[n - 1]}en.`, "dat"));
  }
  const HW = ["zwölf", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf"];
  const hw = (h: number) => HW[((h % 12) + 12) % 12];
  const MINS: [number, (h: number) => string][] = [
    [0, (h) => `${h % 12 === 1 ? "ein" : hw(h)} Uhr`], [5, (h) => `fünf nach ${hw(h)}`], [10, (h) => `zehn nach ${hw(h)}`], [15, (h) => `Viertel nach ${hw(h)}`],
    [30, (h) => `halb ${hw(h + 1)}`], [45, (h) => `Viertel vor ${hw(h + 1)}`], [50, (h) => `zehn vor ${hw(h + 1)}`], [55, (h) => `fünf vor ${hw(h + 1)}`],
  ];
  for (let i = 0; i < 40; i++) {
    const h = 1 + Math.floor(r() * 12);
    const [m, f] = pick(r, MINS);
    const ans = f(h);
    const pool = MINS.map(([, g]) => g(h)).concat(MINS.map(([, g]) => g(h + 1))).concat(MINS.map(([, g]) => g(h + 5)));
    const time = `${h}:${String(m).padStart(2, "0")}`;
    out.push(mcq(r, `Wie spät ist es? ${time}`, ans, pool, `${time} in everyday German: ${ans}.`));
  }
  return uniq(out);
}
function esGibt(seed: string): QuestionInput[] {
  return drill(seed, 24, GIBT_FRAMES, () => ({ get: (g, c) => form(IND, g, c) }), "ein");
}

export const GEN: Record<string, (seed: string) => QuestionInput[]> = {
  artikel: (s) => [...drill(s + "d", 30, FRAMES.filter((f) => f.c !== "dat"), tblVariant(DEF), "der"), ...drill(s + "i", 20, FRAMES.filter((f) => f.c !== "dat"), tblVariant(IND), "ein")],
  "sein-haben": seinHaben,
  praesens,
  negation: (s) => drill(s, 30, NEG_FRAMES, tblVariant(KEIN), "kein"),
  possessivartikel: (s) => drill(s, 40, FRAMES, possVariant(), "mein"),
  "aussagesatz-frage": (s) => {
    const r = rng(s);
    const out: QuestionInput[] = [];
    for (const v of take(r, VERBS, 14)) {
      const idx = pick(r, [1, 2, 3, 4]);
      out.push(mcq(r, `Wann ___ ${["ich", "du", "er", "wir", "ihr", "sie"][idx]} ${v.comp}? (${v.inf})`, v.pres[idx], [v.pres[idx], v.pres[(idx + 1) % 6], v.pres[(idx + 2) % 6], v.pres[(idx + 3) % 6]], `W-question: question word, then the verb in the correct form: ${v.pres[idx]}.`));
      out.push(typ(`___ ${["ich", "du", "er", "wir", "ihr", "sie"][idx]} ${v.comp}? (${v.inf})`, cap(v.pres[idx]), "yes/no question: the verb comes first", `Yes/no question: verb in position 1: ${cap(v.pres[idx])} ${["ich", "du", "er", "wir", "ihr", "sie"][idx]} …?`, undefined, [v.pres[idx]]));
    }
    return out;
  },
  imperativ,
  plural,
  "zahlen-datum-uhrzeit": ordinalsClock,
  "es-gibt": esGibt,
  kasus: (s) => drill(s, 50, FRAMES, tblVariant(DEF), "der"),
  wechselpraepositionen: (s) => drill(s, 50, WFRAMES, tblVariant(DEF), "der"),
  satzstellung,
  perfekt,
  modalverben: modalConj,
  personalpronomen: pronomen,
  "trennbare-verben": trennbare,
  komparativ,
  ortspraepositionen: ortsPrep,
  futur,
  fragewoerter,
  "dieser-jeder": (s) => drill(s, 50, FRAMES, tblVariant(DIES), "dieser"),
  "nebensaetze-a2": (s) => verbLast(s, VL_CONJ, 40),
  adjektivendungen: adjektive,
  "konjunktiv-2": konj2,
  relativsaetze: relativ,
  passiv: (s) => {
    const r = rng(s);
    const out: QuestionInput[] = [];
    const PAIRS: [string, boolean, string][] = [["Das Auto", false, "repariert"], ["Die Autos", true, "repariert"], ["Das Haus", false, "gebaut"], ["Die Häuser", true, "gebaut"], ["Der Brief", false, "geschrieben"], ["Die Briefe", true, "geschrieben"], ["Das Fenster", false, "geöffnet"], ["Die Fenster", true, "geöffnet"], ["Das Buch", false, "gekauft"], ["Die Bücher", true, "gekauft"], ["Das Essen", false, "gekocht"], ["Die Kinder", true, "abgeholt"]];
    for (const [sb, pl, pp] of PAIRS) {
      out.push(mcq(r, `${sb} ___ ${pp}.`, pl ? "werden" : "wird", ["wird", "werden", "wurde", "ist", "sind"], `Präsens Passiv, ${pl ? "plural" : "singular"} subject: ${pl ? "werden" : "wird"} + Partizip II.`));
      out.push(mcq(r, `${sb} ___ gestern ${pp}.`, pl ? "wurden" : "wurde", ["wird", "werden", "wurde", "wurden", "ist"], `Präteritum Passiv, ${pl ? "plural" : "singular"} subject: ${pl ? "wurden" : "wurde"} + Partizip II.`));
      out.push(typ(`${sb} ${pl ? "sind" : "ist"} schon ${pp} ___.`, "worden", "Perfekt Passiv", "Perfekt Passiv: sein + Partizip II + worden."));
    }
    return uniq(out);
  },
  praeteritum,
  "reflexive-verben": reflexiv,
  konnektoren: (s) => verbLast(s, VL_CONJ, 14),
  "indirekte-fragen": (s) => verbLast(s, VL_IND, 30),
  plusquamperfekt: plusquam,
  temporalsaetze: (s) => verbLast(s, VL_TEMP, 20),
  konditionalsaetze: (s) => verbLast(s, VL_COND, 20),
  "modalverben-vergangenheit": modalPast,
  "n-deklination": nDekl,
  genitiv,
  mittelfeld,
  "konjunktiv-2-vergangenheit": (s) => {
    const r = rng(s);
    const out: QuestionInput[] = [];
    for (const v of VERBS) {
      const aux = v.aux === "haben" ? "hätte" : "wäre";
      out.push(mcq(r, `Wenn ich gestern ${v.comp} ${v.pp} ___, wäre alles anders gewesen.`, aux, ["hätte", "wäre", "würde", "hat"], `${v.inf} takes ${v.aux}, so the unreal past is ${aux} + Partizip II.`, undefined, v.inf));
    }
    return out;
  },
};
