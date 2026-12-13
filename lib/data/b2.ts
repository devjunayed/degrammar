import type { TopicDef } from "../types";
import { c, t } from "./helpers";

export const b2: TopicDef[] = [
  {
    id: "genitiv",
    level: "B2",
    lesson: [
      {
        type: "table",
        title: "Genitiv articles",
        head: ["", "Maskulin", "Feminin", "Neutrum", "Plural"],
        cases: [null, "gen", "gen", "gen", "gen"],
        rows: [
          ["Definite", "des Mannes", "der Frau", "des Kindes", "der Kinder"],
          ["Indefinite", "eines Mannes", "einer Frau", "eines Kindes", "(keiner) Kinder"],
        ],
        note: "Masculine and neuter nouns take -s or -es: des Lehrers, des Mannes. One-syllable nouns usually take -es.",
      },
      {
        type: "table",
        title: "Prepositions with the Genitiv",
        head: ["Preposition", "Meaning", "Example"],
        cases: [null, null, "gen"],
        rows: [
          ["wegen", "because of", "wegen des schlechten Wetters"],
          ["trotz", "despite", "trotz des Regens"],
          ["während", "during", "während des Studiums"],
          ["statt / anstatt", "instead of", "statt des Autos"],
          ["innerhalb / außerhalb", "inside / outside", "innerhalb der Stadt"],
          ["aufgrund", "because of", "aufgrund der Verspätung"],
        ],
        note: "Spoken German often uses von + Dativ or even Dativ after wegen and trotz. In writing and exams, use the Genitiv.",
      },
      { type: "tip", body: "Names add -s without an article: Annas Buch, Peters Auto. With an article use the Genitiv: das Buch der Lehrerin." },
    ],
    questions: [t("ge6", "Das ist ___ Buch. (Anna)", "name in the Genitiv", "Annas", "Names take -s: Annas Buch.", "gen")],
  },
  {
    id: "konjunktiv-1",
    level: "B2",
    lesson: [
      {
        type: "table",
        title: "Konjunktiv I forms",
        head: ["Infinitiv", "er / sie / es", "wir / sie (plural)"],
        rows: [
          ["sein", "sei", "seien"],
          ["haben", "habe", "(haben, same as Indikativ → hätten)"],
          ["kommen", "komme", "(kommen → kämen)"],
          ["können", "könne", "(können → könnten)"],
          ["müssen", "müsse", "(müssen → müssten)"],
          ["werden", "werde", "(werden → würden)"],
        ],
        note: "Stem of the infinitive + -e. If the form is identical to the Indikativ, Konjunktiv II is used instead.",
      },
      {
        type: "table",
        title: "Direct speech → indirect speech",
        head: ["Direct", "Indirect"],
        rows: [
          ["Er sagt: „Ich bin müde.“", "Er sagt, er sei müde."],
          ["Sie sagt: „Ich habe keine Zeit.“", "Sie sagt, sie habe keine Zeit."],
          ["Er sagt: „Ich habe gearbeitet.“", "Er sagt, er habe gearbeitet."],
          ["Sie sagen: „Wir haben Hunger.“", "Sie sagen, sie hätten Hunger."],
        ],
        note: "Past events: Konjunktiv I of haben/sein + Partizip II.",
      },
      { type: "tip", body: "Use Konjunktiv I in news reports and formal writing to show that the information comes from someone else. In conversation, the Indikativ is common." },
    ],
    questions: [
      t("ki5", "Sie sagt: „Ich kann nicht kommen.“ → Sie sagt, sie ___ nicht kommen.", "Konjunktiv I of können", "könne", "Konjunktiv I: stem könn- + -e → sie könne."),
      t("ki6", "Er sagt: „Ich habe gestern gearbeitet.“ → Er sagt, er ___ gestern gearbeitet.", "Konjunktiv I of haben", "habe", "Past in indirect speech: Konjunktiv I of haben + Partizip II → er habe gearbeitet."),
    ],
  },
  {
    id: "zweiteilige-konnektoren",
    level: "B2",
    title: "Zweiteilige Konnektoren",
    summary: "entweder … oder, nicht nur … sondern auch, je … desto.",
    rule: [
      "Two-part connectors link two elements: entweder … oder, sowohl … als auch, weder … noch, nicht nur … sondern auch, zwar … aber, je … desto.",
      "weder … noch already negates: no additional nicht or kein.",
      "je … desto: the je-clause sends the verb to the end; desto + comparative starts the main clause with the verb right after: Je mehr ich übe, desto besser werde ich.",
    ],
    lesson: [
      {
        type: "table",
        title: "The connectors",
        head: ["Connector", "Meaning", "Example"],
        rows: [
          ["entweder … oder", "either … or", "Du kannst entweder Tee oder Kaffee haben."],
          ["sowohl … als auch", "both … and", "Er spricht sowohl Englisch als auch Deutsch."],
          ["weder … noch", "neither … nor", "Ich habe weder Zeit noch Geld."],
          ["nicht nur … sondern auch", "not only … but also", "Sie ist nicht nur klug, sondern auch freundlich."],
          ["zwar … aber", "admittedly … but", "Das Wetter ist zwar schön, aber ich muss arbeiten."],
          ["je … desto", "the more … the more", "Je mehr ich übe, desto besser werde ich."],
        ],
      },
      { type: "warn", body: "weder … noch is already negative. Do not add nicht: Ich habe weder Zeit noch Geld (not … keine Zeit)." },
    ],
    questions: [
      t("zk1", "Ich habe weder Zeit ___ Geld.", "second part", "noch", "weder … noch = neither … nor."),
      t("zk2", "Je mehr ich übe, ___ besser werde ich.", "second part", "desto", "je … desto + Komparativ."),
      t("zk3", "Sie ist nicht nur klug, ___ auch freundlich.", "second part", "sondern", "nicht nur … sondern auch."),
      t("zk4", "Du kannst entweder Tee ___ Kaffee haben.", "second part", "oder", "entweder … oder."),
      t("zk5", "Er spricht sowohl Englisch ___ auch Deutsch.", "second part", "als", "sowohl … als auch."),
      t("zk6", "Das Wetter ist zwar schön, ___ ich muss arbeiten.", "second part", "aber", "zwar … aber."),
    ],
  },
  {
    id: "partizip-adjektiv",
    level: "B2",
    title: "Partizip als Adjektiv",
    summary: "der schlafende Hund, das gekochte Ei.",
    rule: [
      "Partizip I = infinitive + -d: schlafen → schlafend. It describes an action that is happening: der schlafende Hund.",
      "Partizip II used as an adjective describes a completed action or result: das gekochte Ei, die gestohlene Tasche.",
      "Both take normal adjective endings.",
      "Longer forms replace a relative clause: das von der Polizei gesuchte Auto = das Auto, das von der Polizei gesucht wird.",
    ],
    lesson: [
      {
        type: "table",
        title: "Partizip I and Partizip II",
        head: ["Infinitiv", "Partizip I (active, ongoing)", "Partizip II (completed, passive)"],
        rows: [
          ["schlafen", "der schlafende Hund", "–"],
          ["warten", "der wartende Mann", "–"],
          ["kochen", "–", "das gekochte Ei"],
          ["stehlen", "–", "die gestohlene Tasche"],
          ["brechen", "–", "das gebrochene Bein"],
        ],
      },
      {
        type: "table",
        title: "Replacing a relative clause",
        head: ["Relative clause", "Participle phrase"],
        rows: [
          ["Das Auto, das die Polizei sucht", "das von der Polizei gesuchte Auto"],
          ["Der Mann, der am Bahnhof wartet", "der am Bahnhof wartende Mann"],
        ],
        note: "Typical for written German, e.g. news and academic texts.",
      },
    ],
    questions: [
      t("pa1", "Der ___ Hund liegt unter dem Baum. (schlafen)", "Partizip I + ending", "schlafende", "schlafen → schlafend + -e (der, Nominativ masculine)."),
      t("pa2", "Das ___ Ei schmeckt gut. (kochen)", "Partizip II + ending", "gekochte", "kochen → gekocht + -e (das, Nominativ neuter)."),
      t("pa3", "Die ___ Tasche wurde gefunden. (stehlen)", "Partizip II + ending", "gestohlene", "stehlen is irregular: gestohlen + -e."),
      c("pa4", "Which one is a Partizip I?", ["laufend", "gelaufen", "zu laufen", "gelaufene"], "laufend", "Partizip I = infinitive + -d."),
      t("pa5", "Der ___ Mann wartet am Bahnhof. (warten)", "Partizip I + ending", "wartende", "warten → wartend + -e."),
      t("pa6", "Das ___ Auto ist sehr teuer. (kaufen)", "Partizip II + ending", "gekaufte", "kaufen → gekauft + -e."),
    ],
  },
];
