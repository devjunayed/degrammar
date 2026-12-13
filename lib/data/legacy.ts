// Generated from the first version's curated questions. Edit freely.
import type { QuestionInput } from "../types";

export const legacy = {
 "kasus": {
  "title": "Akkusativ und Dativ",
  "summary": "Which case does the verb or preposition ask for?",
  "rule": [
   "Akkusativ answers wen/was? Dativ answers wem?",
   "Always Dativ: mit, von, zu, bei, aus, nach, seit; verbs like helfen, gehören.",
   "Always Akkusativ: für, durch, gegen, ohne, um.",
   "der → den (Akk) → dem (Dat). die → die → der. das → das → dem."
  ],
  "questions": [
   {
    "id": "k1",
    "type": "choice",
    "case": "dat",
    "prompt": "Ich gebe ___ Kind einen Apfel.",
    "options": [
     "das",
     "dem",
     "des",
     "den"
    ],
    "answer": "dem",
    "explanation": "geben takes the person in the Dativ (wem?) and the thing in the Akkusativ. Kind is neuter: das → dem."
   },
   {
    "id": "k2",
    "type": "choice",
    "case": "akk",
    "prompt": "Ich sehe ___ Hund im Park.",
    "options": [
     "den",
     "dem",
     "der",
     "des"
    ],
    "answer": "den",
    "explanation": "sehen takes the Akkusativ. Hund is masculine: der → den."
   },
   {
    "id": "k3",
    "type": "choice",
    "case": "dat",
    "prompt": "Sie hilft ___ Freundin.",
    "options": [
     "ihre",
     "ihrer",
     "ihren",
     "ihr"
    ],
    "answer": "ihrer",
    "explanation": "helfen always takes the Dativ. Freundin is feminine: die → der, so ihre → ihrer."
   },
   {
    "id": "k4",
    "type": "type",
    "case": "dat",
    "prompt": "Wir fahren mit ___ Bus in die Stadt.",
    "hint": "Article: der Bus",
    "answer": "dem",
    "explanation": "mit always takes the Dativ. Bus is masculine: der → dem."
   },
   {
    "id": "k5",
    "type": "type",
    "case": "akk",
    "prompt": "Ich warte auf ___ Zug.",
    "hint": "Article: der Zug",
    "answer": "den",
    "explanation": "warten auf + Akkusativ. Zug is masculine: der → den."
   },
   {
    "id": "k6",
    "type": "choice",
    "case": "dat",
    "prompt": "Das Buch gehört ___ Lehrerin.",
    "options": [
     "die",
     "der",
     "den",
     "dem"
    ],
    "answer": "der",
    "explanation": "gehören takes the Dativ. Lehrerin is feminine: die → der."
   },
   {
    "id": "k7",
    "type": "choice",
    "case": "akk",
    "prompt": "Das ist ein Geschenk für ___ Mutter.",
    "options": [
     "meine",
     "meiner",
     "meinen",
     "mein"
    ],
    "answer": "meine",
    "explanation": "für always takes the Akkusativ. For feminine nouns the Akkusativ looks the same as the Nominativ: meine Mutter."
   }
  ]
 },
 "wechselpraepositionen": {
  "title": "Wechselpräpositionen",
  "summary": "Wohin? Akkusativ. Wo? Dativ.",
  "rule": [
   "Two-way prepositions: an, auf, hinter, in, neben, über, unter, vor, zwischen.",
   "Movement to a place (wohin?) → Akkusativ: legen, stellen, setzen, hängen, gehen.",
   "Position (wo?) → Dativ: liegen, stehen, sitzen, hängen, sein."
  ],
  "questions": [
   {
    "id": "w1",
    "type": "choice",
    "case": "akk",
    "prompt": "Ich lege das Buch auf ___ Tisch.",
    "options": [
     "den",
     "dem",
     "der",
     "das"
    ],
    "answer": "den",
    "explanation": "legen = movement to a place (wohin?) → Akkusativ. Tisch is masculine: den."
   },
   {
    "id": "w2",
    "type": "choice",
    "case": "dat",
    "prompt": "Das Buch liegt auf ___ Tisch.",
    "options": [
     "den",
     "dem",
     "der",
     "das"
    ],
    "answer": "dem",
    "explanation": "liegen = position (wo?) → Dativ. Tisch is masculine: dem."
   },
   {
    "id": "w3",
    "type": "type",
    "case": "akk",
    "prompt": "Er hängt das Bild an ___ Wand.",
    "hint": "Article: die Wand",
    "answer": "die",
    "explanation": "hängen (transitive, someone hangs it up) = wohin? → Akkusativ. Wand is feminine: die."
   },
   {
    "id": "w4",
    "type": "type",
    "case": "dat",
    "prompt": "Das Bild hängt an ___ Wand.",
    "hint": "Article: die Wand",
    "answer": "der",
    "explanation": "hängen (intransitive, it is hanging there) = wo? → Dativ. Wand is feminine: der."
   },
   {
    "id": "w5",
    "type": "choice",
    "case": "akk",
    "prompt": "Wir gehen heute Abend in ___ Kino.",
    "options": [
     "das",
     "dem",
     "den",
     "der"
    ],
    "answer": "das",
    "explanation": "gehen = movement (wohin?) → Akkusativ. Kino is neuter: das."
   },
   {
    "id": "w6",
    "type": "choice",
    "case": "dat",
    "prompt": "Wir waren gestern in ___ Kino.",
    "options": [
     "das",
     "dem",
     "den",
     "der"
    ],
    "answer": "dem",
    "explanation": "sein = position (wo?) → Dativ. Kino is neuter: dem (in everyday German: im Kino)."
   },
   {
    "id": "w7",
    "type": "choice",
    "case": "akk",
    "prompt": "Die Katze springt auf ___ Sofa.",
    "options": [
     "das",
     "dem",
     "den",
     "der"
    ],
    "answer": "das",
    "explanation": "springen auf (to a place, wohin?) → Akkusativ. Sofa is neuter: das."
   }
  ]
 },
 "satzstellung": {
  "title": "Satzstellung",
  "summary": "Where does the verb go?",
  "rule": [
   "Main clause: the conjugated verb is in position 2.",
   "Subordinate clause (dass, weil, ob, wenn …): the conjugated verb goes to the end.",
   "Modal verbs and Perfekt: the infinitive or Partizip II goes to the end.",
   "If a subordinate clause comes first, the main clause starts with its verb."
  ],
  "questions": [
   {
    "id": "s1",
    "type": "choice",
    "prompt": "Which sentence is correct?",
    "options": [
     "Ich weiß, dass er kommt morgen.",
     "Ich weiß, dass er morgen kommt.",
     "Ich weiß, dass kommt er morgen."
    ],
    "answer": "Ich weiß, dass er morgen kommt.",
    "explanation": "After dass the conjugated verb goes to the end of the clause."
   },
   {
    "id": "s2",
    "type": "choice",
    "prompt": "Which sentence is correct?",
    "options": [
     "Heute ich gehe ins Kino.",
     "Heute gehe ich ins Kino.",
     "Heute ins Kino gehe ich."
    ],
    "answer": "Heute gehe ich ins Kino.",
    "explanation": "The conjugated verb stays in position 2. If Heute is first, the subject moves after the verb."
   },
   {
    "id": "s3",
    "type": "choice",
    "prompt": "Which sentence is correct?",
    "options": [
     "Weil ich müde bin, gehe ich ins Bett.",
     "Weil ich müde bin, ich gehe ins Bett.",
     "Weil ich bin müde, gehe ich ins Bett."
    ],
    "answer": "Weil ich müde bin, gehe ich ins Bett.",
    "explanation": "The weil-clause sends bin to the end. Since that clause fills position 1, the main clause continues with its verb: gehe ich."
   },
   {
    "id": "s4",
    "type": "type",
    "prompt": "Ich habe gestern einen Film ___.",
    "hint": "Partizip II of sehen",
    "answer": "gesehen",
    "explanation": "In the Perfekt, haben is in position 2 and the Partizip II goes to the end."
   },
   {
    "id": "s5",
    "type": "type",
    "prompt": "Ich muss heute lange ___.",
    "hint": "Infinitive of arbeiten",
    "answer": "arbeiten",
    "explanation": "With a modal verb (müssen), the infinitive goes to the end."
   },
   {
    "id": "s6",
    "type": "type",
    "prompt": "Ich möchte wissen, ob du heute Zeit ___.",
    "hint": "haben, du-form",
    "answer": "hast",
    "explanation": "After ob the conjugated verb goes to the end: ob du heute Zeit hast."
   },
   {
    "id": "s7",
    "type": "type",
    "prompt": "Kannst du mir sagen, wo der Bahnhof ___?",
    "hint": "sein, er/es-form",
    "answer": "ist",
    "explanation": "The question word wo starts a subordinate clause, so the verb goes to the end: wo der Bahnhof ist."
   }
  ]
 },
 "perfekt": {
  "title": "Perfekt: haben oder sein",
  "summary": "Choose the auxiliary and form the Partizip II.",
  "rule": [
   "Most verbs use haben.",
   "sein: movement from A to B (fahren, gehen, fliegen) and change of state (aufstehen, einschlafen, schmelzen). Also sein and bleiben.",
   "Movement verbs take haben if there is an Akkusativ object: Ich habe das Auto gefahren."
  ],
  "questions": [
   {
    "id": "p1",
    "type": "choice",
    "prompt": "Ich ___ nach Berlin gefahren.",
    "options": [
     "habe",
     "bin",
     "hat",
     "ist"
    ],
    "answer": "bin",
    "explanation": "fahren here is movement from A to B → sein. Subject is ich: bin."
   },
   {
    "id": "p2",
    "type": "choice",
    "prompt": "Wir ___ gestern Pizza gegessen.",
    "options": [
     "haben",
     "sind",
     "hat",
     "ist"
    ],
    "answer": "haben",
    "explanation": "essen takes haben. Subject is wir: haben."
   },
   {
    "id": "p3",
    "type": "choice",
    "prompt": "Er ___ um 7 Uhr aufgestanden.",
    "options": [
     "hat",
     "ist",
     "habe",
     "bin"
    ],
    "answer": "ist",
    "explanation": "aufstehen is a change of position → sein. Subject is er: ist."
   },
   {
    "id": "p4",
    "type": "choice",
    "prompt": "Sie ___ lange geschlafen.",
    "options": [
     "hat",
     "ist",
     "haben",
     "sind"
    ],
    "answer": "hat",
    "explanation": "schlafen describes a state, not a change, so it takes haben. Subject is sie (singular): hat."
   },
   {
    "id": "p5",
    "type": "choice",
    "prompt": "Das Eis ___ geschmolzen.",
    "options": [
     "hat",
     "ist",
     "haben",
     "sind"
    ],
    "answer": "ist",
    "explanation": "schmelzen is a change of state → sein."
   },
   {
    "id": "p6",
    "type": "type",
    "prompt": "Ich habe Wasser ___. (trinken)",
    "hint": "Partizip II",
    "answer": "getrunken",
    "explanation": "trinken is irregular: trinken – trank – getrunken."
   },
   {
    "id": "p7",
    "type": "type",
    "prompt": "Er hat mir ein Buch ___. (bringen)",
    "hint": "Partizip II",
    "answer": "gebracht",
    "explanation": "bringen is irregular: bringen – brachte – gebracht."
   }
  ]
 },
 "adjektivendungen": {
  "title": "Adjektivendungen",
  "summary": "Nominativ, Akkusativ and Dativ, singular.",
  "rule": [
   "After der/die/das: Nominativ is -e. Akkusativ is -e (feminine, neuter) or -en (masculine). Dativ is -en.",
   "After ein/eine: ein-words do not show the gender for masculine and neuter Nominativ, so the adjective does: ein neuer Mann, ein neues Kind.",
   "Feminine Nominativ and Akkusativ: -e. Dativ singular: -en."
  ],
  "questions": [
   {
    "id": "a1",
    "type": "choice",
    "case": "nom",
    "prompt": "Das ist ein ___ Mann. (neu)",
    "options": [
     "neue",
     "neuer",
     "neuen",
     "neues"
    ],
    "answer": "neuer",
    "explanation": "ein + masculine Nominativ: ein shows no ending, so the adjective takes -er."
   },
   {
    "id": "a2",
    "type": "choice",
    "case": "nom",
    "prompt": "Der ___ Mann wohnt hier. (alt)",
    "options": [
     "alte",
     "alter",
     "alten",
     "altes"
    ],
    "answer": "alte",
    "explanation": "der + Nominativ singular: the article already shows the case, so the adjective takes -e."
   },
   {
    "id": "a3",
    "type": "choice",
    "case": "akk",
    "prompt": "Ich sehe einen ___ Hund. (groß)",
    "options": [
     "große",
     "großer",
     "großen",
     "großes"
    ],
    "answer": "großen",
    "explanation": "Masculine Akkusativ (einen) → adjective ending -en."
   },
   {
    "id": "a4",
    "type": "type",
    "case": "dat",
    "prompt": "Wir fahren mit dem ___ Auto. (alt)",
    "hint": "Dativ singular",
    "answer": "alten",
    "explanation": "In the Dativ singular the adjective takes -en."
   },
   {
    "id": "a5",
    "type": "choice",
    "case": "nom",
    "prompt": "Sie ist eine ___ Frau. (schön)",
    "options": [
     "schöne",
     "schöner",
     "schönen",
     "schönes"
    ],
    "answer": "schöne",
    "explanation": "Feminine Nominativ → -e."
   },
   {
    "id": "a6",
    "type": "type",
    "case": "nom",
    "prompt": "Das ist ein ___ Kind. (klein)",
    "hint": "Write the full word: klein + ending",
    "answer": "kleines",
    "explanation": "ein + neuter Nominativ: the adjective takes -es."
   }
  ]
 },
 "konjunktiv-2": {
  "title": "Konjunktiv II",
  "summary": "Wishes, unreal conditions and polite requests.",
  "rule": [
   "Unreal condition: Wenn ich Zeit hätte, würde ich lesen.",
   "Frequent forms: wäre, hätte, könnte, würde + infinitive.",
   "Past: hätte/wäre + Partizip II: Wenn er das gewusst hätte, wäre er gekommen.",
   "Polite requests: Könnten Sie mir helfen?"
  ],
  "questions": [
   {
    "id": "j1",
    "type": "choice",
    "prompt": "Wenn ich mehr Zeit hätte, ___ ich mehr lesen.",
    "options": [
     "würde",
     "wurde",
     "werde",
     "wäre"
    ],
    "answer": "würde",
    "explanation": "würde + infinitive expresses the unreal result. wurde is Präteritum of werden; it does not fit here."
   },
   {
    "id": "j2",
    "type": "choice",
    "prompt": "Wenn ich reich ___, würde ich viel reisen.",
    "options": [
     "wäre",
     "war",
     "würde",
     "hätte"
    ],
    "answer": "wäre",
    "explanation": "sein in the Konjunktiv II is wäre. Using würde sein is possible but wäre is the normal form."
   },
   {
    "id": "j3",
    "type": "choice",
    "prompt": "Ich ___ gern ein Eis.",
    "options": [
     "hätte",
     "habe",
     "hatte",
     "würde"
    ],
    "answer": "hätte",
    "explanation": "Ich hätte gern … is the polite way to order or ask for something."
   },
   {
    "id": "j4",
    "type": "choice",
    "prompt": "Which is the most polite request?",
    "options": [
     "Kannst du mir helfen?",
     "Hilf mir!",
     "Könnten Sie mir bitte helfen?",
     "Du musst mir helfen."
    ],
    "answer": "Könnten Sie mir bitte helfen?",
    "explanation": "Konjunktiv II (könnten) + bitte + the formal Sie is the most polite."
   },
   {
    "id": "j5",
    "type": "choice",
    "prompt": "Wenn er das gewusst ___, wäre er gekommen.",
    "options": [
     "hätte",
     "wäre",
     "würde",
     "hat"
    ],
    "answer": "hätte",
    "explanation": "Unreal past: hätte + Partizip II. wissen takes haben: hätte gewusst."
   },
   {
    "id": "j6",
    "type": "choice",
    "prompt": "Wenn ich du ___, würde ich das nicht machen.",
    "options": [
     "wäre",
     "bin",
     "war",
     "würde"
    ],
    "answer": "wäre",
    "explanation": "Wenn ich du wäre … is the standard way to give advice."
   },
   {
    "id": "j7",
    "type": "type",
    "prompt": "Wenn wir mehr Geld ___, würden wir ein Haus kaufen. (haben)",
    "hint": "Konjunktiv II, wir-form",
    "answer": "hätten",
    "explanation": "haben → hätte, and the wir-form is hätten."
   }
  ]
 },
 "praesens": {
  "title": "Präsens und Verbposition",
  "summary": "Verb endings and the position of the verb in questions.",
  "rule": [
   "Endings: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en.",
   "Some verbs change their vowel for du and er/sie/es: sprechen → du sprichst, er spricht; fahren → er fährt.",
   "W-questions: question word, then the verb: Wo wohnst du?"
  ],
  "questions": [
   {
    "id": "pr1",
    "type": "type",
    "prompt": "Ich ___ in Dhaka. (wohnen)",
    "hint": "ich-form",
    "answer": "wohne",
    "explanation": "Stem wohn- + ending -e for ich."
   },
   {
    "id": "pr2",
    "type": "type",
    "prompt": "Du ___ gern Fußball. (spielen)",
    "hint": "du-form",
    "answer": "spielst",
    "explanation": "Stem spiel- + ending -st for du."
   },
   {
    "id": "pr3",
    "type": "type",
    "prompt": "Er ___ jeden Tag Kaffee. (trinken)",
    "hint": "er-form",
    "answer": "trinkt",
    "explanation": "Stem trink- + ending -t for er/sie/es."
   },
   {
    "id": "pr4",
    "type": "type",
    "prompt": "Wir ___ Deutsch. (lernen)",
    "hint": "wir-form",
    "answer": "lernen",
    "explanation": "wir uses the infinitive form: lernen."
   },
   {
    "id": "pr5",
    "type": "type",
    "prompt": "Er ___ gut Deutsch. (sprechen)",
    "hint": "er-form, vowel change",
    "answer": "spricht",
    "explanation": "sprechen changes e → i for du and er/sie/es: du sprichst, er spricht."
   },
   {
    "id": "pr6",
    "type": "choice",
    "prompt": "Which question is correct?",
    "options": [
     "Wo wohnst du?",
     "Wo du wohnst?",
     "Wo wohnt du?"
    ],
    "answer": "Wo wohnst du?",
    "explanation": "After the question word the conjugated verb comes next, then the subject. For du the ending is -st."
   }
  ]
 },
 "modalverben": {
  "title": "Modalverben",
  "summary": "können, müssen, dürfen, wollen, möchten.",
  "rule": [
   "The modal verb is conjugated in position 2; the infinitive of the main verb goes to the end.",
   "ich/er/sie/es have no ending: ich muss, er kann, ich darf, er will.",
   "möchte is the polite form of wollen: ich möchte, du möchtest, wir möchten."
  ],
  "questions": [
   {
    "id": "m1",
    "type": "type",
    "prompt": "Ich ___ heute lange arbeiten. (müssen)",
    "hint": "ich-form",
    "answer": "muss",
    "explanation": "müssen → ich muss (no -e ending)."
   },
   {
    "id": "m2",
    "type": "type",
    "prompt": "Du ___ hier nicht rauchen. (dürfen)",
    "hint": "du-form",
    "answer": "darfst",
    "explanation": "dürfen → du darfst (vowel change ü → a)."
   },
   {
    "id": "m3",
    "type": "type",
    "prompt": "Er ___ sehr gut schwimmen. (können)",
    "hint": "er-form",
    "answer": "kann",
    "explanation": "können → er kann (no ending, vowel change ö → a)."
   },
   {
    "id": "m4",
    "type": "type",
    "prompt": "Wir ___ morgen ins Kino gehen. (wollen)",
    "hint": "wir-form",
    "answer": "wollen",
    "explanation": "wollen → wir wollen."
   },
   {
    "id": "m5",
    "type": "choice",
    "prompt": "Which sentence is correct?",
    "options": [
     "Ich kann gut Deutsch sprechen.",
     "Ich kann sprechen gut Deutsch.",
     "Ich spreche kann gut Deutsch."
    ],
    "answer": "Ich kann gut Deutsch sprechen.",
    "explanation": "The modal verb is in position 2, the infinitive sprechen goes to the end."
   },
   {
    "id": "m6",
    "type": "type",
    "prompt": "Ich ___ gern ein Eis. (möchten)",
    "hint": "ich-form",
    "answer": "möchte",
    "explanation": "möchten → ich möchte."
   }
  ]
 },
 "relativsaetze": {
  "title": "Relativsätze",
  "summary": "der, die, das, dem, deren: choosing the relative pronoun.",
  "rule": [
   "The relative pronoun takes its gender and number from the noun it refers to.",
   "Its case comes from its role inside the relative clause (subject → Nominativ, object → Akkusativ, after helfen → Dativ).",
   "Masculine: der / den / dem / dessen. Feminine: die / die / der / deren. Neuter: das / das / dem / dessen.",
   "The conjugated verb goes to the end of the relative clause."
  ],
  "questions": [
   {
    "id": "r1",
    "type": "choice",
    "case": "nom",
    "prompt": "Das ist der Mann, ___ neben mir wohnt.",
    "options": [
     "der",
     "den",
     "dem",
     "dessen"
    ],
    "answer": "der",
    "explanation": "Mann is masculine. Inside the clause the pronoun is the subject of wohnt → Nominativ: der."
   },
   {
    "id": "r2",
    "type": "choice",
    "case": "akk",
    "prompt": "Das ist die Frau, ___ ich gestern gesehen habe.",
    "options": [
     "die",
     "der",
     "den",
     "deren"
    ],
    "answer": "die",
    "explanation": "Frau is feminine. The pronoun is the object of gesehen → Akkusativ feminine: die."
   },
   {
    "id": "r3",
    "type": "choice",
    "case": "akk",
    "prompt": "Das Buch, ___ ich lese, ist spannend.",
    "options": [
     "das",
     "dem",
     "den",
     "dessen"
    ],
    "answer": "das",
    "explanation": "Buch is neuter. The pronoun is the object of lese → Akkusativ neuter: das."
   },
   {
    "id": "r4",
    "type": "choice",
    "case": "dat",
    "prompt": "Der Kollege, ___ ich helfe, ist neu.",
    "options": [
     "der",
     "den",
     "dem",
     "dessen"
    ],
    "answer": "dem",
    "explanation": "Kollege is masculine. helfen takes the Dativ → dem."
   },
   {
    "id": "r5",
    "type": "choice",
    "prompt": "Which sentence is correct?",
    "options": [
     "Das ist der Mann, der in Berlin wohnt.",
     "Das ist der Mann, der wohnt in Berlin."
    ],
    "answer": "Das ist der Mann, der in Berlin wohnt.",
    "explanation": "In a relative clause the conjugated verb goes to the end."
   },
   {
    "id": "r6",
    "type": "choice",
    "case": "gen",
    "prompt": "Das ist die Kollegin, ___ Auto kaputt ist.",
    "options": [
     "die",
     "der",
     "deren",
     "dessen"
    ],
    "answer": "deren",
    "explanation": "'Whose' needs the Genitiv. Kollegin is feminine → deren."
   }
  ]
 },
 "passiv": {
  "title": "Passiv",
  "summary": "werden + Partizip II, in different tenses.",
  "rule": [
   "Präsens: werden + Partizip II: Das Auto wird repariert.",
   "Präteritum: wurde + Partizip II: Das Haus wurde 1990 gebaut.",
   "Perfekt: sein + Partizip II + worden: Das Paket ist geliefert worden.",
   "With a modal verb: modal + Partizip II + werden: Das Problem muss gelöst werden."
  ],
  "questions": [
   {
    "id": "ps1",
    "type": "choice",
    "prompt": "Das Auto ___ repariert.",
    "options": [
     "wird",
     "werden",
     "ist",
     "wurde"
    ],
    "answer": "wird",
    "explanation": "Präsens Passiv, singular subject: wird + Partizip II."
   },
   {
    "id": "ps2",
    "type": "choice",
    "prompt": "Die Briefe ___ geschrieben.",
    "options": [
     "wird",
     "werden",
     "ist",
     "sind"
    ],
    "answer": "werden",
    "explanation": "Präsens Passiv, plural subject: werden + Partizip II."
   },
   {
    "id": "ps3",
    "type": "choice",
    "prompt": "Das Haus ___ 1990 gebaut.",
    "options": [
     "wird",
     "wurde",
     "ist",
     "hat"
    ],
    "answer": "wurde",
    "explanation": "A completed action in the past → Präteritum Passiv: wurde + Partizip II."
   },
   {
    "id": "ps4",
    "type": "type",
    "prompt": "Das Paket ist gestern geliefert ___.",
    "hint": "Perfekt Passiv: ends with worden",
    "answer": "worden",
    "explanation": "Perfekt Passiv: sein + Partizip II + worden."
   },
   {
    "id": "ps5",
    "type": "choice",
    "prompt": "Which sentence is the Passiv of 'Man baut hier ein Haus'?",
    "options": [
     "Hier wird ein Haus gebaut.",
     "Hier ist ein Haus gebaut.",
     "Hier hat ein Haus gebaut."
    ],
    "answer": "Hier wird ein Haus gebaut.",
    "explanation": "The process is expressed with werden + Partizip II. 'ist gebaut' describes a finished state instead."
   },
   {
    "id": "ps6",
    "type": "type",
    "prompt": "Das Problem muss schnell gelöst ___.",
    "hint": "Infinitive of werden",
    "answer": "werden",
    "explanation": "Passiv with a modal verb: modal + Partizip II + werden."
   }
  ]
 },
 "genitiv": {
  "title": "Genitiv",
  "summary": "Possession and prepositions like wegen, trotz, während.",
  "rule": [
   "Genitiv articles: masculine/neuter des (+ -(e)s on the noun), feminine and plural der.",
   "Typical prepositions with the Genitiv: wegen, trotz, während, statt.",
   "Everyday spoken German often uses von + Dativ instead."
  ],
  "questions": [
   {
    "id": "g1",
    "type": "choice",
    "case": "gen",
    "prompt": "Das ist das Auto ___ Lehrers.",
    "options": [
     "des",
     "dem",
     "den",
     "der"
    ],
    "answer": "des",
    "explanation": "Masculine Genitiv: des Lehrers (the noun gets -s)."
   },
   {
    "id": "g2",
    "type": "choice",
    "case": "gen",
    "prompt": "Das Haus ___ Frau ist groß.",
    "options": [
     "der",
     "die",
     "den",
     "des"
    ],
    "answer": "der",
    "explanation": "Feminine Genitiv: der Frau."
   },
   {
    "id": "g3",
    "type": "choice",
    "case": "gen",
    "prompt": "Wegen ___ schlechten Wetters bleiben wir zu Hause.",
    "options": [
     "des",
     "dem",
     "der",
     "das"
    ],
    "answer": "des",
    "explanation": "wegen takes the Genitiv. Wetter is neuter: des schlechten Wetters."
   },
   {
    "id": "g4",
    "type": "type",
    "case": "gen",
    "prompt": "Trotz ___ Regens gehen wir spazieren.",
    "hint": "Article: der Regen",
    "answer": "des",
    "explanation": "trotz takes the Genitiv. Regen is masculine: des Regens."
   },
   {
    "id": "g5",
    "type": "choice",
    "case": "gen",
    "prompt": "Die Bücher ___ Kinder liegen hier.",
    "options": [
     "der",
     "den",
     "die",
     "des"
    ],
    "answer": "der",
    "explanation": "Plural Genitiv: der Kinder."
   }
  ]
 },
 "konjunktiv-1": {
  "title": "Indirekte Rede (Konjunktiv I)",
  "summary": "Reporting what someone said.",
  "rule": [
   "Konjunktiv I is formed from the infinitive stem + endings: er habe, er sei, er komme.",
   "If the Konjunktiv I form is identical to the Präsens (typically ich, wir, sie plural), Konjunktiv II is used instead: sie hätten, wir kämen.",
   "Common in news and formal writing; spoken German often just uses the Indikativ."
  ],
  "questions": [
   {
    "id": "ki1",
    "type": "choice",
    "prompt": "Er sagt: „Ich habe keine Zeit.“ → Er sagt, er ___ keine Zeit.",
    "options": [
     "habe",
     "hat",
     "haben",
     "hatte"
    ],
    "answer": "habe",
    "explanation": "Indirect speech with er: Konjunktiv I of haben is habe."
   },
   {
    "id": "ki2",
    "type": "choice",
    "prompt": "Sie sagt: „Er ist krank.“ → Sie sagt, er ___ krank.",
    "options": [
     "sei",
     "ist",
     "war",
     "bin"
    ],
    "answer": "sei",
    "explanation": "Konjunktiv I of sein: er sei."
   },
   {
    "id": "ki3",
    "type": "type",
    "prompt": "Er sagt: „Ich komme morgen.“ → Er sagt, er ___ morgen.",
    "hint": "Konjunktiv I, er-form",
    "answer": "komme",
    "explanation": "Konjunktiv I: stem komm- + -e → er komme (differs from the Indikativ kommt)."
   },
   {
    "id": "ki4",
    "type": "type",
    "prompt": "Sie sagen: „Wir haben Hunger.“ → Sie sagen, sie ___ Hunger.",
    "hint": "Konjunktiv II, because Konjunktiv I is identical to the Präsens here",
    "answer": "hätten",
    "explanation": "Konjunktiv I of sie (plural) = haben, identical to the Indikativ. So Konjunktiv II is used: hätten."
   }
  ]
 }
} as unknown as Record<string, { title: string; summary: string; rule: string[]; questions: QuestionInput[] }>;
