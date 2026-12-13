import type { TopicDef } from "../types";
import { c, t } from "./helpers";

export const a1: TopicDef[] = [
  {
    id: "artikel",
    level: "A1",
    title: "Artikel und Genus",
    summary: "der, die, das, ein, eine: forms and clues for the gender.",
    rule: [
      "Every German noun has a gender: masculine (der), feminine (die) or neuter (das). Learn the article together with each noun.",
      "The plural article is always die.",
      "In the Akkusativ only the masculine changes: der → den, ein → einen.",
      "Clues: -ung, -heit, -keit, -schaft, -tät, -ion → die; -chen, -lein → das; -ismus, -ling → der.",
    ],
    lesson: [
      {
        type: "table",
        title: "Articles in the Nominativ and Akkusativ",
        head: ["", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ (the)", "der", "die", "das", "die"],
          ["Akkusativ (the)", "den", "die", "das", "die"],
          ["Nominativ (a)", "ein", "eine", "ein", "–"],
          ["Akkusativ (a)", "einen", "eine", "ein", "–"],
        ],
        note: "Only the masculine is different in the Akkusativ.",
      },
      {
        type: "table",
        title: "Gender clues from the ending",
        head: ["Ending", "Article", "Examples"],
        rows: [
          ["-ung, -heit, -keit", "die", "die Wohnung, die Gesundheit, die Möglichkeit"],
          ["-schaft, -tät, -ion", "die", "die Freundschaft, die Universität, die Nation"],
          ["-chen, -lein", "das", "das Mädchen, das Fräulein"],
          ["-ismus, -ling", "der", "der Tourismus, der Frühling"],
        ],
        note: "These are strong tendencies, not laws. Always learn the article with the noun.",
      },
      {
        type: "examples",
        title: "In sentences",
        items: [
          { de: "Der Mann trinkt Kaffee.", en: "The man drinks coffee.", note: "subject: Nominativ" },
          { de: "Ich sehe den Mann.", en: "I see the man.", note: "object: Akkusativ, der → den" },
          { de: "Ich habe eine Schwester.", en: "I have a sister." },
          { de: "Das Mädchen spielt im Park.", en: "The girl plays in the park.", note: "-chen → das" },
        ],
      },
      { type: "tip", body: "Learn nouns as a phrase: der Tisch, die Lampe, das Buch. Never learn Tisch alone." },
    ],
    questions: [
      c("ar1", "Ich habe ___ Bruder.", ["ein", "einen", "eine", "einem"], "einen", "Bruder is masculine. As a direct object it is in the Akkusativ: ein → einen.", "akk"),
      c("ar2", "Das ist ___ Lehrerin.", ["ein", "einen", "eine", "einem"], "eine", "Lehrerin is feminine. Nominativ: eine.", "nom"),
      c("ar3", "___ Zeitung ist neu.", ["Der", "Die", "Das", "Den"], "Die", "Zeitung ends in -ung, so it is feminine: die Zeitung.", "nom"),
      c("ar4", "___ Mädchen spielt im Park.", ["Der", "Die", "Das", "Den"], "Das", "Nouns ending in -chen are neuter, even for girls: das Mädchen.", "nom"),
      c("ar5", "Ich sehe ___ Hund.", ["der", "den", "die", "das"], "den", "Hund is masculine and a direct object → Akkusativ: den.", "akk"),
      c("ar6", "Ich kaufe ___ Auto.", ["ein", "einen", "eine", "einem"], "ein", "Auto is neuter. The neuter Akkusativ looks like the Nominativ: ein Auto.", "akk"),
    ],
  },
  {
    id: "sein-haben",
    level: "A1",
    title: "sein und haben",
    summary: "The two most important verbs, fully conjugated.",
    rule: [
      "sein and haben are irregular. They are also the auxiliary verbs of the Perfekt.",
      "sein links the subject to a noun, adjective, profession, origin or age: Ich bin Student. Er ist 26.",
      "haben takes a direct object (Akkusativ) and appears in set phrases: Hunger haben, Durst haben, Zeit haben.",
    ],
    lesson: [
      {
        type: "table",
        title: "Präsens",
        head: ["Person", "sein", "haben"],
        rows: [
          ["ich", "bin", "habe"],
          ["du", "bist", "hast"],
          ["er / sie / es", "ist", "hat"],
          ["wir", "sind", "haben"],
          ["ihr", "seid", "habt"],
          ["sie / Sie", "sind", "haben"],
        ],
      },
      {
        type: "examples",
        items: [
          { de: "Ich bin Softwareentwickler.", en: "I am a software developer." },
          { de: "Wir haben Hunger.", en: "We are hungry.", note: "Hunger haben" },
          { de: "Er ist 26 Jahre alt.", en: "He is 26 years old." },
          { de: "Sie hat einen Bruder.", en: "She has a brother." },
        ],
      },
      { type: "warn", body: "Age uses sein, not haben: Ich bin 26 (not Ich habe 26). Feelings like hunger and thirst use haben: Ich habe Durst." },
    ],
    questions: [
      t("sh1", "Ich ___ Student. (sein)", "ich-form", "bin", "sein → ich bin."),
      t("sh2", "Du ___ Hunger. (haben)", "du-form", "hast", "haben → du hast."),
      t("sh3", "Er ___ aus Indien. (sein)", "er-form", "ist", "sein → er ist."),
      t("sh4", "Wir ___ ein Auto. (haben)", "wir-form", "haben", "haben → wir haben."),
      t("sh5", "Ihr ___ müde. (sein)", "ihr-form", "seid", "sein → ihr seid."),
      t("sh6", "Sie (she) ___ zwei Kinder. (haben)", "sie, singular", "hat", "haben → sie hat (third person singular)."),
    ],
  },
  {
    id: "praesens",
    level: "A1",
    lesson: [
      {
        type: "table",
        title: "Präsens: regular and changing verbs",
        head: ["Person", "lernen", "arbeiten", "fahren", "sprechen", "lesen"],
        rows: [
          ["ich", "lerne", "arbeite", "fahre", "spreche", "lese"],
          ["du", "lernst", "arbeitest", "fährst", "sprichst", "liest"],
          ["er / sie / es", "lernt", "arbeitet", "fährt", "spricht", "liest"],
          ["wir", "lernen", "arbeiten", "fahren", "sprechen", "lesen"],
          ["ihr", "lernt", "arbeitet", "fahrt", "sprecht", "lest"],
          ["sie / Sie", "lernen", "arbeiten", "fahren", "sprechen", "lesen"],
        ],
        note: "Vowel changes (fahren → fährst, sprechen → sprichst, lesen → liest) only happen for du and er/sie/es.",
      },
      {
        type: "table",
        title: "W-Fragen: the verb comes second",
        head: ["Question word", "Asks for", "Example"],
        rows: [
          ["Wer?", "person", "Wer wohnt hier?"],
          ["Was?", "thing", "Was machst du?"],
          ["Wo?", "place", "Wo wohnst du?"],
          ["Woher?", "origin", "Woher kommst du?"],
          ["Wohin?", "direction", "Wohin fährst du?"],
          ["Wann?", "time", "Wann kommst du?"],
          ["Wie?", "manner", "Wie heißt du?"],
          ["Warum?", "reason", "Warum lernst du Deutsch?"],
        ],
      },
      { type: "warn", body: "Stems ending in -t or -d add an extra -e before -st/-t: du arbeitest, er arbeitet, ihr arbeitet." },
    ],
    questions: [
      t("pr7", "Du ___ im Büro. (arbeiten)", "du-form", "arbeitest", "Stems ending in -t add an extra -e before the ending: du arbeitest."),
      t("pr8", "Er ___ ein Buch. (lesen)", "er-form, vowel change", "liest", "lesen changes e → ie: du liest, er liest."),
    ],
  },
  {
    id: "negation",
    level: "A1",
    title: "Negation: nicht und kein",
    summary: "When to use kein and when to use nicht.",
    rule: [
      "kein negates a noun that has ein- or no article: Ich habe kein Auto. Wir haben keine Zeit.",
      "nicht negates verbs, adjectives, adverbs and nouns with a definite article or possessive: Ich komme nicht. Das ist nicht mein Buch.",
      "kein is declined like ein: kein, keine, keinen (Akk masculine), keine (plural).",
    ],
    lesson: [
      {
        type: "table",
        title: "kein",
        head: ["", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "kein", "keine", "kein", "keine"],
          ["Akkusativ", "keinen", "keine", "kein", "keine"],
        ],
      },
      {
        type: "table",
        title: "kein or nicht?",
        head: ["Use", "When", "Example"],
        rows: [
          ["kein", "noun with ein-word or no article", "Ich habe kein Auto. Wir haben keine Zeit."],
          ["nicht", "verb, adjective, adverb", "Ich komme nicht. Er ist nicht müde."],
          ["nicht", "noun with der/die/das or mein/dein", "Das ist nicht mein Buch."],
        ],
      },
      {
        type: "examples",
        items: [
          { de: "Ich habe keinen Hund.", en: "I don't have a dog.", note: "Hund is masculine, Akkusativ → keinen" },
          { de: "Das ist kein Auto, das ist ein Motorrad.", en: "That's not a car, it's a motorcycle." },
          { de: "Ich arbeite heute nicht.", en: "I'm not working today.", note: "nicht comes at the end here" },
        ],
      },
    ],
    questions: [
      c("ne1", "Ich habe ___ Zeit.", ["nicht", "kein", "keine", "keinen"], "keine", "Zeit is feminine and has no article → keine Zeit.", "akk"),
      c("ne2", "Das ist ___ Auto. Das ist ein Motorrad.", ["kein", "keine", "nicht", "keinen"], "kein", "Auto is neuter and would take ein → kein Auto.", "nom"),
      c("ne3", "Ich habe ___ Hund.", ["nicht", "kein", "keine", "keinen"], "keinen", "Hund is masculine, direct object → keinen.", "akk"),
      c("ne4", "Ich komme heute ___.", ["nicht", "kein", "keine", "keinen"], "nicht", "A verb is negated with nicht, not kein."),
      c("ne5", "Er ist ___ müde.", ["nicht", "kein", "keine", "keinen"], "nicht", "Adjectives are negated with nicht."),
      t("ne6", "Sie haben ___ Kinder.", "kein-word, plural", "keine", "Plural with no article → keine Kinder.", "akk"),
    ],
  },
];
