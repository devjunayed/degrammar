import type { Block } from "../types";

// One-line summary shown at the top of each existing lesson.
export const SHORT: Record<string, string> = {
  artikel: "Every noun has a gender; only the masculine changes in the Akkusativ (der → den).",
  "sein-haben": "sein = to be (identity, age, origin). haben = to have (objects, hunger, time).",
  praesens: "Stem + ending. The verb is in position 2, or in position 1 for yes/no questions.",
  negation: "kein negates a noun without article. nicht negates everything else.",
  kasus: "Nominativ = subject, Akkusativ = direct object, Dativ = receiver. Some prepositions and verbs decide the case for you.",
  wechselpraepositionen: "Wohin? (movement) = Akkusativ. Wo? (position) = Dativ.",
  satzstellung: "Main clause: verb second. Subordinate clause: verb last. In the middle: time, reason, manner, place.",
  perfekt: "haben or sein in position 2, Partizip II at the very end.",
  modalverben: "The modal verb is conjugated in position 2. The main verb stays an infinitive at the end.",
  personalpronomen: "Pronouns change like articles: er → ihn (Akk) → ihm (Dat).",
  "trennbare-verben": "The prefix jumps to the end of the main clause.",
  komparativ: "-er for the comparative, am -sten for the superlative. als for difference, wie for equality.",
  adjektivendungen: "Only -e or -en after der- and ein-words, except where ein shows nothing: then -er or -es.",
  "konjunktiv-2": "wäre, hätte, würde + infinitive: unreal conditions, wishes and polite requests.",
  relativsaetze: "Gender and number come from the noun, the case from the role in the clause, and the verb goes last.",
  passiv: "werden + Partizip II: what happens matters more than who does it.",
  praeteritum: "The written past tense. sein, haben and modal verbs also use it in speech.",
  "reflexive-verben": "The reflexive pronoun matches the subject: ich freue mich, er freut sich.",
  konnektoren: "und/aber/denn: no change. deshalb/trotzdem: verb right after. weil/dass/obwohl: verb last.",
  "infinitiv-zu": "um … zu = purpose with the same subject. zu stands right before the infinitive.",
  genitiv: "des/der marks possession and follows wegen, trotz, während.",
  "konjunktiv-1": "Reported speech: er sei, er habe, er komme.",
  "zweiteilige-konnektoren": "Pairs like entweder … oder and je … desto link two parts of a sentence.",
  "partizip-adjektiv": "Partizip I = ongoing (schlafend). Partizip II = completed (gekocht). Both take adjective endings.",
};

// Extra visual blocks added to the end of existing lessons.
export const AFTER: Record<string, Block[]> = {
  artikel: [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "Ich sehe {akk:den} Mann.", bad: "Ich sehe der Mann.", why: "Direct object, masculine: der → den." },
        { good: "{key:Das} Mädchen spielt.", bad: "Die Mädchen spielt.", why: "-chen nouns are always neuter." },
      ],
    },
  ],
  "sein-haben": [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "Ich {key:bin} 26 Jahre alt.", bad: "Ich habe 26 Jahre.", why: "Age uses sein." },
        { good: "Ich {key:habe} Hunger.", bad: "Ich bin Hunger.", why: "Hunger and Durst use haben." },
      ],
    },
  ],
  praesens: [
    {
      type: "slots",
      title: "Verb position",
      rows: [
        { label: "Statement", cells: [{ t: "Ich", role: "nom", tag: "Position 1" }, { t: "wohne", role: "verb", tag: "Position 2" }, { t: "in Berlin", role: "place" }] },
        { label: "W-question", cells: [{ t: "Wo", role: "conj", tag: "Question word" }, { t: "wohnst", role: "verb", tag: "Position 2" }, { t: "du?", role: "nom" }] },
        { label: "Yes/no question", cells: [{ t: "Wohnst", role: "verb", tag: "Position 1" }, { t: "du", role: "nom" }, { t: "in Berlin?", role: "place" }] },
      ],
    },
  ],
  negation: [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "Ich habe {key:kein} Auto.", bad: "Ich habe nicht Auto.", why: "A noun with no article is negated with kein." },
        { good: "Ich komme {key:nicht}.", bad: "Ich komme kein.", why: "Verbs are negated with nicht." },
        { good: "Das ist {key:nicht} mein Buch.", bad: "Das ist kein mein Buch.", why: "With mein/dein use nicht." },
      ],
    },
  ],
  kasus: [
    {
      type: "slots",
      title: "The case shows who does what",
      rows: [
        { label: "Normal order", cells: [{ t: "Der Hund", role: "nom" }, { t: "beißt", role: "verb" }, { t: "den Mann", role: "akk" }] },
        { label: "Object first: the meaning does not change", cells: [{ t: "Den Mann", role: "akk" }, { t: "beißt", role: "verb" }, { t: "der Hund", role: "nom" }] },
        { label: "Three parts", cells: [{ t: "Der Mann", role: "nom", tag: "Nominativ (who?)" }, { t: "gibt", role: "verb" }, { t: "dem Kind", role: "dat", tag: "Dativ (to whom?)" }, { t: "einen Apfel", role: "akk", tag: "Akkusativ (what?)" }] },
      ],
      note: "In both of the first two rows the dog is the biter, because der Hund is Nominativ.",
    },
  ],
  wechselpraepositionen: [
    {
      type: "slots",
      title: "Same preposition, different case",
      rows: [
        { label: "Movement", cells: [{ t: "Ich", role: "nom" }, { t: "lege", role: "verb" }, { t: "das Buch", role: "end" }, { t: "auf den Tisch", role: "akk", tag: "wohin? Akkusativ" }] },
        { label: "Position", cells: [{ t: "Das Buch", role: "nom" }, { t: "liegt", role: "verb" }, { t: "auf dem Tisch", role: "dat", tag: "wo? Dativ" }] },
      ],
    },
  ],
  satzstellung: [
    {
      type: "slots",
      title: "Sentence diagram",
      rows: [
        { label: "Main clause with time, reason, manner, place", cells: [{ t: "Ich", role: "nom", tag: "Position 1" }, { t: "fahre", role: "verb", tag: "Position 2" }, { t: "morgen", role: "time" }, { t: "wegen der Arbeit", role: "cause" }, { t: "mit dem Zug", role: "manner" }, { t: "nach Berlin", role: "place" }] },
        { label: "Time first: the subject moves behind the verb", cells: [{ t: "Morgen", role: "time", tag: "Position 1" }, { t: "fahre", role: "verb", tag: "Position 2" }, { t: "ich", role: "nom" }, { t: "mit dem Zug", role: "manner" }, { t: "nach Berlin", role: "place" }] },
        { label: "Subordinate clause", cells: [{ t: "Ich weiß,", role: "end" }, { t: "dass", role: "conj" }, { t: "er", role: "nom" }, { t: "morgen", role: "time" }, { t: "kommt", role: "verb", tag: "Verb last" }] },
      ],
    },
  ],
  perfekt: [
    {
      type: "slots",
      title: "The verb bracket (Satzklammer)",
      rows: [
        { label: "haben + Partizip II", cells: [{ t: "Ich", role: "nom" }, { t: "habe", role: "verb", tag: "Position 2" }, { t: "gestern", role: "time" }, { t: "einen Film", role: "akk" }, { t: "gesehen", role: "verb", tag: "Partizip II, last" }] },
        { label: "sein + Partizip II", cells: [{ t: "Er", role: "nom" }, { t: "ist", role: "verb", tag: "Position 2" }, { t: "nach Berlin", role: "place" }, { t: "gefahren", role: "verb", tag: "Partizip II, last" }] },
      ],
    },
  ],
  modalverben: [
    {
      type: "slots",
      title: "Modal verb bracket",
      rows: [
        { cells: [{ t: "Ich", role: "nom" }, { t: "kann", role: "verb", tag: "Modal verb" }, { t: "gut", role: "manner" }, { t: "Deutsch", role: "akk" }, { t: "sprechen", role: "verb", tag: "Infinitive, last" }] },
        { cells: [{ t: "Du", role: "nom" }, { t: "musst", role: "verb", tag: "Modal verb" }, { t: "heute", role: "time" }, { t: "arbeiten", role: "verb", tag: "Infinitive, last" }] },
      ],
    },
  ],
  personalpronomen: [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "Ich gebe {akk:es} {dat:ihm}.", bad: "Ich gebe ihm es.", why: "Two pronouns: Akkusativ first, then Dativ." },
        { good: "Ich helfe {dat:ihr}.", bad: "Ich helfe sie.", why: "helfen takes the Dativ." },
      ],
    },
  ],
  "trennbare-verben": [
    {
      type: "slots",
      title: "Where the prefix goes",
      rows: [
        { label: "Main clause", cells: [{ t: "Ich", role: "nom" }, { t: "stehe", role: "verb", tag: "Verb" }, { t: "um 7 Uhr", role: "time" }, { t: "auf", role: "verb", tag: "Prefix, last" }] },
        { label: "With a modal verb: together again", cells: [{ t: "Ich", role: "nom" }, { t: "muss", role: "verb", tag: "Modal verb" }, { t: "früh", role: "time" }, { t: "aufstehen", role: "verb", tag: "Infinitive, last" }] },
      ],
    },
  ],
  komparativ: [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "Er ist größer {key:als} ich.", bad: "Er ist größer wie ich.", why: "Unequal comparison: als." },
        { good: "Sie ist so alt {key:wie} ich.", bad: "Sie ist so alt als ich.", why: "Equal comparison: so … wie." },
      ],
    },
  ],
  adjektivendungen: [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "ein neu{key:er} Mann", bad: "ein neue Mann", why: "ein gives no ending for masculine Nominativ, so the adjective takes -er." },
        { good: "mit dem neu{key:en} Auto", bad: "mit dem neue Auto", why: "Dativ singular: -en." },
      ],
    },
  ],
  "konjunktiv-2": [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "Wenn ich Zeit {verb:hätte}, {verb:würde} ich lesen.", bad: "Wenn ich Zeit würde haben, ich würde lesen.", why: "Use hätte in the wenn-clause and würde + infinitive in the result." },
      ],
    },
  ],
  relativsaetze: [
    {
      type: "slots",
      title: "Anatomy of a relative clause",
      rows: [
        { cells: [{ t: "Das ist der Mann,", role: "end", tag: "Main clause" }, { t: "der", role: "nom", tag: "Pronoun: masc., Nom" }, { t: "neben mir", role: "place" }, { t: "wohnt", role: "verb", tag: "Verb last" }] },
        { cells: [{ t: "Das ist die Frau,", role: "end", tag: "Main clause" }, { t: "die", role: "akk", tag: "Pronoun: fem., Akk" }, { t: "ich", role: "nom" }, { t: "gestern", role: "time" }, { t: "gesehen habe", role: "verb", tag: "Verb last" }] },
      ],
    },
  ],
  passiv: [
    {
      type: "slots",
      title: "From active to passive",
      rows: [
        { label: "Active", cells: [{ t: "Der Mechaniker", role: "nom", tag: "Doer" }, { t: "repariert", role: "verb" }, { t: "das Auto", role: "akk", tag: "Object" }] },
        { label: "Passive: the object becomes the subject", cells: [{ t: "Das Auto", role: "nom", tag: "Subject" }, { t: "wird", role: "verb", tag: "werden" }, { t: "vom Mechaniker", role: "dat", tag: "Doer (optional)" }, { t: "repariert", role: "verb", tag: "Partizip II" }] },
      ],
    },
  ],
  praeteritum: [
    {
      type: "timeline",
      title: "Where the tenses sit on the timeline",
      points: [
        { when: "past", tense: "Plusquamperfekt", ex: "Ich {verb:hatte} gegessen." },
        { when: "past", tense: "Präteritum", ex: "Ich {verb:ging} nach Hause." },
        { when: "past", tense: "Perfekt", ex: "Ich {verb:bin} nach Hause {verb:gegangen}." },
        { when: "now", tense: "Präsens", ex: "Ich {verb:gehe} nach Hause." },
        { when: "future", tense: "Futur I", ex: "Ich {verb:werde} nach Hause {verb:gehen}." },
      ],
    },
  ],
  "reflexive-verben": [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "Ich freue {key:mich} auf den Urlaub.", bad: "Ich freue mir auf den Urlaub.", why: "Without another Akkusativ object the pronoun is Akkusativ." },
        { good: "Ich wasche {dat:mir} die Hände.", bad: "Ich wasche mich die Hände.", why: "With another Akkusativ object (die Hände) the pronoun is Dativ." },
      ],
    },
  ],
  konnektoren: [
    {
      type: "slots",
      title: "Where does the verb go?",
      rows: [
        { label: "denn: no change", cells: [{ t: "denn", role: "conj" }, { t: "ich", role: "nom" }, { t: "bin", role: "verb", tag: "Position 3" }, { t: "krank", role: "end" }] },
        { label: "deshalb: verb right after", cells: [{ t: "deshalb", role: "conj" }, { t: "bleibe", role: "verb", tag: "Position 2" }, { t: "ich", role: "nom" }, { t: "zu Hause", role: "place" }] },
        { label: "weil: verb last", cells: [{ t: "weil", role: "conj" }, { t: "ich", role: "nom" }, { t: "krank", role: "end" }, { t: "bin", role: "verb", tag: "Verb last" }] },
      ],
    },
  ],
  "infinitiv-zu": [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "Ich kann heute kommen.", bad: "Ich kann heute zu kommen.", why: "No zu after modal verbs." },
        { good: "Er hat vergessen, die Tür {key:zu} schließen.", bad: "Er hat vergessen, die Tür schließen.", why: "vergessen takes zu + infinitive." },
      ],
    },
  ],
  genitiv: [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "wegen {gen:des Regens}", bad: "wegen dem Regen", why: "Spoken German allows the Dativ, but exams and writing expect the Genitiv." },
        { good: "das Buch {gen:des Kindes}", bad: "das Buch des Kind", why: "Masculine and neuter nouns take -s or -es." },
      ],
    },
  ],
  "zweiteilige-konnektoren": [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [{ good: "Ich habe {key:weder} Zeit {key:noch} Geld.", bad: "Ich habe weder keine Zeit noch Geld.", why: "weder … noch is already negative." }],
    },
  ],
};

// Plain sentence → sentence with colour markup. Applied to example sentences and table cells.
export const MARKUP: Record<string, string> = {
  "Der Mann trinkt Kaffee.": "{nom:Der Mann} {verb:trinkt} Kaffee.",
  "Ich sehe den Mann.": "Ich {verb:sehe} {akk:den Mann}.",
  "Ich habe eine Schwester.": "Ich {verb:habe} {akk:eine Schwester}.",
  "Das Mädchen spielt im Park.": "{nom:Das Mädchen} {verb:spielt} im Park.",
  "Ich bin Softwareentwickler.": "Ich {verb:bin} Softwareentwickler.",
  "Wir haben Hunger.": "Wir {verb:haben} Hunger.",
  "Er ist 26 Jahre alt.": "Er {verb:ist} 26 Jahre alt.",
  "Sie hat einen Bruder.": "Sie {verb:hat} {akk:einen Bruder}.",
  "Ich habe keinen Hund.": "Ich habe {akk:keinen Hund}.",
  "Das ist kein Auto, das ist ein Motorrad.": "Das ist {key:kein} Auto, das ist ein Motorrad.",
  "Ich arbeite heute nicht.": "Ich arbeite heute {key:nicht}.",
  "Ich gebe dem Kind einen Apfel.": "Ich gebe {dat:dem Kind} {akk:einen Apfel}.",
  "Sie hilft ihrer Freundin.": "Sie hilft {dat:ihrer Freundin}.",
  "Wir fahren mit dem Bus.": "Wir fahren {prep:mit} {dat:dem Bus}.",
  "Das ist ein Geschenk für meine Mutter.": "Das ist ein Geschenk {prep:für} {akk:meine Mutter}.",
  "Ich fahre morgen wegen der Arbeit mit dem Zug nach Berlin.": "Ich {verb:fahre} {time:morgen} {cause:wegen der Arbeit} {manner:mit dem Zug} {place:nach Berlin}.",
  "Weil ich müde bin, gehe ich ins Bett.": "{conj:Weil} ich müde {verb:bin}, {verb:gehe} ich ins Bett.",
  "Ich kann gut Deutsch sprechen.": "Ich {verb:kann} gut Deutsch {verb:sprechen}.",
  "Du musst nicht kommen.": "Du {verb:musst} {key:nicht} kommen.",
  "Du darfst nicht kommen.": "Du {verb:darfst} {key:nicht} kommen.",
  "Ich sehe ihn jeden Tag.": "Ich sehe {akk:ihn} jeden Tag.",
  "Ich helfe ihr.": "Ich helfe {dat:ihr}.",
  "Das Buch gefällt mir.": "Das Buch gefällt {dat:mir}.",
  "Ich gebe es ihm.": "Ich gebe {akk:es} {dat:ihm}.",
  "Mein Bruder ist größer als ich.": "Mein Bruder ist {key:größer} {prep:als} ich.",
  "Sie ist so alt wie ich.": "Sie ist {key:so alt} {prep:wie} ich.",
  "Ich trinke lieber Tee als Kaffee.": "Ich trinke {key:lieber} Tee {prep:als} Kaffee.",
  "Das ist am teuersten.": "Das ist {key:am teuersten}.",
  "Das ist der Mann, der neben mir wohnt.": "Das ist der Mann, {nom:der} neben mir {verb:wohnt}.",
  "Das ist die Frau, die ich gestern gesehen habe.": "Das ist die Frau, {akk:die} ich gestern gesehen {verb:habe}.",
  "Das ist der Mann, mit dem ich arbeite.": "Das ist der Mann, {prep:mit} {dat:dem} ich {verb:arbeite}.",
  "Das ist die Kollegin, deren Auto kaputt ist.": "Das ist die Kollegin, {gen:deren} Auto kaputt {verb:ist}.",
  "Ich bleibe zu Hause, denn ich bin krank.": "Ich bleibe zu Hause, {conj:denn} ich bin krank.",
  "Ich bin krank, deshalb bleibe ich zu Hause.": "Ich bin krank, {conj:deshalb} {verb:bleibe} ich zu Hause.",
  "Ich bleibe zu Hause, weil ich krank bin.": "Ich bleibe zu Hause, {conj:weil} ich krank {verb:bin}.",
  "Ich lerne Deutsch, um zu studieren.": "Ich lerne Deutsch, {conj:um} {key:zu} studieren.",
  "Er geht, ohne sich zu verabschieden.": "Er geht, {conj:ohne} sich {key:zu} verabschieden.",
  "Wenn ich mehr Zeit hätte, würde ich mehr lesen.": "Wenn ich mehr Zeit {verb:hätte}, {verb:würde} ich mehr {verb:lesen}.",
  "Er sagt, er sei müde.": "Er sagt, er {verb:sei} müde.",
};

// Visuals for the topics that only had tables so far.
Object.assign(AFTER, {
  possessivartikel: [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "Er liebt {akk:seine} Frau.", bad: "Er liebt sein Frau.", why: "The owner (er) gives sein-; the noun (Frau, feminine Akkusativ) adds -e." },
        { good: "Sie hilft {dat:ihrer} Mutter.", bad: "Sie hilft ihre Mutter.", why: "helfen takes the Dativ; feminine Dativ: -er." },
      ],
    },
  ],
  plural: [
    {
      type: "flow",
      title: "Which plural ending?",
      steps: [
        { ask: "Feminine noun on -e, -ung, -heit, -keit, -schaft?", yes: "-n / -en (die Lampen, die Wohnungen)" },
        { ask: "Foreign word (Auto, Hotel, Handy)?", yes: "-s (die Autos)" },
        { ask: "Masculine or neuter noun on -er, -el, -en (Lehrer, Zimmer)?", yes: "no ending (often + Umlaut: Äpfel)" },
        { ask: "Short neuter noun (Kind, Buch, Haus)?", yes: "-er (+ Umlaut: Kinder, Bücher, Häuser)" },
      ],
      end: "Otherwise try -e (+ Umlaut): Tage, Städte. Check the dictionary.",
    },
  ],
  zeitpraepositionen: [
    {
      type: "flow",
      title: "um, am or im?",
      steps: [
        { ask: "Is it a clock time (7 Uhr, halb acht)?", yes: "um" },
        { ask: "Is it a day, a date or a part of the day (Montag, 5. Mai, Abend)?", yes: "am" },
        { ask: "Is it a month or a season (Mai, Winter)?", yes: "im" },
      ],
      end: "The night is the exception: in der Nacht.",
    },
  ],
  fragewoerter: [
    {
      type: "slots",
      title: "Question and answer match case for case",
      rows: [
        { label: "Question", cells: [{ t: "Wem", role: "dat", tag: "Dativ" }, { t: "hilfst", role: "verb" }, { t: "du?", role: "nom" }] },
        { label: "Answer", cells: [{ t: "Ich", role: "nom" }, { t: "helfe", role: "verb" }, { t: "meinem Freund", role: "dat", tag: "Dativ" }] },
      ],
    },
  ],
  praepositionalverben: [
    {
      type: "slots",
      title: "From verb to question to answer",
      rows: [
        { label: "Statement", cells: [{ t: "Ich", role: "nom" }, { t: "warte", role: "verb" }, { t: "auf", role: "conj", tag: "Preposition" }, { t: "den Bus", role: "akk", tag: "Akkusativ" }] },
        { label: "Question about a thing", cells: [{ t: "Worauf", role: "conj", tag: "wo(r)- + auf" }, { t: "wartest", role: "verb" }, { t: "du?", role: "nom" }] },
        { label: "Short answer", cells: [{ t: "Ich", role: "nom" }, { t: "warte", role: "verb" }, { t: "darauf", role: "conj", tag: "da(r)- + auf" }] },
      ],
    },
  ],
  "konjunktiv-1": [
    {
      type: "slots",
      title: "Direct → indirect speech",
      rows: [
        { label: "Direct", cells: [{ t: "Er sagt:", role: "end" }, { t: "„Ich", role: "nom" }, { t: "bin", role: "verb", tag: "Indikativ" }, { t: "müde.“", role: "end" }] },
        { label: "Indirect", cells: [{ t: "Er sagt,", role: "end" }, { t: "er", role: "nom" }, { t: "sei", role: "verb", tag: "Konjunktiv I" }, { t: "müde.", role: "end" }] },
      ],
    },
  ],
  "partizip-adjektiv": [
    {
      type: "slots",
      title: "Relative clause → participle",
      rows: [
        { label: "Relative clause", cells: [{ t: "Der Hund,", role: "end" }, { t: "der", role: "nom" }, { t: "schläft,", role: "verb" }, { t: "liegt unter dem Baum.", role: "end" }] },
        { label: "Participle in front of the noun", cells: [{ t: "Der", role: "end" }, { t: "schlafende", role: "verb", tag: "Partizip I + e" }, { t: "Hund", role: "nom" }, { t: "liegt unter dem Baum.", role: "end" }] },
      ],
    },
  ],
  "passiv-ersatz": [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "Das Problem lässt sich {verb:lösen}.", bad: "Das Problem lässt sich gelöst.", why: "sich lassen takes a plain infinitive." },
        { good: "Das Problem ist {key:zu} lösen.", bad: "Das Problem ist lösen.", why: "sein + zu + infinitive." },
      ],
    },
  ],
  nominalisierung: [
    {
      type: "compare",
      title: "Right and wrong",
      rows: [
        { good: "{prep:Wegen} {gen:des Regens} bleiben wir zu Hause.", bad: "Wegen es regnet bleiben wir zu Hause.", why: "wegen takes a noun phrase, not a clause." },
        { good: "{prep:Trotz} {gen:des Regens} gehen wir spazieren.", bad: "Trotz es regnet gehen wir spazieren.", why: "trotz + Genitiv." },
      ],
    },
  ],
  vermutungen: [
    {
      type: "flow",
      title: "Which expression?",
      steps: [
        { ask: "Are you sure, because of evidence (a deduction)?", yes: "müssen: Er muss krank sein." },
        { ask: "Is it probable?", yes: "dürfte / wird wohl: Er dürfte kommen." },
        { ask: "Is it only possible?", yes: "könnte / kann: Das könnte stimmen." },
      ],
      end: "Unlikely: wird kaum, dürfte nicht.",
    },
  ],
  "relativ-was-wo": [
    {
      type: "flow",
      title: "was, wo or wer?",
      steps: [
        { ask: "Does it follow alles, nichts, etwas, vieles or das?", yes: "was" },
        { ask: "Does it refer to a whole clause (…, was mich freut)?", yes: "was" },
        { ask: "Is it a place?", yes: "wo" },
        { ask: "Does it mean 'whoever'?", yes: "wer" },
      ],
      end: "Otherwise use der / die / das.",
    },
  ],
  mittelfeld: [
    {
      type: "table",
      title: "Order of objects",
      head: ["Case", "Rule", "Example"],
      rows: [
        ["two nouns", "Dativ, then Akkusativ", "Ich gebe {dat:dem Mann} {akk:das Buch}."],
        ["pronoun + noun", "pronoun first", "Ich gebe {akk:es} {dat:dem Mann}."],
        ["two pronouns", "Akkusativ, then Dativ", "Ich gebe {akk:es} {dat:ihm}."],
      ],
    },
  ],
} as Record<string, Block[]>);
