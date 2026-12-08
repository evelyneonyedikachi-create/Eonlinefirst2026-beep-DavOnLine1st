
const KEY='david_deutsch_academy_v2';
const START=Date.UTC(2026,10,30);
const msweek=7*86400000;
const grammarRules=[
['Haupt- und Nebensatz','Ein Hauptsatz kann allein stehen. Ein Nebensatz braucht einen übergeordneten Satz und wird mit Komma abgetrennt.','Ich lerne, weil ich mein Deutsch verbessern möchte.'],
['Verbzweitstellung','Im Aussagesatz steht das finite Verb an zweiter Stelle.','Heute liest David einen Zeitungsartikel.'],
['Verbendstellung','Nach „dass“, „weil“ oder „obwohl“ steht das finite Verb im Nebensatz gewöhnlich am Ende.','Ich hoffe, dass ich meinen Ausdruck verbessere.'],
['Konjunktionen','Verbindungswörter machen Beziehungen sichtbar: weil (Grund), obwohl (Gegensatz), wenn (Bedingung).','Obwohl die Aufgabe schwierig ist, beginne ich ruhig.'],
['Kasus: Akkusativ und Dativ','Die Funktion des Wortes und die Rektion des Verbs bestimmen den Fall.','Der Lehrer erklärt dem Schüler den Satz.'],
['Artikel und Adjektive','Artikel, Kasus und Genus bestimmen die Endung des Adjektivs.','Mit einem überzeugenden Argument gelingt die Erörterung.'],
['Präpositionen','Bestimmte Präpositionen verlangen bestimmte Fälle.','Aufgrund des hohen Zeitdrucks plante sie sorgfältig.'],
['Konjunktiv II','Der Konjunktiv II beschreibt Möglichkeiten, Wünsche und hypothetische Situationen.','Wenn ich mehr Zeit hätte, würde ich gründlicher überarbeiten.'],
['Satzverbindungen','„Deshalb“, „trotzdem“, „außerdem“ verbinden Aussagen; danach steht das Verb an Position zwei.','Der Text war schwierig. Trotzdem verstand ich die Hauptaussage.'],
['Relativsätze','Ein Relativsatz ergänzt ein Nomen und wird durch Kommas abgetrennt.','Die Jugendliche, die den Brief schrieb, begründete ihre Meinung.'],
['Kommasetzung','Kommas trennen unter anderem Neben- und Relativsätze ab.','Ich glaube, dass alle Menschen Respekt verdienen.'],
['Sachlicher Ausdruck','Formelle Texte verwenden genaue, angemessene Aussagen statt Umgangssprache.','Meiner Ansicht nach ist dieser Vorschlag problematisch.'],
['Argumentation','Eine Begründung erklärt die Behauptung; ein konkretes Beispiel macht sie nachvollziehbar.','Sport fördert Gemeinschaft, weil Jugendliche zusammenarbeiten; beispielsweise lernen sie, einander zu unterstützen.']
];
const themes=[
{title:'Schule und eigenständiges Lernen',text:[
'Viele Jugendliche lernen täglich für unterschiedliche Schulfächer.','Manche beginnen sofort, obwohl sie noch keinen Überblick über die Aufgaben haben.','Andere erstellen einen Plan, der ihnen beim Einteilen der Zeit hilft.','Wenn eine Prüfung näher rückt, steigt häufig der Druck.','Ein guter Lernplan kann helfen, weil er große Aufgaben in kleinere Schritte gliedert.','Trotzdem gelingt nicht jede Vorbereitung sofort.','Wer schwierige Regeln mehrmals anwendet, erkennt die eigenen Fehler oft besser.','Eine Lehrkraft, die verständliche Rückmeldungen gibt, kann den Lernprozess unterstützen.','Manche Schülerinnen und Schüler würden gern länger üben, wenn sie mehr Zeit hätten.','Deshalb ist es sinnvoll, den eigenen Fortschritt regelmäßig zu überprüfen.','Auch Pausen sind wichtig, da konzentriertes Arbeiten anstrengend sein kann.','Am Ende zählt nicht nur die Dauer des Lernens, sondern auch die Qualität der Übung.'
]},
{title:'Jugendliche und soziale Medien',text:[
'Viele Jugendliche informieren sich heute über soziale Netzwerke.','Die Plattformen, die sie nutzen, bieten Nachrichten und Unterhaltung an.','Manche Beiträge wirken glaubwürdig, obwohl sie falsche Informationen enthalten.','Wer eine Behauptung liest, sollte deshalb die Quelle überprüfen.','Eine Freundin erklärte mir, dass sie vor dem Teilen eines Videos mehrere Berichte verglichen hatte.','Wenn ein Thema emotional diskutiert wird, entstehen leicht Missverständnisse.','Auch die Wortwahl beeinflusst, wie andere Menschen eine Nachricht verstehen.','Ein respektvoller Kommentar kann helfen, weil er unterschiedliche Perspektiven anerkennt.','Trotzdem begegnen Jugendliche im Internet verletzenden Aussagen.','Mit einer klaren Regel für den Umgang miteinander würden viele Diskussionen sachlicher verlaufen.','Deshalb sollten Schulen Medienkompetenz regelmäßig trainieren.','Die Verantwortung trägt jedoch nicht nur die Schule, sondern auch jeder einzelne Nutzer.'
]},
{title:'Mut, Widerstand und Gruppenzwang',text:[
'In einer Gruppe möchten viele junge Menschen dazugehören.','Manchmal entstehen Regeln, die einzelne Mitglieder ungerecht behandeln.','Wer widerspricht, riskiert möglicherweise Kritik von Freunden.','Trotzdem kann es notwendig sein, die eigene Meinung zu vertreten.','Mut bedeutet nicht immer, dass ein Mensch keine Angst verspürt.','Er zeigt sich auch darin, dass jemand trotz seiner Unsicherheit handelt.','Wenn Jugendliche ungerechtes Verhalten beobachten, müssen sie verschiedene Möglichkeiten abwägen.','Eine Person, die Unterstützung anbietet, kann anderen Sicherheit geben.','Mit einem gemeinsamen Gespräch lässt sich ein Konflikt häufig friedlich klären.','Manchmal würde jedoch bereits eine klare Aussage gegen Ausgrenzung helfen.','Deshalb ist Zivilcourage ein wichtiges Thema in Schule und Gesellschaft.','Wer über historische Jugendgruppen liest, sollte Aussagen sorgfältig an überprüfbaren Quellen messen.'
]},
{title:'Sprache, Identität und Zugehörigkeit',text:[
'Sprache beeinflusst, wie Menschen miteinander in Kontakt treten.','Viele Jugendliche sprechen zu Hause mehrere Sprachen, die zu ihrer Identität gehören.','Im Unterricht lernen sie neue Begriffe, während sie ihre Alltagssprache weiterentwickeln.','Manchmal wird ein Akzent unfair bewertet, obwohl er nichts über die Fähigkeiten eines Menschen aussagt.','Wer in einer neuen Sprache schreibt, braucht Zeit und Rückmeldungen.','Mit geduldiger Unterstützung wachsen häufig Sicherheit und Wortschatz.','Eine Lehrerin erklärte, dass unterschiedliche Sprachen eine Bereicherung sein können.','Wenn Menschen genau zuhören, entstehen weniger Missverständnisse.','Trotzdem können Vorurteile das Zusammenleben erschweren.','Niemand sollte sich für die eigene Herkunft schämen müssen.','Deshalb ist ein respektvoller Umgang besonders wichtig.','Zugehörigkeit entsteht nicht allein durch eine Sprache, sondern auch durch gemeinsame Erfahrungen.'
]},
{title:'Technik und verantwortungsvolle KI',text:[
'Künstliche Intelligenz wird in vielen Lebensbereichen eingesetzt.','Manche Programme helfen beim Lernen, indem sie Fragen beantworten.','Die Antworten, die ein System erzeugt, sind jedoch nicht immer richtig.','Deshalb müssen Nutzer wichtige Informationen kontrollieren.','Wenn Schülerinnen und Schüler die Vorschläge unkritisch übernehmen, lernen sie möglicherweise weniger.','Andere nutzen KI als Hilfsmittel, weil sie schwierige Regeln zunächst erklärt bekommen.','Eine gute Aufgabe verlangt trotzdem eigene Überlegungen.','Mit einem klaren Lernziel können digitale Werkzeuge sinnvoll eingesetzt werden.','Ein Schüler, der seine Fehler selbst verbessert, arbeitet aktiver als jemand, der eine fertige Lösung kopiert.','Lehrkräfte würden den Einsatz von KI leichter begleiten, wenn transparente Regeln vereinbart wären.','Es bleibt wichtig, private Daten zu schützen.','Am besten ergänzt die Technik das eigenständige Denken, statt es zu ersetzen.'
]},
{title:'Körperbilder und gesellschaftlicher Druck',text:[
'In sozialen Medien begegnen Jugendliche vielen Bildern von Menschen.','Einige Bilder sind stark bearbeitet, obwohl sie natürlich aussehen sollen.','Wer solche Darstellungen ständig sieht, kann das eigene Aussehen kritisch betrachten.','Deshalb diskutieren viele Menschen über Körperbilder und Selbstakzeptanz.','Eine Bewegung, die unterschiedliche Körperformen sichtbar macht, kann Vorurteile hinterfragen.','Trotzdem gibt es unterschiedliche Ansichten darüber, welche Botschaften hilfreich sind.','Manche Menschen wünschen sich, dass häufiger über Gesundheit statt über Schönheitsideale gesprochen wird.','Wenn eine Diskussion respektvoll geführt wird, können unterschiedliche Erfahrungen Platz finden.','Niemand sollte wegen seines Aussehens abgewertet werden.','Mit sachlichen Argumenten lässt sich diese Haltung besser begründen.','In einem Leserbrief können Jugendliche ihre Position erklären und einen Appell formulieren.','Entscheidend ist, dass sie den Ausgangstext korrekt zusammenfassen.'
]},
{title:'Freizeit, Verein und Verantwortung',text:[
'Viele Jugendliche verbringen ihre Freizeit in einem Verein.','Dort treffen sie Menschen, die ähnliche Interessen haben.','Wer regelmäßig trainiert, entwickelt oft Geduld und Selbstdisziplin.','Obwohl ein Wettkampf anstrengend sein kann, macht die gemeinsame Vorbereitung vielen Spaß.','Mit einer fairen Aufgabenverteilung wird die Gruppe stärker.','Manchmal entstehen Konflikte, weil Mitglieder unterschiedliche Vorstellungen haben.','Eine Trainerin erklärte, dass respektvolle Gespräche wichtiger als schnelle Schuldzuweisungen seien.','Wenn alle ihre Meinung äußern dürfen, finden Gruppen leichter Kompromisse.','Trotzdem muss nicht jede Entscheidung einstimmig getroffen werden.','Ein Mitglied, das anderen hilft, übernimmt Verantwortung.','Deshalb ist Teamarbeit eine wichtige Erfahrung.','Solche Fähigkeiten können auch in der Schule nützlich sein.'
]},
{title:'Lesen und unterschiedliche Perspektiven',text:[
'Wer einen Roman liest, lernt häufig andere Lebenswelten kennen.','Eine Figur, die anders denkt, kann zum Nachdenken anregen.','Manche Geschichten zeigen Konflikte, obwohl sie in vergangenen Zeiten spielen.','Wenn Leser historische Zusammenhänge verstehen wollen, brauchen sie zusätzliche Informationen.','Mit einer verlässlichen Quelle lässt sich eine Behauptung überprüfen.','Eine Lehrkraft erklärte, dass Texte nicht nur nacherzählt, sondern auch hinterfragt werden sollten.','Dazu gehört die Frage, wie eine Figur handelt und warum sie so entscheidet.','Trotzdem sind verschiedene Interpretationen möglich.','Ein überzeugender Aufsatz nennt konkrete Textstellen, die die eigene Deutung stützen.','Wer etwas nicht genau weiß, sollte keine erfundenen Zitate verwenden.','Deshalb hilft eine sorgfältige Vorbereitung beim Schreiben.','Am Ende zählt eine verständliche Argumentation mehr als ein komplizierter Ausdruck.'
]}
];

const mistakeSets=[[[0,1,"Täglich viele Jugendliche lernen für unterschiedliche Schulfächer."],[2,9,"Andere erstellen einen Plan, der hilft ihnen beim Einteilen der Zeit."],[4,2,"Ein guter Lernplan kann helfen, weil er gliedert große Aufgaben in kleinere Schritte."],[6,10,"Wer schwierige Regeln mehrmals anwendet erkennt die eigenen Fehler oft besser."],[9,8,"Deshalb es ist sinnvoll, den eigenen Fortschritt regelmäßig zu überprüfen."]],[[1,9,"Die Plattformen, die sie nutzen bieten Nachrichten und Unterhaltung an."],[3,10,"Wer eine Behauptung liest sollte deshalb die Quelle überprüfen."],[6,2,"Auch die Wortwahl beeinflusst, wie andere Menschen verstehen eine Nachricht."],[9,7,"Mit einer klaren Regel für den Umgang miteinander würde viele Diskussionen sachlicher verlaufen."],[10,1,"Deshalb Schulen sollten Medienkompetenz regelmäßig trainieren."]],[[1,9,"Manchmal entstehen Regeln, die behandeln einzelne Mitglieder ungerecht."],[4,2,"Er zeigt sich auch darin, dass jemand handelt trotz seiner Unsicherheit."],[6,10,"Eine Person die Unterstützung anbietet kann anderen Sicherheit geben."],[9,7,"Manchmal wurde jedoch bereits eine klare Aussage gegen Ausgrenzung helfen."],[10,8,"Deshalb Zivilcourage ist ein wichtiges Thema in Schule und Gesellschaft."]],[[1,9,"Viele Jugendliche sprechen zu Hause mehrere Sprachen die zu ihrer Identität gehören."],[3,2,"Manchmal wird ein Akzent unfair bewertet, obwohl er sagt nichts über die Fähigkeiten eines Menschen aus."],[5,5,"Mit geduldige Unterstützung wachsen häufig Sicherheit und Wortschatz."],[7,10,"Wenn Menschen genau zuhören entstehen weniger Missverständnisse."],[10,1,"Deshalb ein respektvoller Umgang ist besonders wichtig."]],[[2,9,"Die Antworten, die ein System erzeugt sind jedoch nicht immer richtig."],[4,2,"Wenn Schülerinnen und Schüler die Vorschläge unkritisch übernehmen, sie lernen möglicherweise weniger."],[8,10,"Ein Schüler der seine Fehler selbst verbessert arbeitet aktiver als jemand der eine fertige Lösung kopiert."],[9,7,"Lehrkräfte wurde den Einsatz von KI leichter begleiten, wenn transparente Regeln vereinbart wären."],[11,1,"Am besten die Technik ergänzt das eigenständige Denken, statt es zu ersetzen."]],[[1,9,"Einige Bilder, die stark bearbeitet sind sehen natürlich aus."],[3,8,"Deshalb viele Menschen diskutieren über Körperbilder und Selbstakzeptanz."],[7,2,"Wenn eine Diskussion respektvoll geführt wird, unterschiedliche Erfahrungen können Platz finden."],[8,6,"Niemand sollte wegen seinem Aussehen abgewertet werden."],[10,1,"In einem Leserbrief Jugendliche können ihre Position erklären und einen Appell formulieren."]],[[1,9,"Dort treffen sie Menschen, die haben ähnliche Interessen."],[3,2,"Obwohl ein Wettkampf kann anstrengend sein, macht die gemeinsame Vorbereitung vielen Spaß."],[4,4,"Mit eine faire Aufgabenverteilung wird die Gruppe stärker."],[5,3,"Manchmal entstehen Konflikte, weil haben Mitglieder unterschiedliche Vorstellungen."],[10,1,"Deshalb Teamarbeit ist eine wichtige Erfahrung."]],[[1,9,"Eine Figur, die anders denkt kann zum Nachdenken anregen."],[3,2,"Wenn Leser historische Zusammenhänge wollen verstehen, brauchen sie zusätzliche Informationen."],[4,4,"Mit eine verlässliche Quelle lässt sich eine Behauptung überprüfen."],[6,10,"Dazu gehört die Frage wie eine Figur handelt und warum sie so entscheidet."],[10,1,"Deshalb eine sorgfältige Vorbereitung hilft beim Schreiben."]]];
const wrongRuleExamples=["Ich glaube, weil ich möchte besser schreiben.","Heute David schreibt einen Text.","Ich hoffe, dass ich verbessere meinen Ausdruck.","Obwohl ich übe, aber ich mache noch Fehler.","Wir helfen die Jugendlichen.","Mit einem überzeugendes Argument gelingt die Erörterung.","Wegen dem starken Drucks schweigen manche.","Wenn ich mehr Zeit hatte, würde ich gründlicher überarbeiten.","Deshalb ich schreibe einen neuen Absatz.","Die Jugendliche, die schrieb den Brief, begründete ihre Meinung.","Ich denke dass er recht hat.","Das finde ich voll doof.","Lernen ist wichtig. Das ist eben so."];
const wrongRuleReasons=["Nach „weil“ steht „möchte“ am Ende des Nebensatzes.","„Heute“ nimmt bereits Position 1 ein; das finite Verb „schreibt“ muss an Position 2 stehen.","Nach „dass“ muss die konjugierte Form „verbessere“ am Ende des Nebensatzes stehen.","„Obwohl“ und „aber“ werden hier unnötig doppelt zur Kennzeichnung desselben Gegensatzes eingesetzt; nach dem obwohl-Nebensatz folgt direkt der Hauptsatz.","„Helfen“ verlangt Dativ: „den Jugendlichen“, nicht Akkusativ „die Jugendlichen“.","Nach „mit einem“ muss das Adjektiv „überzeugenden“ heißen, nicht „überzeugendes“.","In dieser formellen Wendung verlangt „wegen“ Genitiv: „des starken Drucks“.","Die hypothetische Bedingung verwendet hier Konjunktiv II „hätte“, nicht Präteritum „hatte“.","Nach „deshalb“ muss das konjugierte Verb an Position 2 stehen: „schreibe ich“.","Im Relativsatz steht das Verb am Ende: „die den Brief schrieb“.","Der dass-Nebensatz muss durch ein Komma abgetrennt werden.","„Voll doof“ ist umgangssprachlich und für einen formellen Leserbrief zu unpräzise.","Die Aussage behauptet etwas, erklärt aber keinen Grund und gibt kein Beispiel."];

function errorData(t){
 const index=themes.indexOf(t.theme);const entries=mistakeSets[index]||[];
 return entries.map(([sentenceIndex,ruleId,wrong])=>({
 sentenceIndex,ruleId,wrong,correct:t.theme.text[sentenceIndex]
 }));
}

const writingTopics=[
{kind:'Leserbrief',title:'Bodypositivity: Kleidung und Selbstbestimmung',prompt:'Beziehe dich auf den originalen Maxima-Kommentar „Kleidung ist immer auch politisch“. Fasse den Kommentar kurz zusammen, nimm begründet Stellung und formuliere einen Appell. Ohne Originalartikel keine erfundenen Textdetails.',range:'270–300'},
{kind:'Erörterung',title:'Edelweißpiraten: Mut und Gruppenzwang',prompt:'Erörtere, ob Jugendliche bei Gruppenzwang widersprechen sollten. Nutze verifiziertes Unterrichtsmaterial zu den Edelweißpiraten und keine erfundenen Zitate.',range:'300–450'},
{kind:'Leserbrief',title:'Soziale Medien: Verantwortung',prompt:'Schreibe einen Leserbrief zu einem bereitgestellten Kommentar über soziale Medien. Fasse dessen Kernaussage zusammen, nimm Stellung und appelliere. Falls kein Originaltext vorliegt, kennzeichne dies als freie Leserbrief-Übung.',range:'270–300'},
{kind:'Erörterung',title:'Kanak Kids: Sprache und Zugehörigkeit',prompt:'Erörtere die Frage, ob Sprache darüber entscheidet, ob Jugendliche sich zugehörig fühlen. Nutze den behandelten Text nur dort, wo du eine konkrete Textstelle belegen kannst.',range:'300–450'},
{kind:'Leserbrief',title:'Schule und KI',prompt:'Reagiere in einem Leserbrief auf einen im Unterricht vorliegenden Artikel über KI in Schulen. Gib seine Kernaussage wieder, nimm Stellung und appelliere.',range:'270–300'},
{kind:'Erörterung',title:'Zivilcourage im Alltag',prompt:'Sollte man widersprechen, wenn Freunde andere unfair behandeln? Entwickle eine These, zwei begründete Argumente, ein Gegenargument und ein Fazit.',range:'300–450'},
{kind:'Leserbrief',title:'Schönheitsideale im Netz',prompt:'Verfasse einen sachlichen Leserbrief zum gesellschaftlichen Druck durch bearbeitete Bilder. Nutze einen konkreten Ausgangstext, falls vorhanden, und erfinde keine Aussagen daraus.',range:'270–300'},
{kind:'Erörterung',title:'Handyregeln an Schulen',prompt:'Sind strengere Handyregeln an Schulen sinnvoll? Diskutiere zwei Perspektiven und begründe deinen Standpunkt.',range:'300–450'}
];
const complexExamples=[
['Viele Jugendliche, die zu Hause mehrere Sprachen sprechen, entwickeln ihre Ausdrucksfähigkeit, weil sie täglich unterschiedliche sprachliche Situationen erleben.','Viele Jugendliche, die zu Hause mehrere Sprachen sprechen, entwickeln ihre Ausdrucksfähigkeit, weil erleben sie täglich unterschiedliche sprachliche Situationen.','Im weil-Nebensatz ist „erleben“ fälschlich vor das Subjekt gerückt; die finite Verbform gehört an das Ende.'],
['Während der Vorbereitung auf die Deutschprüfung überprüft David seine Argumente, damit er im Leserbrief eine klare Haltung formulieren kann.','Während der Vorbereitung auf die Deutschprüfung David überprüft seine Argumente, damit er im Leserbrief eine klare Haltung formulieren kann.','Das lange vorangestellte Satzglied besetzt schon Position 1; deshalb muss „überprüft“ direkt danach folgen.'],
['Obwohl verschiedene Schülerinnen und Schüler unterschiedliche Meinungen vertreten, finde ich es wichtig, dass alle ihre Standpunkte sachlich begründen können.','Obwohl verschiedene Schülerinnen und Schüler unterschiedliche Meinungen vertreten, finde ich es wichtig, dass alle können ihre Standpunkte sachlich begründen.','Im dass-Satz ist „können“ die finite Verbform und muss hinter „begründen“ stehen.'],
['Obwohl viele Jugendliche die Risiken digitaler Medien kennen, nutzen sie diese regelmäßig, während ihre Eltern über strengere Regeln diskutieren.','Obwohl viele Jugendliche die Risiken digitaler Medien kennen, aber sie nutzen diese regelmäßig, während ihre Eltern über strengere Regeln diskutieren.','Der einleitende obwohl-Nebensatz stellt den Gegensatz bereits her; das zusätzliche „aber“ ist in dieser Konstruktion falsch.'],
['Die Lehrerin erklärt den Schülerinnen und Schülern die anspruchsvolle Aufgabe, damit sie die Argumentationsstruktur besser verstehen.','Die Lehrerin erklärt die Schülerinnen und Schülern die anspruchsvolle Aufgabe, damit sie die Argumentationsstruktur besser verstehen.','„Erklären“ verbindet hier den Empfänger im Dativ („den Schülerinnen und Schülern“) mit der Sache im Akkusativ.'],
['Mit einer sorgfältig begründeten Stellungnahme, die konkrete Beispiele enthält, lässt sich eine kontroverse Position überzeugend vertreten.','Mit einer sorgfältig begründete Stellungnahme, die konkrete Beispiele enthält, lässt sich eine kontroverse Position überzeugend vertreten.','Nach „mit einer“ steht das Adjektiv im Dativ Femininum und erhält die Endung „-en“.'],
['Aufgrund des zunehmenden Leistungsdrucks, der viele Jugendliche belastet, sollten Schulen rechtzeitig geeignete Unterstützung anbieten.','Aufgrund dem zunehmenden Leistungsdruck, der viele Jugendliche belastet, sollten Schulen rechtzeitig geeignete Unterstützung anbieten.','In der formalen Standardsprache verlangt „aufgrund“ den Genitiv: „des zunehmenden Leistungsdrucks“.'],
['Wenn Jugendliche mehr Zeit für gemeinsame Projekte hätten, könnten sie die im Unterricht erlernten Fähigkeiten wesentlich häufiger praktisch anwenden.','Wenn Jugendliche mehr Zeit für gemeinsame Projekte haben, könnten sie die im Unterricht erlernten Fähigkeiten wesentlich häufiger praktisch anwenden.','Für die hypothetische Situation passt hier „hätten“ im Konjunktiv II; „haben“ drückt eine reale Bedingung aus.'],
['Viele Beiträge verbreiten sich schnell im Internet; deshalb müssen Jugendliche wichtige Aussagen überprüfen, bevor sie sie weiterleiten.','Viele Beiträge verbreiten sich schnell im Internet; deshalb Jugendliche müssen wichtige Aussagen überprüfen, bevor sie sie weiterleiten.','Nach „deshalb“ auf Position 1 folgt die finite Verbform „müssen“ auf Position 2.'],
['Die Schülerinnen und Schüler, die den Zeitungsartikel sorgfältig gelesen hatten, konnten die Argumente der Autorin nachvollziehbar zusammenfassen.','Die Schülerinnen und Schüler, die hatten den Zeitungsartikel sorgfältig gelesen, konnten die Argumente der Autorin nachvollziehbar zusammenfassen.','Im Relativsatz steht das finite Hilfsverb „hatten“ am Ende, hinter dem Partizip „gelesen“.'],
['Wer einen Leserbrief verfasst, sollte darauf achten, dass alle Argumente verständlich formuliert werden und dass der Schluss einen überzeugenden Appell enthält.','Wer einen Leserbrief verfasst sollte darauf achten, dass alle Argumente verständlich formuliert werden und dass der Schluss einen überzeugenden Appell enthält.','Nach dem vorangestellten Nebensatz „Wer einen Leserbrief verfasst“ ist ein Komma erforderlich.'],
['Meiner Ansicht nach sollten Schulen ihre Schülerinnen und Schüler stärker dabei unterstützen, selbstständig und verantwortungsvoll mit digitalen Informationen umzugehen.','Ich finde es mega blöd, wenn die Schulen bei dem ganzen digitalen Zeug keinen Plan haben.','Die informelle, pauschale Formulierung ist in einer sachlichen Erörterung unpräzise; die korrekte Variante nennt die Forderung konkret und respektvoll.'],
['Eine tägliche Lesezeit kann den schriftlichen Ausdruck verbessern, weil Jugendliche dabei unterschiedliche Satzmuster kennenlernen; beispielsweise können sie anschließend komplexe Zusammenhänge präziser beschreiben.','Eine tägliche Lesezeit verbessert den Ausdruck. Das ist so, weil es eben gut ist.','Die fehlerhafte Argumentation nennt weder einen nachvollziehbaren Grund noch ein konkretes Beispiel; die ausgearbeitete Variante erklärt den Zusammenhang.']
];
const oralPrompts=["Warum wird Kleidung in der Öffentlichkeit manchmal stärker bewertet als die Argumente einer Person? Erkläre, wie Bodypositivity dem entgegenwirken kann.","Warum ist es manchmal schwierig, sich gegen den Druck einer Gruppe zu stellen? Erkläre deine Meinung mit einem konkreten Beispiel.","Welche Chancen und Risiken haben soziale Medien für Jugendliche? Nenne einen begründeten Vorschlag für einen verantwortungsvollen Umgang.","Wie kann Sprache das Gefühl beeinflussen, zu einer Gruppe zu gehören? Erkläre deine Position anhand einer Alltagssituation.","Sollten Jugendliche KI für Schulaufgaben verwenden dürfen? Begründe deine Meinung und nenne eine wichtige Grenze.","Wie würdest du handeln, wenn Freunde eine andere Person ausgrenzen? Begründe deine Entscheidung und berücksichtige ein Gegenargument.","Wie beeinflussen bearbeitete Bilder die Vorstellungen junger Menschen von Schönheit? Was könnte die Schule dagegen tun?","Welche Handyregeln an Schulen hältst du für sinnvoll? Nenne einen Vorteil und einen möglichen Nachteil."];
const vocabDictionary=[{"word":"wichtig","alts":["bedeutsam","entscheidend","wesentlich"],"before":"Es ist wichtig, dass Jugendliche mitreden dürfen.","after":"Entscheidend ist, dass Jugendliche ihre Meinung begründen können.","note":"Nur passend zum Kontext ersetzen; „entscheidend“ ist stärker als „wichtig“."},{"word":"gut","alts":["sinnvoll","hilfreich","überzeugend"],"before":"Das ist eine gute Idee.","after":"Dieser Vorschlag ist sinnvoll, weil er Zeit spart.","note":"Je nach Aussage eignet sich eine andere präzise Eigenschaft."},{"word":"schlecht","alts":["problematisch","nachteilig","bedenklich"],"before":"Das ist schlecht für Schüler.","after":"Diese Regelung ist problematisch, weil sie Lernzeit verkürzt.","note":"„Bedenklich“ signalisiert Anlass zur Sorge."},{"word":"machen","alts":["gestalten","durchführen","entwickeln"],"before":"Die Schule macht ein Projekt.","after":"Die Schule führt ein Projekt durch.","note":"„Gestalten“ passt zu kreativer Ausarbeitung, „durchführen“ zur Umsetzung."},{"word":"sagen","alts":["erklären","betonen","behaupten"],"before":"Die Autorin sagt, dass die Regeln helfen.","after":"Die Autorin betont, dass klare Regeln hilfreich sind.","note":"„Behaupten“ kann Distanz ausdrücken; nur verwenden, wenn das beabsichtigt ist."},{"word":"denken","alts":["der Auffassung sein","annehmen","überlegen"],"before":"Ich denke, dass die Regel sinnvoll ist.","after":"Ich bin der Auffassung, dass die Regel den Unterricht verbessert.","note":"Nicht jede Umschreibung passt syntaktisch in denselben Satz."},{"word":"finden","alts":["vertreten","beurteilen","für sinnvoll halten"],"before":"Ich finde den Vorschlag gut.","after":"Ich halte den Vorschlag für sinnvoll.","note":"„Vertreten“ verlangt z. B. „die Ansicht vertreten“."},{"word":"viele","alts":["zahlreiche","ein Großteil","mehrere"],"before":"Viele Jugendliche nutzen digitale Medien.","after":"Zahlreiche Jugendliche nutzen digitale Medien.","note":"„Ein Großteil“ ist eine Mengenbehauptung und braucht Belege."},{"word":"sehr","alts":["besonders","ausgesprochen","in hohem Maße"],"before":"Das Thema ist sehr wichtig.","after":"Das Thema ist besonders bedeutsam.","note":"Oft ist ein präziseres Adjektiv besser als eine Verstärkung."},{"word":"leute","alts":["Menschen","Personen","Jugendliche"],"before":"Viele Leute sprechen darüber.","after":"Zahlreiche Jugendliche diskutieren diese Frage.","note":"Die Personengruppe muss tatsächlich gemeint sein."},{"word":"ding","alts":["Aspekt","Gegenstand","Problem"],"before":"Das ist ein wichtiges Ding.","after":"Dieser Aspekt verdient besondere Aufmerksamkeit.","note":"Wähle ein Wort, das den konkreten Gegenstand benennt."},{"word":"problem","alts":["Herausforderung","Schwierigkeit","Konflikt"],"before":"Das Problem betrifft viele Schüler.","after":"Diese Herausforderung erfordert eine sorgfältige Vorbereitung.","note":"Nicht jedes Problem ist bloß eine Herausforderung."},{"word":"interessant","alts":["aufschlussreich","bemerkenswert","relevant"],"before":"Der Artikel ist interessant.","after":"Der Artikel ist aufschlussreich, weil er verschiedene Sichtweisen darstellt.","note":"„Relevant“ bezieht sich auf Bedeutung, nicht auf Unterhaltung."},{"word":"aber","alts":["allerdings","jedoch","hingegen"],"before":"Die Idee ist gut, aber sie kostet Zeit.","after":"Die Idee ist sinnvoll; allerdings erfordert sie Zeit.","note":"Satzstellung und Zeichensetzung anpassen."},{"word":"auch","alts":["darüber hinaus","außerdem","ebenfalls"],"before":"Auch die Eltern müssen helfen.","after":"Darüber hinaus können Eltern Unterstützung anbieten.","note":"„Außerdem“ erfordert im Hauptsatz Verbzweitstellung."},{"word":"weil","alts":["da","zumal","denn"],"before":"Ich übe, weil ich sicherer schreiben möchte.","after":"Ich übe regelmäßig, da ich meinen Ausdruck verbessern möchte.","note":"„Denn“ leitet einen Hauptsatz ein; die Wortstellung ändert sich."},{"word":"dann","alts":["anschließend","daraufhin","infolgedessen"],"before":"Dann schreiben sie den Text.","after":"Anschließend verfassen sie ihren Text.","note":"„Infolgedessen“ beschreibt eine Folge, nicht bloß zeitliche Reihenfolge."},{"word":"zeigen","alts":["verdeutlichen","veranschaulichen","belegen"],"before":"Das Beispiel zeigt die Gefahr.","after":"Das Beispiel verdeutlicht, welche Risiken bestehen.","note":"„Belegen“ nur verwenden, wenn tatsächlich ein Nachweis vorliegt."},{"word":"haben","alts":["verfügen über","aufweisen","besitzen"],"before":"Die Methode hat Vorteile.","after":"Die Methode weist mehrere Vorteile auf.","note":"„Verfügen über“ passt vor allem zu verfügbaren Mitteln oder Fähigkeiten."},{"word":"gehen","alts":["sich entwickeln","fortschreiten","handeln von"],"before":"Im Text geht es um Freiheit.","after":"Der Text behandelt die Bedeutung persönlicher Freiheit.","note":"Im Beispiel ist „behandelt“ die natürlichste formelle Formulierung."},{"word":"immer","alts":["häufig","regelmäßig","wiederholt"],"before":"Jugendliche sind immer online.","after":"Viele Jugendliche nutzen regelmäßig digitale Angebote.","note":"Absolute Aussagen wie „immer“ sollten nur verwendet werden, wenn sie wirklich zutreffen."},{"word":"man","alts":["Jugendliche","Menschen","die Leserschaft"],"before":"Man sollte die Quelle prüfen.","after":"Leserinnen und Leser sollten die Quelle prüfen.","note":"Ein konkretes Subjekt macht den Satz häufig präziser."}];
const firstDate='2026-11-30';
const weekIdx=(d=new Date())=>Math.max(0,Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-START)/msweek));
const monday=index=>new Date(START+index*msweek).toLocaleDateString('de-AT',{timeZone:'UTC',day:'2-digit',month:'2-digit',year:'numeric'});
const rulesFor=(w,n)=>[0,1,2,3,4].map(k=>(w*3+n*5+k*2)%grammarRules.length);
function planFor(w){
 const a=themes[(w*3)%themes.length],b=themes[(w*3+1)%themes.length],c=themes[(w*3+2)%themes.length];
 const wt=writingTopics[w%writingTopics.length];
 return [
 {id:'g1',day:'Montag',kind:'grammar',title:'Textanalyse: '+a.title,theme:a,rules:mistakeSets[themes.indexOf(a)].map(row=>row[1])},
 {id:'g2',day:'Mittwoch',kind:'grammar',title:'Textanalyse: '+b.title,theme:b,rules:mistakeSets[themes.indexOf(b)].map(row=>row[1])},
 {id:'g3',day:'Freitag',kind:'grammar',title:'Textanalyse: '+c.title,theme:c,rules:mistakeSets[themes.indexOf(c)].map(row=>row[1])},
 {id:'w1',day:'Wochenende',kind:'writing',title:wt.title,writing:wt}
 ];
}
const examTasks=[{"id":"leserbrief","type":"Leserbrief","title":"Digitale Medien im Unterricht","source":"In einem Schulforum wird diskutiert, ob Smartphones im Unterricht grundsätzlich ausgeschaltet bleiben sollten. Einige Schülerinnen und Schüler betonen, dass digitale Wörterbücher und Lernprogramme hilfreich sind. Andere berichten, dass Benachrichtigungen sie beim Lesen und Schreiben ablenken. Die Schulleitung überlegt, klare Regeln mit begründeten Ausnahmen einzuführen.","prompt":"Verfasse einen Leserbrief an die Redaktion des Schulforums. Gib die Kernpositionen des Ausgangstexts korrekt wieder, nimm begründet Stellung und formuliere einen konkreten Appell.","steps":["Anlass, Anrede und Bezug auf den Ausgangstext","Kernaussagen des Materials richtig wiedergeben","Eigene Position begründen und mit einem Beispiel stützen","Adressatengerechter Appell und Schluss"]},{"id":"eroerterung","type":"Erörterung","title":"Hausübungen und Lernzeiten","source":"In einer fiktiven Klassendiskussion berichten Lernende sehr unterschiedlich über Hausübungen: Einige arbeiten damit gezielt an Schwächen, andere erleben hauptsächlich Zeitdruck. Die Aussagen dienen als Übungsmaterial und sind keine wissenschaftliche Erhebung.","prompt":"Erörtere Chancen und Grenzen regelmäßiger Hausübungen. Formuliere eine These, mindestens zwei nachvollziehbare Argumente, einen ernst zu nehmenden Einwand und ein begründetes Fazit.","steps":["Problem und These klar formulieren","Zwei Argumente mit Begründung und Beispiel entfalten","Gegenargument angemessen darstellen","Begründet abwägen und ein Fazit ziehen"]},{"id":"kommentar","type":"Kommentar","title":"KI als Lernhilfe","source":"Eine Schule erwägt, KI-Tools zur Textüberarbeitung zuzulassen, jedoch nicht zum Verfassen vollständiger Aufgaben. Dabei stellt sich die Frage, wie eigene Leistung sichtbar bleiben kann.","prompt":"Schreibe einen Kommentar für eine Schülerzeitung. Beziehe klar Position und begründe, wann KI beim Lernen sinnvoll ist und wann sie eigenständiges Denken verhindert.","steps":["Prägnanten Einstieg formulieren","Klare Position mit nachvollziehbarer Begründung","Adressatenbezug und passende journalistische Sprache","Überzeugender Schluss mit erkennbarem Standpunkt"]},{"id":"meinungsrede","type":"Meinungsrede","title":"Mitbestimmung an Schulen","source":"Die Schülervertretung plant eine öffentliche Diskussion über Mitbestimmung. Bisher dürfen Schülerinnen und Schüler Vorschläge einreichen, erfahren aber nicht immer, was aus ihnen wird.","prompt":"Verfasse eine Meinungsrede für eine Schulversammlung. Überzeuge die Zuhörenden von einer konkreten Verbesserung. Nutze eine verständliche Struktur und passende rhetorische Mittel.","steps":["Publikum direkt ansprechen","Konkrete Forderung verständlich begründen","Beispiele und angemessene rhetorische Mittel nutzen","Mit einer einprägsamen Handlungsaufforderung schließen"]},{"id":"textanalyse","type":"Textanalyse","title":"Sprache und Aufmerksamkeit","source":"„Immer erreichbar, selten bei der Sache“ – so beschreibt eine Schulsprecherin ihren Alltag. Sie sagt nicht, dass Technik das Lernen unmöglich mache. Vielmehr fordert sie bewusste Phasen der Konzentration. Ihre Gegenüberstellung von „immer“ und „selten“ verdeutlicht den Widerspruch zwischen digitaler Verfügbarkeit und innerer Ruhe. Am Schluss fordert sie ihre Mitschülerinnen und Mitschüler auf, Benachrichtigungen während konzentrierter Arbeit auszuschalten.","prompt":"Analysiere diesen eigens verfassten Sachtext. Untersuche Thema, Aufbau, sprachliche Mittel, Wirkung und kommunikative Absicht. Trenne Beobachtung von Interpretation.","steps":["Textgegenstand und Kernaussagen korrekt erfassen","Aufbau und Argumentationsgang untersuchen","Sprachliche Mittel mit wörtlichem Textbeleg erklären","Wirkung und Absicht plausibel begründen"]},{"id":"textinterpretation","type":"Textinterpretation","title":"An der Haltestelle","source":"Es war noch dunkel, als Mira die Haltestelle erreichte. Im Fenster des Busses spiegelte sich die leere Straße. Sie hielt den Brief in der Hand, den sie seit Tagen nicht geöffnet hatte. Als der Bus anhielt, blieb sie stehen. Hinter ihr klapperte ein Fahrrad über das Kopfsteinpflaster. „Heute“, sagte sie leise, und strich den Umschlag glatt.","prompt":"Interpretiere den eigens für diese Übung geschriebenen Kurztext. Untersuche Erzählweise, Stimmung, Symbole und mögliche Deutungen. Belege Interpretationen durch Textstellen.","steps":["Erzählsituation und Handlung sachlich erfassen","Erzählperspektive und Sprache mit Belegen analysieren","Deutungshypothese begründet entwickeln","Alternative Deutung erwägen, ohne unbelegte Fakten zu erfinden"]},{"id":"zusammenfassung","type":"Zusammenfassung","title":"Lernzeiten sinnvoll planen","source":"Viele Lernende teilen große Aufgaben in kleinere Schritte ein. Ein Wochenplan macht sichtbar, welche Arbeiten zuerst erledigt werden müssen. Pausen helfen dabei, Aufmerksamkeit und Motivation zu erhalten. Allerdings funktioniert ein Plan nicht für alle Menschen gleich gut. Wer merkt, dass bestimmte Ziele regelmäßig zu hoch angesetzt sind, sollte den Zeitplan anpassen und Prioritäten neu ordnen.","prompt":"Fasse den Ausgangstext sachlich, knapp und in eigenen Worten zusammen. Verzichte auf Kommentare, eigene Beispiele oder Wertungen.","steps":["Die zentralen Aussagen korrekt wiedergeben","Keine eigenen Wertungen oder Beispiele ergänzen","Sachliche Formulierung in eigenen Worten verwenden","Aussagen sinnvoll verdichten und gliedern"]},{"id":"oraloutline","type":"Mündliche Vorbereitung","title":"Argumente für eine Diskussion vorbereiten","source":"Eine Klasse diskutiert, ob Hausübungen durch selbst gewählte Lernprojekte ersetzt werden sollten. Beide Ansätze haben Vor- und Nachteile.","prompt":"Erstelle eine schriftliche Stichwortvorbereitung für eine mündliche Stellungnahme: These, zwei Argumente, Gegenposition, Beispiel, Fazit und zwei mögliche Rückfragen. Sprich danach freiwillig frei, ohne dass deine Stimme automatisch bewertet wird.","steps":["These in einem klaren Satz festhalten","Zwei Argumente mit Beispielen vorbereiten","Gegenposition und Rückfragen berücksichtigen","Fazit frei und verständlich formulieren"]}];
const examLevels=[{"id":"basis","label":"Oberstufe · Einstieg","minutes":20,"min":120,"max":200},{"id":"vertiefung","label":"Oberstufe · Vertiefung","minutes":40,"min":240,"max":350},{"id":"matura","label":"Matura-orientiertes Training","minutes":60,"min":300,"max":450}];
const empty=()=>({completed:{},grammarWork:{},attempts:[],reports:[],deadline:null,writingActive:null,mastery:{},masteryEvidence:{},rulesViewed:{},selectedWeek:0,oralDeadline:null,oralActive:null,oralDone:{},writingTopicByWeek:{},vocabSources:{},vocabGoals:[],parentLastSent:null,submissions:{},reviewDrafts:{},examPractice:{sessions:[],drafts:{},checks:{},choice:'leserbrief',level:'basis',deadline:null}});
let state;try{state={...empty(),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{state=empty()}
let page=new URLSearchParams(location.search).has('parent')?'parent':'home',currentWeek=weekIdx(),week=currentWeek,selectedExercise='g1',ruleOpen=0,scans=[],transcription='',aiReport=null;
let voiceRecorder=null,voiceStream=null,voiceBlob=null,voiceUrl=null,voiceReport=null,voiceBusy=false,voiceRecording=false,voiceDiscard=false;
const el=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));window.AcademySync?.queue();}catch(e){alert('Speicherfehler: Bitte Daten exportieren.')}};
const btn=(txt,cmd,main=false)=>'<button class="btn'+(main?' primary':'')+'" data-cmd="'+cmd+'">'+txt+'</button>';
const box=s=>'<div class="card">'+s+'</div>';
const fold=(title,body,tone='blue',opened=false,meta='')=>'<details class="study-fold tone-'+tone+'"'+((opened||title.startsWith('Regeln und Beispiele')||title.startsWith('Wöchentliche Schreibaufträge')||title.startsWith('1 · Seiten hochladen'))?' open':'')+'><summary><span class="fold-heading">'+title+'</span>'+(meta?'<span class="fold-meta">'+meta+'</span>':'')+'</summary><div class="fold-content">'+body+'</div></details>';
const hero=(label,title,sub)=>'<div class="eyebrow">'+label+'</div><h1 class="title">'+title+'</h1><p class="intro">'+sub+'</p>';
const get=(w,id)=>planFor(w).find(x=>x.id===id);
const done=(w,id)=>!!state.completed[w+':'+id];
const overdue=()=>{const arr=[];for(let i=0;i<currentWeek;i++){const missing=planFor(i).filter(x=>!done(i,x.id));if(missing.length)arr.push({week:i,missing})}return arr};
function nav(){
 const items=[['home','⌂','Wochenplan'],['grammar','✎','Grammatik & Satzaufbau'],['vocabulary','Aa','Wortschatz & Ausdruck'],['writing','▤','Schreibwerkstatt'],['exam','◉','Prüfungstraining'],['oral','🎙','Mündliches Training'],['review','✓','Scan & Korrektur'],['progress','↗','Fortschritte'],['history','▤','Übungsarchiv'],['parent','◈','Elternansicht']];
 el('menu').innerHTML=items.map(n=>'<button class="nav'+(page===n[0]?' active':'')+'" data-nav="'+n[0]+'"><span>'+n[1]+'</span>'+n[2]+'</button>').join('');
}
function render(){
 nav();let out='';
 if(page==='home')out=home();
 if(page==='grammar')out=grammar();
 if(page==='vocabulary')out=vocabulary();
 if(page==='writing')out=writing();
 if(page==='exam')out=examPractice();
 if(page==='oral')out=oral();
 if(page==='review')out=review();
 if(page==='progress')out=progress();
 if(page==='history')out=historyPage();
 if(page==='parent')out=window.AcademySync.parentPage();
 el('app').innerHTML=out+'<div class="footer">OnlineFirst · Private Lerninitiative · Die Bewertung durch KI ersetzt keine Lehrkraft.</div>';
 document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav));
 document.querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>command(b.dataset.cmd));
 if(el('weekSelect'))el('weekSelect').onchange=e=>{persistVisibleDraft();week=+e.target.value;selectedExercise='g1';ruleOpen=0;render()};
 if(page==='grammar'){
 document.querySelectorAll('[data-error-index]').forEach(node=>node.onchange=()=>{const field=el('correction-field-'+node.dataset.errorIndex);if(field)field.classList.toggle('hidden',!node.checked);persistVisibleDraft()});
 document.querySelectorAll('[id^="corrected-"]').forEach(node=>node.addEventListener('input',scheduleVisibleDraft));
 const own=el('ownText');if(own)own.oninput=()=>{const count=(own.value.trim().match(/\S+/g)||[]).length;el('wordCounter').textContent='Aktuell: '+count+' Wörter (Ziel: 120–200)';scheduleVisibleDraft()};
 }
 if(el('transcript'))el('transcript').addEventListener('input',scheduleVisibleDraft);
 if(el('scanUpload'))el('scanUpload').onchange=e=>{scans=Array.from(e.target.files||[]);el('fileNames').textContent=scans.map(x=>x.name).join(' · ')||'Keine Dateien ausgewählt'};
 if(el('importProgress'))el('importProgress').onchange=importProgress;
 if(page==='oral'&&el('voiceFile'))el('voiceFile').onchange=e=>{const file=e.target.files?.[0];if(file)setVoiceBlob(file)};
 if(el('writingTopic'))el('writingTopic').onchange=e=>{
  if(state.deadline){alert('Bitte zuerst die laufende Schreibzeit beenden oder zurücksetzen, bevor du das Thema wechselst.');e.target.value=state.writingTopicByWeek?.[week]??writingTopics.indexOf(get(week,'w1').writing);return}
  state.writingTopicByWeek=state.writingTopicByWeek||{};
  state.writingTopicByWeek[week]=Number(e.target.value);save();render();
 };
 if(el('examChoice'))el('examChoice').onchange=e=>{persistVisibleDraft();examState().choice=e.target.value;save();render()};
 if(el('examLevel'))el('examLevel').onchange=e=>{persistVisibleDraft();examState().level=e.target.value;save();render()};
 if(page==='exam'&&el('examText'))el('examText').oninput=()=>{const x=examState();x.drafts[examKey()]=el('examText').value;save();const num=(el('examText').value.trim().match(/\S+/g)||[]).length;el('examWords').textContent=num+' Wörter · Richtwert '+examLevel().min+'–'+examLevel().max};
 if(el('oralTopic'))el('oralTopic').onchange=e=>{if(voiceRecording){stopVoiceRecording();}state.oralTopic=Number(e.target.value);clearVoiceFile();save();render()};
 if(page==='writing')tick();
 if(page==='exam')tickExam();
 if(page==='oral')tickOral();
}
function go(p){persistVisibleDraft();page=p;render();window.scrollTo({top:0,behavior:'smooth'})}

let draftTimer=null;
function scheduleVisibleDraft(){
 if(draftTimer)clearTimeout(draftTimer);
 draftTimer=setTimeout(()=>{draftTimer=null;persistVisibleDraft()},550);
 const notice=el('grammarAutosaveStatus')||el('reviewAutosaveStatus');
 if(notice)notice.textContent='Änderungen werden lokal gesichert …';
}
function persistVisibleDraft(){
 if(draftTimer){clearTimeout(draftTimer);draftTimer=null}
 if(page==='grammar'){
  const exercise=get(week,selectedExercise);
  if(!exercise||exercise.kind!=='grammar'||!el('ownText'))return;
  const key=week+':'+exercise.id;
  const corrections={};
  document.querySelectorAll('[data-error-index]:checked').forEach(node=>{
   const index=Number(node.dataset.errorIndex);
   corrections[index]=(el('corrected-'+index)?.value||'');
  });
  const text=el('ownText').value;
  const prior=state.grammarWork[key]||{};
  if(prior.text===text&&JSON.stringify(prior.corrections||{})===JSON.stringify(corrections))return;
  state.grammarWork[key]={...prior,text,corrections,date:new Date().toISOString()};
  save();
  const notice=el('grammarAutosaveStatus');
  if(notice)notice.textContent='✓ Entwurf automatisch auf diesem Gerät gespeichert.';
 }
 if(page==='exam'&&el('examText')){const x=examState(),key=examKey();if(x.drafts[key]!==el('examText').value){x.drafts[key]=el('examText').value;save()}}
 if(page==='review'&&el('transcript')){
  const key=reviewKey();
  const text=el('transcript').value;
  const previous=state.reviewDrafts?.[key];
  if(previous?.text===text)return;
  state.reviewDrafts=state.reviewDrafts||{};
  state.reviewDrafts[key]={text,date:new Date().toISOString(),kind:'draft'};
  transcription=text;save();
  const notice=el('reviewAutosaveStatus');
  if(notice)notice.textContent='✓ Transkription automatisch gespeichert.';
 }
}
function reviewKey(){
 const recent=state.attempts?.[state.attempts.length-1];
 return recent?.key||week+':'+selectedExercise;
}
function historyPage(){
 const groups=[];
 const max=currentWeek;
 for(let w=max;w>=0;w--){
  const tasks=planFor(w);
  const items=tasks.map(t=>{
   const key=w+':'+t.id;
   const work=state.grammarWork?.[key],snap=state.submissions?.[key],doneRecord=state.completed?.[key];
   const attempts=(state.attempts||[]).filter(a=>a.key===key);
   const status=snap?'✓ Eingereicht':doneRecord?'✓ Dokumentiert':work?'Entwurf gespeichert':attempts.length?'Schreibversuch':'Noch nicht begonnen';
   const details=t.kind==='grammar'?
     '<p class="muted small">Dein eigener Text und deine Korrekturen:</p>'+
     (snap?.text||work?.text?'<div class="archive-text">'+esc(snap?.text||work?.text)+'</div>':'<p class="muted">Noch kein eigener Absatz gespeichert.</p>')+
     (Object.keys(snap?.corrections||work?.corrections||{}).length?'<details><summary>Gespeicherte Satzkorrekturen</summary>'+Object.entries(snap?.corrections||work?.corrections||{}).map(([i,v])=>'<p><b>Satz '+(+i+1)+':</b> '+esc(v||'Noch nicht ausgefüllt')+'</p>').join('')+'</details>':'') :
     '<p class="muted">Schreibaufgabe auf Papier · '+attempts.length+' dokumentierte Schreibzeit(en). Eingescannte Seiten werden nicht dauerhaft gespeichert.</p>';
   return '<details class="archive-entry"><summary><span>'+esc(t.day+' · '+t.title)+'</span><span class="tag">'+status+'</span></summary><div class="archive-entry-body">'+details+
     (snap?.date?'<p class="muted small">Eingereicht: '+esc(new Date(snap.date).toLocaleString('de-AT'))+'</p>':'')+
     (!snap&&work?.date?'<p class="muted small">Zuletzt gesichert: '+esc(new Date(work.date).toLocaleString('de-AT'))+'</p>':'')+
     '<div class="actions">'+btn('Übung ansehen','task:'+w+':'+t.id)+'</div></div></details>';
  }).filter(Boolean);
  const extras=(state.attempts||[]).filter(a=>String(a.key||'').startsWith('extra:'+w+':'));
  extras.forEach(a=>{
   const i=Number(String(a.key).split(':')[2]),topic=writingTopics[i];
   items.push('<div class="task"><b>Zusätzliche Schreibübung: '+esc(topic?.title||a.key)+'</b><p class="muted small">Schreibzeit dokumentiert am '+esc(a.date||'unbekannt')+'. Kein digitaler Aufsatz gespeichert.</p></div>');
  });
  if(items.length)groups.push(fold('Woche '+(w+1)+' · ab '+monday(w),items.join(''),'blue',groups.length===0,items.length+' Einträge'));
 }
 const reportEntries=(state.reports||[]).slice().reverse().slice(0,20);
 const transcripts=Object.entries(state.reviewDrafts||{}).filter(([_,v])=>v?.text);
 return hero('Mein Lernarchiv','Frühere Übungen & Abgaben','Alle bisherigen Wochenaufgaben bleiben einsehbar – auch offene Übungen. Gespeicherte Entwürfe und bereits eingereichte Grammatiktexte sind direkt darunter dokumentiert.')+
 (groups.length?groups.join(''):'<div class="notice">Noch keine gespeicherten Aufgaben gefunden. Beginne eine Grammatikübung; deine Eingaben werden automatisch gesichert.</div>')+
 fold('Gespeicherte Texttranskriptionen',transcripts.length?transcripts.slice().reverse().map(([key,v])=>'<details><summary>'+esc(key)+' · '+esc(new Date(v.date).toLocaleDateString('de-AT'))+'</summary><div class="archive-text">'+esc(v.text)+'</div></details>').join(''):'<p class="muted">Noch keine Transkription gespeichert.</p>','teal',false,transcripts.length+' Texte')+
 fold('Gespeicherte KI-Berichte',reportEntries.length?reportEntries.map(x=>'<details><summary>Bericht vom '+esc(new Date(x.date).toLocaleString('de-AT'))+'</summary><p>'+esc(x.report?.summary||'')+'</p></details>').join(''):'<p class="muted">Noch keine Berichte gespeichert.</p>','green',false,reportEntries.length+' Berichte');
}

function weekHeader(){
 const max=Math.max(currentWeek,7);
 return '<div class="week-switch"><label for="weekSelect">Trainingswoche</label><select id="weekSelect">'+Array.from({length:max+1},(_,i)=>'<option value="'+i+'"'+(week===i?' selected':'')+'>Woche '+(i+1)+' · ab '+monday(i)+'</option>').join('')+'</select></div>';
}

function home(){
 const missing=overdue(),current=planFor(currentWeek),complete=current.filter(x=>done(currentWeek,x.id)).length;
 const old=missing.filter(x=>currentWeek-x.week>=2);
 const mastery=Object.entries(state.mastery||{}).filter(([_,v])=>v.passes>=2&&v.missed===0);
 const tasks=current.map(x=>'<div class="tile"><span class="day">'+esc(x.day)+' · '+(x.kind==='grammar'?'Grammatik':'Schreiben')+'</span><h3>'+esc(x.title)+'</h3><p>'+(x.kind==='grammar'?'Schnelltraining ca. 10 Min. · Schreibpraxis weitere 10–15 Min.':'Handschriftliche Schreibaufgabe: '+x.writing.range+' Wörter')+'</p><div class="actions">'+(done(currentWeek,x.id)?'<span class="tag">✓ Dokumentiert</span>':'')+btn('Aufgabe öffnen →','task:'+currentWeek+':'+x.id)+'</div></div>').join('');
 const strengths=mastery.length?mastery.map(([id,v])=>'<span class="tag" style="margin:5px">'+esc(grammarRules[+id][0])+' · '+v.passes+'× richtig</span>').join(''):'<p class="muted">Noch keine bestätigte Stärke. Wiederholte, überprüfte Anwendungen werden hier angezeigt.</p>';
 return hero('Deine Woche · ab '+monday(currentWeek),'Vier Übungen. Ein klares Ziel.','Drei Grammatikübungen für unterwegs und eine größere handschriftliche Schreibaufgabe. Die Themen wechseln jeden Montag.')+
 (old.length?'<div class="notice"><b>Wichtiger Rückstand:</b> '+old.reduce((n,x)=>n+x.missing.length,0)+' Aufgabe(n) sind seit mindestens zwei Wochen offen. Bitte zuerst bearbeiten. Keine automatische Elternbenachrichtigung.</div>':'')+
 (missing.length?'<div class="notice" style="margin-top:12px"><b>Offene Vorwochen:</b> '+missing.reduce((n,x)=>n+x.missing.length,0)+' Aufgabe(n). '+btn('Nachholen','backlog')+'</div>':'')+
 window.AcademySync.panel()+
 '<div class="compact-metrics">'+
 '<div class="metric-card metric-blue"><span>Diese Woche</span><strong>'+complete+' / 4</strong><small>Aufgaben erledigt</small><div class="progress"><i style="width:'+(complete/4*100)+'%"></i></div></div>'+
 '<div class="metric-card metric-teal"><span>Grammatik</span><strong>3</strong><small>Übungen für unterwegs</small></div>'+
 '<div class="metric-card metric-orange"><span>Schreiben</span><strong>1</strong><small>40 Min. auf Papier</small></div></div>'+
 fold('Wochenaufgaben', '<div class="two">'+tasks+'</div>','blue',true,complete+' / 4 erledigt')+
 fold('Das gelingt dir bereits',strengths+'<p class="muted small">Eine sichere Regel, die später im Aufsatz falsch angewendet wird, erscheint erneut als Wiederholungsziel.</p>','green',false,'Stärken')+
 fold('Vorwochen nachholen',weekHeader()+'<p class="muted small">Frühere offene Aufgaben bleiben erhalten.</p><div class="actions">'+btn('Ausgewählte Woche anzeigen','openWeek')+'</div>','amber',false,missing.length+' offen')+
 fold('So funktioniert das Training','<p class="muted">Regel lesen → fehlerhafte Sätze verbessern → eigene Absätze schreiben → gezieltes Feedback. Für die große Schreibaufgabe: 40 Minuten auf Papier und anschließend scannen.</p>','slate',false,'Ablauf');
}
function grammar(){
 let t=get(week,selectedExercise);if(!t||t.kind!=='grammar'){selectedExercise='g1';t=get(week,'g1')}
 const faults=errorData(t),ids=faults.map(x=>x.ruleId);
 const saved=state.grammarWork[week+':'+t.id]||{};
 return hero('Grammatik & Satzaufbau','Fehler entdecken. Texte verbessern.','Lies die fünf Grammatikregeln mit richtigen und falschen Beispielen. Im Lesetext sind fünf Sätze bewusst fehlerhaft. Finde sie und schreibe sie richtig. Zeitbedarf: ca. 10 Minuten für Regeln, Lesetext und Fehlerkorrektur; weitere 10–15 Minuten für die zwei eigenen Absätze.')+
 box('<div class="section-head"><h2>Aufgabe auswählen</h2>'+weekHeader()+'</div><div class="tabbar">'+planFor(week).filter(x=>x.kind==='grammar').map(x=>'<button class="tab'+(x.id===selectedExercise?' selected':'')+'" data-cmd="choose:'+x.id+'">'+x.day+': '+esc(x.theme.title)+'</button>').join('')+'</div>')+
 fold('Regeln und Beispiele · ca. 3 Min.','<p class="muted small">Zu jeder Regel gibt es zwei Beispiele: einen einfachen Satz und einen anspruchsvolleren Aufsatzsatz. Vergleiche jeweils die richtige und die falsche Formulierung.</p>'+
 ids.map((id,i)=>'<details'+(ruleOpen===i?' open':'')+'><summary>'+(i+1)+'. '+esc(grammarRules[id][0])+'</summary><p>'+esc(grammarRules[id][1])+'</p><div class="rule-level"><span class="tag">Beispiel 1 · Einfach</span><div class="two"><div class="notice good"><b>Richtiges Beispiel</b><p>'+esc(grammarRules[id][2])+'</p></div><div class="notice error-example"><b>Falsches Beispiel</b><p>'+esc(wrongRuleExamples[id])+'</p></div></div><div class="explanation"><b>Warum falsch?</b> '+esc(wrongRuleReasons[id])+'</div></div><div class="rule-level"><span class="tag">Beispiel 2 · Komplexer Aufsatzsatz</span><div class="two"><div class="notice good"><b>Richtiges Beispiel</b><p>'+esc(complexExamples[id][0])+'</p></div><div class="notice error-example"><b>Falsches Beispiel</b><p>'+esc(complexExamples[id][1])+'</p></div></div><div class="explanation"><b>Warum falsch?</b> '+esc(complexExamples[id][2])+'</div></div></details>').join(''))+
 fold('Lesetext · ca. 2 Min.','<p class="muted small">Lies den Text mit zwölf Sätzen. <b>Fünf Sätze</b> enthalten absichtlich Grammatikfehler. Die Fehler sind nicht vorab markiert.</p><div class="source"><b>'+esc(t.theme.title)+'</b>'+
 t.theme.text.map((sentence,i)=>{const fault=faults.find(x=>x.sentenceIndex===i);return '<p class="reading-sentence"><span class="sentence-number">['+(i+1)+']</span> '+esc(fault?fault.wrong:sentence)+'</p>'}).join('')+'</div>')+
 fold('Fehler korrigieren · ca. 5 Min.','<p class="muted">Wähle die fünf fehlerhaften Satznummern aus und schreibe jeweils <b>den vollständigen Satz grammatikalisch richtig</b>. Du musst die Regeln nicht benennen oder Textstellen erklären.</p><div class="correction-list">'+t.theme.text.map((_,i)=>{
 const checked=saved.corrections&&saved.corrections[i]!==undefined;
 const val=checked?saved.corrections[i]:'';
 return '<div class="correction-row"><label class="check"><input type="checkbox" data-error-index="'+i+'" '+(checked?'checked':'')+'><span>Satz '+(i+1)+' enthält einen Fehler</span></label><div class="correction-field'+(checked?'':' hidden')+'" id="correction-field-'+i+'"><label for="corrected-'+i+'">So lautet der Satz richtig:</label><textarea id="corrected-'+i+'" rows="2" placeholder="Schreibe den vollständigen korrigierten Satz.">'+esc(val)+'</textarea></div></div>'}).join('')+'</div><div class="actions">'+btn('Korrekturen prüfen','checkCorrections',true)+btn('Zwischenstand sichern','saveGrammar')+'</div><div id="correctionResult" class="status" aria-live="polite"></div>')+
 fold('Zwei Absätze · 10–15 Min.','<p class="muted">Schreibe <b>zwei eigenständige Absätze</b> zum gleichen Thema. Du darfst den Ausgangstext in eigenen Worten neu formulieren oder deine eigene Position entwickeln. Nutze bewusst mindestens fünf der wiederholten Grammatikregeln. Ziel: insgesamt 120–200 Wörter.</p><label for="ownText">Deine zwei Absätze</label><textarea id="ownText" rows="12" placeholder="Schreibe deinen ersten Absatz. Lass eine Leerzeile frei und beginne dann den zweiten Absatz.">'+esc(saved.text||'')+'</textarea><p id="wordCounter" class="muted small">Aktuell: '+((saved.text||'').trim().match(/\S+/g)||[]).length+' Wörter</p><div class="actions">'+btn('Entwurf speichern','saveGrammar')+btn('Absatz mit KI prüfen','analyzeGrammar',true)+'</div><div id="grammarStatus" class="status" aria-live="polite"></div>')+
 fold('Übung abschließen','<p class="muted">Dokumentiere deine Übung erst, nachdem du die fünf fehlerhaften Sätze korrigiert und zwei eigene Absätze geschrieben hast. Beherrschte Regeln werden erst nach wiederholter, überprüfter Anwendung ausgewiesen.</p><div class="actions">'+btn('Übung dokumentieren','completeGrammar',true)+'</div>');
}

function examState(){
 if(!state.examPractice||typeof state.examPractice!=='object')state.examPractice={sessions:[],drafts:{},checks:{},choice:'leserbrief',level:'basis',deadline:null};
 const x=state.examPractice;x.sessions=Array.isArray(x.sessions)?x.sessions:[];x.drafts=x.drafts||{};x.checks=x.checks||{};
 return x;
}
function examTask(){return examTasks.find(t=>t.id===examState().choice)||examTasks[0]}
function examLevel(){return examLevels.find(x=>x.id===examState().level)||examLevels[0]}
function examKey(){return examTask().id+':'+examLevel().id}
function examPractice(){
 const x=examState(),t=examTask(),level=examLevel(),key=examKey(),draft=x.drafts[key]||'';
 const checkNames=['Inhalt / Arbeitsauftrag','Textstruktur / Kohärenz','Ausdruck / Stil','Sprachrichtigkeit'];
 const check=x.checks[key]||{};
 const entries=x.sessions.slice().reverse().slice(0,20);
 return hero('Ergänzendes Prüfungsmodul','Prüfungstraining','Eigene schriftliche Übungsmaterialien nach österreichischen Textsorten. Dein bestehender Wochenplan, die Grammatikübungen und frühere Abgaben bleiben unverändert.')+
 '<div class="notice"><b>Hinweis:</b> Diese Aufgaben sind eigenständig verfasste Trainingsbeispiele, keine offiziellen Matura-Aufgaben und keine vollständige Prüfungssimulation. Die Zeit- und Wortvorgaben sind didaktische Übungswerte. Bei der österreichischen SRDP werden zwei Texte zu Textbeilagen verfasst; maßgeblich sind die offiziellen Vorgaben der jeweiligen Prüfung.</div>'+
 fold('1 · Textsorte und Schwierigkeit',
 '<div class="two"><div class="field"><label for="examChoice">Textsorte / Übungsformat</label><select id="examChoice">'+examTasks.map(v=>'<option value="'+v.id+'"'+(v.id===t.id?' selected':'')+'>'+esc(v.type+' · '+v.title)+'</option>').join('')+'</select></div>'+
 '<div class="field"><label for="examLevel">Schwierigkeitsgrad</label><select id="examLevel">'+examLevels.map(v=>'<option value="'+v.id+'"'+(v.id===level.id?' selected':'')+'>'+esc(v.label)+'</option>').join('')+'</select></div></div>'+
 '<p class="muted small">Trainingszeit: '+level.minutes+' Minuten · Orientierungsumfang: '+level.min+'–'+level.max+' Wörter. Keine amtlichen Wortzahlvorgaben.</p>','blue',true,'Auswahl')+
 fold('2 · Ausgangstext und Arbeitsauftrag',
 '<h3>'+esc(t.title)+'</h3><div class="source"><b>Eigener Übungstext</b><p>'+esc(t.source)+'</p></div><p><b>Aufgabe:</b> '+esc(t.prompt)+'</p>'+
 '<details><summary>Arbeitsplanung & Musteraufbau (keine fertige Lösung)</summary><ol>'+t.steps.map(z=>'<li>'+esc(z)+'</li>').join('')+'</ol><p class="muted">Orientiere dich an der Struktur, formuliere aber den gesamten Text selbst.</p></details>','teal',true,'Material')+
 fold('3 · Eigenen Text verfassen',
 '<div class="exam-clock" id="examClock">'+String(level.minutes).padStart(2,'0')+':00</div><div class="actions">'+btn('Trainingszeit starten','exam:start',true)+btn('Timer beenden','exam:stop')+'</div>'+
 '<label for="examText">Dein eigener Entwurf</label><textarea id="examText" rows="12" placeholder="Plane deinen Text und formuliere ihn selbst.">'+esc(draft)+'</textarea>'+
 '<p id="examWords" class="muted small">'+(draft.trim().match(/\\S+/g)||[]).length+' Wörter · Richtwert '+level.min+'–'+level.max+'</p>'+
 '<p class="muted small">Der Text wird bei Eingaben lokal gespeichert. Das Ablaufen des Timers dokumentiert keine Abgabe.</p>','blue',true,'Üben')+
 fold('4 · Selbstkontrolle vor Abgabe',
 '<p class="muted small">Diese Checkliste ist eine Selbstkontrolle, keine offizielle Benotung und keine KI-Bewertung. Wähle nur Punkte, die du selbst überprüft hast.</p>'+
 checkNames.map((name,i)=>'<label class="check exam-check"><input type="checkbox" data-exam-check="'+i+'"'+(check[i]?' checked':'')+'><span>'+esc(name)+'</span></label>').join('')+
 '<div class="actions">'+btn('Eigenen Versuch dokumentieren','exam:submit',true)+'</div><p id="examFeedback" class="status" role="status"></p>','green',false,'Vier Kriterien')+
 fold('5 · Bisherige Prüfungsübungen',entries.length?entries.map(e=>'<details class="archive-entry"><summary>'+esc(e.type+' · '+e.title)+' · '+esc(new Date(e.date).toLocaleDateString('de-AT'))+'</summary><div class="archive-entry-body"><p class="muted">Stufe: '+esc(e.level)+' · '+e.wordCount+' Wörter · Selbstkontrolle: '+e.checked+'/4 Kriterien</p><div class="archive-text">'+esc(e.text)+'</div></div></details>').join(''):'<p class="muted">Noch kein dokumentierter Versuch.</p>','slate',false,entries.length+' Einträge')+
 '<p class="muted small">Quelle zu offiziellen Formaten: <a href="https://www.matura.gv.at/srdp/unterrichtssprache" target="_blank" rel="noopener noreferrer">SRDP Unterrichtssprache (Bundesministerium)</a>.</p>';
}
function examCommand(action){
 const x=examState(),key=examKey(),level=examLevel();
 if(action==='start'){if(x.deadline&&x.deadline>Date.now()){alert('Eine Trainingszeit läuft bereits.');return}x.deadline=Date.now()+level.minutes*60000;save();tickExam();return}
 if(action==='stop'){if(!x.deadline)return;if(!confirm('Trainingszeit beenden? Der Entwurf bleibt gespeichert und wird nicht automatisch abgegeben.'))return;x.deadline=null;save();tickExam();return}
 if(action==='submit'){
  const text=(el('examText')?.value||x.drafts[key]||'').trim();
  if(text.length<70){el('examFeedback').textContent='Bitte zuerst einen zusammenhängenden eigenen Text verfassen (mindestens 70 Zeichen).';return}
  if(!confirm('Eigenen Entwurf als Übung dokumentieren? Die aktuelle Fassung wird unveränderlich ins Übungsarchiv übernommen.'))return;
  const checks={};document.querySelectorAll('[data-exam-check]').forEach(node=>{checks[node.dataset.examCheck]=node.checked});
  x.checks[key]=checks;
  x.drafts[key]=text;
  x.sessions.push({id:'session-'+Date.now(),date:new Date().toISOString(),task:examTask().id,type:examTask().type,title:examTask().title,level:level.label,text,wordCount:(text.match(/\S+/g)||[]).length,checked:Object.values(checks).filter(Boolean).length,criteria:checks,status:'Eigenständiger Übungsversuch; keine Schulnote'});
  x.deadline=null;save();render();
  return;
 }
}
function tickExam(){
 const clock=el('examClock');if(!clock)return;
 const x=examState(),millis=x.deadline?Math.max(0,x.deadline-Date.now()):examLevel().minutes*60000;
 const sec=Math.ceil(millis/1000);clock.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
 if(x.deadline&&millis===0){x.deadline=null;save();const status=el('examFeedback');if(status)status.textContent='Trainingszeit beendet. Dein Entwurf bleibt erhalten, aber wird nicht automatisch eingereicht.'}
}

function writing(){
 let t=get(week,selectedExercise);
 if(!t||t.kind!=='writing'){selectedExercise='w1';t=get(week,'w1')}
 const assignedIndex=writingTopics.indexOf(t.writing);
 const savedChoice=state.writingTopicByWeek?.[week];
 const picked=Number.isInteger(savedChoice)&&savedChoice>=0&&savedChoice<writingTopics.length?savedChoice:assignedIndex;
 const selected=writingTopics[picked];
 const isAssigned=picked===assignedIndex;
 const entryKey=isAssigned?week+':'+t.id:'extra:'+week+':'+picked;
 const active=state.writingActive;
 const running=!!state.deadline&&active===entryKey;
 return hero('Schreibwerkstatt','Schreiben wie in der Schule.','Wähle selbst ein Thema – wie beim mündlichen Training. Der offizielle Wochenauftrag bleibt erkennbar und kann jederzeit wieder ausgewählt werden.')+
 fold('Thema auswählen',
 '<div class="field"><label for="writingTopic">Schreibthema und Textsorte</label><select id="writingTopic">'+writingTopics.map((x,i)=>'<option value="'+i+'"'+(i===picked?' selected':'')+'>'+esc(x.kind+' · '+x.title)+'</option>').join('')+'</select></div>'+
 '<p class="small muted">Wochenauftrag ab '+monday(week)+': <b>'+esc(t.writing.kind+' · '+t.writing.title)+'</b></p>'+
 (isAssigned?'<span class="tag">✓ Offizieller Wochenauftrag</span>':'<div class="notice">Du hast eine zusätzliche Übung gewählt. Sie kann trainiert und dokumentiert werden, ersetzt aber den offiziellen Wochenauftrag nicht automatisch.</div>')+
 '<div class="actions">'+btn('Wochenauftrag auswählen','writingAssigned')+'</div>','blue',true,'Freie Auswahl')+
 fold('Aufgabe und Aufbau',
 '<div class="section-head"><h2>'+esc(selected.title)+'</h2><span class="tag">'+selected.range+' Wörter</span></div>'+
 '<p class="source">'+esc(selected.prompt)+'</p>'+
 '<details><summary>Textsorten-Hilfe · '+esc(selected.kind)+'</summary><p class="muted">'+(selected.kind==='Leserbrief'?'Anrede → Artikelbezug → Zusammenfassung → eigene Position und Beispiele → Appell → Grußformel.':'Einleitung → klare These → Argument mit Begründung und Beispiel → Gegenargument → Fazit.')+'</p></details>'+
 '<p class="muted small">Für Aufgaben mit Artikel- oder Buchbezug nutze nur die tatsächlich vorliegenden Originaltexte bzw. Unterrichtsmaterialien.</p>','slate',true,'Aufgabenstellung')+
 fold('Deine Wortschatz-Ziele', (state.vocabGoals?.length?'<p class="muted">Versuche in deinem nächsten Text diese präziseren Ausdrücke sinnvoll zu verwenden:</p><div class="vocab-alts">'+state.vocabGoals.map(w=>'<span class="tag">'+esc(w)+'</span>').join('')+'</div>':'<p class="muted">Noch keine persönlichen Ziele. In Wortschatz & Ausdruck kannst du häufig verwendete Wörter erkennen und Alternativen auswählen.</p>')+
 '<div class="actions">'+btn('Wortschatz öffnen →','go:vocabulary')+'</div>'+
 (vocabDictionary.filter(v=>vocabularyTotals()[v.word]?.total>=2).slice(0,2).map(v=>'<p class="small muted"><b>Du verwendest „'+esc(v.word)+'“ wiederholt.</b> Je nach Kontext könntest du „'+esc(v.alts[0])+'“ verwenden.</p>').join('')),'green',false,'2–3 Wörter')+
 fold('40-Minuten-Schreibzeit',
 '<div class="timer" id="timer">40:00</div><p class="muted">Schreibe mit Stift und Papier. Nach der Schreibzeit kannst du deinen Text scannen. Die Aufgabenzeit bleibt bei einem Seiten-Reload erhalten.</p>'+
 '<div class="actions">'+(running?btn('Schreiben beenden','finishWriting',true):btn('40 Minuten starten','startWriting',true))+btn('Timer zurücksetzen','resetTimer')+btn('Aufgabe drucken','print')+'</div>'+
 (state.deadline&&!running?'<div class="notice">Eine Schreibzeit für ein anderes Thema läuft bereits. Bitte diese erst beenden oder zurücksetzen.</div>':'')+
 '<div class="notice" style="margin-top:16px">Bei einem frei gewählten Thema wird der Versuch separat dokumentiert und nicht automatisch als Wochenauftrag abgeschlossen.</div>','teal',false,'40 Min.')+
 fold('Danach: Scan und Korrektur',
 '<p class="muted">Fotografiere deinen handschriftlichen Text. Die KI kann später Satzbau, Grammatik und Argumentation prüfen, sobald der Dienst konfiguriert ist.</p><div class="actions">'+btn('Scan und Korrektur öffnen →','go:review')+'</div>','amber',false,'Optional');
}
function oral(){
 const topic=Number.isInteger(state.oralTopic)?Math.min(Math.max(0,state.oralTopic),writingTopics.length-1):0;
 const current=writingTopics[topic],key='topic:'+topic;
 const isActive=state.oralDeadline&&state.oralActive===key;
 const preview=voiceBlob?'<div class="voice-preview"><audio controls preload="metadata" src="'+esc(voiceUrl)+'"></audio><p class="small muted">Diese Audiodatei liegt nur vorübergehend in deinem Browser. Nach dem Neuladen muss sie neu aufgenommen werden.</p></div>':'<p class="muted small">Noch keine Aufnahme. Das Mikrofon wird nur nach deinem Klick aktiviert.</p>';
 return hero('Sprechtraining · freiwillig','Mündliches Training','Sprich zwei Minuten über ein Schul- oder Schreibthema. Höre dir anschließend deine Aufnahme an und entscheide selbst, ob du eine KI-Korrektur möchtest.')+
 fold('1 · Thema und Sprechauftrag','<div class="field"><label for="oralTopic">Thema auswählen</label><select id="oralTopic">'+writingTopics.map((w,i)=>'<option value="'+i+'"'+(i===topic?' selected':'')+'>'+esc(w.kind+' · '+w.title)+'</option>').join('')+'</select></div><p class="source oral-question">'+esc(oralPrompts[topic]||'Erkläre deinen Standpunkt mit zwei Argumenten und einem Beispiel.')+'</p><p class="muted small">Tipp: Beginne mit deiner Meinung, begründe sie und schließe mit einem kurzen Fazit.</p>','blue',true,'Thema')+
 fold('2 · Aufnahme und Wiedergabe','<p class="muted">Das Mikrofon wird erst beim Start eingeschaltet. Deine Aufnahme bleibt im Browser, bis du ausdrücklich eine KI-Analyse anforderst.</p><div class="oral-clock" id="oralClock">02:00</div><div class="actions">'+btn(voiceRecording?'Aufnahme läuft …':'Aufnahme starten','recordStart',true)+btn('Aufnahme stoppen','recordStop')+btn('Aufnahme löschen','recordDelete')+'</div><p class="status" id="recordStatus" role="status">'+(voiceRecording?'Aufnahme läuft – du kannst jederzeit stoppen.':'Noch keine Aufnahme gestartet.')+'</p>'+preview+'<details><summary>Alternativ eine vorhandene Audiodatei auswählen</summary><input id="voiceFile" type="file" accept="audio/webm,audio/mp4,audio/ogg,audio/mpeg,audio/wav,.m4a"></details><div class="divider"></div><div class="actions">'+btn(isActive?'Sprechzeit läuft':'2 Minuten ohne Aufnahme starten','startOral')+btn('Timer zurücksetzen','resetOral')+btn('Übung abgeschlossen','finishOral')+'</div><p id="oralStatus" class="status">'+(state.oralDone?.[key]?'✓ Dieses Thema wurde bereits geübt.':'Diese mündliche Übung ist freiwillig und zählt nicht als zusätzliche Wochenpflicht.')+'</p>','teal',true,'ca. 2 Min.')+
 fold('3 · Optionale KI-Korrektur','<p class="muted">Die KI kann Grammatik, Satzbau, Wortschatz, Argumentationslogik und Verständlichkeit überprüfen. Akzent und natürliche Denkpausen dürfen nicht pauschal als Fehler gewertet werden.</p><div class="notice">Nur bei Klick auf „Zur KI-Korrektur senden“ wird die Audiodatei über einen geschützten Server an den konfigurierten KI-Anbieter übertragen. Es gibt keine zentrale Speicherung der Aufnahme durch die Akademie. Die Verarbeitung beim KI-Anbieter richtet sich nach dessen Bedingungen.</div><div class="actions">'+btn('Zur KI-Korrektur senden','voiceAnalyze',true)+'</div><p id="voiceStatus" class="status" role="status">'+(voiceBusy?'KI analysiert …':'Sende nur eine Aufnahme, mit deren Übertragung du einverstanden bist.')+'</p><div id="voiceFeedback">'+(voiceReport?voiceReportHtml(voiceReport):'<p class="muted">Noch kein KI-Feedback vorhanden.</p>')+'</div>','amber',!!voiceReport,'Freiwillig')+
 fold('4 · Selbstreflexion','<p class="muted">War meine Meinung klar? Habe ich zwei nachvollziehbare Gründe genannt? Habe ich verständliche Sätze formuliert? Ist mein Fazit erkennbar?</p>','slate',false,'Checkliste');
}
function voiceReportHtml(data){
 const items=Array.isArray(data.improvements)?data.improvements:[];
 const strengths=Array.isArray(data.strengths)?data.strengths:[];
 const transcript=String(data.transcript||'').slice(0,8000);
 return '<div class="voice-report"><div class="notice good"><b>Was gut gelungen ist</b><p>'+ (strengths.length?strengths.map(x=>esc(x)).join(' · '):'Keine verlässliche Einschätzung vorhanden.')+'</p></div>'+
 '<h3>Verständlichkeit und Aufbau</h3><p>'+esc(data.structure||'Keine Einschätzung verfügbar.')+'</p>'+
 '<h3>Argumentation und Logik</h3><p>'+esc(data.logic||'Keine Einschätzung verfügbar.')+'</p>'+
 '<h3>Grammatik und Wortschatz</h3><p>'+esc(data.grammar||'Keine Einschätzung verfügbar.')+'</p>'+
 (data.fluency?'<h3>Sprachfluss</h3><p>'+esc(data.fluency)+'</p>':'')+
 (items.length?'<h3>Deine nächsten Verbesserungen</h3>'+items.slice(0,3).map((x,i)=>'<div class="task"><b>'+(i+1)+'. '+esc(x.issue||'Verbesserung')+'</b><p>'+esc(x.reason||'')+'</p><p><b>Versuche es so:</b> '+esc(x.tip||'')+'</p></div>').join(''):'')+
 '<details><summary>Transkription zur Überprüfung</summary><p class="answer">'+esc(transcript)+'</p><p class="muted small">Die Transkription kann Fehler enthalten. Bei unklaren Passagen sollten keine sicheren Grammatikurteile abgeleitet werden.</p></details>'+
 '<div class="actions">'+btn('Feedback lokal speichern','voiceSaveReport')+btn('Noch einmal aufnehmen','voiceRetry')+'</div></div>';
}
function review(){
 return hero('Fehler verstehen','Scan & Korrektur','Prüfe die Transkription deiner Handschrift. Die KI gibt Hinweise zu Grammatik und Textstruktur; zuerst versuchst du selbst zu korrigieren.')+
 fold('1 · Seiten hochladen','<p class="muted small">PDF/JPG/PNG · maximal 2 MB pro Datei, 3 MB insgesamt. Die Scans verlassen dein Gerät erst, wenn du die KI-Analyse startest.</p><input id="scanUpload" type="file" multiple accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"><p id="fileNames" class="small muted">'+esc(scans.map(f=>f.name).join(' · ')||'Keine Dateien ausgewählt')+'</p><div class="notice">Entferne vor der KI-Analyse Namen, Schule oder andere persönliche Angaben. Der externe Anbieter verarbeitet die übermittelten Seiten; die App speichert keine Scans in einer zentralen Schülerdatenbank.</div><div class="actions">'+btn('Handschrift transkribieren','scan',true)+'</div><p id="scanStatus" class="status"></p>')+
 fold('2 · Transkription überprüfen','<label for="transcript">Transkription bearbeiten</label><textarea id="transcript" rows="10" placeholder="Hier erscheint die erkannte Handschrift; du kannst deinen Text auch selbst einfügen.">'+esc(state.reviewDrafts?.[reviewKey()]?.text??transcription)+'</textarea><p id="reviewAutosaveStatus" class="muted small">Eingaben werden automatisch gesichert.</p><div class="actions">'+btn('Geführtes Feedback anfordern','reviewText',true)+'</div><p id="reviewStatus" class="status"></p>')+
 fold('3 · Feedback und Verbesserungen','<div id="reportArea">'+(aiReport?reportHTML(aiReport):'<p class="muted">Noch keine Analyse vorhanden.</p>')+'</div>');
}
function reportHTML(r){
 const issues=Array.isArray(r.issues)?r.issues:[];
 let html='<div class="answer"><b>Gesamteindruck</b><p>'+esc(r.summary||'')+'</p><span class="muted">Wortzahl: '+esc(r.wordCount||'–')+'</span></div>';
 const rubric=Array.isArray(r.rubric)?r.rubric:[];
 html+='<p class="notice"><b>Hinweis:</b> Diese Einschätzung der KI ist eine unverbindliche Lernhilfe, keine offizielle Schulnote. Objektive Korrekturen und subjektive Texturteile sind getrennt zu betrachten.</p>';
 if(rubric.length)html+='<details class="study-fold tone-blue" open><summary><span class="fold-heading">Strukturierte Textanalyse · vier Kriterien</span></summary><div class="fold-content">'+rubric.map(x=>'<div class="task"><b>'+esc(x.criterion||'Kriterium')+'</b><p class="muted small">'+esc(x.nature||'KI-Einschätzung')+'</p><p>'+esc(x.feedback||'')+'</p>'+(x.evidence?'<p><b>Textbeleg:</b> „'+esc(x.evidence)+'“</p>':'<p class="muted small">Kein bestätigter wörtlicher Textbeleg.</p>')+'</div>').join('')+'</div></details>';
 const applied=Array.isArray(r.appliedRules)?r.appliedRules:[],missed=Array.isArray(r.missedRules)?r.missedRules:[];
 if(applied.length||missed.length)html+='<div class="two"><div class="notice good"><b>Gut angewendet</b><p>'+applied.map(esc).join(' · ')+'</p></div><div class="notice"><b>Noch üben</b><p>'+missed.map(esc).join(' · ')+'</p></div></div>';
 html+=issues.map((x,i)=>'<div class="task"><b>'+esc(x.category||'Fehler')+'</b><p><b>Im Text:</b> '+esc(x.original||'')+'</p><p>'+esc(x.explanation||'')+'</p><details><summary>Hinweis öffnen</summary><p>'+esc(x.hint||'Überprüfe den Satz.')+'</p></details><label for="fix'+i+'">Deine eigene Verbesserung</label><input id="fix'+i+'" type="text"><div class="actions">'+btn('Mögliche Korrektur anzeigen','model:'+i)+'</div><p class="answer hidden" id="solution'+i+'">'+esc(x.exampleCorrection||'')+'</p></div>').join('');
 html+='<div class="actions">'+btn('Bericht im Browser speichern','saveReport',true)+'</div>';return html;
}

const vocabIndex=new Map(vocabDictionary.map(v=>[v.word,v]));
function getVocabCounts(text){
 const tokens=String(text||'').toLocaleLowerCase('de').match(/[\p{L}ÄÖÜäöüß]+/gu)||[];
 const counts={};
 tokens.forEach(token=>{if(vocabIndex.has(token))counts[token]=(counts[token]||0)+1});
 return counts;
}
function recordVocabulary(text,sourceId,label){
 const source=String(sourceId||'');
 if(!source||!String(text||'').trim())return;
 const counts=getVocabCounts(text);
 state.vocabSources=state.vocabSources||{};
 state.vocabSources[source]={label:String(label||'Übung').slice(0,100),date:new Date().toISOString(),counts};
 save();
}
function vocabularyTotals(){
 const all={};
 for(const entry of Object.values(state.vocabSources||{})){
  for(const [word,count] of Object.entries(entry.counts||{})){
   if(!all[word])all[word]={total:0,sources:0};
   all[word].total+=count;
   all[word].sources++;
  }
 }
 return all;
}
function vocabulary(){
 const totals=vocabularyTotals(),sources=Object.values(state.vocabSources||{}),goals=state.vocabGoals||[];
 const candidates=vocabDictionary.filter(v=>totals[v.word]?.total>=2).sort((a,b)=>totals[b.word].total-totals[a.word].total);
 const once=vocabDictionary.filter(v=>totals[v.word]?.total===1);
 return hero('Dein persönlicher Wortschatz','Wortschatz & Ausdruck','Finde Wörter, die du in deinen eigenen Texten wiederholst. Lerne präzisere Alternativen und setze sie bewusst im nächsten Aufsatz ein.')+
 fold('1 · Häufig verwendete Wörter',
 '<p class="muted small">Nur Wörter aus tatsächlich gespeicherten Grammatiktexten und überprüften Transkriptionen. Gezählt werden exakte Wortformen; verschiedene Beugungen werden noch nicht zusammengefasst. Ein Wörterbuchvergleich ist keine automatische Stilbewertung.</p>'+
 (candidates.length?'<div class="vocab-grid">'+candidates.map(v=>vocabCard(v,totals[v.word],goals)).join('')+'</div>':
 '<div class="answer">Noch keine mehrfach verwendeten Wörter erkannt. Sobald du Grammatikabsätze abschließt oder eine Transkription zur Wortschatzanalyse übernimmst, erscheinen hier passende Beispiele.</div>')+
 (once.length?'<details><summary>Einmal verwendete Wörter ('+once.length+')</summary><p class="muted small">Noch keine Wiederholung. Diese Wörter sind nur zur Orientierung sichtbar.</p>'+once.map(v=>'<span class="tag" style="margin:4px">'+esc(v.word)+'</span>').join('')+'</details>':'')+
 '<p class="small muted">Analysierte Übungsquellen: '+sources.length+'</p>','blue',true,sources.length+' Quellen')+
 fold('2 · Meine Wortschatz-Ziele',
 (goals.length?'<p class="muted">Diese Ausdrücke solltest du in deinem nächsten Leserbrief oder deiner Erörterung passend verwenden – nicht künstlich in jeden Satz einbauen.</p>'+
 goals.map(w=>'<div class="vocab-goal"><b>'+esc(w)+'</b>'+btn('Ziel entfernen','vocabRemove:'+encodeURIComponent(w))+'</div>').join(''):
 '<p class="muted">Noch keine Ziele gewählt. Wähle oben zwei oder drei passende Alternativen aus.</p>')+
 '<div class="actions">'+btn('Zur Schreibwerkstatt →','go:writing',true)+'</div>','green',true,goals.length+' Ziele')+
 fold('3 · Eigene Textprobe überprüfen',
 '<p class="muted">Du kannst auch eine Textprobe einfügen, ohne einen Scan an die KI zu senden. Die Auswertung erkennt nur wiederholte Wörter aus unserem kuratierten Wortschatzkatalog. Der vollständige Text wird nicht dauerhaft gespeichert.</p>'+
 '<label for="vocabSample">Deine Textprobe (aus eigenem Aufsatz)</label><textarea id="vocabSample" rows="7" placeholder="Hier einen eigenen Absatz oder die geprüfte Transkription einfügen …"></textarea>'+
 '<div class="actions">'+btn('Wortwiederholungen auswerten','vocabSampleAnalyze',true)+'</div><p id="vocabMessage" class="status" aria-live="polite"></p>','teal',false,'Text eingeben')+
 fold('4 · Beispiele und Anwendung',
 '<p class="muted">Ein Ersatzwort ist nicht automatisch besser. Achte auf Bedeutung, Satzbau und passende Situation. Übe zunächst ein oder zwei neue Formulierungen pro Text. Wiederholung und passende Anwendung sind wichtiger als komplizierte Wörter.</p>','slate',false,'Merke');
}
function vocabCard(v,frequency,goals){
 const total=frequency.total,sourceCount=frequency.sources;
 return '<div class="vocab-card"><div class="section-head"><b>„'+esc(v.word)+'“</b><span class="tag">'+total+'× in '+sourceCount+' Textquelle(n)</span></div>'+
 '<p class="small muted">Du verwendest dieses Wort wiederholt. Probiere je nach Aussage:</p>'+
 '<div class="vocab-alts">'+v.alts.map(alt=>'<button type="button" class="tab '+(goals.includes(alt)?'selected':'')+'" data-cmd="vocabAdd:'+encodeURIComponent(alt)+'" aria-label="'+esc(alt)+' als Wortschatz-Ziel wählen">'+esc(alt)+(goals.includes(alt)?' ✓':' +')+'</button>').join('')+'</div>'+
 '<div class="vocab-compare"><p class="muted small">Allgemeines Beispiel – nicht aus deinem Text:</p><p><b>Einfach:</b> '+esc(v.before)+'</p><p><b>Präziser:</b> '+esc(v.after)+'</p></div>'+
 '<p class="muted small"><b>Hinweis:</b> '+esc(v.note)+'</p></div>';
}


const BACKUP_RECEIPT_KEY='dsa_backup_receipt_v2';
function backupReceipt(){
 try{return JSON.parse(localStorage.getItem(BACKUP_RECEIPT_KEY)||'null')}catch{return null}
}
function backupPanel(){
 const receipt=backupReceipt();
 const last=receipt?.at?new Date(receipt.at).toLocaleString('de-AT'):'Noch kein heruntergeladenes Backup auf diesem Gerät bestätigt';
 return '<div class="notice" style="border-left:4px solid #2a66bd"><b>Datensicherung vor Profilumstellung</b>'+
 '<p>Bevor Handy und Laptop verbunden werden, muss auf jedem Gerät ein eigenes Backup heruntergeladen und aufbewahrt werden. Bereits vorhandene Arbeiten werden nicht automatisch durch ein anderes Gerät ersetzt.</p>'+
 '<p class="muted small">Letzter lokaler Sicherungsvorgang: '+esc(last)+'</p>'+
 '<p class="muted small">'+(receipt?.sha256?'SHA-256: <code>'+esc(receipt.sha256)+'</code>':'Ein Sicherungsnachweis erscheint nach dem Export.')+'</p>'+
 '<div class="actions">'+btn('Vollständiges Backup herunterladen','export',true)+btn('Übungsarchiv öffnen','go:history')+'</div>'+
 '<p class="muted small">Das ist eine Kopie der Daten dieses Browsers. Es erfolgt dabei kein Upload. Bewahre die JSON-Datei geschützt auf; sie kann persönliche Schülerarbeiten enthalten.</p></div>';
}
async function exportProgressBackup(){
 persistVisibleDraft();
 const copy=JSON.parse(JSON.stringify(state));
 const payload=JSON.stringify({app:'DeutschSchreibakademie',version:2,exportedAt:new Date().toISOString(),state:copy},null,2);
 let hash='';
 if(globalThis.crypto?.subtle){
   const buffer=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(payload));
   hash=Array.from(new Uint8Array(buffer)).map(b=>b.toString(16).padStart(2,'0')).join('');
 }
 const blob=new Blob([payload],{type:'application/json'});
 const url=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=url;
 a.download='deutsch-schreibakademie-backup-'+new Date().toISOString().slice(0,10)+'.json';
 a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 try{localStorage.setItem(BACKUP_RECEIPT_KEY,JSON.stringify({at:new Date().toISOString(),sha256:hash,bytes:blob.size}))}catch{}
 if(page==='progress')render();
}
function hasExistingProgress(){
 return !!(Object.keys(state.completed||{}).length||Object.keys(state.grammarWork||{}).length||
 (state.attempts||[]).length||(state.reports||[]).length||Object.keys(state.submissions||{}).length||
 Object.keys(state.reviewDrafts||{}).length||Object.keys(state.examPractice?.drafts||{}).length||
 (state.examPractice?.sessions||[]).length||Object.keys(state.vocabSources||{}).length);
}

function downloadCsvReport(){
 persistVisibleDraft();
 const protect=s=>{let v=String(s??'');if(/^[\s]*[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';};
 const rows=[['Woche','Beginn','Wochentag','Aufgabe','Art','Status','Einreichungsdatum']];
 for(let w=0;w<=currentWeek;w++){
  for(const t of planFor(w)){
   const key=w+':'+t.id,entry=state.completed?.[key],snap=state.submissions?.[key],draft=state.grammarWork?.[key];
   rows.push([w+1,monday(w),t.day,t.title,t.kind,
    entry?'Dokumentiert':draft?'Entwurf vorhanden':'Offen',
    snap?.date||entry?.date||'']);
  }
 }
 rows.push([]);
 rows.push(['Kennzahl','Wert']);
 rows.push(['Schreibversuche',(state.attempts||[]).length]);
 rows.push(['Textberichte',(state.reports||[]).length]);
 rows.push(['Mündliche Trainingsthemen',Object.keys(state.oralDone||{}).length]);
 rows.push(['Wortschatzquellen',Object.keys(state.vocabSources||{}).length]);
 rows.push(['Wortschatzziele',(state.vocabGoals||[]).join(', ')]);
 const csv='\uFEFF'+rows.map(row=>row.map(protect).join(';')).join('\r\n');
 const blob=new Blob([csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='deutsch-schreibakademie-lernbericht-'+new Date().toISOString().slice(0,10)+'.csv';a.click();
 setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function progress(){
 const missed=overdue(),master=Object.entries(state.mastery).filter(([k,v])=>v.passes>=2&&v.missed===0);
 const improve=Object.entries(state.mastery).filter(([k,v])=>v.passes>0&&v.missed>0);
 return hero('Mein Lernstand','Was du bereits kannst.','Deine Stärken werden nur aus tatsächlicher überprüfter Textarbeit abgeleitet. Ein abgeschlossenes Arbeitsblatt allein bedeutet noch keine Grammatikbeherrschung.')+
 '<div class="actions">'+btn('Lernbericht als CSV herunterladen','exportCsv',true)+'</div>'+ 
 '<div class="three">'+box('<div class="muted small">Dokumentierte Aufgaben</div><div class="big-number">'+Object.keys(state.completed).length+'</div>')+box('<div class="muted small">Schreibversuche</div><div class="big-number">'+state.attempts.length+'</div>')+box('<div class="muted small">Offene Aufgaben</div><div class="big-number">'+missed.reduce((s,v)=>s+v.missing.length,0)+'</div>')+'</div>'+
 fold('Wortschatzentwicklung','<p class="muted">Analysierte Textquellen: '+Object.keys(state.vocabSources||{}).length+'. Aktuelle Wortschatz-Ziele: '+(state.vocabGoals||[]).length+'.</p><div class="actions">'+btn('Zum Wortschatz →','go:vocabulary')+'</div>','green',false,'Ausdruck')+
 fold('Verlässlich angewendete Regeln',''+(master.length?master.map(([i,v])=>'<span class="tag" style="margin:5px">'+esc(grammarRules[+i][0])+'</span>').join(''):'<p class="muted">Noch keine wiederholt überprüften Regeln. Dieses Feld wird mit tatsächlichem Feedback gefüllt.</p>'))+
 fold('Wiederholungsziele',''+(improve.length?improve.map(([i,v])=>'<div class="task">'+esc(grammarRules[+i][0])+' · '+v.missed+' × im späteren Schreiben unsicher</div>').join(''):'<p class="muted">Noch keine zuverlässig erkannten Schwächen aus späteren Texten.</p>'))+
 fold('Vergangene Abgaben & Entwürfe','<p class="muted">Gespeicherte Texte, frühere Wochen und dokumentierte Übungen.</p><div class="actions">'+btn('Übungsarchiv öffnen →','go:history',true)+'</div>','teal',false,'Archiv')+
 fold('Aufgaben aus Vorwochen',''+(missed.length?missed.map(v=>'<div class="task"><b>Woche '+(v.week+1)+' · ab '+monday(v.week)+'</b><p class="muted">'+v.missing.map(x=>esc(x.day+': '+x.title)).join(' · ')+'</p>'+btn('Nachholen','back:'+v.week)+'</div>').join(''):'<p class="muted">Keine offenen Aufgaben aus Vorwochen.</p>'))+
 window.AcademySync.panel()+
 fold('Datensicherung',backupPanel()+'<p class="muted">Fortschritte bleiben bei normalem Neuladen erhalten. Für einen Gerätewechsel erst auf jedem Gerät ein eigenes Backup erstellen.</p><div class="actions">'+btn('Fortschritt exportieren','export',true)+'<label class="btn">Backup importieren<input id="importProgress" type="file" accept="application/json,.json" style="display:none"></label>'+btn('Lokale Daten löschen','clear')+'</div>');
}
function goto(p){if(page==='oral'&&p!=='oral'&&voiceRecording)stopVoiceRecording(true);page=p;render();window.scrollTo({top:0,behavior:'smooth'})}
function taskOpen(w,id){week=w;selectedExercise=id;ruleOpen=0;goto(id[0]==='g'?'grammar':'writing')}
function tick(){
 if(!el('timer'))return;
 if(!state.deadline){el('timer').textContent='40:00';return}
 const remaining=Math.max(0,state.deadline-Date.now());el('timer').textContent=String(Math.floor(Math.ceil(remaining/1000)/60)).padStart(2,'0')+':'+String(Math.ceil(remaining/1000)%60).padStart(2,'0');
 if(remaining<=0){const key=state.writingActive;state.deadline=null;state.writingActive=null;if(key){state.attempts.push({key,date:new Date().toISOString(),status:'Zeit abgelaufen; Einreichung noch offen'})}save();render();alert('Die Schreibzeit ist abgelaufen. Dein Zeitversuch wurde gespeichert. Die Wochenaufgabe gilt erst nach einer ausdrücklich bestätigten Einreichung als abgeschlossen. Du kannst deinen Text danach scannen und überprüfen.')}
}
function clearVoiceFile(){
 if(voiceUrl){URL.revokeObjectURL(voiceUrl);voiceUrl=null;}
 voiceBlob=null;voiceReport=null;
}
function setVoiceBlob(blob){
 if(!blob){return;}
 if(blob.size>2400000){alert('Die Audiodatei ist größer als 2,4 MB. Bitte eine kürzere Aufnahme verwenden.');return;}
 if(!['audio/webm','audio/mp4','audio/ogg','audio/mpeg','audio/wav','audio/x-m4a','audio/m4a'].includes((blob.type||'').split(';')[0])){alert('Dieses Audioformat wird nicht unterstützt. Verwende WebM, MP4, M4A, OGG, MP3 oder WAV.');return;}
 clearVoiceFile();voiceBlob=blob;voiceUrl=URL.createObjectURL(blob);
 if(page==='oral')render();
}
function stopVoiceRecording(discard=false){
 voiceDiscard=discard;
 if(voiceRecorder&&voiceRecorder.state==='recording')voiceRecorder.stop();
 else if(voiceStream){voiceStream.getTracks().forEach(track=>track.stop());voiceStream=null;}
 voiceRecording=false;
}
async function startVoiceRecording(){
 if(voiceRecording){alert('Eine Aufnahme läuft bereits.');return;}
 if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){alert('Dieser Browser unterstützt keine direkte Audioaufnahme. Nutze die Datei-Option oder einen aktuellen Browser über HTTPS.');return;}
 try{
 const stream=await navigator.mediaDevices.getUserMedia({audio:true});
 const types=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'];
 const mime=types.find(type=>MediaRecorder.isTypeSupported(type));
 const opts=mime?{mimeType:mime,audioBitsPerSecond:48000}:{audioBitsPerSecond:48000};
 let recorder;
 try{recorder=new MediaRecorder(stream,opts)}catch(err){recorder=new MediaRecorder(stream);}
 if(voiceUrl){URL.revokeObjectURL(voiceUrl);voiceUrl=null;}
 voiceBlob=null;voiceReport=null;
 voiceStream=stream;voiceRecorder=recorder;voiceRecording=true;
 const chunks=[];
 recorder.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data);};
 recorder.onerror=()=>{voiceRecording=false;stream.getTracks().forEach(t=>t.stop());const status=el('recordStatus');if(status)status.textContent='Die Aufnahme ist fehlgeschlagen.';};
 recorder.onstop=()=>{
  stream.getTracks().forEach(t=>t.stop());voiceStream=null;voiceRecording=false;
  if(chunks.length&&!voiceDiscard){const blob=new Blob(chunks,{type:recorder.mimeType||chunks[0].type||'audio/webm'});setVoiceBlob(blob)}
  else if(page==='oral')render();
 };
 recorder.start(1000);
 voiceDiscard=false;state.oralActive='topic:'+(state.oralTopic||0);
 state.oralDeadline=Date.now()+120000;save();render();
 }catch(err){voiceRecording=false;if(voiceStream){voiceStream.getTracks().forEach(t=>t.stop());voiceStream=null;}const status=el('recordStatus');if(status)status.textContent='Mikrofonzugriff nicht möglich. Prüfe die Browserberechtigung oder nutze eine Datei.';}
}
async function analyzeVoice(){
 const status=el('voiceStatus');
 if(!voiceBlob){if(status)status.textContent='Bitte zuerst eine Aufnahme machen oder eine Audiodatei auswählen.';return;}
 if(voiceRecording){if(status)status.textContent='Bitte zuerst die Aufnahme beenden.';return;}
 if(voiceBusy)return;
 if(!confirm('Die Aufnahme wird zur Auswertung an den konfigurierten KI-Anbieter gesendet. Fortfahren?'))return;
 voiceBusy=true;if(status)status.textContent='Audio wird zur KI-Analyse gesendet …';
 try{
 const base64=await fileToBase64(voiceBlob);
 const topic=Number.isInteger(state.oralTopic)?state.oralTopic:0;
 const resp=await fetch('/api/oral',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({audio:{base64,mimeType:(voiceBlob.type||'').split(';')[0]},topic:writingTopics[topic].title,prompt:oralPrompts[topic]})});
 const result=await resp.json().catch(()=>({}));
 if(!resp.ok)throw Error(result.error||'Keine gültige Antwort vom KI-Dienst.');
 voiceReport=result;voiceBusy=false;render();
 const activeStatus=el('voiceStatus');if(activeStatus)activeStatus.textContent='KI-Feedback bereit. Höre die Aufnahme an und prüfe die Transkription.';
 }catch(err){voiceBusy=false;const current=el('voiceStatus');if(current)current.textContent='Keine Analyse möglich: '+err.message+'. Die Aufnahme bleibt nur im Browser verfügbar.';}
}
function tickOral(){
 const clock=el('oralClock');if(!clock)return;
 const topic=Number.isInteger(state.oralTopic)?state.oralTopic:0,key='topic:'+topic;
 const active=state.oralDeadline&&state.oralActive===key;
 const remaining=active?Math.max(0,state.oralDeadline-Date.now()):120000;
 const sec=Math.ceil(remaining/1000);
 clock.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
 if(active&&remaining===0){
   if(voiceRecording)stopVoiceRecording();
   state.oralDeadline=null;state.oralActive=null;state.oralDone=state.oralDone||{};
   state.oralDone[key]=new Date().toISOString();save();
   const status=el('oralStatus');if(status)status.textContent='Gut gemacht! Zwei Minuten frei gesprochen.';
 }
}
function markRules(r){
 const names=new Map(grammarRules.map((x,i)=>[x[0].toLowerCase(),i]));
 const good=Array.isArray(r.appliedRules)?r.appliedRules:[],bad=Array.isArray(r.missedRules)?r.missedRules:[];
 const evidence={};
 for(const name of good){const i=names.get(String(name).toLowerCase());if(i!==undefined)evidence[i]='pass'}
 for(const name of bad){const i=names.get(String(name).toLowerCase());if(i!==undefined)evidence[i]='miss'}
 if(!state.masteryEvidence)state.masteryEvidence={};
 // Each exercise is counted once. Repeating the same AI assessment does not inflate mastery.
 state.masteryEvidence[week+':'+selectedExercise]=evidence;
 const tally={};
 for(const entry of Object.values(state.masteryEvidence)){
   for(const [i,result] of Object.entries(entry)){
     if(!tally[i])tally[i]={passes:0,missed:0};
     tally[i][result==='pass'?'passes':'missed']++;
   }
 }
 state.mastery=tally;
 save();
}
async function fileToBase64(file){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader();
  reader.onload=()=>resolve(String(reader.result).split(',')[1]);
  reader.onerror=reject;
  reader.readAsDataURL(file);
 });
}
async function callAI(mode){
 const status=el(mode==='scan'?'scanStatus':mode==='grammar'?'grammarStatus':'reviewStatus');
 persistVisibleDraft();
 const userText=mode==='review'?el('transcript').value.trim():mode==='grammar'?el('ownText').value.trim():'';
 if(mode==='scan'&&!scans.length){status.textContent='Bitte zuerst Seiten auswählen.';return}
 if(mode!=='scan'&&userText.length<80){status.textContent='Für eine sinnvolle Korrektur ist mehr zusammenhängender Text nötig.';return}
 if(scans.some(f=>f.size>2000000)||scans.reduce((sum,f)=>sum+f.size,0)>3000000){
  status.textContent='Bitte Scans auf maximal 2 MB je Datei und 3 MB insgesamt verkleinern.';return;
 }
 status.textContent='Anfrage wird verarbeitet …';
 try{
  const healthResponse=await fetch('/api/analyze?health=1',{cache:'no-store'});
  if(!healthResponse.ok)throw Error('Der KI-Endpunkt ist momentan nicht erreichbar. Bitte die Vercel-Bereitstellung prüfen.');
  const health=await healthResponse.json();
  if(!health.ready)throw Error('Die KI-Korrektur ist noch nicht eingerichtet: GEMINI_API_KEY fehlt in Vercel. Dein Entwurf wurde lokal gespeichert.');
  let uploaded=[];
  if(mode==='scan'){
   for(const file of scans)uploaded.push({name:file.name,mimeType:file.type,base64:await fileToBase64(file)});
  }
  const selected=get(week,selectedExercise);
  const ruleNames=selected&&selected.rules?selected.rules.map(i=>grammarRules[i][0]):grammarRules.map(r=>r[0]);
  const payload={mode:mode==='scan'?'scan':'review',text:userText,files:uploaded,task:{title:selected?selected.title:'Schreibarbeit',type:selected?selected.kind:'writing',rules:ruleNames}};
  const response=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const data=await response.json();
  if(!response.ok)throw Error(data.error||'KI-Anfrage fehlgeschlagen');
  if(mode==='scan'){
   transcription=data.transcription||'';
   el('transcript').value=transcription;
   persistVisibleDraft();
   status.textContent='Transkription bereit. Bitte alle unklaren Stellen prüfen.';
  }else{
   aiReport=data;
   markRules(data);
   if(mode==='review'){
    recordVocabulary(userText,'review:'+selectedExercise+':'+state.attempts.length,'Transkription · '+(selected?.title||'Schreibarbeit'));
    state.reports=state.reports||[];
    state.reports.push({date:new Date().toISOString(),key:reviewKey(),report:data});save();
    el('reportArea').innerHTML=reportHTML(data);
    el('reportArea').querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>command(b.dataset.cmd));
   }
   status.textContent='Feedback fertig. Wiederholungsziele im Dashboard aktualisiert.';
  }
 }catch(error){
  const networkFailure=error instanceof TypeError||/Failed to fetch|NetworkError|fetch failed/i.test(String(error.message));
  status.textContent=networkFailure?'KI-Dienst nicht erreichbar. Dein Text ist lokal gespeichert. Prüfe Verbindung oder Server-Konfiguration; es wurde keine Bewertung erfunden.':'Keine KI-Analyse möglich: '+error.message+'. Dein Text bleibt gespeichert; es wurde keine Bewertung erfunden.';
 }
}
function command(c){
 if(c.startsWith('exam:'))return examCommand(c.slice(5));
 if(c.startsWith('go:'))return goto(c.slice(3));
 if(c.startsWith('task:')){const [,w,id]=c.split(':');return taskOpen(+w,id)}
 if(c.startsWith('choose:')){persistVisibleDraft();selectedExercise=c.slice(7);return render()}
 if(c.startsWith('model:')){const i=c.slice(6),x=el('solution'+i),attempt=el('fix'+i);if(!attempt||attempt.value.trim().length<6){alert('Bitte zuerst einen eigenen Korrekturversuch eingeben.');return}if(x)x.classList.toggle('hidden');return}
 if(c.startsWith('back:')){week=+c.slice(5);return taskOpen(week,'g1')}
 if(c==='backlog'){const first=overdue()[0];if(first)return taskOpen(first.week,first.missing[0].id);return}
 if(c==='openWeek')return taskOpen(week,'g1');
 if(c==='checkCorrections'||c==='saveGrammar'||c==='completeGrammar'||c==='analyzeGrammar'){
 const t=get(week,selectedExercise),key=week+':'+t.id,txt=el('ownText').value.trim();
 const corrections={};
 document.querySelectorAll('[data-error-index]:checked').forEach(node=>{
  const i=Number(node.dataset.errorIndex);
  corrections[i]=(el('corrected-'+i)?.value||'').trim();
 });
 state.grammarWork[key]={corrections,text:txt,date:new Date().toISOString()};save();
 const target=errorData(t);
 const chosen=Object.keys(corrections).map(Number);
 const allFive=chosen.length===5&&target.every(x=>chosen.includes(x.sentenceIndex));
 const allEntered=chosen.every(i=>corrections[i].length>12);
 if(c==='checkCorrections'){
  const status=el('correctionResult');
  if(chosen.length!==5){status.textContent='Bitte genau fünf Sätze auswählen. Du hast '+chosen.length+' ausgewählt.';return}
  if(!allEntered){status.textContent='Schreibe zu jedem markierten Satz eine vollständige Korrektur.';return}
  const hits=target.filter(x=>chosen.includes(x.sentenceIndex)).length;
  const expected=target.map(x=>x.sentenceIndex+1);
  let evidence='<div class="answer"><b>Du hast '+hits+' von fünf fehlerhaften Sätzen gefunden.</b><p>Fehlerhaft sind die Sätze '+expected.join(', ')+'. Du hast eine Korrektur versucht; vergleiche jetzt deine Sätze mit den folgenden Beispielen. Andere grammatisch richtige Formulierungen können ebenfalls gültig sein.</p></div>';
  evidence+='<div class="correction-models">'+target.map(x=>'<div class="task"><b>Satz '+(x.sentenceIndex+1)+' · '+esc(grammarRules[x.ruleId][0])+'</b><p><b>Eine mögliche richtige Fassung:</b> '+esc(x.correct)+'</p><p class="muted small">Vergleiche genau die Wortstellung, Endungen und Satzzeichen. Ein anderes korrektes Ergebnis ist möglich.</p></div>').join('')+'</div>';
  status.innerHTML=evidence;
  return;
 }
 if(c==='analyzeGrammar')return callAI('grammar');
 if(c==='completeGrammar'){
  const count=(txt.match(/\S+/g)||[]).length;
  const paragraphs=txt.split(/\n\s*\n/).filter(x=>x.trim().length>0);
  if(!allFive||!allEntered||count<120||count>200||paragraphs.length!==2){
   el('grammarStatus').textContent='Noch nicht vollständig: Wähle die fünf fehlerhaften Sätze, korrigiere jeden vollständig und schreibe genau zwei Absätze mit insgesamt 120–200 Wörtern. Du hast derzeit '+count+' Wörter.';
   return;
  }
  state.completed[key]={date:new Date().toISOString(),kind:'grammar',status:'Textarbeit dokumentiert; Korrekturen noch nicht fachlich geprüft'};
  state.submissions=state.submissions||{};
  if(!state.submissions[key])state.submissions[key]={text:txt,corrections:{...corrections},date:new Date().toISOString(),status:'Eingereicht · nicht fachlich bewertet'};
  recordVocabulary(txt,'grammar:'+key,t.title);
  save();
  el('grammarStatus').textContent='Ausarbeitung gespeichert. Die Korrekturen müssen noch fachlich oder durch die KI überprüft werden, bevor eine Regel als beherrscht gilt.';
  return;
 }
 el('grammarStatus').textContent='Zwischenstand auf diesem Gerät gespeichert.';
 return;
}
 if(c==='recordStart')return startVoiceRecording();
 if(c==='recordStop'){stopVoiceRecording();return}
 if(c==='recordDelete'){stopVoiceRecording(true);clearVoiceFile();if(page==='oral')render();return}
 if(c==='voiceAnalyze')return analyzeVoice();
 if(c==='voiceRetry'){stopVoiceRecording(true);clearVoiceFile();return startVoiceRecording()}
 if(c==='voiceSaveReport'){if(!voiceReport)return;state.oralReports=state.oralReports||[];state.oralReports.push({topic:writingTopics[state.oralTopic||0].title,date:new Date().toISOString(),report:voiceReport});save();alert('Nur das Textfeedback wurde lokal gespeichert – keine Tonaufnahme.');return}
 if(c==='startOral'){if(state.oralDeadline&&Date.now()<state.oralDeadline){alert('Ein mündlicher Timer läuft bereits.');return}state.oralActive='topic:'+(state.oralTopic||0);state.oralDeadline=Date.now()+120000;save();tickOral();const status=el('oralStatus');if(status)status.textContent='Jetzt frei sprechen – zwei Minuten lang.';return}
 if(c==='resetOral'){state.oralDeadline=null;state.oralActive=null;save();tickOral();const status=el('oralStatus');if(status)status.textContent='Timer bereit. Du kannst erneut starten.';return}
 if(c==='finishOral'){state.oralDeadline=null;state.oralActive=null;state.oralDone=state.oralDone||{};state.oralDone['topic:'+(state.oralTopic||0)]=new Date().toISOString();save();tickOral();const status=el('oralStatus');if(status)status.textContent='✓ Mündliche Übung dokumentiert. Gute Arbeit!';return}
 if(c==='writingAssigned'){if(state.deadline){alert('Bitte zuerst die laufende Schreibzeit beenden.');return}state.writingTopicByWeek=state.writingTopicByWeek||{};delete state.writingTopicByWeek[week];save();render();return}
 if(c==='startWriting'){if(state.deadline){alert('Eine Schreibzeit läuft noch.');return}state.deadline=Date.now()+40*60000;const assigned=writingTopics.indexOf(get(week,'w1').writing);const choice=state.writingTopicByWeek?.[week];const idx=Number.isInteger(choice)?choice:assigned;state.writingActive=idx===assigned?week+':w1':'extra:'+week+':'+idx;save();return render()}
 if(c==='finishWriting'){if(!confirm('Schreibzeit beenden? Der Zeitversuch wird gespeichert.'))return;const k=state.writingActive||week+':w1';const submitted=confirm('Hast du deinen vollständigen handschriftlichen Text tatsächlich fertiggestellt und zur Überprüfung bereitgelegt? Nur mit OK wird die Wochenaufgabe als abgegeben dokumentiert.');state.attempts.push({key:k,date:new Date().toISOString(),status:submitted?'Handschrift fertiggestellt, Selbstauskunft':'Zeitversuch beendet; Einreichung offen'});if(submitted&&!k.startsWith('extra:')&&!state.completed[k])state.completed[k]={date:new Date().toISOString(),kind:'writing',status:'Handschrift fertig laut Selbstauskunft; fachliche Prüfung offen'};state.deadline=null;state.writingActive=null;save();return submitted?goto('review'):render()}
 if(c==='resetTimer'){if(!confirm('Laufenden Timer zurücksetzen?'))return;state.deadline=null;state.writingActive=null;save();return render()}
 if(c==='print')return window.print();
 if(c==='scan')return callAI('scan');
 if(c==='reviewText')return callAI('review');
 if(c.startsWith('vocabAdd:')){const word=decodeURIComponent(c.slice(9));const allowed=vocabDictionary.some(v=>v.alts.includes(word));if(!allowed)return;state.vocabGoals=state.vocabGoals||[];if(state.vocabGoals.includes(word)){alert('Dieses Ziel ist bereits gewählt.');return;}if(state.vocabGoals.length>=3){alert('Maximal drei Wortschatz-Ziele gleichzeitig. Entferne zuerst ein anderes.');return;}state.vocabGoals.push(word);save();render();return}
 if(c.startsWith('vocabRemove:')){const word=decodeURIComponent(c.slice(12));state.vocabGoals=(state.vocabGoals||[]).filter(w=>w!==word);save();render();return}
 if(c==='vocabSampleAnalyze'){const sample=el('vocabSample').value.trim();if(sample.length<50){el('vocabMessage').textContent='Bitte mindestens 50 Zeichen eines eigenen Textes eingeben.';return;}recordVocabulary(sample,'sample:'+Date.now(),'Eigene Textprobe');render();return}
 if(c.startsWith('sync')||c.startsWith('parentRefresh')||c==='parentLogout')return window.AcademySync.command(c);
 if(c==='saveReport'){if(!aiReport)return;state.reports.push({date:new Date().toISOString(),key:reviewKey(),report:aiReport});save();return alert('Bericht lokal gespeichert.')}
 if(c==='exportCsv')return downloadCsvReport();
 if(c==='export')return exportProgressBackup();
 if(c==='clear'){alert('Aus Datenschutz- und Sicherungsgründen ist das vollständige Löschen während der Datenmigration gesperrt. Es wurden keine Lernfortschritte verändert.');return}
}
async function importProgress(e){try{const f=e.target.files[0];if(!f)return;const obj=JSON.parse(await f.text());if(obj.app!=='DeutschSchreibakademie'||!obj.state||!Array.isArray(obj.state.attempts))throw Error('Ungültiges Backup');if(hasExistingProgress()){alert('Auf diesem Gerät sind bereits Lernfortschritte vorhanden. Der Import wird NICHT durchgeführt, damit keine Daten verloren gehen. Bitte beide Geräte separat sichern; ein späterer Zusammenführungsprozess erhält beide Versionen.');return}if(!confirm('Backup in dieses bisher leere Lernprofil einlesen?'))return;state={...empty(),...obj.state};save();render()}catch(e){alert('Import fehlgeschlagen: '+e.message)}}
window.addEventListener('pagehide',persistVisibleDraft);
window.AcademySync.init({getState:()=>state,applyState:remote=>{const keep={deadline:state.deadline,writingActive:state.writingActive,oralDeadline:state.oralDeadline,oralActive:state.oralActive};state={...empty(),...remote,...keep};localStorage.setItem(KEY,JSON.stringify(state));},getPage:()=>page,render,planFor,weekIdx,grammarRules});
render();
setInterval(()=>{const now=weekIdx();if(now!==currentWeek){currentWeek=now;if(page==='home')render()}if(page==='writing')tick();if(page==='exam')tickExam();if(page==='oral')tickOral()},1000);
