import { EXACT } from "./explain-exact";

// Pattern-based Bengali for the explanations under quiz questions. Only closed, formulaic sentences are covered;
// anything else is returned as null so the English text is shown unchanged.
const W = "([\\p{L}\\-]+)";
const WS = "([\\p{L}\\-]+(?: [\\p{L}\\-]+)*)";
const GEN: Record<string, string> = { masculine: "পুংলিঙ্গ", feminine: "স্ত্রীলিঙ্গ", neuter: "ক্লীবলিঙ্গ", plural: "বহুবচন", singular: "একবচন", Plural: "বহুবচন" };
const g = (x: string) => GEN[x] ?? x;
const TRANS: Record<string, string> = { transitive: "সকর্মক", intransitive: "অকর্মক" };

type Rule = [RegExp, (m: RegExpMatchArray) => string];
const p = (src: string, fn: (m: RegExpMatchArray) => string): Rule => [new RegExp("^" + src + "$", "u"), fn];

const RULES: Rule[] = [
  // case after verb / preposition
  p(`${WS} takes the (Nominativ|Akkusativ|Dativ|Genitiv)`, (m) => `${m[1]} ${m[2]} নেয়`),
  p(`${WS} always takes the (Nominativ|Akkusativ|Dativ|Genitiv)`, (m) => `${m[1]} সবসময় ${m[2]} নেয়`),
  p(`${WS} takes the (Nominativ|Akkusativ|Dativ|Genitiv); kein negates the noun`, (m) => `${m[1]} ${m[2]} নেয়; kein noun-টিকে নেতিবাচক করে`),
  p(`${WS} takes the (Nominativ|Akkusativ|Dativ|Genitiv): (.+) → (\\S+)`, (m) => `${m[1]} ${m[2]} নেয়: ${m[3]} → ${m[4]}`),
  p(`${WS} takes the (Nominativ|Akkusativ|Dativ|Genitiv) in the Perfekt`, (m) => `${m[1]} Perfekt-এ ${m[2]} নেয়`),
  p(`${WS} is ${W} \\(${W} ${WS}\\), (Nominativ|Akkusativ|Dativ|Genitiv) → (\\S+)`, (m) => `${m[1]} ${g(m[2])} (${m[3]} ${m[4]}), ${m[5]} → ${m[6]}`),
  p(`${WS} is ${W} \\(${W} ${WS}\\), (Nominativ|Akkusativ|Dativ|Genitiv) → (\\S+)`, (m) => `${m[1]} ${g(m[2])} (${m[3]} ${m[4]}), ${m[5]} → ${m[6]}`),
  p(`${WS} is (masculine|feminine|neuter) → (\\S+)`, (m) => `${m[1]} ${g(m[2])} → ${m[3]}`),
  p(`${WS} is (masculine|feminine|neuter), (Nominativ|Akkusativ|Dativ|Genitiv) → (\\S+)`, (m) => `${m[1]} ${g(m[2])}, ${m[3]} → ${m[4]}`),
  p("The subject is in the Nominativ", () => "কর্তা Nominativ-এ থাকে"),
  p("The subject is in the Nominativ, even after the verb", () => "ক্রিয়ার পরে এলেও কর্তা Nominativ-এ থাকে"),
  p("Subject \\(Nominativ\\): kein is declined like ein", () => "কর্তা (Nominativ): kein-এর রূপ ein-এর মতো বদলায়"),
  // movement / position
  p(`${WS} = movement(?: \\((transitive|intransitive)(?:, [^)]*)?\\))? \\(wohin\\?\\) → Akkusativ`, (m) => `${m[1]} = গতি${m[2] ? ` (${TRANS[m[2]]})` : ""} (wohin?) → Akkusativ`),
  p(`${WS} \\((transitive|intransitive)\\) = movement \\(wohin\\?\\) → Akkusativ`, (m) => `${m[1]} (${TRANS[m[2]]}) = গতি (wohin?) → Akkusativ`),
  p(`${WS} \\((transitive|intransitive)\\) = position \\(wo\\?\\) → Dativ`, (m) => `${m[1]} (${TRANS[m[2]]}) = অবস্থান (wo?) → Dativ`),
  p(`${WS} = position \\(wo\\?\\) → Dativ`, (m) => `${m[1]} = অবস্থান (wo?) → Dativ`),
  p(`${WS} = movement \\(wohin\\?\\) → Akkusativ`, (m) => `${m[1]} = গতি (wohin?) → Akkusativ`),
  p(`${WS} = movement to a place \\(wohin\\?\\) → Akkusativ`, (m) => `${m[1]} = কোথাও যাওয়ার গতি (wohin?) → Akkusativ`),
  p(`${WS} = position \\(wo\\?\\) → Dativ`, (m) => `${m[1]} = অবস্থান (wo?) → Dativ`),
  p("hängen \\(transitive, someone hangs it up\\) = wohin\\? → Akkusativ", () => "hängen (সকর্মক, কেউ ঝুলিয়ে দেয়) = wohin? → Akkusativ"),
  p("hängen \\(intransitive, it is hanging there\\) = wo\\? → Dativ", () => "hängen (অকর্মক, ঝুলে আছে) = wo? → Dativ"),
  // negation
  p("A noun without article is negated with kein \\(declined like ein\\)", () => "article ছাড়া noun-কে kein দিয়ে নেতিবাচক করা হয় (ein-এর মতো রূপ বদলায়)"),
  p("A noun with ein or no article is negated with kein", () => "ein বা article ছাড়া noun-কে kein দিয়ে নেতিবাচক করা হয়"),
  p("A noun without article is negated with kein \\(declined like ein\\)", () => "article ছাড়া noun-কে kein দিয়ে নেতিবাচক করা হয় (ein-এর মতো রূপ বদলায়)"),
  p("Subject \\(Nominativ\\): kein is declined like ein", () => "কর্তা (Nominativ): kein-এর রূপ ein-এর মতো বদলায়"),
  p("Plural with no article → keine Kinder", () => "article ছাড়া বহুবচন → keine Kinder"),
  // verb last
  p(`After ${WS} the conjugated verb goes to the end: (\\S+)`, (m) => `${m[1]}-এর পরে পরিবর্তিত ক্রিয়া শেষে যায়: ${m[2]}`),
  p(`After ${WS} the verb goes to the end of the clause`, (m) => `${m[1]}-এর পরে ক্রিয়া উপবাক্যের শেষে যায়`),
  p("The verb stays in position 2; the subject moves behind it", () => "ক্রিয়া ২ নম্বর অবস্থানে থাকে; কর্তা তার পিছনে চলে যায়"),
  p("W-question: question word, then the verb in the correct form: (\\S+)", (m) => `W-প্রশ্ন: প্রশ্নসূচক শব্দ, তারপর সঠিক রূপে ক্রিয়া: ${m[1]}`),
  p("Yes/no question: verb in position 1: (.+)", (m) => `হ্যাঁ/না প্রশ্ন: ক্রিয়া ১ নম্বর অবস্থানে: ${m[1]}`),
  // modal / separable / perfekt
  p(`${W} → ${WS} (\\S+)\\. The infinitive goes to the end`, (m) => `${m[1]} → ${m[2]} ${m[3]}। infinitive শেষে যায়`),
  p(`${W} → ${W} (\\S+)\\. The infinitive goes to the end`, (m) => `${m[1]} → ${m[2]} ${m[3]}। infinitive শেষে যায়`),
  p(`${W} takes (haben|sein) in the Perfekt: (movement or change of state|no movement from A to B)`, (m) => `${m[1]} Perfekt-এ ${m[2]} নেয়: ${m[3] === "no movement from A to B" ? "এক জায়গা থেকে অন্য জায়গায় যাওয়া নেই" : "গতি বা অবস্থার পরিবর্তন"}`),
  p(`${W} takes (haben|sein), so the (unreal past|Plusquamperfekt) is (\\S+) \\+ Partizip II`, (m) => `${m[1]} ${m[2]} নেয়, তাই ${m[3] === "unreal past" ? "অবাস্তব অতীত" : "Plusquamperfekt"} হয় ${m[4]} + Partizip II`),
  p(`${W} is separable: the prefix ${W} goes to the end`, (m) => `${m[1]} ভাঙা ক্রিয়া: উপসর্গ ${m[2]} শেষে যায়`),
  p(`The prefix of ${W} goes to the end of the main clause`, (m) => `${m[1]}-এর উপসর্গ মূল বাক্যের শেষে যায়`),
  p("With a modal verb a separable verb stays together as an infinitive", () => "Modalverb থাকলে ভাঙা ক্রিয়া infinitive হয়ে একসঙ্গে থাকে"),
  p(`${W} → ${W} \\(ge- between prefix and stem\\)`, (m) => `${m[1]} → ${m[2]} (উপসর্গ ও ধাতুর মাঝে ge-)`),
  p("The prefix of (\\S+) goes to the end of the main clause", (m) => `${m[1]}-এর উপসর্গ মূল বাক্যের শেষে যায়`),
  p(`werden → ${WS} (\\S+), the infinitive ${W} goes to the end`, (m) => `werden → ${m[1]} ${m[2]}, infinitive ${m[3]} শেষে যায়`),
  p("In the Perfekt a modal verb with another verb uses a double infinitive: \\.\\.\\. (.+)", (m) => `Perfekt-এ অন্য ক্রিয়ার সঙ্গে modalverb-এ দ্বিগুণ infinitive বসে: ... ${m[1]}`),
  p("würde \\+ infinitive: (.+)", (m) => `würde + infinitive: ${m[1]}`),
  p("Perfekt Passiv: sein \\+ Partizip II \\+ worden", () => "Perfekt Passiv: sein + Partizip II + worden"),
  p("The infinitive goes to the end", () => "infinitive শেষে যায়"),
  p("(\\d+)\\. → (\\S+) \\(nominative after der\\)", (m) => `${m[1]}. → ${m[2]} (der-এর পরে Nominativ)`),
  p("(\\d+)\\. → (\\S+)\\(?e?n?\\)?", (m) => `${m[1]}. → ${m[2]}`),
  p(`The verb follows directly after ${W}`, (m) => `${m[1]}-এর ঠিক পরেই ক্রিয়া আসে`),
  p(`After ${W} → (\\S+)`, (m) => `${m[1]}-এর পরে → ${m[2]}`),
  p(`${W} is irregular: (.+)`, (m) => `${m[1]} অনিয়মিত: ${m[2]}`),
  p(`${WS} takes the (Nominativ|Akkusativ|Dativ|Genitiv): (\\S+)`, (m) => `${m[1]} ${m[2]} নেয়: ${m[3]}`),
  p(`Separable verb: (.+)`, (m) => `ভাঙা ক্রিয়া: ${m[1]}`),
  p(`n-noun, (Akkusativ|Dativ|Genitiv): (\\S+)`, (m) => `n-noun, ${m[1]}: ${m[2]}`),
  p(`${W} → ${W} \\+ (\\S+) \\(Nominativ plural after die\\)`, (m) => `${m[1]} → ${m[2]} + ${m[3]} (die-এর পরে Nominativ বহুবচন)`),
  p(`${W} → ${W}! \\(du-form without -st; the final -e is optional\\)`, (m) => `${m[1]} → ${m[2]}! (du-রূপ, -st ছাড়া; শেষের -e ঐচ্ছিক)`),
  p(`(Präsens|Präteritum) Passiv, (singular|plural) subject: (\\S+) \\+ Partizip II`, (m) => `${m[1]} Passiv, ${g(m[2])} কর্তা: ${m[3]} + Partizip II`),
  // adjective endings
  p(`After (der/die/das|ein), (masculine|feminine|neuter) (Nominativ|Akkusativ|Dativ|Genitiv): (\\S+)`, (m) => `${m[1]}-এর পরে, ${g(m[2])} ${m[3]}: ${m[4]}`),
  p(`${W} → ${W}: After der/die in the Nominativ: -e`, (m) => `${m[1]} → ${m[2]}: der/die-এর পরে Nominativ-এ: -e`),
  p(`${W} → ${W}: After ein \\(masculine Nominativ\\): -er; after eine: -e`, (m) => `${m[1]} → ${m[2]}: ein-এর পরে (পুং Nominativ): -er; eine-এর পরে: -e`),
  p(`${W} → ${W}: Akkusativ: einen … -en \\(masculine\\), eine … -e \\(feminine\\)`, (m) => `${m[1]} → ${m[2]}: Akkusativ: einen … -en (পুংলিঙ্গ), eine … -e (স্ত্রীলিঙ্গ)`),
  p(`${W} → ${W}: Dativ singular: -en`, (m) => `${m[1]} → ${m[2]}: একবচন Dativ: -en`),
  // pronouns
  p(`${W} takes the (Akkusativ|Dativ): (.+) → (\\S+)`, (m) => `${m[1]} ${m[2]} নেয়: ${m[3]} → ${m[4]}`),
  p(`sich ${W}: the reflexive pronoun for ${W} is ${W} \\(Akkusativ\\)`, (m) => `sich ${m[1]}: ${m[2]}-এর reflexive সর্বনাম ${m[3]} (Akkusativ)`),
  p("With another Akkusativ object \\((.+)\\) the reflexive pronoun is Dativ: (\\S+)", (m) => `আরেকটি Akkusativ কর্ম (${m[1]}) থাকলে reflexive সর্বনাম Dativ হয়: ${m[2]}`),
  p("A pronoun object comes before a noun object", () => "সর্বনাম কর্ম noun কর্মের আগে আসে"),
  p("Two pronouns: Akkusativ first, then Dativ", () => "দুটি সর্বনাম: আগে Akkusativ, তারপর Dativ"),
  p("Te-Ka-Mo-Lo: time, reason, manner, place", () => "Te-Ka-Mo-Lo: সময়, কারণ, পদ্ধতি, স্থান"),
  p("Pronoun before noun", () => "noun-এর আগে সর্বনাম"),
  // comparison, imperative, n-noun, genitive
  p("Equal comparison: so … wie", () => "সম তুলনা: so … wie"),
  p(`${W} → ${W} \\(irregular\\)`, (m) => `${m[1]} → ${m[2]} (অনিয়মিত)`),
  p(`${W} → ${W} \\(\\+ als\\)`, (m) => `${m[1]} → ${m[2]} (+ als)`),
  p(`${W} → ${W}! \\(du-form without -st\\)`, (m) => `${m[1]} → ${m[2]}! (du-রূপ, -st ছাড়া)`),
  p(`${W} → ${W}! \\(du-form without -st; the final -e is optional\\)`, (m) => `${m[1]} → ${m[2]}! (du-রূপ, -st ছাড়া; শেষের -e ঐচ্ছিক)`),
  p(`${W} → ${W}! \\(same as the ihr-form\\)`, (m) => `${m[1]} → ${m[2]}! (ihr-রূপের মতোই)`),
  p(`${W} → ${W} Sie! \\(infinitive \\+ Sie\\)`, (m) => `${m[1]} → ${m[2]} Sie! (infinitive + Sie)`),
  p(`${W} is an n-noun: (Akkusativ|Dativ|Genitiv) → (\\S+)`, (m) => `${m[1]} একটি n-noun: ${m[2]} → ${m[3]}`),
  p(`${W} is an n-noun: the Akkusativ ends in (\\S+)`, (m) => `${m[1]} একটি n-noun: Akkusativ-এ শেষে ${m[2]}`),
  p(`Possession takes the Genitiv\\. ${W} is (masculine|feminine|neuter) → (\\S+)`, (m) => `মালিকানায় Genitiv বসে। ${m[1]} ${g(m[2])} → ${m[3]}`),
  p(`${W} takes the Genitiv\\. ${W} is (masculine|feminine|neuter) → (\\S+)`, (m) => `${m[1]} Genitiv নেয়। ${m[2]} ${g(m[3])} → ${m[4]}`),
  p("Plural Genitiv: der", () => "বহুবচন Genitiv: der"),
  p(`${WS} noun, (.+): (\\S+)`, (m) => `${g(m[1].toLowerCase())} noun, ${RELWHY(m[2])}: ${m[3]}`),
  // questions and relative
  p(`(Nominativ|Akkusativ|Dativ|Genitiv): (\\S+)`, (m) => `${m[1]}: ${m[2]}`),
  p(`City or country without article, (wohin|wo|woher)\\? → (\\S+)`, (m) => `শহর বা article ছাড়া দেশ, ${m[1]}? → ${m[2]}`),
  p(`A person as destination \\(wohin\\?\\) → zu`, () => "গন্তব্য মানুষ হলে (wohin?) → zu"),
  p(`At a person's place \\(wo\\?\\) → bei`, () => "কারও কাছে/বাড়িতে (wo?) → bei"),
  p(`Coming from a person \\(woher\\?\\) → von`, () => "কারও কাছ থেকে এলে (woher?) → von"),
  p(`${WS}: (wohin|wo|woher)\\? (in|aus) \\+ (Akkusativ|Dativ) → (.+)`, (m) => `${m[1]}: ${m[2]}? ${m[3]} + ${m[4]} → ${m[5]}`),
  // prepositional verbs
  p(`${WS} \\+ (Akkusativ|Dativ)`, (m) => `${m[1]} + ${m[2]}`),
  p(`${WS} → da\\(r\\)- \\+ preposition: (\\S+)`, (m) => `${m[1]} → da(r)- + preposition: ${m[2]}`),
  p(`${WS} → wo\\(r\\)- \\+ preposition: (\\S+)`, (m) => `${m[1]} → wo(r)- + preposition: ${m[2]}`),
];

function RELWHY(w: string): string {
  return w
    .replace(/^subject of (\S+) → Nominativ$/, "$1-এর কর্তা → Nominativ")
    .replace(/^object of (\S+) → Akkusativ$/, "$1-এর কর্ম → Akkusativ")
    .replace(/^(\S+) → Dativ$/, "$1 → Dativ")
    .replace("'whose' → Genitiv", "'যার' → Genitiv");
}

const ENGLISH = /\b(the|and|or|of|to|is|are|for|with|after|before|when|because|not|no|use|used|only|from|that|this|can|must|always|never|goes|verb|noun|case|comes|first|last|end|means|stays|same|also|then|each|every|both|either|takes|here|here)\b/i;

// Splits "A. B. C." into sentences without breaking on abbreviations like "z. B."
function sentences(text: string): string[] {
  return text.split(/(?<=[.?])\s+(?=[A-ZÄÖÜ"'„…])/u).map((s) => s.trim()).filter(Boolean);
}

function one(s: string): string | null {
  const t = s.replace(/[.]$/, "");
  for (const [re, fn] of RULES) {
    const m = t.match(re);
    if (m) return fn(m) + "।";
  }
  return ENGLISH.test(s) ? null : s; // German-only sentences need no translation
}

export function explainBn(text: string): string | null {
  if (EXACT[text]) return EXACT[text];
  const out: string[] = [];
  for (const s of sentences(text)) {
    const r = one(s);
    if (r === null) return null;
    out.push(r);
  }
  return out.join(" ");
}

// Short hints such as "du-form", "Partizip I + e" or "da(r)- word for warten auf".
const HINT_WORDS: [RegExp, string][] = [
  [/-form\b/g, "-রূপ"], [/\bsie = they\b/g, "sie = তারা"], [/\bsie \(she\)/g, "sie (সে)"], [/\bsie, singular\b/g, "sie, একবচন"],
  [/\bplural\b/g, "বহুবচন"], [/\bsingular\b/g, "একবচন"], [/\bmasculine\b/g, "পুংলিঙ্গ"], [/\bending\b/g, "প্রত্যয়"], [/\bsuffix\b/g, "প্রত্যয়"],
  [/^Infinitive of (\S+)$/, "$1-এর infinitive"], [/^(Konjunktiv I|Plusquamperfekt|Partizip II) of (\S+)/, "$2-এর $1"],
  [/^da\(r\)- word for (.+)$/, "$1-এর da(r)- শব্দ"], [/\bcapitalised noun\b/g, "বড় হাতের noun"], [/\bcapitalised\b/g, "বড় হাতের অক্ষরে"],
  [/\bcontracted form\b/g, "সংক্ষিপ্ত রূপ"], [/\bcontracted\b/g, "সংক্ষিপ্ত"], [/^connector$/, "সংযোজক"], [/\bdouble infinitive\b/g, "দ্বিগুণ infinitive"],
  [/^first part$/, "প্রথম অংশ"], [/^second part$/, "দ্বিতীয় অংশ"], [/^one word$/, "একটি শব্দ"], [/^two words$/, "দুটি শব্দ"], [/\bwith ordinal\b/g, ""],
  [/^ordinal \+ (e|en)$/, "ক্রমবাচক + $1"], [/^the prefix$/, "উপসর্গ"], [/^verb first$/, "ক্রিয়া আগে"], [/^verb$/, "ক্রিয়া"], [/^name in the Genitiv$/, "Genitiv-এ নাম"],
  [/^Superlativ after am$/, "am-এর পরে Superlativ"], [/^Write the full word: (.+) \+ ending$/, "পুরো শব্দটি লিখুন: $1 + প্রত্যয়"], [/^Write the full word: (.+) \+ প্রত্যয়$/, "পুরো শব্দটি লিখুন: $1 + প্রত্যয়"],
  [/^kein-word, plural$/, "kein-শব্দ, বহুবচন"], [/^yes\/no question: the verb comes first$/, "হ্যাঁ/না প্রশ্ন: ক্রিয়া আগে আসে"], [/^yes\/no question: ক্রিয়া আগে আসে$/, "হ্যাঁ/না প্রশ্ন: ক্রিয়া আগে আসে"],
  [/^Konjunktiv II, because Konjunktiv I is identical to the Präsens here$/, "Konjunktiv II, কারণ এখানে Konjunktiv I Präsens-এর সমান"], [/^Perfekt Passiv: ends with worden$/, "Perfekt Passiv: শেষে worden"],
  [/\bAccusative\b/g, "Akkusativ"], [/^(\S+) \+ ending$/, "$1 + প্রত্যয়"], [/\bunser \+ প্রত্যয়\b/g, "unser + প্রত্যয়"], [/\bunser \+ ending\b/g, "unser + প্রত্যয়"],
  [/^(Partizip I|Partizip II) \+ (e|en) \(plural\)$/, "$1 + $2 (বহুবচন)"], [/^(Partizip I|Partizip II) \+ প্রত্যয়$/, "$1 + প্রত্যয়"],
];
export function hintBn(text: string): string | null {
  if (text.length > 70 || /[.→]/.test(text)) return null;
  let out = text;
  for (const [re, to] of HINT_WORDS) out = out.replace(re, to);
  return out === text ? null : out;
}
