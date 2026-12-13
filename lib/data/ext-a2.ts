import type { TopicDef } from "../types";
import { c, t } from "./helpers";

export const extA2: TopicDef[] = [
  {
    id: "ortspraepositionen",
    level: "A2",
    title: "Woher? Wo? Wohin?",
    summary: "aus, in, nach, zu, bei, von: places and people.",
    rule: [
      "Woher? aus + country/city, von + person: Ich komme aus Bangladesch. Ich komme von Anna.",
      "Wo? in + country/city, bei + person: Ich bin in Berlin. Ich bin bei Anna.",
      "Wohin? nach + city and countries without article, zu + person or institution: Ich fahre nach Berlin. Ich gehe zu Anna.",
      "Countries with an article (die Schweiz, die Türkei, die USA, der Iran): in die/den (wohin), in der/dem (wo), aus der/dem (woher).",
    ],
    lesson: [
      { type: "short", body: "Cities and countries: aus / in / nach. People and doctors: von / bei / zu." },
      {
        type: "table",
        title: "The three questions",
        head: ["Question", "City, country", "Person, institution"],
        rows: [
          ["Woher?", "{prep:aus} Berlin, {prep:aus} Deutschland", "{prep:von} Anna, {prep:vom} Arzt"],
          ["Wo?", "{prep:in} Berlin, {prep:in} Deutschland", "{prep:bei} Anna, {prep:beim} Arzt"],
          ["Wohin?", "{prep:nach} Berlin, {prep:nach} Deutschland", "{prep:zu} Anna, {prep:zum} Arzt"],
        ],
      },
      {
        type: "table",
        title: "Countries with an article",
        head: ["Country", "Woher?", "Wo?", "Wohin?"],
        rows: [
          ["die Schweiz", "aus der Schweiz", "in der Schweiz", "in die Schweiz"],
          ["die Türkei", "aus der Türkei", "in der Türkei", "in die Türkei"],
          ["die USA", "aus den USA", "in den USA", "in die USA"],
          ["der Iran", "aus dem Iran", "im Iran", "in den Iran"],
        ],
      },
      {
        type: "flow",
        title: "Which preposition?",
        steps: [
          { ask: "Is it a person (Anna, der Arzt)?", yes: "von / bei / zu" },
          { ask: "Is it a city or a country without an article (Berlin, Deutschland)?", yes: "aus / in / nach" },
          { ask: "Is it a country with an article (die Schweiz)?", yes: "aus der / in der / in die" },
        ],
        end: "Buildings and places (Kino, Park, Café): aus + Dativ, in + Dativ (wo), in + Akkusativ (wohin).",
      },
      {
        type: "examples",
        items: [
          { de: "Ich komme {prep:aus} Bangladesch.", en: "I come from Bangladesh." },
          { de: "Ich fahre {prep:nach} Berlin.", en: "I'm going to Berlin." },
          { de: "Ich gehe {prep:zu} meiner Freundin.", en: "I'm going to my girlfriend's." },
          { de: "Ich wohne {prep:bei} meinen Eltern.", en: "I live at my parents' place." },
        ],
      },
    ],
    questions: [
      c("op1", "Ich fahre ___ Berlin.", ["in", "nach", "zu", "bei"], "nach", "Cities take nach for wohin?"),
      c("op2", "Ich gehe ___ meiner Freundin.", ["zu", "nach", "in", "bei"], "zu", "A person as destination: zu."),
      c("op3", "Ich wohne ___ meinen Eltern.", ["bei", "zu", "nach", "in"], "bei", "Living at someone's place: bei."),
      c("op4", "Er kommt ___ der Schweiz.", ["aus", "von", "nach", "in"], "aus", "Origin country: aus."),
      c("op5", "Wir fahren ___ die Türkei.", ["nach", "in", "zu", "an"], "in", "Countries with an article: in die."),
      t("op6", "Ich komme gerade ___ Arzt.", "von + dem, contracted", "vom", "von + dem = vom."),
    ],
  },
  {
    id: "futur",
    level: "A2",
    title: "Futur I",
    summary: "werden + Infinitiv: plans, predictions, assumptions.",
    rule: [
      "Futur I = werden (position 2) + infinitive (end): Ich werde morgen arbeiten.",
      "In everyday German the Präsens with a time word is more common: Ich arbeite morgen.",
      "Futur I also expresses an assumption: Er wird wohl krank sein.",
    ],
    lesson: [
      { type: "short", body: "werden in position 2, the main verb as an infinitive at the end." },
      {
        type: "table",
        title: "werden in the Präsens",
        head: ["ich", "du", "er / sie / es", "wir", "ihr", "sie / Sie"],
        rows: [["werde", "wirst", "wird", "werden", "werdet", "werden"]],
      },
      {
        type: "slots",
        title: "Sentence diagram",
        rows: [{ cells: [{ t: "Ich", role: "nom" }, { t: "werde", role: "verb", tag: "werden" }, { t: "nächstes Jahr", role: "time" }, { t: "in Deutschland", role: "place" }, { t: "studieren", role: "verb", tag: "Infinitive, last" }] }],
      },
      {
        type: "timeline",
        title: "Talking about the future",
        points: [
          { when: "past", tense: "Perfekt", ex: "Ich {verb:habe} gearbeitet." },
          { when: "now", tense: "Präsens", ex: "Ich {verb:arbeite}." },
          { when: "future", tense: "Präsens + time word", ex: "Ich {verb:arbeite} morgen." },
          { when: "future", tense: "Futur I", ex: "Ich {verb:werde} morgen {verb:arbeiten}." },
        ],
      },
      { type: "tip", body: "Use the Präsens with morgen, nächste Woche, bald. Use Futur I for promises, predictions and assumptions." },
    ],
    questions: [
      t("fu1", "Ich ___ morgen arbeiten. (werden)", "ich-form", "werde", "werden → ich werde."),
      t("fu2", "Du ___ das schaffen. (werden)", "du-form", "wirst", "werden → du wirst."),
      t("fu3", "Er ___ nächstes Jahr studieren. (werden)", "er-form", "wird", "werden → er wird."),
      t("fu4", "Wir werden morgen früh ___. (aufstehen)", "infinitive", "aufstehen", "The infinitive goes to the end."),
      c("fu5", "Which is the most natural way to say 'I'm going to Berlin tomorrow'?", ["Ich fahre morgen nach Berlin.", "Ich werde morgen nach Berlin fahren.", "Ich bin morgen nach Berlin gefahren."], "Ich fahre morgen nach Berlin.", "Present tense + time word is the everyday way (the Futur I version is also correct)."),
      c("fu6", "Er ___ wohl krank sein. (assumption)", ["wird", "wurde", "ist", "hat"], "wird", "Futur I with wohl expresses an assumption."),
    ],
  },
  {
    id: "zeitangaben",
    level: "A2",
    title: "Zeitangaben: seit, vor, in, für",
    summary: "seit einem Jahr, vor zwei Tagen, in einer Woche.",
    rule: [
      "seit + Dativ: started in the past and still going on: Ich lerne seit einem Jahr Deutsch.",
      "vor + Dativ = ago: Ich bin vor zwei Jahren umgezogen.",
      "in + Dativ: from now on: In einer Woche beginnt der Kurs.",
      "für + Akkusativ: planned duration: Ich bleibe für drei Wochen.",
      "bis + Akkusativ (usually no article): bis Montag.",
    ],
    lesson: [
      { type: "short", body: "seit = since/for (still going), vor = ago, in = from now, für = planned duration." },
      {
        type: "timeline",
        title: "On the timeline",
        points: [
          { when: "past", tense: "vor + Dativ", ex: "{prep:Vor} zwei Jahren bin ich umgezogen." },
          { when: "now", tense: "seit + Dativ", ex: "Ich wohne {prep:seit} zwei Jahren hier." },
          { when: "future", tense: "in + Dativ", ex: "{prep:In} einer Woche fahre ich ab." },
          { when: "future", tense: "für + Akkusativ", ex: "Ich bleibe {prep:für} drei Wochen." },
        ],
      },
      {
        type: "table",
        title: "Overview",
        head: ["Preposition", "Meaning", "Case", "Example"],
        rows: [
          ["seit", "since, for (still going)", "Dativ", "Ich lerne seit einem Jahr Deutsch."],
          ["vor", "ago", "Dativ", "Vor einer Woche war ich in Berlin."],
          ["in", "in (from now)", "Dativ", "In zwei Tagen fahre ich ab."],
          ["für", "for (planned duration)", "Akkusativ", "Ich bleibe für drei Wochen."],
          ["bis", "until", "Akkusativ", "Ich arbeite bis Freitag."],
          ["von … bis", "from … to", "Dativ / Akk", "von Montag bis Freitag"],
        ],
      },
      { type: "warn", body: "With seit use the Präsens, not the Perfekt: Ich wohne seit drei Jahren hier (not Ich habe seit drei Jahren hier gewohnt)." },
    ],
    questions: [
      c("za1", "Ich lerne ___ einem Jahr Deutsch.", ["seit", "vor", "in", "für"], "seit", "Started in the past, still going → seit."),
      c("za2", "Er ist ___ zwei Wochen umgezogen.", ["seit", "vor", "in", "bis"], "vor", "vor = ago."),
      c("za3", "___ einer Woche beginnt der Kurs.", ["Seit", "Vor", "In", "Für"], "In", "In the future, counted from now → in."),
      c("za4", "Ich bleibe ___ drei Wochen in Berlin.", ["für", "seit", "vor", "in"], "für", "Planned duration → für."),
      t("za5", "Ich wohne seit zwei ___ hier. (Jahr)", "Dativ plural", "Jahren", "seit + Dativ; Dativ plural → Jahren.", "dat"),
      c("za6", "Which sentence is correct?", ["Ich wohne seit drei Jahren hier.", "Ich wohne vor drei Jahren hier."], "Ich wohne seit drei Jahren hier.", "seit + Präsens for something still going on."),
    ],
  },
  {
    id: "fragewoerter",
    level: "A2",
    title: "Fragewörter und welcher",
    summary: "Wer, wen, wem, wessen, welcher, was für ein.",
    rule: [
      "Wer? (Nom), Wen? (Akk), Wem? (Dat), Wessen? (Gen) ask for people.",
      "welcher/welche/welches asks 'which' and is declined like der/die/das.",
      "Was für ein …? asks for the kind of thing; ein is declined as usual.",
    ],
    lesson: [
      { type: "short", body: "The question word has a case, too: wer (Nom), wen (Akk), wem (Dat), wessen (Gen)." },
      {
        type: "table",
        title: "Question words by case",
        head: ["Case", "Person", "Thing", "Example"],
        cases: [null, null, null, null],
        rows: [
          ["Nominativ", "{nom:Wer}?", "{nom:Was}?", "Wer kommt? Was ist das?"],
          ["Akkusativ", "{akk:Wen}?", "{akk:Was}?", "Wen siehst du? Was siehst du?"],
          ["Dativ", "{dat:Wem}?", "–", "Wem hilfst du?"],
          ["Genitiv", "{gen:Wessen}?", "{gen:Wessen}?", "Wessen Auto ist das?"],
        ],
      },
      {
        type: "table",
        title: "welcher (which)",
        head: ["", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "welcher", "welche", "welches", "welche"],
          ["Akkusativ", "welchen", "welche", "welches", "welche"],
          ["Dativ", "welchem", "welcher", "welchem", "welchen"],
        ],
      },
      {
        type: "examples",
        items: [
          { de: "{dat:Wem} hilfst du?", en: "Whom are you helping?", note: "helfen + Dativ → wem" },
          { de: "{akk:Wen} siehst du?", en: "Whom do you see?" },
          { de: "Mit {dat:welchem} Bus fährst du?", en: "Which bus are you taking?", note: "mit + Dativ" },
          { de: "Was für ein Auto hast du?", en: "What kind of car do you have?" },
        ],
      },
    ],
    questions: [
      c("fw1", "___ hilfst du?", ["Wer", "Wen", "Wem", "Wessen"], "Wem", "helfen takes the Dativ → wem.", "dat"),
      c("fw2", "___ siehst du?", ["Wer", "Wen", "Wem", "Wessen"], "Wen", "sehen takes the Akkusativ → wen.", "akk"),
      c("fw3", "___ Auto ist das?", ["Wer", "Wen", "Wem", "Wessen"], "Wessen", "Ownership → wessen.", "gen"),
      c("fw4", "___ Buch möchtest du? (das Buch)", ["Welcher", "Welche", "Welches", "Welchen"], "Welches", "Neuter → welches.", "akk"),
      c("fw5", "Mit ___ Bus fährst du? (der Bus)", ["welchem", "welchen", "welcher", "welches"], "welchem", "mit takes the Dativ; masculine → welchem.", "dat"),
      c("fw6", "___ kommt morgen?", ["Wer", "Wen", "Wem", "Wessen"], "Wer", "The subject → wer.", "nom"),
    ],
  },
  {
    id: "dieser-jeder",
    level: "A2",
    title: "dieser, jeder, welcher",
    summary: "The der-words: this, every, which.",
    rule: [
      "dieser (this), jeder (every), welcher (which) are declined like the definite article (der-words).",
      "Endings: -er (Nom masc), -e, -es, -en (Akk masc), -em (Dativ masc/neuter), -er (Dativ fem).",
      "jeder has only singular forms; alle only plural.",
    ],
    lesson: [
      { type: "short", body: "dieser, jeder, welcher copy the endings of der, die, das." },
      {
        type: "table",
        title: "dieser (this)",
        head: ["", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "dies{key:er} Mann", "dies{key:e} Frau", "dies{key:es} Kind", "dies{key:e} Kinder"],
          ["Akkusativ", "dies{key:en} Mann", "dies{key:e} Frau", "dies{key:es} Kind", "dies{key:e} Kinder"],
          ["Dativ", "dies{key:em} Mann", "dies{key:er} Frau", "dies{key:em} Kind", "dies{key:en} Kindern"],
        ],
      },
      {
        type: "table",
        title: "Words that work the same way",
        head: ["Word", "Meaning", "Example"],
        rows: [
          ["dieser", "this", "Dieser Kurs ist gut."],
          ["jeder", "every, each", "Jeden Tag lerne ich Deutsch."],
          ["welcher", "which", "Welchen Kurs machst du?"],
          ["alle", "all (plural)", "Alle Kinder spielen."],
        ],
      },
      {
        type: "compare",
        title: "Right and wrong",
        rows: [{ good: "Ich kenne {akk:diese} Frau.", bad: "Ich kenne dieser Frau.", why: "Feminine Akkusativ: diese." }],
      },
    ],
    questions: [
      c("di1", "___ Mann ist mein Lehrer. (dieser)", ["Dieser", "Diesen", "Diesem", "Dieses"], "Dieser", "Masculine Nominativ: dieser.", "nom"),
      c("di2", "Ich kenne ___ Frau. (dieser)", ["dieser", "diese", "diesen", "dieses"], "diese", "Feminine Akkusativ: diese.", "akk"),
      c("di3", "Mit ___ Kind spiele ich. (dieser)", ["diesem", "diesen", "dieser", "dieses"], "diesem", "mit takes the Dativ; neuter: diesem.", "dat"),
      c("di4", "___ Tag lerne ich Deutsch. (jeder)", ["Jeder", "Jede", "Jeden", "Jedem"], "Jeden", "Time expression in the Akkusativ: jeden Tag.", "akk"),
      c("di5", "Ich kaufe ___ Buch. (dieser)", ["dieser", "diesen", "dieses", "diesem"], "dieses", "Neuter Akkusativ: dieses.", "akk"),
      t("di6", "Ich helfe ___ Mann. (dieser)", "Dativ masculine", "diesem", "helfen takes the Dativ; masculine: diesem.", "dat"),
    ],
  },
];
