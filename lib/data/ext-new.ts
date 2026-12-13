import type { TopicDef } from "../types";

// Nine additional lessons. Their questions come from lib/data/gen.
export const extNew: TopicDef[] = [
  {
    id: "zahlen-datum-uhrzeit",
    level: "A1",
    title: "Zahlen, Datum und Uhrzeit",
    summary: "der fünfte Mai, am dritten Juli, halb acht.",
    rule: [
      "Ordinal numbers: 1–19 add -te (der vierte), from 20 add -ste (der zwanzigste). Irregular: erste, dritte, siebte, achte.",
      "Dates: Heute ist der fünfte Mai. With am the ordinal takes -n: am fünften Mai.",
      "Everyday clock time: Viertel nach, Viertel vor, halb + the NEXT hour (7:30 = halb acht).",
      "Formal time: sieben Uhr dreißig.",
    ],
    lesson: [
      { type: "short", body: "Ordinals end in -te or -ste, and halb means 'half before the next hour'." },
      {
        type: "table",
        title: "Ordinal numbers",
        head: ["Number", "Ordinal", "Nominativ (der …)", "With am (Dativ)"],
        rows: [
          ["1.", "{key:erste}", "der erste Mai", "am ersten Mai"],
          ["2.", "{key:zweite}", "der zweite Mai", "am zweiten Mai"],
          ["3.", "{key:dritte}", "der dritte Mai", "am dritten Mai"],
          ["7.", "{key:siebte}", "der siebte Mai", "am siebten Mai"],
          ["8.", "{key:achte}", "der achte Mai", "am achten Mai"],
          ["10.", "zehn{key:te}", "der zehnte Mai", "am zehnten Mai"],
          ["20.", "zwanzig{key:ste}", "der zwanzigste Mai", "am zwanzigsten Mai"],
          ["31.", "einunddreißig{key:ste}", "der einunddreißigste Mai", "am einunddreißigsten Mai"],
        ],
        note: "1–19: -te. From 20: -ste. After am: add -n.",
      },
      {
        type: "table",
        title: "Telling the time in everyday German",
        head: ["Digital", "Everyday German", "Pattern"],
        rows: [
          ["7:00", "sieben Uhr", "hour + Uhr"],
          ["7:05", "fünf nach sieben", "minutes + nach + hour"],
          ["7:15", "Viertel nach sieben", "Viertel nach + hour"],
          ["7:30", "{key:halb acht}", "halb + NEXT hour"],
          ["7:45", "Viertel vor acht", "Viertel vor + NEXT hour"],
          ["7:55", "fünf vor acht", "minutes + vor + NEXT hour"],
        ],
      },
      {
        type: "flow",
        title: "Telling the time",
        steps: [
          { ask: "Is it exactly on the hour?", yes: "x Uhr" },
          { ask: "Is it 1 to 29 minutes past?", yes: "minutes + nach + this hour" },
          { ask: "Is it :30?", yes: "halb + NEXT hour" },
          { ask: "Is it 31 to 59 minutes past?", yes: "minutes to go + vor + NEXT hour" },
        ],
        end: "A quarter: Viertel nach (:15) or Viertel vor (:45).",
      },
      {
        type: "compare",
        title: "Right and wrong",
        rows: [
          { good: "7:30 = {key:halb acht}", bad: "7:30 = halb sieben", why: "halb sieben is 6:30. halb counts towards the next hour." },
          { good: "Heute ist der {key:fünfte} Mai.", bad: "Heute ist der fünf Mai.", why: "Dates use ordinal numbers." },
        ],
      },
    ],
  },
  {
    id: "es-gibt",
    level: "A1",
    title: "es gibt",
    summary: "Es gibt einen Park: saying what exists.",
    rule: [
      "es gibt + Akkusativ says that something exists: Es gibt einen Park.",
      "The verb is always gibt, also with plural nouns: Es gibt zwei Kinos.",
      "Negative: Es gibt keinen Park. Question: Gibt es hier ein Café?",
    ],
    lesson: [
      { type: "short", body: "es gibt + Akkusativ: what exists, with gibt even for plurals." },
      {
        type: "table",
        title: "The noun after es gibt is Akkusativ",
        head: ["", "Maskulin", "Feminin", "Neutrum", "Plural"],
        cases: [null, "akk", "akk", "akk", "akk"],
        rows: [
          ["positive", "einen Park", "eine Bank", "ein Café", "(viele) Kinos"],
          ["negative", "keinen Park", "keine Bank", "kein Café", "keine Kinos"],
        ],
      },
      {
        type: "slots",
        title: "Sentence diagram",
        rows: [
          { label: "Normal order", cells: [{ t: "Es", role: "nom" }, { t: "gibt", role: "verb" }, { t: "einen Park", role: "akk", tag: "Akkusativ" }, { t: "in der Stadt", role: "place" }] },
          { label: "Place first", cells: [{ t: "In der Stadt", role: "place" }, { t: "gibt", role: "verb" }, { t: "es", role: "nom" }, { t: "einen Park", role: "akk", tag: "Akkusativ" }] },
        ],
      },
      {
        type: "compare",
        title: "Right and wrong",
        rows: [
          { good: "Es {verb:gibt} zwei Kinos.", bad: "Es geben zwei Kinos.", why: "es is the subject: gibt, even for plurals." },
          { good: "Es gibt {akk:einen Park}.", bad: "Es gibt ein Park.", why: "Akkusativ masculine: einen." },
        ],
      },
    ],
  },
  {
    id: "nebensaetze-a2",
    level: "A2",
    title: "Nebensätze: weil, dass, wenn, ob",
    summary: "The verb goes last, also with modal verbs and the Perfekt.",
    rule: [
      "weil = reason, dass = content, wenn = condition or repeated event, ob = whether.",
      "The conjugated verb goes to the end of the subordinate clause.",
      "With a modal verb the modal verb goes last: …, weil ich arbeiten muss.",
      "With a separable verb the prefix joins the verb: …, weil ich früh aufstehe. In the Perfekt the auxiliary goes last: …, weil ich gearbeitet habe.",
    ],
    lesson: [
      { type: "short", body: "In every subordinate clause the conjugated verb stands at the very end." },
      {
        type: "table",
        title: "Four conjunctions",
        head: ["Conjunction", "Meaning", "Example"],
        rows: [
          ["{conj:weil}", "because", "Ich bleibe zu Hause, weil ich krank {verb:bin}."],
          ["{conj:dass}", "that", "Ich weiß, dass er morgen {verb:kommt}."],
          ["{conj:wenn}", "if, whenever", "Wenn es regnet, {verb:bleibe} ich zu Hause."],
          ["{conj:ob}", "whether", "Ich frage mich, ob er Zeit {verb:hat}."],
        ],
      },
      {
        type: "slots",
        title: "Where the verb goes",
        rows: [
          { label: "Simple verb", cells: [{ t: "weil", role: "conj" }, { t: "ich", role: "nom" }, { t: "müde", role: "end" }, { t: "bin", role: "verb", tag: "Verb last" }] },
          { label: "Modal verb", cells: [{ t: "weil", role: "conj" }, { t: "ich", role: "nom" }, { t: "früh", role: "time" }, { t: "arbeiten", role: "verb", tag: "Infinitive" }, { t: "muss", role: "verb", tag: "Modal verb, last" }] },
          { label: "Perfekt", cells: [{ t: "weil", role: "conj" }, { t: "ich", role: "nom" }, { t: "gearbeitet", role: "verb", tag: "Partizip II" }, { t: "habe", role: "verb", tag: "Auxiliary, last" }] },
          { label: "Separable verb", cells: [{ t: "weil", role: "conj" }, { t: "ich", role: "nom" }, { t: "früh", role: "time" }, { t: "aufstehe", role: "verb", tag: "Verb + prefix together" }] },
        ],
      },
      { type: "warn", body: "After a subordinate clause at the start, the main clause begins with its verb: Wenn ich Zeit habe, rufe ich an." },
    ],
  },
  {
    id: "indefinitpronomen",
    level: "A2",
    title: "man, jemand, niemand, etwas, nichts",
    summary: "Indefinite pronouns: people and things in general.",
    rule: [
      "man = people in general: Man darf hier nicht rauchen.",
      "jemand (somebody) and niemand (nobody) have Akkusativ jemanden/niemanden and Dativ jemandem/niemandem.",
      "etwas (something), nichts (nothing), alles (everything) do not change.",
      "There is no double negation: Ich habe nichts gesehen.",
    ],
    lesson: [
      { type: "short", body: "man, jemand, niemand for people; etwas, nichts, alles for things." },
      {
        type: "table",
        title: "Overview",
        head: ["Word", "Meaning", "Example"],
        rows: [
          ["man", "one, people in general", "{nom:Man} darf hier nicht rauchen."],
          ["jemand", "somebody", "Da ist {nom:jemand} an der Tür."],
          ["niemand", "nobody", "Hier ist {nom:niemand}."],
          ["etwas", "something", "Ich habe {key:etwas} Neues gelernt."],
          ["nichts", "nothing", "Ich habe {key:nichts} gehört."],
          ["alles", "everything", "Er weiß {key:alles}."],
        ],
      },
      {
        type: "table",
        title: "Cases of jemand and niemand",
        head: ["Nominativ", "Akkusativ", "Dativ", "Genitiv"],
        cases: ["nom", "akk", "dat", "gen"],
        rows: [["jemand", "jemanden", "jemandem", "jemandes"], ["niemand", "niemanden", "niemandem", "niemandes"]],
      },
      {
        type: "slots",
        title: "In sentences",
        rows: [
          { cells: [{ t: "Ich", role: "nom" }, { t: "sehe", role: "verb" }, { t: "niemanden", role: "akk", tag: "Akkusativ" }] },
          { cells: [{ t: "Ich", role: "nom" }, { t: "helfe", role: "verb" }, { t: "jemandem", role: "dat", tag: "Dativ" }] },
        ],
      },
      {
        type: "compare",
        title: "Right and wrong",
        rows: [
          { good: "Ich habe {key:nichts} gesehen.", bad: "Ich habe nichts nicht gesehen.", why: "nichts is already negative." },
          { good: "{key:Niemand} ist da.", bad: "Nicht niemand ist da.", why: "niemand is already negative." },
        ],
      },
    ],
  },
  {
    id: "zeitadverbien",
    level: "A2",
    title: "schon, noch, immer, nie: Zeitadverbien",
    summary: "Already, still, not yet, never, always, soon.",
    rule: [
      "schon = already; noch = still; noch nicht = not yet; noch nie = never so far; nicht mehr = no longer.",
      "Frequency: immer (always), oft, manchmal, selten, nie (never).",
      "Time: gerade (right now), gleich (in a moment), bald (soon), später (later), früher (in the past).",
    ],
    lesson: [
      { type: "short", body: "Small words that say when and how often. They usually stand in the middle of the sentence." },
      {
        type: "timeline",
        title: "When?",
        points: [
          { when: "past", tense: "früher", ex: "{time:Früher} wohnte ich in Dhaka." },
          { when: "past", tense: "schon", ex: "Ich habe {time:schon} gegessen." },
          { when: "now", tense: "gerade", ex: "Ich esse {time:gerade}." },
          { when: "now", tense: "noch", ex: "Ich wohne {time:noch} hier." },
          { when: "future", tense: "gleich / bald / später", ex: "Ich komme {time:gleich}." },
        ],
      },
      {
        type: "table",
        title: "How often?",
        head: ["Word", "Meaning", "Example"],
        rows: [
          ["{time:immer}", "always (100%)", "Ich trinke immer Tee."],
          ["{time:oft}", "often", "Wir gehen oft ins Kino."],
          ["{time:manchmal}", "sometimes", "Ich esse manchmal Pizza."],
          ["{time:selten}", "rarely", "Er ruft selten an."],
          ["{time:nie}", "never (0%)", "Sie isst nie Fleisch."],
        ],
      },
      {
        type: "flow",
        title: "schon, noch or nicht mehr?",
        steps: [
          { ask: "Has it already happened?", yes: "schon" },
          { ask: "Is it still going on?", yes: "noch" },
          { ask: "Has it not happened yet?", yes: "noch nicht" },
          { ask: "Has it stopped?", yes: "nicht mehr" },
        ],
        end: "Never in your whole life so far: noch nie.",
      },
    ],
  },
  {
    id: "aber-sondern",
    level: "B1",
    title: "aber oder sondern",
    summary: "Contrast (aber) versus correction (sondern).",
    rule: [
      "aber = contrast: Er ist klein, aber stark.",
      "sondern = correction after a negation: Er ist nicht klein, sondern groß.",
      "nicht nur … sondern auch = not only … but also.",
      "Both connect two main clauses or parts without changing the word order.",
    ],
    lesson: [
      { type: "short", body: "sondern only follows a negation and replaces the negated part. aber adds a contrast." },
      {
        type: "slots",
        title: "Two different jobs",
        rows: [
          { label: "aber: contrast", cells: [{ t: "Er ist klein,", role: "end" }, { t: "aber", role: "conj", tag: "contrast" }, { t: "stark.", role: "end" }] },
          { label: "sondern: correction", cells: [{ t: "Er ist nicht klein,", role: "end", tag: "negation" }, { t: "sondern", role: "conj", tag: "correction" }, { t: "groß.", role: "end" }] },
        ],
      },
      {
        type: "table",
        title: "Comparison",
        head: ["", "aber", "sondern"],
        rows: [
          ["Needs a negation before it?", "no", "yes (nicht, kein, nie …)"],
          ["Meaning", "but, however", "but rather, instead"],
          ["Example", "Das Essen ist gut, {conj:aber} teuer.", "Das ist nicht Tee, {conj:sondern} Kaffee."],
        ],
      },
      {
        type: "compare",
        title: "Right and wrong",
        rows: [
          { good: "Ich trinke keinen Tee, {conj:sondern} Kaffee.", bad: "Ich trinke keinen Tee, aber Kaffee.", why: "A negation is corrected with sondern." },
          { good: "Das Auto ist alt, {conj:aber} es fährt gut.", bad: "Das Auto ist alt, sondern es fährt gut.", why: "No negation, so aber." },
        ],
      },
    ],
  },
  {
    id: "lassen",
    level: "B1",
    title: "lassen",
    summary: "to let, to leave, to have something done.",
    rule: [
      "lassen = to let, to leave: Er lässt den Hund draußen.",
      "lassen + infinitive = have something done: Ich lasse mein Auto reparieren.",
      "Präsens: ich lasse, du lässt, er lässt. Präteritum: ich ließ. Perfekt: gelassen, but with another verb a double infinitive: Ich habe das Auto reparieren lassen.",
      "Imperativ: Lass! Lasst! Lassen Sie!",
    ],
    lesson: [
      { type: "short", body: "lassen = let, leave, or have something done by somebody else." },
      {
        type: "table",
        title: "Forms",
        head: ["Person", "Präsens", "Präteritum"],
        rows: [["ich", "lasse", "ließ"], ["du", "lässt", "ließest"], ["er / sie / es", "lässt", "ließ"], ["wir", "lassen", "ließen"], ["ihr", "lasst", "ließt"], ["sie / Sie", "lassen", "ließen"]],
      },
      {
        type: "table",
        title: "Three meanings",
        head: ["Meaning", "Example"],
        rows: [
          ["let, allow", "Er {verb:lässt} die Kinder spielen."],
          ["leave (behind)", "Ich {verb:lasse} mein Handy zu Hause."],
          ["have it done", "Ich {verb:lasse} mein Auto {verb:reparieren}."],
        ],
      },
      {
        type: "slots",
        title: "lassen + infinitive",
        rows: [{ cells: [{ t: "Ich", role: "nom" }, { t: "lasse", role: "verb" }, { t: "mein Auto", role: "akk", tag: "Akkusativ" }, { t: "reparieren", role: "verb", tag: "Infinitive, last" }] }],
      },
      {
        type: "compare",
        title: "Right and wrong",
        rows: [
          { good: "Ich habe mein Auto reparieren {key:lassen}.", bad: "Ich habe mein Auto reparieren gelassen.", why: "With another infinitive, lassen stays an infinitive (double infinitive)." },
          { good: "Er hat die Tür offen {key:gelassen}.", bad: "Er hat die Tür offen lassen.", why: "Without another verb: gelassen." },
        ],
      },
    ],
  },
  {
    id: "adjektive-als-nomen",
    level: "B2",
    title: "Adjektive als Nomen",
    summary: "der Deutsche, ein Bekannter, etwas Neues.",
    rule: [
      "Adjectives and participles can become nouns: bekannt → der Bekannte. They are capitalised and keep the adjective endings.",
      "People: der Deutsche, ein Deutscher, die Deutsche, die Deutschen.",
      "After etwas, nichts, viel, alles the noun is neuter: etwas Neues, nichts Gutes, alles Gute.",
    ],
    lesson: [
      { type: "short", body: "Capitalise the adjective, keep its ending, and let the article decide the form." },
      {
        type: "table",
        title: "bekannt → Bekannte",
        head: ["", "Maskulin", "Feminin", "Plural"],
        rows: [
          ["Nominativ (der / die)", "der Bekann{key:te}", "die Bekann{key:te}", "die Bekann{key:ten}"],
          ["Nominativ (ein)", "ein Bekann{key:ter}", "eine Bekann{key:te}", "– Bekann{key:te}"],
          ["Akkusativ (ein)", "einen Bekann{key:ten}", "eine Bekann{key:te}", "– Bekann{key:te}"],
          ["Dativ (der / die)", "dem Bekann{key:ten}", "der Bekann{key:ten}", "den Bekann{key:ten}"],
        ],
        note: "The endings are exactly the adjective endings. The only difference: the word is a noun and capitalised.",
      },
      {
        type: "table",
        title: "Neuter after etwas, nichts, viel, alles",
        head: ["Phrase", "Example"],
        rows: [["etwas + -es", "etwas {key:Neues}, etwas {key:Schönes}"], ["nichts + -es", "nichts {key:Gutes}, nichts {key:Besonderes}"], ["viel + -es", "viel {key:Neues}"], ["alles + -e", "alles {key:Gute}"]],
      },
      {
        type: "compare",
        title: "Right and wrong",
        rows: [
          { good: "Ich kenne einen {key:Bekannten}.", bad: "Ich kenne einen Bekannter.", why: "Akkusativ masculine: -en." },
          { good: "Das ist nichts {key:Gutes}.", bad: "Das ist nichts gutes.", why: "Capitalise the noun, and use -es." },
        ],
      },
    ],
  },
  {
    id: "nomen-verb-verbindungen",
    level: "B2",
    title: "Nomen-Verb-Verbindungen",
    summary: "eine Entscheidung treffen, Rücksicht nehmen.",
    rule: [
      "A noun and a fixed verb form one unit: eine Entscheidung treffen, eine Frage stellen.",
      "The meaning sits in the noun; the verb is almost empty, but you have to learn the right one.",
      "Typical verbs: treffen, stellen, nehmen, leisten, machen, spielen, kommen, bringen, ziehen.",
    ],
    lesson: [
      { type: "short", body: "Learn the noun and the verb as one chunk. The wrong verb sounds odd." },
      {
        type: "table",
        title: "Frequent combinations",
        head: ["Verb", "Combinations"],
        rows: [
          ["{verb:treffen}", "eine Entscheidung treffen, eine Wahl treffen"],
          ["{verb:stellen}", "eine Frage stellen, einen Antrag stellen, zur Verfügung stellen, in Frage stellen"],
          ["{verb:nehmen}", "Rücksicht nehmen auf, Abschied nehmen, Stellung nehmen zu, Einfluss nehmen auf"],
          ["{verb:leisten}", "Hilfe leisten, Widerstand leisten, einen Beitrag leisten"],
          ["{verb:machen}", "einen Vorschlag machen, einen Fehler machen, eine Pause machen, Gebrauch machen von"],
          ["{verb:spielen} / {verb:kommen}", "eine Rolle spielen, zur Sprache kommen, zum Einsatz kommen"],
          ["{verb:bringen} / {verb:ziehen}", "zum Ausdruck bringen, in Betracht ziehen"],
          ["{verb:üben} / {verb:legen}", "Kritik üben an, Wert legen auf"],
        ],
      },
      {
        type: "slots",
        title: "Structure",
        rows: [{ cells: [{ t: "Wir", role: "nom" }, { t: "treffen", role: "verb", tag: "light verb" }, { t: "eine Entscheidung", role: "akk", tag: "noun carries the meaning" }] }],
      },
      {
        type: "compare",
        title: "Right and wrong",
        rows: [
          { good: "eine Entscheidung {verb:treffen}", bad: "eine Entscheidung machen", why: "The verb is fixed: treffen." },
          { good: "eine Frage {verb:stellen}", bad: "eine Frage setzen", why: "The verb is fixed: stellen." },
        ],
      },
    ],
  },
];
