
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
const empty=()=>({completed:{},grammarWork:{},attempts:[],reports:[],feedback:[],deadline:null,writingActive:null,mastery:{},masteryEvidence:{},rulesViewed:{},selectedWeek:0,oralDeadline:null,oralActive:null,oralDone:{}});
let state;try{state={...empty(),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{state=empty()}
let page='home',currentWeek=weekIdx(),week=currentWeek,selectedExercise='g1',ruleOpen=0,scans=[],transcription='',aiReport=null;
const el=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){alert('Speicherfehler: Bitte Daten exportieren.')}};
const btn=(txt,cmd,main=false)=>'<button class="btn'+(main?' primary':'')+'" data-cmd="'+cmd+'">'+txt+'</button>';
const box=s=>'<div class="card">'+s+'</div>';
const hero=(label,title,sub)=>'<div class="eyebrow">'+label+'</div><h1 class="title">'+title+'</h1><p class="intro">'+sub+'</p>';
const get=(w,id)=>planFor(w).find(x=>x.id===id);
const done=(w,id)=>!!state.completed[w+':'+id];
const overdue=()=>{const arr=[];for(let i=0;i<currentWeek;i++){const missing=planFor(i).filter(x=>!done(i,x.id));if(missing.length)arr.push({week:i,missing})}return arr};
function nav(){
 const items=[['home','⌂','Wochenplan'],['grammar','✎','Grammatik & Satzaufbau'],['writing','▤','Schreibwerkstatt'],['review','✓','Scan & Korrektur'],['progress','↗','Fortschritte'],['feedback','✉','App verbessern']];
 el('menu').innerHTML=items.map(n=>'<button class="nav'+(page===n[0]?' active':'')+'" data-nav="'+n[0]+'"><span>'+n[1]+'</span>'+n[2]+'</button>').join('');
}
function render(){
 nav();let out='';
 if(page==='home')out=home();
 if(page==='grammar')out=grammar();
 if(page==='writing')out=writing();
 if(page==='review')out=review();
 if(page==='progress')out=progress();
 if(page==='feedback')out=feedbackPage();
 el('app').innerHTML=out+'<div class="footer">OnlineFirst · Private Lerninitiative · Die Bewertung durch KI ersetzt keine Lehrkraft.</div>';
 document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav));
 document.querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>command(b.dataset.cmd));
 if(el('weekSelect'))el('weekSelect').onchange=e=>{week=+e.target.value;selectedExercise='g1';ruleOpen=0;render()};
 if(page==='grammar'){
 document.querySelectorAll('[data-error-index]').forEach(node=>node.onchange=()=>{const field=el('correction-field-'+node.dataset.errorIndex);if(field)field.classList.toggle('hidden',!node.checked)});
 const own=el('ownText');if(own)own.oninput=()=>{const count=(own.value.trim().match(/\S+/g)||[]).length;el('wordCounter').textContent='Aktuell: '+count+' Wörter (Ziel: 120–200)'};
 }
 if(el('scanUpload'))el('scanUpload').onchange=e=>{scans=Array.from(e.target.files||[]);el('fileNames').textContent=scans.map(x=>x.name).join(' · ')||'Keine Dateien ausgewählt'};
 if(el('importProgress'))el('importProgress').onchange=importProgress;
 if(page==='writing'){tick();tickOral();}
}
function go(p){page=p;render();window.scrollTo({top:0,behavior:'smooth'})}
function weekHeader(){
 const max=Math.max(currentWeek,7);
 return '<div class="week-switch"><label for="weekSelect">Trainingswoche</label><select id="weekSelect">'+Array.from({length:max+1},(_,i)=>'<option value="'+i+'"'+(week===i?' selected':'')+'>Woche '+(i+1)+' · ab '+monday(i)+'</option>').join('')+'</select></div>';
}
function home(){
 const missing=overdue(),current=planFor(currentWeek),complete=current.filter(x=>done(currentWeek,x.id)).length;
 const old=missing.filter(x=>currentWeek-x.week>=2);
 const mastery=Object.entries(state.mastery||{}).filter(([_,v])=>v.passes>=2&&v.missed===0);
 return hero('Deine Woche · ab '+monday(currentWeek),'Vier Übungen. Ein klares Ziel.','Drei Text- und Grammatikübungen für unterwegs und eine größere handschriftliche Schreibaufgabe pro Woche. Jeden Montag kommen neue Themen.')+
 (old.length?'<div class="notice"><b>Wichtiger Rückstand:</b> '+old.reduce((n,x)=>n+x.missing.length,0)+' Aufgabe(n) sind seit mindestens zwei Wochen offen. Bitte zuerst bearbeiten. Es wird keine automatische Nachricht an Eltern versendet.</div>':'')+
 (missing.length?'<div class="notice" style="margin-top:12px"><b>Offene Vorwochen:</b> '+missing.reduce((n,x)=>n+x.missing.length,0)+' Aufgabe(n) warten noch. <button class="btn" data-cmd="backlog">Offene Woche öffnen</button></div>':'')+
 '<div class="three">'+box('<span class="muted small">Erledigt diese Woche</span><div class="big-number">'+complete+' / 4</div><div class="progress"><i style="width:'+(complete/4*100)+'%"></i></div>')+box('<span class="muted small">Grammatik-Übungen</span><div class="big-number">3</div><span class="small muted">Auch unterwegs am Smartphone bearbeiten</span>')+box('<span class="muted small">Schreibaufträge</span><div class="big-number">1</div><span class="small muted">Ein größerer Schreibauftrag · 40 Minuten</span>')+'</div>'+
 box('<div class="section-head"><h2>Deine Wochenaufgaben</h2><span class="tag">Start: 30.11.2026</span></div><div class="two">'+current.map(x=>'<div class="tile"><span class="day">'+x.day+' · '+(x.kind==='grammar'?'Grammatik':'Schreiben')+'</span><h3>'+esc(x.title)+'</h3><p>'+ (x.kind==='grammar'?'Textarbeit mit mindestens fünf Grammatikregeln':'Handschriftliche Schreibaufgabe: '+x.writing.range+' Wörter')+'</p><div class="actions">'+(done(currentWeek,x.id)?'<span class="tag">✓ Dokumentiert</span>':'')+btn('Aufgabe öffnen →','task:'+currentWeek+':'+x.id)+'</div></div>').join('')+'</div>')+
 box('<h2>Das gelingt dir bereits</h2>'+(mastery.length?mastery.map(([id,v])=>'<span class="tag" style="margin:5px">'+esc(grammarRules[+id][0])+' · '+v.passes+'× richtig</span>').join(''):'<p class="muted">Noch keine bestätigte Stärke. Nach der KI-Korrektur oder einer fachlich geprüften Rückmeldung erscheinen hier Regelbereiche, die du wiederholt richtig anwendest.</p>')+'<p class="muted small">Wenn eine bereits sichere Regel im späteren Aufsatz falsch angewendet wird, erscheint sie als Wiederholungsziel.</p>')+
 box('<h2>Training nachholen</h2>'+weekHeader()+'<p class="muted small">Offene Aufgaben aus früheren Wochen bleiben erhalten. Die nächste Woche startet trotzdem mit einem neuen Themenplan.</p><div class="actions">'+btn('Ausgewählte Woche anzeigen','openWeek')+'</div>');
}
function grammar(){
 let t=get(week,selectedExercise);if(!t||t.kind!=='grammar'){selectedExercise='g1';t=get(week,'g1')}
 const faults=errorData(t),ids=faults.map(x=>x.ruleId);
 const saved=state.grammarWork[week+':'+t.id]||{};
 return hero('Grammatik & Satzaufbau','Fehler entdecken. Texte verbessern.','Lies die fünf Grammatikregeln mit richtigen und falschen Beispielen. Im Lesetext sind fünf Sätze bewusst fehlerhaft. Finde sie und schreibe sie richtig.')+
 box('<div class="section-head"><h2>Aufgabe auswählen</h2>'+weekHeader()+'</div><div class="tabbar">'+planFor(week).filter(x=>x.kind==='grammar').map(x=>'<button class="tab'+(x.id===selectedExercise?' selected':'')+'" data-cmd="choose:'+x.id+'">'+x.day+': '+esc(x.theme.title)+'</button>').join('')+'</div>')+
 box('<h2>Schritt 1 · Fünf Grammatikregeln</h2><p class="muted small">Zu jeder Regel gibt es zwei Beispiele: einen einfachen Satz und einen anspruchsvolleren Aufsatzsatz. Vergleiche jeweils die richtige und die falsche Formulierung.</p>'+
 ids.map((id,i)=>'<details'+(ruleOpen===i?' open':'')+'><summary>'+(i+1)+'. '+esc(grammarRules[id][0])+'</summary><p>'+esc(grammarRules[id][1])+'</p><div class="rule-level"><span class="tag">Beispiel 1 · Einfach</span><div class="two"><div class="notice good"><b>Richtiges Beispiel</b><p>'+esc(grammarRules[id][2])+'</p></div><div class="notice error-example"><b>Falsches Beispiel</b><p>'+esc(wrongRuleExamples[id])+'</p></div></div><div class="explanation"><b>Warum falsch?</b> '+esc(wrongRuleReasons[id])+'</div></div><div class="rule-level"><span class="tag">Beispiel 2 · Komplexer Aufsatzsatz</span><div class="two"><div class="notice good"><b>Richtiges Beispiel</b><p>'+esc(complexExamples[id][0])+'</p></div><div class="notice error-example"><b>Falsches Beispiel</b><p>'+esc(complexExamples[id][1])+'</p></div></div><div class="explanation"><b>Warum falsch?</b> '+esc(complexExamples[id][2])+'</div></div></details>').join(''))+
 box('<h2>Schritt 2 · Lesetext mit fünf Grammatikfehlern</h2><p class="muted small">Lies den Text mit zwölf Sätzen. <b>Fünf Sätze</b> enthalten absichtlich Grammatikfehler. Die Fehler sind nicht vorab markiert.</p><div class="source"><b>'+esc(t.theme.title)+'</b>'+
 t.theme.text.map((sentence,i)=>{const fault=faults.find(x=>x.sentenceIndex===i);return '<p class="reading-sentence"><span class="sentence-number">['+(i+1)+']</span> '+esc(fault?fault.wrong:sentence)+'</p>'}).join('')+'</div>')+
 box('<h2>Schritt 3 · Finde und korrigiere die falschen Sätze</h2><p class="muted">Wähle die fünf fehlerhaften Satznummern aus und schreibe jeweils <b>den vollständigen Satz grammatikalisch richtig</b>. Du musst die Regeln nicht benennen oder Textstellen erklären.</p><div class="correction-list">'+t.theme.text.map((_,i)=>{
 const checked=saved.corrections&&saved.corrections[i]!==undefined;
 const val=checked?saved.corrections[i]:'';
 return '<div class="correction-row"><label class="check"><input type="checkbox" data-error-index="'+i+'" '+(checked?'checked':'')+'><span>Satz '+(i+1)+' enthält einen Fehler</span></label><div class="correction-field'+(checked?'':' hidden')+'" id="correction-field-'+i+'"><label for="corrected-'+i+'">So lautet der Satz richtig:</label><textarea id="corrected-'+i+'" rows="2" placeholder="Schreibe den vollständigen korrigierten Satz.">'+esc(val)+'</textarea></div></div>'}).join('')+'</div><div class="actions">'+btn('Korrekturen prüfen','checkCorrections',true)+btn('Zwischenstand sichern','saveGrammar')+'</div><div id="correctionResult" class="status" aria-live="polite"></div>')+
 box('<h2>Schritt 4 · Zwei eigene Absätze schreiben</h2><p class="muted">Schreibe <b>zwei eigenständige Absätze</b> zum gleichen Thema. Du darfst den Ausgangstext in eigenen Worten neu formulieren oder deine eigene Position entwickeln. Nutze bewusst mindestens fünf der wiederholten Grammatikregeln. Ziel: insgesamt 120–200 Wörter.</p><label for="ownText">Deine zwei Absätze</label><textarea id="ownText" rows="12" placeholder="Schreibe deinen ersten Absatz. Lass eine Leerzeile frei und beginne dann den zweiten Absatz.">'+esc(saved.text||'')+'</textarea><p id="wordCounter" class="muted small">Aktuell: '+((saved.text||'').trim().match(/\S+/g)||[]).length+' Wörter</p><div class="actions">'+btn('Entwurf speichern','saveGrammar')+btn('Absatz mit KI prüfen','analyzeGrammar',true)+'</div><div id="grammarStatus" class="status" aria-live="polite"></div>')+
 box('<h2>Schritt 5 · Übung abschließen</h2><p class="muted">Dokumentiere deine Übung erst, nachdem du die fünf fehlerhaften Sätze korrigiert und zwei eigene Absätze geschrieben hast. Beherrschte Regeln werden erst nach wiederholter, überprüfter Anwendung ausgewiesen.</p><div class="actions">'+btn('Übung dokumentieren','completeGrammar',true)+'</div>');
}
function writing(){
 let t=get(week,selectedExercise);if(!t||t.kind!=='writing'){selectedExercise='w1';t=get(week,'w1')}
 const active=state.writingActive;const running=state.deadline&&active===week+':'+t.id;
 return hero('Schreibwerkstatt','Schreiben wie in der Schule.','Wähle deine Textsorte und den aktuellen Wochenauftrag. Der Timer gehört zur Aufgabe, nicht zu einem eigenen Menüpunkt.')+
 box('<div class="section-head"><h2>Wöchentliche Schreibaufträge</h2>'+weekHeader()+'</div><div class="tabbar">'+planFor(week).filter(x=>x.kind==='writing').map(x=>'<button class="tab'+(x.id===selectedExercise?' selected':'')+'" data-cmd="choose:'+x.id+'">'+x.day+': '+esc(x.writing.kind)+'</button>').join('')+'</div>')+
 box('<div class="section-head"><h2>'+esc(t.title)+'</h2><span class="tag">'+t.writing.range+' Wörter</span></div><p class="source">'+esc(t.writing.prompt)+'</p><details><summary>Textsorten-Hilfe · '+esc(t.writing.kind)+'</summary><p class="muted">'+(t.writing.kind==='Leserbrief'?'Anrede → Artikelbezug → Zusammenfassung → eigene Position und Beispiele → Appell → Grußformel.':'Einleitung → klare These → Argument und Begründung → Beispiel → Gegenargument → Fazit.')+'</p></details><p class="muted small">Weitere Textsorten können später über den Aufgabenkatalog ergänzt werden, ohne das Training umzubauen.</p>')+
 box('<h2>Deine 40 Minuten</h2><div class="timer" id="timer">40:00</div><p class="muted">Schreibe mit Stift und Papier. Keine KI-Musterantwort während der Schreibzeit. Nach Ablauf kannst du deinen Text scannen.</p><div class="actions">'+(running?btn('Schreiben beenden','finishWriting',true):btn('40 Minuten starten','startWriting',true))+btn('Timer zurücksetzen','resetTimer')+btn('Aufgabe drucken','print')+'</div><div class="notice" style="margin-top:16px">Der Countdown läuft nach einer normalen Seitenaktualisierung weiter. Die Sitzung wird nach dem Ende lokal dokumentiert; eine schulische Bewertung erfolgt dadurch noch nicht.</div>')+
 
 box('<details class="oral-panel"><summary>🎙 Mündliches 2-Minuten-Training (frei sprechen) <span class="tag">Freiwillig</span></summary><div class="oral-inside"><p class="muted">Sprich frei über dein Schreibthema. Du musst nichts aufnehmen und keine persönlichen Angaben machen. Diese Übung zählt nicht als zusätzliche Wochenpflicht.</p><span class="tag">'+esc(t.writing.kind)+' · '+esc(t.title)+'</span><div class="source oral-question">'+esc(oralPrompts[writingTopics.indexOf(t.writing)]||'Erkläre deinen Standpunkt zu diesem Thema und begründe ihn mit zwei Argumenten.')+'</div><div class="oral-clock" id="oralClock">02:00</div><div class="actions">'+btn('2 Minuten starten','startOral',true)+btn('Timer zurücksetzen','resetOral')+btn('Frei sprechen abgeschlossen','finishOral')+'</div><p id="oralStatus" class="status" role="status" aria-live="polite">'+(state.oralDone?.[week+':'+t.id]?'✓ Du hast dieses Thema schon mündlich geübt.':'Spreche möglichst ohne vollständigen Text abzulesen.')+'</p></div></details>')+
 box('<h2>Danach: Scan und Korrektur</h2><p class="muted">Die KI kann überprüfen, ob Regeln aus der Grammatikwerkstatt in deinem Aufsatz fehlen oder falsch angewendet wurden.</p><div class="actions">'+btn('Scan und Korrektur öffnen →','go:review')+'</div>');
}
function review(){
 return hero('Fehler verstehen','Scan & Korrektur','Prüfe die Transkription deiner Handschrift. Die KI gibt Hinweise zu Grammatik und Textstruktur; zuerst versuchst du selbst zu korrigieren.')+
 box('<h2>1 · Seiten hochladen</h2><p class="muted small">PDF/JPG/PNG · maximal 2 MB pro Datei, 3 MB insgesamt. Die Scans verlassen dein Gerät erst, wenn du die KI-Analyse startest.</p><input id="scanUpload" type="file" multiple accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"><p id="fileNames" class="small muted">'+esc(scans.map(f=>f.name).join(' · ')||'Keine Dateien ausgewählt')+'</p><div class="notice">Entferne vor der KI-Analyse Namen, Schule oder andere persönliche Angaben. Der externe Anbieter verarbeitet die übermittelten Seiten; die App speichert keine Scans in einer zentralen Schülerdatenbank.</div><div class="actions">'+btn('Handschrift transkribieren','scan',true)+'</div><p id="scanStatus" class="status"></p>')+
 box('<h2>2 · Text überprüfen</h2><label for="transcript">Transkription bearbeiten</label><textarea id="transcript" rows="10" placeholder="Hier erscheint die erkannte Handschrift; du kannst deinen Text auch selbst einfügen.">'+esc(transcription)+'</textarea><div class="actions">'+btn('Geführtes Feedback anfordern','reviewText',true)+'</div><p id="reviewStatus" class="status"></p>')+
 box('<h2>3 · Feedback und Verbesserungen</h2><div id="reportArea">'+(aiReport?reportHTML(aiReport):'<p class="muted">Noch keine Analyse vorhanden.</p>')+'</div>');
}
function reportHTML(r){
 const issues=Array.isArray(r.issues)?r.issues:[];
 let html='<div class="answer"><b>Gesamteindruck</b><p>'+esc(r.summary||'')+'</p><span class="muted">Wortzahl: '+esc(r.wordCount||'–')+'</span></div>';
 const applied=Array.isArray(r.appliedRules)?r.appliedRules:[],missed=Array.isArray(r.missedRules)?r.missedRules:[];
 if(applied.length||missed.length)html+='<div class="two"><div class="notice good"><b>Gut angewendet</b><p>'+applied.map(esc).join(' · ')+'</p></div><div class="notice"><b>Noch üben</b><p>'+missed.map(esc).join(' · ')+'</p></div></div>';
 html+=issues.map((x,i)=>'<div class="task"><b>'+esc(x.category||'Fehler')+'</b><p><b>Im Text:</b> '+esc(x.original||'')+'</p><p>'+esc(x.explanation||'')+'</p><details><summary>Hinweis öffnen</summary><p>'+esc(x.hint||'Überprüfe den Satz.')+'</p></details><label for="fix'+i+'">Deine eigene Verbesserung</label><input id="fix'+i+'" type="text"><div class="actions">'+btn('Mögliche Korrektur anzeigen','model:'+i)+'</div><p class="answer hidden" id="solution'+i+'">'+esc(x.exampleCorrection||'')+'</p></div>').join('');
 html+='<div class="actions">'+btn('Bericht im Browser speichern','saveReport',true)+'</div>';return html;
}
function progress(){
 const missed=overdue(),master=Object.entries(state.mastery).filter(([k,v])=>v.passes>=2&&v.missed===0);
 const improve=Object.entries(state.mastery).filter(([k,v])=>v.passes>0&&v.missed>0);
 return hero('Mein Lernstand','Was du bereits kannst.','Deine Stärken werden nur aus tatsächlicher überprüfter Textarbeit abgeleitet. Ein abgeschlossenes Arbeitsblatt allein bedeutet noch keine Grammatikbeherrschung.')+
 '<div class="three">'+box('<div class="muted small">Dokumentierte Aufgaben</div><div class="big-number">'+Object.keys(state.completed).length+'</div>')+box('<div class="muted small">Schreibversuche</div><div class="big-number">'+state.attempts.length+'</div>')+box('<div class="muted small">Offene Aufgaben</div><div class="big-number">'+missed.reduce((s,v)=>s+v.missing.length,0)+'</div>')+'</div>'+
 box('<h2>Verlässlich angewendete Regeln</h2>'+(master.length?master.map(([i,v])=>'<span class="tag" style="margin:5px">'+esc(grammarRules[+i][0])+'</span>').join(''):'<p class="muted">Noch keine wiederholt überprüften Regeln. Dieses Feld wird mit tatsächlichem Feedback gefüllt.</p>'))+
 box('<h2>Wiederholungsziele</h2>'+(improve.length?improve.map(([i,v])=>'<div class="task">'+esc(grammarRules[+i][0])+' · '+v.missed+' × im späteren Schreiben unsicher</div>').join(''):'<p class="muted">Noch keine zuverlässig erkannten Schwächen aus späteren Texten.</p>'))+
 box('<h2>Aufgaben aus Vorwochen</h2>'+(missed.length?missed.map(v=>'<div class="task"><b>Woche '+(v.week+1)+' · ab '+monday(v.week)+'</b><p class="muted">'+v.missing.map(x=>esc(x.day+': '+x.title)).join(' · ')+'</p>'+btn('Nachholen','back:'+v.week)+'</div>').join(''):'<p class="muted">Keine offenen Aufgaben aus Vorwochen.</p>'))+
 box('<h2>Datensicherung</h2><p class="muted">Fortschritte bleiben bei normalem Neuladen erhalten. Beim Gerätewechsel bitte ein Backup importieren.</p><div class="actions">'+btn('Fortschritt exportieren','export',true)+'<label class="btn">Backup importieren<input id="importProgress" type="file" accept="application/json,.json" style="display:none"></label>'+btn('Lokale Daten löschen','clear')+'</div>');
}
function feedbackPage(){
 const last=state.feedback.slice().reverse();
 return hero('Hilf, die App zu verbessern','Was soll sich ändern?','Neue Themen aus der Schule, zusätzliche Grammatikübungen oder Wünsche zur App kannst du hier direkt an OnlineFirst senden.')+
 box('<h2>Dein Verbesserungsvorschlag</h2><div class="field"><label for="feedbackType">Worum geht es?</label><select id="feedbackType"><option>Neues Thema im Unterricht</option><option>Mehr Grammatikübungen</option><option>Mehr Schreibaufgaben</option><option>Fehler in der App</option><option>Sonstige Verbesserung</option></select></div><div class="field"><label for="feedbackMessage">Dein Vorschlag</label><textarea id="feedbackMessage" rows="6" maxlength="2000" placeholder="Zum Beispiel: In der Schule lernen wir gerade Textanalyse. Bitte fügt passende Aufgaben hinzu."></textarea></div><div class="hidden" aria-hidden="true"><label for="feedbackWebsite">Website (leer lassen)</label><input id="feedbackWebsite" type="text" autocomplete="off" tabindex="-1"></div><div class="actions">'+btn('Vorschlag per E-Mail senden','sendFeedback',true)+'</div><p id="feedbackStatus" role="status" aria-live="polite" class="status"></p><p class="muted small">Der Vorschlag wird nur nach einem erfolgreichen E-Mail-Versand als versendet markiert. Bitte keine persönlichen Daten oder Schülerarbeiten in das Textfeld schreiben. Die Nachricht wird an onlinefirst2026@gmail.com gesendet, sobald der E-Mail-Dienst konfiguriert ist.</p>')+
 box('<h2>Gesendete Vorschläge auf diesem Gerät</h2>'+(last.length?last.map(f=>'<div class="task"><b>'+esc(f.category)+'</b><p>'+esc(f.message)+'</p><span class="muted small">'+esc(f.date)+'</span></div>').join(''):'<p class="muted">Noch keine erfolgreich versendeten Vorschläge.</p>'));
}
async function sendFeedback(){
 const category=el('feedbackType')?.value||'',message=el('feedbackMessage')?.value?.trim()||'',honeypot=el('feedbackWebsite')?.value||'';
 const status=el('feedbackStatus');
 if(message.length<10||message.length>2000){status.textContent='Bitte einen konkreten Vorschlag von 10 bis 2000 Zeichen eingeben.';return}
 status.textContent='E-Mail wird versendet …';
 try{
  const res=await fetch('/api/feedback',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({category,message,website:honeypot})});
  const data=await res.json();
  if(!res.ok||!data.sent)throw Error(data.error||'Die E-Mail wurde nicht bestätigt.');
  state.feedback.push({category,message,date:new Date().toLocaleString('de-AT'),status:'sent'});
  save();
  render();
  el('feedbackStatus').textContent='Dein Vorschlag wurde an OnlineFirst gesendet. Vielen Dank!';
 }catch(error){status.textContent='Nicht gesendet: '+error.message+' Bitte den Text behalten und später erneut versuchen.'}
}

function goto(p){page=p;render();window.scrollTo({top:0,behavior:'smooth'})}
function taskOpen(w,id){week=w;selectedExercise=id;ruleOpen=0;goto(id[0]==='g'?'grammar':'writing')}
function tick(){
 if(!el('timer'))return;
 if(!state.deadline){el('timer').textContent='40:00';return}
 const remaining=Math.max(0,state.deadline-Date.now());el('timer').textContent=String(Math.floor(Math.ceil(remaining/1000)/60)).padStart(2,'0')+':'+String(Math.ceil(remaining/1000)%60).padStart(2,'0');
 if(remaining<=0){const key=state.writingActive;state.deadline=null;state.writingActive=null;if(key){state.completed[key]={date:new Date().toISOString(),kind:'writing',status:'Schreibzeit beendet; Bewertung offen'};state.attempts.push({key,date:new Date().toISOString()})}save();render();alert('Schreibzeit beendet. Bitte deine Seiten scannen und korrigieren.')}
}
function tickOral(){
 const clock=el('oralClock');if(!clock)return;
 const active=state.oralDeadline&&state.oralActive===week+':'+selectedExercise;
 const remaining=active?Math.max(0,state.oralDeadline-Date.now()):120000;
 const sec=Math.ceil(remaining/1000);
 clock.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
 if(active&&remaining===0){state.oralDeadline=null;state.oralActive=null;state.oralDone=state.oralDone||{};state.oralDone[week+':'+selectedExercise]=new Date().toISOString();save();const status=el('oralStatus');if(status)status.textContent='Gut gemacht! Zwei Minuten frei gesprochen. Versuche anschließend, deine Argumente kurz zusammenzufassen.';}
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
 const userText=mode==='review'?el('transcript').value.trim():mode==='grammar'?el('ownText').value.trim():'';
 if(mode==='scan'&&!scans.length){status.textContent='Bitte zuerst Seiten auswählen.';return}
 if(mode!=='scan'&&userText.length<80){status.textContent='Für eine sinnvolle Korrektur ist mehr zusammenhängender Text nötig.';return}
 if(scans.some(f=>f.size>2000000)||scans.reduce((sum,f)=>sum+f.size,0)>3000000){
  status.textContent='Bitte Scans auf maximal 2 MB je Datei und 3 MB insgesamt verkleinern.';return;
 }
 status.textContent='Anfrage wird verarbeitet …';
 try{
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
   status.textContent='Transkription bereit. Bitte alle unklaren Stellen prüfen.';
  }else{
   aiReport=data;
   markRules(data);
   if(mode==='review'){
    el('reportArea').innerHTML=reportHTML(data);
    el('reportArea').querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>command(b.dataset.cmd));
   }
   status.textContent='Feedback fertig. Wiederholungsziele im Dashboard aktualisiert.';
  }
 }catch(error){
  status.textContent='Keine KI-Analyse möglich: '+error.message+'. Es wurde keine Bewertung erfunden.';
 }
}
function command(c){
 if(c.startsWith('go:'))return goto(c.slice(3));
 if(c.startsWith('task:')){const [,w,id]=c.split(':');return taskOpen(+w,id)}
 if(c.startsWith('choose:')){selectedExercise=c.slice(7);return render()}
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
  save();
  el('grammarStatus').textContent='Ausarbeitung gespeichert. Die Korrekturen müssen noch fachlich oder durch die KI überprüft werden, bevor eine Regel als beherrscht gilt.';
  return;
 }
 el('grammarStatus').textContent='Zwischenstand auf diesem Gerät gespeichert.';
 return;
}
 if(c==='startOral'){state.oralActive=week+':'+selectedExercise;state.oralDeadline=Date.now()+120000;save();tickOral();const status=el('oralStatus');if(status)status.textContent='Jetzt frei sprechen – zwei Minuten lang.';return}
 if(c==='resetOral'){state.oralDeadline=null;state.oralActive=null;save();tickOral();const status=el('oralStatus');if(status)status.textContent='Timer bereit. Du kannst erneut starten.';return}
 if(c==='finishOral'){state.oralDeadline=null;state.oralActive=null;state.oralDone=state.oralDone||{};state.oralDone[week+':'+selectedExercise]=new Date().toISOString();save();tickOral();const status=el('oralStatus');if(status)status.textContent='✓ Mündliche Übung dokumentiert. Gute Arbeit!';return}
 if(c==='startWriting'){if(state.deadline){alert('Eine Schreibzeit läuft noch.');return}state.deadline=Date.now()+40*60000;state.writingActive=week+':'+selectedExercise;save();return render()}
 if(c==='finishWriting'){if(!confirm('Schreibzeit jetzt beenden?'))return;const k=state.writingActive||week+':'+selectedExercise;state.completed[k]={date:new Date().toISOString(),kind:'writing',status:'Handschrift fertig; Feedback offen'};state.attempts.push({key:k,date:new Date().toISOString()});state.deadline=null;state.writingActive=null;save();return goto('review')}
 if(c==='resetTimer'){if(!confirm('Laufenden Timer zurücksetzen?'))return;state.deadline=null;state.writingActive=null;save();return render()}
 if(c==='print')return window.print();
 if(c==='scan')return callAI('scan');
 if(c==='reviewText')return callAI('review');
 if(c==='saveReport'){if(!aiReport)return;state.reports.push({date:new Date().toISOString(),report:aiReport});save();return alert('Bericht lokal gespeichert.')}
 if(c==='sendFeedback')return sendFeedback();
 if(c==='export'){const blob=new Blob([JSON.stringify({app:'DeutschSchreibakademie',version:2,state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='deutsch-akademie-fortschritt.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return}
 if(c==='clear'){if(!confirm('ALLE lokalen Lernfortschritte löschen? Vorher exportieren!'))return;state=empty();save();return render()}
}
async function importProgress(e){try{const f=e.target.files[0];if(!f)return;const obj=JSON.parse(await f.text());if(obj.app!=='DeutschSchreibakademie'||!obj.state||!Array.isArray(obj.state.attempts))throw Error('Ungültiges Backup');if(!confirm('Bisherigen lokalen Stand ersetzen?'))return;state={...empty(),...obj.state};save();render()}catch(e){alert('Import fehlgeschlagen: '+e.message)}}
render();
setInterval(()=>{const now=weekIdx();if(now!==currentWeek){currentWeek=now;if(page==='home')render()}if(page==='writing'){tick();tickOral()}},1000);
