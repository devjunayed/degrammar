import type { QuestionInput } from "../../types";
import { cap, mcq, rng, shuffle, take, typ, uniq, type R } from "./core";

// Hand-written items. c: choice [prompt, answer, [3 wrong options], explanation]; t: typed [prompt, answer, hint, explanation, accept?]
type C = [string, string, string[], string];
type T = [string, string, string, string, string[]?];
const build = (seed: string, c: C[], t: T[]): QuestionInput[] => {
  const r = rng(seed);
  return uniq([...c.map(([p, a, d, e]) => mcq(r, p, a, d, e)), ...t.map(([p, a, h, e, acc]) => typ(p, a, h, e, undefined, acc))]);
};
const CONJ = ["weil", "denn", "deshalb", "obwohl", "dass", "wenn", "ob"];

const ZEIT_PREP: [string, string][] = [["7 Uhr", "um"], ["halb acht", "um"], ["Mitternacht", "um"], ["12 Uhr", "um"], ["Montag", "am"], ["Dienstag", "am"], ["Freitag", "am"], ["Wochenende", "am"], ["Morgen", "am"], ["Mittag", "am"], ["Nachmittag", "am"], ["Abend", "am"], ["5. Mai", "am"], ["1. Januar", "am"], ["Januar", "im"], ["Juli", "im"], ["Dezember", "im"], ["Sommer", "im"], ["Winter", "im"], ["Herbst", "im"], ["Frühling", "im"], ["Mai", "im"], ["der Nacht", "in"]];
function zeitPrep(seed: string): QuestionInput[] {
  const r = rng(seed);
  const T = ["Wir treffen uns ___ ", "Der Kurs beginnt ___ ", "Sie kommt ___ ", "Ich arbeite ___ "];
  return ZEIT_PREP.map(([x, a], i) => {
    const sentence = `${T[i % 4]}${x}.`;
    const why = a === "um" ? "Clock time → um." : a === "am" ? "Days, dates and parts of the day → am." : a === "im" ? "Months and seasons → im." : "The night is an exception: in der Nacht.";
    return mcq(r, sentence, a, ["um", "am", "im", "in"], why);
  });
}
function zeitangaben(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const D = ["einem Jahr", "zwei Jahren", "einem Monat", "drei Monaten", "einer Woche", "zwei Wochen", "einem Tag", "drei Tagen", "einer Stunde", "zwei Stunden"];
  const days = ["Montag", "Freitag", "Sonntag", "nächste Woche", "morgen", "Mitternacht"];
  const P = ["seit", "vor", "in", "für", "bis"];
  for (const d of take(r, D, 8)) {
    out.push(mcq(r, `Ich kenne ihn ___ ${d}.`, "seit", P, "seit + Dativ: it started in the past and still goes on."));
    out.push(mcq(r, `Ich habe ihn ___ ${d} getroffen.`, "vor", P, "vor + Dativ = ago."));
    out.push(mcq(r, `Der Kurs beginnt ___ ${d}.`, "in", P, "in + Dativ: counted from now into the future."));
    out.push(mcq(r, `Ich bleibe ___ ${d} in Berlin.`, "für", P, "für + Akkusativ: planned duration."));
  }
  for (const d of days) out.push(mcq(r, `Der Laden ist ___ ${d} geöffnet.`, "bis", P, "bis = until."));
  return uniq(out);
}
const KONN: C[] = [
  ["Ich bleibe zu Hause, ___ ich krank bin.", "weil", ["deshalb", "denn", "trotzdem"], "weil sends the verb to the end."],
  ["Ich bin krank, ___ bleibe ich zu Hause.", "deshalb", ["weil", "denn", "obwohl"], "deshalb is followed directly by the verb."],
  ["Ich bin müde, ___ gehe ich nicht ins Bett.", "trotzdem", ["deshalb", "weil", "denn"], "trotzdem = nevertheless; the verb follows directly."],
  ["Er geht spazieren, ___ es regnet.", "obwohl", ["deshalb", "trotzdem", "dass"], "obwohl = although, verb last."],
  ["Ich weiß, ___ du keine Zeit hast.", "dass", ["deshalb", "denn", "obwohl"], "dass introduces a content clause, verb last."],
  ["Wir bleiben zu Hause, ___ wir haben kein Geld.", "denn", ["weil", "dass", "obwohl"], "denn does not change the word order (haben stays in position 2 of its clause)."],
  ["Ich mache Sport, ___ ich fit bleibe.", "damit", ["denn", "deshalb", "trotzdem"], "damit = so that (purpose), verb last."],
  ["___ ich ein Kind war, wohnte ich in Dhaka.", "Als", ["Wenn", "Ob", "Dass"], "One past situation → als."],
  ["___ ich Zeit habe, lese ich ein Buch.", "Wenn", ["Als", "Ob", "Dass"], "Present or repeated → wenn."],
  ["Er fragt, ___ du kommst.", "ob", ["dass", "weil", "wenn"], "ob introduces an indirect yes/no question."],
  ["Ich möchte nicht Tee, ___ Kaffee.", "sondern", ["aber", "denn", "weil"], "sondern corrects a negation."],
  ["Das Hotel ist billig, ___ nicht schön.", "aber", ["sondern", "deshalb", "weil"], "aber = contrast."],
  ["Ich putze mir die Zähne, ___ ich ins Bett gehe.", "bevor", ["obwohl", "denn", "deshalb"], "bevor = before, verb last."],
  ["Ich war krank, ___ konnte ich nicht kommen.", "deshalb", ["weil", "denn", "obwohl"], "deshalb + verb directly after it."],
  ["Er kann nicht kommen, ___ er ist krank.", "denn", ["weil", "dass", "obwohl"], "denn: the verb stays in position 2."],
  ["Ich bleibe hier, ___ du zurückkommst.", "bis", ["seit", "obwohl", "deshalb"], "bis = until."],
];
const NEBEN_A2: C[] = [
  ["Ich bleibe zu Hause, ___ ich krank bin.", "weil", ["dass", "ob", "wenn"], "weil = reason."],
  ["Ich glaube, ___ er heute kommt.", "dass", ["weil", "ob", "wenn"], "dass introduces what someone thinks or says."],
  ["Ich weiß nicht, ___ er heute kommt.", "ob", ["dass", "weil", "wenn"], "ob = whether (yes/no question)."],
  ["___ es regnet, bleibe ich zu Hause.", "Wenn", ["Dass", "Ob", "Weil"], "wenn = condition."],
  ["Ich lerne Deutsch, ___ ich in Deutschland studieren möchte.", "weil", ["dass", "ob", "wenn"], "weil = reason, and the modal verb goes last: studieren möchte."],
  ["Ich bin müde, ___ ich früh aufstehen muss.", "weil", ["dass", "ob", "wenn"], "weil + modal verb at the end: aufstehen muss."],
  ["Sie sagt, ___ sie morgen nach Berlin fährt.", "dass", ["weil", "ob", "wenn"], "dass + verb last: fährt."],
  ["Which sentence is correct?", "Ich komme nicht, weil ich arbeiten muss.", ["Ich komme nicht, weil ich muss arbeiten.", "Ich komme nicht, weil muss ich arbeiten.", "Ich komme nicht, weil ich arbeiten."], "In a subordinate clause the modal verb goes to the very end."],
  ["Which sentence is correct?", "Ich weiß, dass er früh aufsteht.", ["Ich weiß, dass er früh steht auf.", "Ich weiß, dass er steht früh auf.", "Ich weiß, dass er früh auf steht."], "In a subordinate clause a separable verb is not split: aufsteht."],
  ["Which sentence is correct?", "Er sagt, dass er gestern gearbeitet hat.", ["Er sagt, dass er gestern hat gearbeitet.", "Er sagt, dass er hat gestern gearbeitet.", "Er sagt, dass er gestern gearbeitet."], "In the Perfekt the auxiliary goes last: gearbeitet hat."],
  ["Which sentence is correct?", "Wenn ich Zeit habe, rufe ich dich an.", ["Wenn ich Zeit habe, ich rufe dich an.", "Wenn ich habe Zeit, rufe ich dich an.", "Wenn ich Zeit habe, rufe dich ich an."], "After a wenn-clause the main clause starts with its verb."],
];
const INFZU_C: C[] = [
  ["Ich lerne Deutsch, ___ in Deutschland zu studieren.", "um", ["damit", "weil", "ohne"], "Same subject, purpose: um … zu."],
  ["Er geht zum Bäcker, ___ Brötchen zu kaufen.", "um", ["damit", "weil", "ohne"], "Purpose with the same subject: um … zu."],
  ["Sie spart Geld, ___ ein Auto zu kaufen.", "um", ["damit", "weil", "ohne"], "Purpose with the same subject: um … zu."],
  ["Ich rufe an, ___ einen Termin zu vereinbaren.", "um", ["damit", "weil", "ohne"], "Purpose: um … zu."],
  ["Ich erkläre es dir, ___ du es verstehst.", "damit", ["um", "ohne", "statt"], "Different subjects (ich, du): damit + full clause."],
  ["Sie hilft ihm, ___ er die Prüfung besteht.", "damit", ["um", "ohne", "statt"], "Different subjects: damit."],
  ["Ich schreibe es auf, ___ ich es nicht vergesse.", "damit", ["um", "ohne", "statt"], "damit + verb last (the subject is only the same by chance; um … zu would need no subject)."],
  ["Er ging weg, ___ sich zu verabschieden.", "ohne", ["um", "damit", "weil"], "ohne … zu = without doing something."],
  ["Er schläft, ___ zu lernen.", "statt", ["damit", "weil", "dass"], "statt … zu = instead of doing something."],
  ["Which sentence is correct?", "Ich muss heute arbeiten.", ["Ich muss heute zu arbeiten.", "Ich muss heute um zu arbeiten.", "Ich muss heute arbeiten zu."], "No zu after a modal verb."],
  ["Which sentence is correct?", "Er hat versucht, das Problem zu lösen.", ["Er hat versucht, das Problem lösen.", "Er hat versucht, das Problem zu lösen zu.", "Er hat versucht, das Problem um zu lösen."], "versuchen takes zu + infinitive."],
  ["Which sentence is correct?", "Sie geht schwimmen.", ["Sie geht zu schwimmen.", "Sie geht um zu schwimmen.", "Sie geht schwimmen zu."], "gehen + infinitive without zu."],
  ["Which sentence is correct?", "Ich helfe dir, den Text zu lesen.", ["Ich helfe dir, den Text lesen.", "Ich helfe dir, den Text zu lesen zu.", "Ich helfe dir, den Text um zu lesen."], "helfen + zu-infinitive clause."],
];
const INFZU_T: T[] = [
  ["Er hat vergessen, die Tür ___ schließen.", "zu", "one word", "vergessen takes zu + infinitive."],
  ["Ich versuche, früh ___ schlafen.", "zu", "one word", "versuchen takes zu + infinitive."],
  ["Es ist wichtig, jeden Tag ___ üben.", "zu", "one word", "es ist wichtig + zu-infinitive."],
  ["Hast du Lust, ins Kino ___ gehen?", "zu", "one word", "Lust haben + zu-infinitive."],
  ["Ich habe vor, nächstes Jahr in Deutschland ___ studieren.", "zu", "one word", "vorhaben + zu-infinitive."],
  ["Sie hört auf, ___ rauchen.", "zu", "one word", "aufhören + zu-infinitive."],
  ["Er fängt an, ___ lernen.", "zu", "one word", "anfangen + zu-infinitive."],
  ["Ich habe keine Lust, früh ___. (aufstehen)", "aufzustehen", "zu-infinitive", "Separable verb: zu between prefix and verb."],
  ["Es ist schwer, so früh ___. (aufstehen)", "aufzustehen", "zu-infinitive", "Separable verb: auf + zu + stehen."],
  ["Vergiss nicht, morgen ___. (anrufen)", "anzurufen", "zu-infinitive", "Separable verb: an + zu + rufen."],
  ["Ich habe vergessen, Brot ___. (einkaufen)", "einzukaufen", "zu-infinitive", "Separable verb: ein + zu + kaufen."],
  ["Er versucht, pünktlich ___. (ankommen)", "anzukommen", "zu-infinitive", "Separable verb: an + zu + kommen."],
  ["Sie plant, nach Köln ___. (umziehen)", "umzuziehen", "zu-infinitive", "Separable verb: um + zu + ziehen."],
  ["Es ist Zeit, die Kinder ___. (abholen)", "abzuholen", "zu-infinitive", "Separable verb: ab + zu + holen."],
];
const TEMP: C[] = [
  ["___ ich ein Kind war, wohnte ich in Dhaka.", "Als", ["Ob", "Dass", "Damit"], "A single time in the past → als."],
  ["___ ich Zeit habe, lese ich ein Buch.", "Wenn", ["Als", "Ob", "Damit"], "Present or repeated → wenn."],
  ["Ich warte hier, ___ du zurückkommst.", "bis", ["seit", "als", "ob"], "bis = until."],
  ["___ ich esse, sehe ich fern.", "Während", ["Seit", "Ob", "Dass"], "Two things at the same time → während."],
  ["___ ich gegessen hatte, ging ich spazieren.", "Nachdem", ["Bis", "Ob", "Dass"], "nachdem = after (with Plusquamperfekt)."],
  ["Ich putze mir die Zähne, ___ ich ins Bett gehe.", "bevor", ["seit", "ob", "dass"], "bevor = before."],
  ["___ ich in Berlin wohne, lerne ich Deutsch.", "Seit", ["Bis", "Ob", "Dass"], "seit(dem) = ever since."],
  ["Immer ___ ich ihn sehe, lächelt er.", "wenn", ["als", "ob", "dass"], "Repeated event → wenn."],
  ["Which sentence is correct?", "Nachdem ich gegessen hatte, ging ich spazieren.", ["Nachdem ich hatte gegessen, ging ich spazieren.", "Nachdem ich gegessen hatte, ich ging spazieren.", "Nachdem ich gegessen hatte, spazieren ging ich."], "Verb last in the nachdem-clause; the main clause starts with its verb."],
  ["Which sentence is correct?", "Bevor ich gehe, rufe ich an.", ["Bevor ich gehe, ich rufe an.", "Bevor ich gehe, rufe an ich.", "Bevor gehe ich, rufe ich an."], "After the bevor-clause the main clause starts with its verb."],
];
const COND: C[] = [
  ["___ es regnet, bleibe ich zu Hause.", "Wenn", ["Dass", "Obwohl", "Ob"], "A condition → wenn."],
  ["___ du Hilfe brauchst, ruf mich an.", "Falls", ["Dass", "Obwohl", "Weil"], "falls = in case."],
  ["Beeil dich, ___ verpasst du den Zug.", "sonst", ["wenn", "dass", "ob"], "sonst = otherwise, verb in position 2."],
  ["Ich komme, ___ du mich einlädst.", "wenn", ["dass", "obwohl", "weil"], "wenn = if."],
  ["Du kannst gehen, ___ du willst.", "wenn", ["dass", "ob", "weil"], "wenn = if."],
  ["Which sentence is correct?", "Wenn ich Zeit habe, komme ich.", ["Wenn ich Zeit habe, ich komme.", "Wenn ich habe Zeit, komme ich.", "Wenn ich Zeit habe, komme ich nicht."], "The main clause after a wenn-clause starts with its verb."],
  ["Which sentence is correct?", "Falls es regnet, nehme ich einen Schirm.", ["Falls es regnet, ich nehme einen Schirm.", "Falls es regnet nehme, ich einen Schirm.", "Falls regnet es, nehme ich einen Schirm."], "falls sends the verb to the end."],
  ["Which sentence is correct?", "Regnet es, bleibe ich zu Hause.", ["Regnet es, ich bleibe zu Hause.", "Es regnet, bleibe ich zu Hause.", "Regnet es, zu Hause bleibe ich."], "Without wenn the verb comes first, and the main clause also starts with its verb."],
  ["Which sentence is correct?", "Hast du Zeit, kommen wir.", ["Hast du Zeit, wir kommen.", "Du hast Zeit, kommen wir.", "Hast du Zeit, wir kommen nicht."], "Verb first in both parts."],
];
const COND_T: T[] = [
  ["Wenn ich Zeit ___, würde ich kommen. (haben)", "hätte", "Konjunktiv II", "Unreal condition: hätte."],
  ["Wenn ich du ___, würde ich das nicht tun. (sein)", "wäre", "Konjunktiv II", "Unreal condition: wäre."],
  ["Wenn er Geld ___, würde er ein Auto kaufen. (haben)", "hätte", "Konjunktiv II", "Unreal condition: hätte."],
];
const ZWEI: T[] = [
  ["Er hat weder Geld ___ Zeit.", "noch", "second part", "weder … noch"], ["Sie isst weder Fleisch ___ Fisch.", "noch", "second part", "weder … noch"], ["Ich mag weder Tee ___ Kaffee.", "noch", "second part", "weder … noch"],
  ["Wir fahren entweder mit dem Zug ___ mit dem Bus.", "oder", "second part", "entweder … oder"], ["Du kannst entweder heute ___ morgen kommen.", "oder", "second part", "entweder … oder"],
  ["Er spricht sowohl Deutsch ___ auch Englisch.", "als", "second part", "sowohl … als auch"], ["Sie mag sowohl Katzen ___ auch Hunde.", "als", "second part", "sowohl … als auch"], ["Er spricht sowohl Deutsch als ___ Englisch.", "auch", "second part", "sowohl … als auch"],
  ["Sie ist nicht nur klug, ___ auch fleißig.", "sondern", "second part", "nicht nur … sondern auch"], ["Er ist nicht nur nett, sondern ___ klug.", "auch", "second part", "nicht nur … sondern auch"], ["Das Hotel ist nicht ___ billig, sondern auch gut.", "nur", "first part", "nicht nur … sondern auch"],
  ["Das Essen ist zwar teuer, ___ es schmeckt gut.", "aber", "second part", "zwar … aber"], ["Ich bin zwar müde, ___ ich komme mit.", "aber", "second part", "zwar … aber"], ["Er ist ___ jung, aber sehr erfahren.", "zwar", "first part", "zwar … aber"],
  ["Je mehr ich lerne, ___ besser verstehe ich.", "desto", "second part", "je … desto + comparative"], ["Je älter er wird, ___ ruhiger wird er.", "desto", "second part", "je … desto"], ["___ mehr ich übe, desto besser werde ich.", "Je", "first part", "je … desto"],
  ["Je länger ich warte, desto ___ werde ich. (nervös)", "nervöser", "comparative", "je … desto + comparative"], ["Je früher du kommst, desto ___ ist es. (gut)", "besser", "comparative", "gut → besser"],
  ["Einerseits ist die Stadt laut, ___ ist sie lebendig.", "andererseits", "second part", "einerseits … andererseits"], ["___ ist die Wohnung teuer, andererseits liegt sie zentral.", "Einerseits", "first part", "einerseits … andererseits"],
  ["Wir haben weder ___ Auto noch ein Fahrrad.", "ein", "article", "weder … noch: no extra negation, so ein Auto (not kein)"], ["Er kommt entweder heute oder ___ Montag.", "am", "preposition", "entweder … oder, am Montag"],
  ["Sie ist sowohl Ärztin ___ auch Mutter.", "als", "second part", "sowohl … als auch"], ["Es ist nicht nur kalt, ___ auch windig.", "sondern", "second part", "nicht nur … sondern auch"],
];
const PASSERS: T[] = [
  ["Das Fenster lässt sich ___. (öffnen)", "öffnen", "infinitive", "sich lassen + infinitive."], ["Dieses Problem lässt sich ___. (lösen)", "lösen", "infinitive", "sich lassen + infinitive."], ["Der Text lässt sich gut ___. (lesen)", "lesen", "infinitive", "sich lassen + infinitive."],
  ["Das Gerät lässt sich leicht ___. (bedienen)", "bedienen", "infinitive", "sich lassen + infinitive."], ["Die Datei lässt sich nicht ___. (öffnen)", "öffnen", "infinitive", "sich lassen + infinitive."],
  ["Das Problem ___ sich lösen. (lassen)", "lässt", "er/es-form", "sich lassen → es lässt sich."], ["Die Tür ___ sich nicht schließen. (lassen)", "lässt", "er/es-form", "sich lassen → die Tür lässt sich."],
  ["Der Text ist leicht ___ verstehen.", "zu", "one word", "sein + zu + infinitive."], ["Die Rechnung ist sofort ___ bezahlen.", "zu", "one word", "sein + zu + infinitive."], ["Das ist nicht ___ ändern.", "zu", "one word", "sein + zu + infinitive."],
  ["Das Formular ist bis Freitag ___. (abgeben)", "abzugeben", "zu-infinitive", "Separable verb: ab + zu + geben."], ["Die Tür ist nicht ___. (öffnen)", "zu öffnen", "zu + infinitive", "sein + zu + infinitive."],
  ["Das Wasser ist trink___.", "bar", "suffix", "-bar = can be …-ed."], ["Das Ziel ist erreich___.", "bar", "suffix", "erreichbar = can be reached."], ["Der Fehler ist sicht___.", "bar", "suffix", "sichtbar = visible."], ["Das Problem ist lös___.", "bar", "suffix", "lösbar = can be solved."],
  ["Die Regel ist leicht verständ___.", "lich", "suffix", "verständlich = understandable."],
];
const PASSERS_C: C[] = [
  ["Das Problem lässt sich lösen. means:", "It can be solved.", ["It must be solved.", "It was solved.", "Nobody solves it."], "sich lassen + infinitive = can be done."],
  ["Das Formular ist auszufüllen. means:", "It must be filled out.", ["It was filled out.", "It cannot be filled out.", "It fills itself out."], "sein + zu + infinitive = must/can be done."],
  ["Das Problem ist nicht zu lösen. means:", "It cannot be solved.", ["It was not solved.", "It must not be solved.", "It solves itself."], "nicht zu + infinitive = cannot be done."],
  ["Which sentence describes a state?", "Das Fenster ist geöffnet.", ["Das Fenster wird geöffnet.", "Das Fenster lässt sich öffnen.", "Man öffnet das Fenster."], "sein + Partizip II describes the result."],
  ["Which has the same meaning as 'Man kann das lösen'?", "Das lässt sich lösen.", ["Das wurde gelöst.", "Das muss gelöst werden.", "Das hat gelöst."], "sich lassen = can be done."],
];
const NOMI: T[] = [
  ["___ des Regens bleiben wir zu Hause. (weil es regnet)", "Wegen", "preposition", "weil → wegen + Genitiv."], ["___ des Regens gehen wir spazieren. (obwohl es regnet)", "Trotz", "preposition", "obwohl → trotz + Genitiv."],
  ["___ des Films haben wir gegessen. (während der Film lief)", "Während", "preposition", "während → während + Genitiv."], ["___ dem Essen gehen wir spazieren. (nachdem wir gegessen haben)", "Nach", "preposition", "nachdem → nach + Dativ."],
  ["___ Lernen macht er Pausen. (bei + dem)", "Beim", "contracted form", "bei + dem = beim."], ["Sie entscheidet sich. → Die ___ ist gefallen.", "Entscheidung", "noun", "entscheiden → die Entscheidung."],
  ["Er beginnt. → Der ___ ist um acht.", "Beginn", "noun", "beginnen → der Beginn."], ["Er kommt an. → Seine ___ ist um acht.", "Ankunft", "noun", "ankommen → die Ankunft."],
  ["Das ändert sich. → Die ___ ist groß.", "Veränderung", "noun", "verändern → die Veränderung."], ["Er erklärt es. → Die ___ ist gut.", "Erklärung", "noun", "erklären → die Erklärung."],
  ["Wir lösen das Problem. → Die ___ des Problems.", "Lösung", "noun", "lösen → die Lösung."], ["Wir bereiten uns vor. → Die ___ dauert lange.", "Vorbereitung", "noun", "vorbereiten → die Vorbereitung."],
  ["Sie lädt uns ein. → Die ___ kam gestern.", "Einladung", "noun", "einladen → die Einladung."], ["Wir fahren ab. → Die ___ ist um 9 Uhr.", "Abfahrt", "noun", "abfahren → die Abfahrt."],
  ["Er bewirbt sich. → Seine ___ ist fertig.", "Bewerbung", "noun", "sich bewerben → die Bewerbung."], ["Sie meldet sich an. → Die ___ ist online.", "Anmeldung", "noun", "sich anmelden → die Anmeldung."],
  ["Man entwickelt etwas. → Die ___ dauert Jahre.", "Entwicklung", "noun", "entwickeln → die Entwicklung."], ["Wir lernen. → Das ___ macht Spaß.", "Lernen", "noun", "lernen → das Lernen."],
  ["Er untersucht es. → Die ___ dauert lange.", "Untersuchung", "noun", "untersuchen → die Untersuchung."], ["Er fährt. → Die ___ dauert zwei Stunden.", "Fahrt", "noun", "fahren → die Fahrt."],
];
const NOMI_C: C[] = [
  ["Noun style of 'Während er studierte, …':", "Während seines Studiums, …", ["Während sein Studium, …", "Wegen seines Studiums, …", "Während er Studium, …"], "während + Genitiv."],
  ["Noun style of 'Weil er krank ist, …':", "Wegen seiner Krankheit, …", ["Weil seiner Krankheit, …", "Trotz seiner Krankheit, …", "Wegen er krank, …"], "weil → wegen + Genitiv."],
  ["Noun style of 'Obwohl es kalt ist, …':", "Trotz der Kälte, …", ["Wegen der Kälte, …", "Trotz die Kälte, …", "Obwohl der Kälte, …"], "obwohl → trotz + Genitiv."],
  ["Which noun belongs to 'sich entscheiden'?", "die Entscheidung", ["der Entscheiden", "das Entschied", "die Entscheid"], "-ung nouns are feminine."],
];
const KB2_C: C[] = [
  ["Er war krank. ___ ging er zur Arbeit.", "Dennoch", ["Weil", "Dass", "Damit"], "Concession → dennoch."],
  ["Es gab einen Fehler. ___ muss der Test wiederholt werden.", "Folglich", ["Obwohl", "Dennoch", "Zwar"], "Result → folglich."],
  ["Das Hotel ist günstig. ___ liegt es zentral.", "Zudem", ["Hingegen", "Sonst", "Wenn"], "Addition → zudem."],
  ["Du musst lernen, ___ bestehst du die Prüfung nicht.", "andernfalls", ["weil", "dass", "obwohl"], "otherwise → andernfalls."],
  ["Das Produkt ist billig, ___ ist die Qualität schlecht.", "allerdings", ["zudem", "folglich", "somit"], "Contrast → allerdings."],
  ["Er hat nicht gelernt. ___ hat er die Prüfung nicht bestanden.", "Somit", ["Dennoch", "Obwohl", "Hingegen"], "Result → somit."],
  ["Ich mag Sport. Mein Bruder ___ mag Bücher.", "hingegen", ["folglich", "somit", "andernfalls"], "Contrast between two people → hingegen."],
  ["Das Wetter war schlecht. ___ sind wir spazieren gegangen.", "Trotzdem", ["Deshalb", "Folglich", "Somit"], "Concession → trotzdem."],
  ["Er ist sehr fleißig. ___ ist er sehr freundlich.", "Außerdem", ["Dennoch", "Folglich", "Obwohl"], "Addition → außerdem."],
  ["Wir haben gespart, ___ konnten wir uns ein Haus kaufen.", "daher", ["obwohl", "hingegen", "andernfalls"], "Result → daher."],
  ["Beeil dich, ___ kommst du zu spät.", "ansonsten", ["folglich", "zudem", "somit"], "otherwise → ansonsten."],
  ["Which sentence is correct?", "Er war müde. Dennoch arbeitete er weiter.", ["Er war müde. Dennoch er arbeitete weiter.", "Er war müde. Dennoch weiter arbeitete er.", "Er war müde, dennoch er arbeitete weiter."], "The verb follows directly after dennoch."],
  ["Which sentence is correct?", "Es regnet. Daher bleiben wir zu Hause.", ["Es regnet. Daher wir bleiben zu Hause.", "Es regnet. Daher zu Hause bleiben wir.", "Es regnet, daher wir bleiben zu Hause."], "The verb follows directly after daher."],
  ["Which sentence is correct?", "Ich habe Zeit. Allerdings habe ich keine Lust.", ["Ich habe Zeit. Allerdings ich habe keine Lust.", "Ich habe Zeit. Allerdings keine Lust habe ich.", "Ich habe Zeit. Allerdings ich keine Lust habe."], "The verb follows directly after allerdings."],
  ["Which sentence is correct?", "Das ist günstig. Zudem ist es praktisch.", ["Das ist günstig. Zudem es ist praktisch.", "Das ist günstig. Zudem es praktisch ist.", "Das ist günstig. Zudem praktisch ist es."], "The verb follows directly after zudem."],
];
const KB2_T: T[] = [
  ["Er ist müde, ___ arbeitet er weiter. (nevertheless)", "dennoch", "connector", "dennoch = nevertheless.", ["trotzdem"]],
  ["Das Essen war schlecht. ___ haben wir nichts bezahlt. (therefore)", "daher", "connector", "daher = therefore.", ["deshalb", "deswegen", "folglich", "somit"]],
  ["Sie ist krank. ___ ging sie zur Schule. (nevertheless)", "Trotzdem", "connector", "trotzdem = nevertheless.", ["Dennoch"]],
  ["Das Zimmer ist klein. ___ ist es sehr gemütlich. (however)", "Dennoch", "connector", "dennoch/jedoch = however.", ["Jedoch", "Allerdings", "Trotzdem"]],
  ["Das Hotel ist günstig. ___ gibt es Frühstück. (in addition)", "Außerdem", "connector", "außerdem/zudem = in addition.", ["Zudem"]],
  ["Er lernt viel. ___ besteht er die Prüfung. (therefore)", "Somit", "connector", "somit/daher = therefore.", ["Daher", "Folglich", "Deshalb"]],
];
const VERM_C: C[] = [
  ["Das Licht ist an. Er ___ zu Hause sein. (very sure)", "muss", ["darf", "soll", "will"], "müssen = strong deduction."],
  ["Er ___ bald kommen. (probably)", "dürfte", ["darf", "soll", "will"], "dürfte = probably."],
  ["Er ___ wohl schlafen. (assumption)", "wird", ["wurde", "hat", "ist"], "Futur I + wohl = assumption."],
  ["Es klingelt. Das ___ Anna sein. (very sure)", "muss", ["darf", "soll", "will"], "müssen = strong deduction."],
  ["Das ___ stimmen. (it is possible)", "könnte", ["muss", "soll", "will"], "könnte = possible."],
  ["Sie ist nicht da. Sie ___ im Büro sein. (probably)", "dürfte", ["darf", "soll", "will"], "dürfte = probably."],
  ["Das Auto ist teuer. Es ___ über 30.000 Euro kosten. (probably)", "dürfte", ["darf", "soll", "will"], "dürfte = probably."],
  ["Er ist nicht da. Er ___ krank gewesen sein. (very sure)", "muss", ["darf", "soll", "will"], "müssen + Partizip II + sein = past deduction."],
  ["Er ___ kaum noch kommen. (unlikely)", "wird", ["wurde", "hat", "ist"], "wird kaum = unlikely."],
  ["Das Gerät ist kaputt. Es ___ repariert werden. (very sure it is broken)", "muss", ["darf", "soll", "will"], "müssen = deduction."],
  ["Er ___ krank sein, aber ich bin nicht sicher. (possible)", "könnte", ["muss", "soll", "will"], "könnte = possible."],
  ["Hast du ihn gesehen? Nein, er ___ schon gegangen sein. (probably)", "dürfte", ["darf", "soll", "will"], "dürfte = probably."],
];
function vermStrength(seed: string): QuestionInput[] {
  const r = rng(seed);
  const S = ["Anna", "Das Wetter", "Der Zug", "Mein Bruder", "Die Prüfung", "Das Essen"];
  const P = ["krank sein", "bald besser werden", "Verspätung haben", "schon zu Hause sein", "schwer sein", "gleich fertig sein"];
  const out: QuestionInput[] = [];
  S.forEach((s, i) => {
    const o = [`${s} muss ${P[i]}.`, `${s} dürfte ${P[i]}.`, `${s} könnte ${P[i]}.`];
    out.push(mcq(r, "Which sentence expresses the strongest assumption?", o[0], o, "müssen = most certain; dürfte = probable; könnte = possible."));
    out.push(mcq(r, "Which sentence expresses the weakest assumption (only possible)?", o[2], o, "könnte = possible, the weakest of the three."));
  });
  return out;
}
const RWW_C: C[] = [
  ["Alles, ___ du sagst, ist richtig.", "was", ["das", "dass", "wer"], "After alles → was."], ["Nichts, ___ er sagt, überzeugt mich.", "was", ["das", "dass", "wer"], "After nichts → was."],
  ["Das ist das Beste, ___ ich je gegessen habe.", "was", ["das", "dass", "wo"], "After a superlative neuter noun → was."], ["Etwas, ___ ich nicht verstehe, ist das Wort.", "was", ["das", "dass", "wer"], "After etwas → was."],
  ["Vieles, ___ er erzählt, stimmt nicht.", "was", ["das", "dass", "wer"], "After vieles → was."], ["Er hat gewonnen, ___ mich freut.", "was", ["das", "dass", "wo"], "A whole clause as antecedent → was."],
  ["Sie kommt nicht, ___ schade ist.", "was", ["das", "dass", "wo"], "A whole clause as antecedent → was."], ["Die Stadt, ___ ich wohne, ist klein.", "wo", ["was", "wer", "dass"], "Place → wo."],
  ["Das Dorf, ___ ich geboren wurde, ist klein.", "wo", ["was", "wer", "dass"], "Place → wo."], ["Der Ort, ___ wir uns trafen, ist schön.", "wo", ["was", "wer", "dass"], "Place → wo."],
  ["Ich zeige dir das Café, ___ wir uns treffen.", "wo", ["was", "wer", "dass"], "Place → wo."], ["___ fleißig lernt, besteht die Prüfung.", "Wer", ["Wen", "Wem", "Was"], "wer = whoever."],
  ["___ nicht fragt, bleibt dumm.", "Wer", ["Wen", "Wem", "Was"], "wer = whoever."], ["___ zu spät kommt, muss draußen warten.", "Wer", ["Wen", "Wem", "Was"], "wer = whoever."],
  ["Alles, ___ wir gesprochen haben, ist wichtig. (über)", "worüber", ["über das", "über was", "über wen"], "alles + preposition → wo(r)- + preposition."],
  ["Das Einzige, ___ ich mich erinnere, ist sein Name. (an)", "woran", ["an das", "an was", "an wen"], "das Einzige + preposition → wo(r)-."], ["Alles, ___ er träumt, ist ein Haus. (von)", "wovon", ["von das", "von was", "von wem"], "alles + preposition → wo(r)-."],
  ["Etwas, ___ ich mich freue, ist der Urlaub. (auf)", "worauf", ["auf das", "auf was", "auf wen"], "etwas + preposition → wo(r)-."], ["Der Mann, ___ dort steht, ist mein Lehrer.", "der", ["was", "wo", "wer"], "A masculine noun takes der/die/das, not was."],
  ["Das Buch, ___ ich lese, ist spannend.", "das", ["was", "wo", "wer"], "A concrete neuter noun takes das."], ["Die Frau, ___ ich gestern gesehen habe, wohnt hier.", "die", ["was", "wo", "wer"], "A feminine noun takes die."],
  ["Das Auto, ___ ich kaufe, ist neu.", "das", ["was", "wo", "wer"], "A concrete neuter noun takes das."], ["Alles Gute, ___ er sagt, stimmt.", "was", ["das", "wo", "wer"], "After alles + adjective noun → was."],
];
const KI: [string, string, string][] = [
  ["Er sagt: „Ich bin müde.“ → Er sagt, er ___ müde.", "sei", "sein"], ["Sie sagt: „Ich habe Hunger.“ → Sie sagt, sie ___ Hunger.", "habe", "haben"], ["Er sagt: „Ich komme morgen.“ → Er sagt, er ___ morgen.", "komme", "kommen"],
  ["Sie sagt: „Ich gehe nach Hause.“ → Sie sagt, sie ___ nach Hause.", "gehe", "gehen"], ["Er sagt: „Ich kann nicht kommen.“ → Er sagt, er ___ nicht kommen.", "könne", "können"], ["Sie sagt: „Ich muss arbeiten.“ → Sie sagt, sie ___ arbeiten.", "müsse", "müssen"],
  ["Er sagt: „Ich will nach Berlin fahren.“ → Er sagt, er ___ nach Berlin fahren.", "wolle", "wollen"], ["Sie sagt: „Ich weiß es nicht.“ → Sie sagt, sie ___ es nicht.", "wisse", "wissen"], ["Er sagt: „Ich arbeite viel.“ → Er sagt, er ___ viel.", "arbeite", "arbeiten"],
  ["Sie sagt: „Ich sehe ihn.“ → Sie sagt, sie ___ ihn.", "sehe", "sehen"], ["Er sagt: „Ich fahre morgen.“ → Er sagt, er ___ morgen.", "fahre", "fahren"], ["Sie sagt: „Ich werde kommen.“ → Sie sagt, sie ___ kommen.", "werde", "werden"],
  ["Er sagt: „Ich lerne Deutsch.“ → Er sagt, er ___ Deutsch.", "lerne", "lernen"], ["Sie sagt: „Ich nehme den Bus.“ → Sie sagt, sie ___ den Bus.", "nehme", "nehmen"], ["Er sagt: „Ich gebe dir das Buch.“ → Er sagt, er ___ ihr das Buch.", "gebe", "geben"],
  ["Sie sagt: „Ich darf nicht gehen.“ → Sie sagt, sie ___ nicht gehen.", "dürfe", "dürfen"], ["Er sagt: „Ich spreche Deutsch.“ → Er sagt, er ___ Deutsch.", "spreche", "sprechen"], ["Sie sagt: „Ich lese viel.“ → Sie sagt, sie ___ viel.", "lese", "lesen"],
  ["Er sagt: „Ich habe gearbeitet.“ → Er sagt, er ___ gearbeitet.", "habe", "haben"], ["Sie sagt: „Ich bin gefahren.“ → Sie sagt, sie ___ gefahren.", "sei", "sein"], ["Er sagt: „Ich bin krank gewesen.“ → Er sagt, er ___ krank gewesen.", "sei", "sein"],
  ["Sie sagt: „Ich habe das Buch gelesen.“ → Sie sagt, sie ___ das Buch gelesen.", "habe", "haben"],
  ["Sie sagen: „Wir haben Hunger.“ → Sie sagen, sie ___ Hunger.", "hätten", "Konjunktiv II, because Konjunktiv I is identical to the Indikativ"], ["Sie sagen: „Wir kommen morgen.“ → Sie sagen, sie ___ morgen.", "kämen", "Konjunktiv II"],
  ["Sie sagen: „Wir sind müde.“ → Sie sagen, sie ___ müde.", "seien", "Konjunktiv I of sein"], ["Sie sagen: „Wir können nicht.“ → Sie sagen, sie ___ nicht.", "könnten", "Konjunktiv II"], ["Sie sagen: „Wir gehen nach Hause.“ → Sie sagen, sie ___ nach Hause.", "gingen", "Konjunktiv II"],
  ["Sie sagen: „Wir müssen arbeiten.“ → Sie sagen, sie ___ arbeiten.", "müssten", "Konjunktiv II"],
];
const PARTIZ: T[] = [
  ["Der ___ Hund liegt im Garten. (schlafen)", "schlafende", "Partizip I + e", "schlafen → schlafend + e."], ["Das ___ Kind ist glücklich. (lachen)", "lachende", "Partizip I + e", "lachen → lachend + e."], ["Die ___ Frau ist Lehrerin. (singen)", "singende", "Partizip I + e", "singen → singend + e."],
  ["Der ___ Mann ist mein Onkel. (warten)", "wartende", "Partizip I + e", "warten → wartend + e."], ["Das ___ Wasser ist heiß. (kochen)", "kochende", "Partizip I + e", "kochen → kochend + e."], ["Die ___ Blume ist schön. (blühen)", "blühende", "Partizip I + e", "blühen → blühend + e."],
  ["Der ___ Preis ist ein Problem. (steigen)", "steigende", "Partizip I + e", "steigen → steigend + e."], ["Das ___ Auto ist rot. (fahren)", "fahrende", "Partizip I + e", "fahren → fahrend + e."], ["Die ___ Kinder sind laut. (spielen)", "spielenden", "Partizip I + en (plural)", "spielen → spielend + en (Nominativ plural after die)."],
  ["Das ___ Ei schmeckt gut. (kochen)", "gekochte", "Partizip II + e", "kochen → gekocht + e."], ["Die ___ Tasche ist weg. (stehlen)", "gestohlene", "Partizip II + e", "stehlen → gestohlen + e."], ["Der ___ Brief liegt hier. (schreiben)", "geschriebene", "Partizip II + e", "schreiben → geschrieben + e."],
  ["Das ___ Auto ist teuer. (kaufen)", "gekaufte", "Partizip II + e", "kaufen → gekauft + e."], ["Der ___ Schlüssel ist hier. (finden)", "gefundene", "Partizip II + e", "finden → gefunden + e."], ["Das ___ Fenster ist kaputt. (öffnen)", "geöffnete", "Partizip II + e", "öffnen → geöffnet + e."],
  ["Die ___ Pizza ist kalt. (bestellen)", "bestellte", "Partizip II + e", "bestellen → bestellt + e."], ["Das ___ Bein tut weh. (brechen)", "gebrochene", "Partizip II + e", "brechen → gebrochen + e."], ["Der ___ Kuchen ist lecker. (backen)", "gebackene", "Partizip II + e", "backen → gebacken + e."],
  ["Das ___ Bild hängt dort. (malen)", "gemalte", "Partizip II + e", "malen → gemalt + e."], ["Die ___ Bücher liegen hier. (kaufen)", "gekauften", "Partizip II + en (plural)", "kaufen → gekauft + en (Nominativ plural after die)."],
];
const PARTIZ_C: C[] = [
  ["Which one is a Partizip I?", "laufend", ["gelaufen", "zu laufen", "gelaufene"], "Partizip I = infinitive + -d."],
  ["Which one is a Partizip II used as an adjective?", "gekochte", ["kochende", "zu kochen", "kochen"], "Partizip II: ge- … -t + ending."],
  ["Which describes an action that is happening?", "der schlafende Hund", ["der geschlafene Hund", "der zu schlafende Hund", "der schlafen Hund"], "Partizip I = ongoing."],
  ["Which describes a completed result?", "das gebrochene Bein", ["das brechende Bein", "das zu brechende Bein", "das brechen Bein"], "Partizip II = completed."],
];
const PV: { pre: string; prep: string; np: string; post: string; q: string; ask: string; kase: "akk" | "dat" }[] = [
  { pre: "Ich warte", prep: "auf", np: "den Bus", post: ".", q: "wartest du", ask: "warten auf", kase: "akk" }, { pre: "Sie denkt oft", prep: "an", np: "ihre Familie", post: ".", q: "denkt sie oft", ask: "denken an", kase: "akk" },
  { pre: "Wir freuen uns", prep: "auf", np: "den Urlaub", post: ".", q: "freut ihr euch", ask: "sich freuen auf", kase: "akk" }, { pre: "Er ärgert sich", prep: "über", np: "den Fehler", post: ".", q: "ärgert er sich", ask: "sich ärgern über", kase: "akk" },
  { pre: "Ich interessiere mich", prep: "für", np: "Musik", post: ".", q: "interessierst du dich", ask: "sich interessieren für", kase: "akk" }, { pre: "Sie erinnert sich", prep: "an", np: "ihre Kindheit", post: ".", q: "erinnert sie sich", ask: "sich erinnern an", kase: "akk" },
  { pre: "Er kümmert sich", prep: "um", np: "die Kinder", post: ".", q: "kümmert er sich", ask: "sich kümmern um", kase: "akk" }, { pre: "Ich bewerbe mich", prep: "um", np: "eine Stelle", post: ".", q: "bewirbst du dich", ask: "sich bewerben um", kase: "akk" },
  { pre: "Sie träumt", prep: "von", np: "einer Reise", post: ".", q: "träumt sie", ask: "träumen von", kase: "dat" }, { pre: "Er hat Angst", prep: "vor", np: "dem Test", post: ".", q: "hat er Angst", ask: "Angst haben vor", kase: "dat" },
  { pre: "Wir nehmen", prep: "an", np: "dem Kurs", post: " teil.", q: "nehmt ihr", ask: "teilnehmen an", kase: "dat" }, { pre: "Ich beschäftige mich", prep: "mit", np: "Grammatik", post: ".", q: "beschäftigst du dich", ask: "sich beschäftigen mit", kase: "dat" },
  { pre: "Das hängt", prep: "von", np: "dem Wetter", post: " ab.", q: "hängt das", ask: "abhängen von", kase: "dat" }, { pre: "Sie verliebt sich", prep: "in", np: "ihn", post: ".", q: "verliebt sie sich", ask: "sich verlieben in", kase: "akk" },
  { pre: "Er glaubt", prep: "an", np: "das Glück", post: ".", q: "glaubt er", ask: "glauben an", kase: "akk" }, { pre: "Ich entscheide mich", prep: "für", np: "den blauen Mantel", post: ".", q: "entscheidest du dich", ask: "sich entscheiden für", kase: "akk" },
  { pre: "Wir sprechen", prep: "über", np: "das Projekt", post: ".", q: "sprecht ihr", ask: "sprechen über", kase: "akk" }, { pre: "Er erzählt", prep: "von", np: "seiner Reise", post: ".", q: "erzählt er", ask: "erzählen von", kase: "dat" },
  { pre: "Ich frage", prep: "nach", np: "dem Weg", post: ".", q: "fragst du", ask: "fragen nach", kase: "dat" }, { pre: "Er achtet", prep: "auf", np: "die Regeln", post: ".", q: "achtet er", ask: "achten auf", kase: "akk" },
  { pre: "Sie bereitet sich", prep: "auf", np: "die Prüfung", post: " vor.", q: "bereitet sie sich", ask: "sich vorbereiten auf", kase: "akk" }, { pre: "Ich danke ihm", prep: "für", np: "die Hilfe", post: ".", q: "dankst du ihm", ask: "danken für", kase: "akk" },
];
const DA: Record<string, [string, string]> = { auf: ["darauf", "worauf"], an: ["daran", "woran"], über: ["darüber", "worüber"], für: ["dafür", "wofür"], um: ["darum", "worum"], von: ["davon", "wovon"], vor: ["davor", "wovor"], mit: ["damit", "womit"], nach: ["danach", "wonach"], in: ["darin", "worin"] };
function praepVerben(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const PREPS = ["auf", "an", "über", "für", "um", "von", "vor", "mit", "nach", "in"];
  for (const e of PV) {
    const why = `${e.ask} + ${e.kase === "akk" ? "Akkusativ" : "Dativ"}.`;
    out.push(mcq(r, `${e.pre} ___ ${e.np}${e.post}`, e.prep, PREPS, why, e.kase));
    out.push(typ(`${e.pre} ___${e.post.startsWith(" ") ? e.post : e.post}  (${e.prep} ${e.np})`.replace("  ", " "), DA[e.prep][0], `da(r)- word for ${e.ask}`, `${e.ask} → da(r)- + preposition: ${DA[e.prep][0]}.`));
    out.push(typ(`___ ${e.q}? (${e.ask})`, cap(DA[e.prep][1]), "wo(r)- word", `${e.ask} → wo(r)- + preposition: ${DA[e.prep][1]}.`));
  }
  return uniq(out);
}
const LASSEN_P = ["lasse", "lässt", "lässt", "lassen", "lasst", "lassen"];
const LIESS = ["ließ", "ließest", "ließ", "ließen", "ließt", "ließen"];
function lassenQs(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const P = ["ich", "du", "er", "wir", "ihr", "sie"];
  const ctx = ["das Auto reparieren", "die Kinder spielen", "das Fenster offen"];
  for (let i = 0; i < 6; i++) {
    for (const c of take(r, ctx, 2)) {
      const sent = c.endsWith("offen") ? `${cap(P[i])} ___ ${c}.` : `${cap(P[i])} ___ ${c}.`;
      out.push(typ(sent, LASSEN_P[i], i === 5 ? "lassen, sie = they" : "lassen", `lassen → ${P[i]} ${LASSEN_P[i]}.`));
    }
    out.push(typ(`Gestern ___ ${P[i]} das Handy zu Hause. (Präteritum)`, LIESS[i], i === 5 ? "lassen, sie = they" : "lassen", `lassen → Präteritum ${P[i]} ${LIESS[i]}.`));
  }
  return uniq(out);
}
const LASSEN_T: T[] = [
  ["Ich habe mein Auto reparieren ___.", "lassen", "double infinitive", "With another infinitive: reparieren lassen (double infinitive)."],
  ["Er hat die Tür offen ___. (Partizip II)", "gelassen", "Partizip II", "lassen alone: gelassen."],
  ["___ mich in Ruhe! (du)", "Lass", "Imperativ", "lassen → Lass!"], ["___ uns gehen! (ihr)", "Lasst", "Imperativ", "ihr-Imperativ: Lasst uns gehen!"],
];
const LASSEN_C: C[] = [
  ["Ich lasse mein Auto waschen. means:", "Someone else washes it for me.", ["I wash it myself.", "I let it be dirty.", "I have washed it myself."], "lassen + infinitive = have something done."],
  ["Lass das! means:", "Stop that!", ["Do that!", "Take that!", "Read that!"], "lassen = let / leave: Lass das = leave it."],
  ["Er lässt sein Handy zu Hause. means:", "He leaves his phone at home.", ["He takes his phone.", "He buys a phone.", "He repairs his phone."], "lassen = leave."],
  ["Which sentence is correct?", "Ich lasse mir die Haare schneiden.", ["Ich lasse mich die Haare schneiden.", "Ich lasse die Haare mir schneiden.", "Ich lasse mir die Haare zu schneiden."], "lassen + Dativ (for me) + object + infinitive."],
];
const ABER: [string, string][] = [
  ["Das ist nicht mein Buch, ___ dein Buch.", "sondern"], ["Ich bin nicht müde, ___ hungrig.", "sondern"], ["Er ist klein, ___ stark.", "aber"], ["Wir fahren nicht nach Berlin, ___ nach Hamburg.", "sondern"], ["Das Essen ist gut, ___ teuer.", "aber"],
  ["Sie kommt nicht heute, ___ morgen.", "sondern"], ["Ich möchte kommen, ___ ich habe keine Zeit.", "aber"], ["Er trinkt keinen Kaffee, ___ Tee.", "sondern"], ["Es ist kalt, ___ die Sonne scheint.", "aber"], ["Nicht er hat angerufen, ___ seine Schwester.", "sondern"],
  ["Ich lerne nicht nur Deutsch, ___ auch Polnisch.", "sondern"], ["Das Auto ist alt, ___ es fährt gut.", "aber"], ["Ich bin nicht dein Freund, ___ dein Lehrer.", "sondern"], ["Sie ist nicht krank, ___ nur müde.", "sondern"], ["Er arbeitet viel, ___ er verdient wenig.", "aber"],
  ["Wir gehen nicht ins Kino, ___ wir bleiben zu Hause.", "sondern"], ["Das ist teuer, ___ sehr gut.", "aber"], ["Sie hat kein Auto, ___ ein Fahrrad.", "sondern"], ["Ich habe kein Geld, ___ ich habe viele Ideen.", "aber"], ["Er ist nicht dumm, ___ faul.", "sondern"],
  ["Die Wohnung ist klein, ___ sehr schön.", "aber"], ["Ich trinke keinen Alkohol, ___ Wasser.", "sondern"], ["Der Film ist lang, ___ spannend.", "aber"], ["Das ist keine Katze, ___ ein Hund.", "sondern"], ["Ich habe Zeit, ___ keine Lust.", "aber"],
  ["Sie wohnt nicht in Köln, ___ in Bonn.", "sondern"], ["Er ist jung, ___ sehr erfahren.", "aber"], ["Wir treffen uns nicht heute, ___ am Freitag.", "sondern"], ["Der Kurs ist schwer, ___ interessant.", "aber"], ["Das ist nicht falsch, ___ nicht ganz richtig.", "sondern"],
  ["Ich esse kein Fleisch, ___ Fisch.", "sondern"], ["Es regnet, ___ wir gehen spazieren.", "aber"],
];
function abersondern(seed: string): QuestionInput[] {
  const r = rng(seed);
  return ABER.map(([p, a]) => mcq(r, p, a, ["aber", "sondern", "denn", "weil"], a === "sondern" ? "sondern corrects a negation: nicht/kein X, sondern Y." : "aber = contrast (no negation to correct)."));
}
const INDEF: [string, string, string[], string][] = [
  ["___ spricht hier Deutsch. (people in general)", "Man", ["Jemand", "Niemand", "Etwas"], "man = one, people in general."], ["Da ist ___ an der Tür. (somebody)", "jemand", ["man", "nichts", "alles"], "jemand = somebody."],
  ["Hier ist ___. Der Raum ist leer. (nobody)", "niemand", ["jemand", "alles", "man"], "niemand = nobody."], ["Ich habe ___ Neues gelernt. (something)", "etwas", ["nichts", "niemand", "man"], "etwas = something."],
  ["Ich habe ___ gehört. (nothing)", "nichts", ["etwas", "jemand", "man"], "nichts = nothing."], ["Er weiß ___. (everything)", "alles", ["nichts", "niemand", "man"], "alles = everything."],
  ["Ich sehe ___. (nobody, Akkusativ)", "niemanden", ["niemand", "niemandem", "niemandes"], "niemand → Akkusativ niemanden.", ], ["Ich helfe ___. (nobody, Dativ)", "niemandem", ["niemand", "niemanden", "niemandes"], "niemand → Dativ niemandem."],
  ["Hast du ___ gesehen? (somebody, Akkusativ)", "jemanden", ["jemand", "jemandem", "jemandes"], "jemand → Akkusativ jemanden."], ["Ich habe ___ geholfen. (somebody, Dativ)", "jemandem", ["jemand", "jemanden", "jemandes"], "jemand → Dativ jemandem."],
  ["Ich kenne ___ hier. (nobody, Akkusativ)", "niemanden", ["niemand", "niemandem", "keinen"], "niemand → Akkusativ niemanden."], ["___ ist perfekt. (nobody)", "Niemand", ["Jemand", "Alles", "Man"], "niemand = nobody."],
  ["In Deutschland trinkt ___ viel Kaffee. (people in general)", "man", ["jemand", "niemand", "nichts"], "man = people in general."], ["Kannst du mir ___ zu essen geben? (something)", "etwas", ["nichts", "niemand", "jemand"], "etwas = something."],
  ["Es gibt ___ zu sehen. (nothing)", "nichts", ["etwas", "jemand", "man"], "nichts = nothing."], ["Hat ___ meinen Schlüssel gesehen? (anybody)", "jemand", ["man", "nichts", "alles"], "jemand = anybody in questions."],
  ["___ wartet draußen. (somebody)", "Jemand", ["Man", "Nichts", "Alles"], "jemand = somebody."], ["Ich habe ___ vergessen. (everything)", "alles", ["nichts", "niemand", "man"], "alles = everything."],
  ["Which sentence is correct?", "Ich habe nichts gesehen.", ["Ich habe nichts nicht gesehen.", "Ich habe nicht nichts gesehen.", "Ich habe kein nichts gesehen."], "No double negation: nichts alone is negative."], ["Which sentence is correct?", "Niemand ist da.", ["Nicht niemand ist da.", "Kein niemand ist da.", "Niemand nicht ist da."], "niemand is already negative."],
  ["Man darf hier nicht rauchen. means:", "People are not allowed to smoke here.", ["Somebody must not smoke here.", "Nobody smokes here.", "He is not allowed to smoke."], "man = people in general."], ["Wie viel hast du? ___. (nothing)", "Nichts", ["Alles", "Jemand", "Man"], "nichts = nothing."],
  ["Was ist passiert? ___ Besonderes. (nothing)", "Nichts", ["Etwas", "Jemand", "Man"], "nichts = nothing."], ["Sie hat ___ Interessantes erzählt. (something)", "etwas", ["nichts", "niemand", "jeder"], "etwas Interessantes = something interesting."],
  ["___ muss pünktlich sein. (everybody)", "Jeder", ["Niemand", "Etwas", "Nichts"], "jeder = everybody."], ["___ haben Hunger. (all)", "Alle", ["Jeder", "Man", "Jemand"], "alle = all (plural)."],
  ["Er hat ___ Zeit. (nobody has time for…) Ich kenne ___ Zeit. no", "", [], ""],
].filter((x) => x[1]) as [string, string, string[], string][];
const ADV: [string, string, string[], string][] = [
  ["Ich bin ___ in Deutschland. (already)", "schon", ["noch", "immer", "nie"], "schon = already."], ["Ich bin ___ nicht in Deutschland. (not yet)", "noch", ["schon", "immer", "nie"], "noch nicht = not yet."],
  ["Ich war ___ nie in Deutschland. (never so far)", "noch", ["schon", "immer", "oft"], "noch nie = never so far."], ["Ich wohne ___ in Dhaka. (still)", "noch", ["schon", "nie", "bald"], "noch = still."],
  ["Ich esse ___ Fleisch. (never)", "nie", ["immer", "oft", "schon"], "nie = never."], ["Ich trinke ___ Kaffee am Morgen. (always)", "immer", ["nie", "selten", "bald"], "immer = always."],
  ["Ich gehe ___ ins Kino. (rarely)", "selten", ["immer", "oft", "gleich"], "selten = rarely."], ["Wir treffen uns ___. (often)", "oft", ["nie", "selten", "bald"], "oft = often."],
  ["Ich esse ___ Pizza. (sometimes)", "manchmal", ["immer", "nie", "gleich"], "manchmal = sometimes."], ["Ich komme ___. (in a moment)", "gleich", ["früher", "nie", "selten"], "gleich = in a moment."],
  ["Ich rufe dich ___ an. (later)", "später", ["früher", "nie", "schon"], "später = later."], ["Der Zug kommt ___. (soon)", "bald", ["früher", "nie", "schon"], "bald = soon."],
  ["Ich esse ___. (right now)", "gerade", ["bald", "nie", "später"], "gerade = right now."], ["___ habe ich viel gearbeitet. (in the past)", "Früher", ["Bald", "Gleich", "Später"], "früher = in the past."],
  ["Hast du ___ gegessen? (already)", "schon", ["noch", "nie", "bald"], "schon = already."], ["Ich habe ___ keinen Hunger. (not at all yet)", "noch", ["schon", "immer", "oft"], "noch keinen = not yet any."],
  ["Er wohnt ___ in Berlin. (no longer)", "nicht mehr", ["noch nicht", "nie", "immer"], "nicht mehr = no longer."], ["Ich war ___ nie in Polen. (so far)", "noch", ["schon", "immer", "oft"], "noch nie = never so far."],
  ["Er kommt ___ zu spät. (always)", "immer", ["nie", "selten", "gleich"], "immer = always."], ["Sie ruft ___ an. (rarely)", "selten", ["immer", "oft", "gleich"], "selten = rarely."],
  ["___ regnet es. (right now)", "Gerade", ["Bald", "Früher", "Nie"], "gerade = right now."], ["Ich bin ___ fertig. (almost soon)", "bald", ["früher", "nie", "schon"], "bald = soon."],
  ["Wir fahren ___ in den Urlaub. (never)", "nie", ["immer", "oft", "gleich"], "nie = never."], ["Er arbeitet ___ am Wochenende. (sometimes)", "manchmal", ["immer", "nie", "gleich"], "manchmal = sometimes."],
  ["Which is the most frequent?", "immer", ["oft", "manchmal", "selten"], "immer > oft > manchmal > selten > nie."], ["Which is the least frequent?", "nie", ["selten", "manchmal", "oft"], "nie = never."],
  ["Er hat ___ viel gearbeitet. (already, today)", "schon", ["noch", "nie", "bald"], "schon = already."], ["Sie schläft ___. (still)", "noch", ["schon", "bald", "nie"], "noch = still."],
  ["Er ist ___ gegangen. (a moment ago)", "gerade", ["bald", "nie", "später"], "gerade = just now."], ["Ich bin ___ 5 Jahren hier. no", "", [], ""],
].filter((x) => x[1]) as [string, string, string[], string][];
const ADV_T: T[] = [["Ich wohne ___ in Dhaka. (no longer)", "nicht mehr", "two words", "nicht mehr = no longer."], ["Ich habe ___ gegessen. (not yet)", "noch nicht", "two words", "noch nicht = not yet."], ["Ich war ___ in Polen. (never so far)", "noch nie", "two words", "noch nie = never so far."]];
const GIBT_T: T[] = [
  ["Hier ___ es einen Park. (geben)", "gibt", "es-form", "es gibt + Akkusativ."], ["In Berlin ___ es viele Museen. (geben)", "gibt", "es-form", "es gibt, also with a plural noun."], ["In der Stadt ___ es zwei Kinos. (geben)", "gibt", "es-form", "es gibt stays singular, even with plural nouns."],
  ["Gibt es hier ein Café? Ja, hier ___ es eins. (geben)", "gibt", "es-form", "es gibt."], ["Heute ___ es Pizza. (geben)", "gibt", "es-form", "es gibt = there is/are, also for meals."], ["Im Kühlschrank ___ es kein Bier. (geben)", "gibt", "es-form", "es gibt + kein."],
  ["In Dhaka ___ es viele Menschen. (geben)", "gibt", "es-form", "es gibt, also with a plural noun."], ["Hier ___ es nichts zu essen. (geben)", "gibt", "es-form", "es gibt + nichts."],
];
const NVV: T[] = [
  ["eine Entscheidung ___ (to make a decision)", "treffen", "verb", "eine Entscheidung treffen"], ["eine Frage ___ (to ask a question)", "stellen", "verb", "eine Frage stellen"], ["Rücksicht ___ auf (to be considerate of)", "nehmen", "verb", "Rücksicht nehmen auf"],
  ["in Betracht ___ (to consider)", "ziehen", "verb", "in Betracht ziehen"], ["zur Verfügung ___ (to provide)", "stellen", "verb", "zur Verfügung stellen"], ["in Frage ___ (to question)", "stellen", "verb", "in Frage stellen"],
  ["Kritik ___ an (to criticize)", "üben", "verb", "Kritik üben an"], ["eine Rolle ___ (to play a role)", "spielen", "verb", "eine Rolle spielen"], ["Abschied ___ (to say goodbye)", "nehmen", "verb", "Abschied nehmen"],
  ["Angst ___ vor (to be afraid of)", "haben", "verb", "Angst haben vor"], ["einen Beitrag ___ (to contribute)", "leisten", "verb", "einen Beitrag leisten"], ["Widerstand ___ (to resist)", "leisten", "verb", "Widerstand leisten"],
  ["Hilfe ___ (to give help)", "leisten", "verb", "Hilfe leisten"], ["Gebrauch ___ von (to make use of)", "machen", "verb", "Gebrauch machen von"], ["einen Vorschlag ___ (to make a suggestion)", "machen", "verb", "einen Vorschlag machen"],
  ["einen Fehler ___ (to make a mistake)", "machen", "verb", "einen Fehler machen"], ["eine Pause ___ (to take a break)", "machen", "verb", "eine Pause machen"], ["zum Ausdruck ___ (to express)", "bringen", "verb", "zum Ausdruck bringen"],
  ["zur Sprache ___ (to come up)", "kommen", "verb", "zur Sprache kommen"], ["zum Einsatz ___ (to be used)", "kommen", "verb", "zum Einsatz kommen"], ["in Gang ___ (to get going)", "setzen", "verb", "in Gang setzen"],
  ["unter Druck ___ (to put under pressure)", "setzen", "verb", "unter Druck setzen"], ["in Kraft ___ (to take effect)", "treten", "verb", "in Kraft treten"], ["Stellung ___ zu (to comment on)", "nehmen", "verb", "Stellung nehmen zu"],
  ["Einfluss ___ auf (to influence)", "nehmen", "verb", "Einfluss nehmen auf", ["haben"]], ["einen Antrag ___ (to submit an application)", "stellen", "verb", "einen Antrag stellen"], ["Verantwortung ___ (to take responsibility)", "übernehmen", "verb", "Verantwortung übernehmen"],
  ["Wert ___ auf (to value)", "legen", "verb", "Wert legen auf"], ["Interesse ___ an (to be interested in)", "haben", "verb", "Interesse haben an", ["zeigen"]], ["Bezug ___ auf (to refer to)", "nehmen", "verb", "Bezug nehmen auf"],
];
const ADJN_NEUT: T[] = [
  ["Ich habe etwas ___. (neu)", "Neues", "capitalised", "etwas + adjective noun: etwas Neues."], ["Das ist nichts ___. (gut)", "Gutes", "capitalised", "nichts Gutes."], ["Er sucht etwas ___. (schön)", "Schönes", "capitalised", "etwas Schönes."],
  ["Ich wünsche dir alles ___! (gut)", "Gute", "capitalised", "alles Gute."], ["Hast du etwas ___ gehört? (neu)", "Neues", "capitalised", "etwas Neues."], ["Wir erleben viel ___. (neu)", "Neues", "capitalised", "viel Neues."], ["Das war nichts ___. (besonders)", "Besonderes", "capitalised", "nichts Besonderes."],
];
function adjNomen(seed: string): QuestionInput[] {
  const r = rng(seed);
  const out: QuestionInput[] = [];
  const A = ["bekannt", "deutsch", "verwandt", "angestellt", "arbeitslos", "krank", "erwachsen", "jugendlich"];
  const F: { pre: (g: "m" | "f") => string; end: (g: "m" | "f") => string; why: string }[] = [
    { pre: (g) => `${g === "m" ? "Der" : "Die"} ___ wartet.`, end: () => "e", why: "After der/die in the Nominativ: -e." },
    { pre: (g) => `Das ist ${g === "m" ? "ein" : "eine"} ___.`, end: (g) => (g === "m" ? "er" : "e"), why: "After ein (masculine Nominativ): -er; after eine: -e." },
    { pre: (g) => `Ich kenne ${g === "m" ? "einen" : "eine"} ___.`, end: (g) => (g === "m" ? "en" : "e"), why: "Akkusativ: einen … -en (masculine), eine … -e (feminine)." },
    { pre: (g) => `Ich helfe ${g === "m" ? "dem" : "der"} ___.`, end: () => "en", why: "Dativ singular: -en." },
  ];
  for (const adj of A) for (const f of F) for (const g of ["m", "f"] as const) {
    const stem = cap(adj);
    out.push(typ(`${f.pre(g)} (${adj}, ${g === "m" ? "male" : "female"})`, stem + f.end(g), "capitalised noun", `${adj} → ${stem}${f.end(g)}: ${f.why}`));
  }
  return take(r, uniq(out), 36);
}

// ---- top-ups so that every topic has at least 30 questions ----
ZEIT_PREP.push(["Sonntag", "am"], ["Samstag", "am"], ["Oktober", "im"], ["8 Uhr", "um"], ["halb zehn", "um"], ["Donnerstag", "am"], ["März", "im"]);
INDEF.push(
  ["Ich möchte ___ trinken. (something)", "etwas", ["nichts", "niemand", "man"], "etwas = something."],
  ["Im Kühlschrank ist ___. (nothing)", "nichts", ["etwas", "jemand", "man"], "nichts = nothing."],
  ["Kennst du ___ in Berlin? (somebody, Akkusativ)", "jemanden", ["jemand", "jemandem", "jemandes"], "kennen takes the Akkusativ: jemanden."],
  ["Ich vertraue ___. (nobody, Dativ)", "niemandem", ["niemand", "niemanden", "niemandes"], "vertrauen takes the Dativ: niemandem."],
  ["Ich warte auf ___. (somebody, Akkusativ)", "jemanden", ["jemand", "jemandem", "jemandes"], "warten auf + Akkusativ: jemanden."],
  ["Er hat ___ erzählt. (everything)", "alles", ["nichts", "niemand", "man"], "alles = everything."],
);
LASSEN_T.push(
  ["Wir ___ die Kinder draußen spielen. (lassen)", "lassen", "wir-form", "lassen → wir lassen."], ["Ihr ___ mich nicht allein. (lassen)", "lasst", "ihr-form", "lassen → ihr lasst."], ["Du ___ mich nie ausreden. (lassen)", "lässt", "du-form", "lassen → du lässt (a → ä)."],
  ["Er ___ sich die Haare schneiden. (lassen)", "lässt", "er-form", "lassen → er lässt."], ["Gestern ___ er den Hund draußen. (Präteritum)", "ließ", "Präteritum", "lassen → ließ."], ["Sie hat das Fenster offen ___. (Partizip II)", "gelassen", "Partizip II", "lassen alone: gelassen."],
);
PARTIZ.push(
  ["Die ___ Sonne ist rot. (untergehen)", "untergehende", "Partizip I + e", "untergehen → untergehend + e."], ["Das ___ Kind weint laut. (schreien)", "schreiende", "Partizip I + e", "schreien → schreiend + e."],
  ["Das ___ Haus ist alt. (bauen)", "gebaute", "Partizip II + e", "bauen → gebaut + e."], ["Die ___ Rechnung liegt hier. (bezahlen)", "bezahlte", "Partizip II + e", "bezahlen → bezahlt + e."], ["Der ___ Gast kommt gleich. (einladen)", "eingeladene", "Partizip II + e", "einladen → eingeladen + e."],
);
PASSERS.push(
  ["Das Gerät ist leicht ___ bedienen.", "zu", "one word", "sein + zu + infinitive."], ["Die Aufgabe ___ sich leicht lösen. (lassen)", "lässt", "er/es-form", "sich lassen → es lässt sich."], ["Das Zimmer ist sofort ___ räumen.", "zu", "one word", "sein + zu + infinitive."],
  ["Das Buch ist im Laden ___ kaufen.", "zu", "one word", "sein + zu + infinitive."], ["Das Essen ist gut esser___.", "bar", "suffix", "(Not a real word: skip)"],
);
PASSERS.pop();
NOMI.push(
  ["Sie wohnt hier. → Das ___ ist teuer.", "Wohnen", "noun", "wohnen → das Wohnen."], ["Man verbessert es. → Die ___ ist wichtig.", "Verbesserung", "noun", "verbessern → die Verbesserung."], ["Sie reist. → Die ___ war lang.", "Reise", "noun", "reisen → die Reise."],
  ["Er bestellt. → Die ___ kommt morgen.", "Bestellung", "noun", "bestellen → die Bestellung."], ["Man prüft es. → Die ___ dauert eine Stunde.", "Prüfung", "noun", "prüfen → die Prüfung."], ["Er arbeitet. → Die ___ beginnt um acht.", "Arbeit", "noun", "arbeiten → die Arbeit."],
);
KB2_C.push(
  ["Er hat viel gearbeitet. ___ ist er erschöpft.", "Daher", ["Dennoch", "Obwohl", "Hingegen"], "Result → daher."], ["Die Idee ist gut. ___ ist sie zu teuer.", "Allerdings", ["Zudem", "Somit", "Folglich"], "Contrast → allerdings."],
  ["Ich habe Hunger. ___ koche ich jetzt.", "Deshalb", ["Dennoch", "Allerdings", "Hingegen"], "Result → deshalb."], ["Sie spricht Deutsch. ___ spricht sie Polnisch.", "Außerdem", ["Somit", "Hingegen", "Folglich"], "Addition → außerdem."],
  ["Die Stadt ist laut. Das Dorf ist ___ ruhig.", "hingegen", ["folglich", "somit", "andernfalls"], "Contrast → hingegen."], ["Es regnete. ___ gingen wir spazieren.", "Trotzdem", ["Daher", "Somit", "Folglich"], "Concession → trotzdem."],
  ["Wir müssen sparen, ___ können wir nicht reisen.", "andernfalls", ["weil", "dass", "obwohl"], "otherwise → andernfalls."], ["Der Zug hatte Verspätung. ___ kam ich zu spät.", "Folglich", ["Dennoch", "Hingegen", "Zwar"], "Result → folglich."],
);
KB2_T.push(
  ["Er ist krank. ___ arbeitet er. (nevertheless)", "Trotzdem", "connector", "trotzdem = nevertheless.", ["Dennoch"]], ["Es ist teuer. ___ ist es gut. (however)", "Allerdings", "connector", "allerdings = however.", ["Jedoch", "Dennoch"]],
);
RWW_C.push(
  ["Das ist alles, ___ ich weiß.", "was", ["das", "wo", "wer"], "After alles → was."], ["Die Stadt, ___ wir uns kennenlernten, heißt Köln.", "wo", ["was", "wer", "dass"], "Place → wo."],
  ["Er erzählt vieles, ___ nicht stimmt.", "was", ["das", "wo", "wer"], "After vieles → was."], ["Das Beste, ___ du tun kannst, ist lernen.", "was", ["das", "wo", "wer"], "After a nominalised superlative → was."],
  ["Etwas, ___ mir gefällt, ist das Design.", "was", ["das", "wo", "wer"], "After etwas → was."], ["Das Haus, ___ ich wohne, ist alt.", "wo", ["was", "wer", "dass"], "Place → wo."],
);
VERM_C.push(
  ["Das Telefon klingelt. Das ___ meine Mutter sein. (very sure)", "muss", ["darf", "soll", "will"], "müssen = strong deduction."], ["Es ___ morgen regnen. (probably)", "dürfte", ["darf", "soll", "will"], "dürfte = probably."],
);

export const LISTS: Record<string, (seed: string) => QuestionInput[]> = {
  zeitpraepositionen: zeitPrep,
  zeitangaben,
  konnektoren: (s) => build(s, KONN, []),
  "nebensaetze-a2": (s) => build(s, NEBEN_A2, []),
  "infinitiv-zu": (s) => build(s, INFZU_C, INFZU_T),
  temporalsaetze: (s) => build(s, TEMP, []),
  konditionalsaetze: (s) => build(s, COND, COND_T),
  "zweiteilige-konnektoren": (s) => build(s, [], ZWEI),
  "passiv-ersatz": (s) => build(s, PASSERS_C, PASSERS),
  nominalisierung: (s) => build(s, NOMI_C, NOMI),
  "konnektoren-b2": (s) => build(s, KB2_C, KB2_T),
  vermutungen: (s) => [...build(s, VERM_C, []), ...vermStrength(s + "v")],
  "relativ-was-wo": (s) => build(s, RWW_C, []),
  "konjunktiv-1": (s) => build(s, [], KI.map(([p, a, h]) => [p, a, h.length > 12 ? h : "Konjunktiv I", `Konjunktiv I: ${a}.`] as T)),
  "partizip-adjektiv": (s) => build(s, PARTIZ_C, PARTIZ),
  praepositionalverben: praepVerben,
  lassen: (s) => [...lassenQs(s), ...build(s + "x", LASSEN_C, LASSEN_T)],
  "aber-sondern": abersondern,
  indefinitpronomen: (s) => build(s, INDEF, []),
  zeitadverbien: (s) => build(s, ADV, ADV_T),
  "es-gibt": (s) => build(s, [], GIBT_T),
  "nomen-verb-verbindungen": (s) => build(s, [], NVV),
  "adjektive-als-nomen": (s) => [...adjNomen(s), ...build(s + "n", [], ADJN_NEUT)],
};
