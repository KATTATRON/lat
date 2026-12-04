/*
 * Latein Vokabeltrainer – alles in einer Datei.
 * Läuft auf Vercel (siehe vercel.json) und lokal mit: node app.js
 *
 * Vokabel-Format: [Latein (1. Spalte), Formen (2. Spalte), Deutsch, Hinweis (optional)]
 */

const VOCAB = {
  1: [
    ["schola f.", "2.F. scholae", "Schule"],
    ["hic (Adv.)", "", "hier"],
    ["sedet", "sedi, sessum", "er/sie/es sitzt"],
    ["amica f.", "2.F. amicae", "Freundin"],
    ["meus/a/um", "", "mein"],
    ["est", "", "er/sie/es ist"],
    ["discipula f.", "2.F. discipulae", "Schülerin"],
    ["bonus/a/um", "", "gut"],
    ["semper (Adv.)", "", "immer"],
    ["sunt", "fui, –", "sie sind"],
    ["et", "", "und"],
    ["amicus m.", "2.F. amici", "Freund"],
    ["sed", "", "1) aber; 2) sondern"],
    ["discipulus m.", "2.F. discipuli", "Schüler"],
    ["malus/a/um", "", "schlecht"],
    ["laetus/a/um", "", "froh, fröhlich"],
    ["saepe (Adv.)", "", "oft"],
    ["ridet", "risi, risum", "er/sie/es lacht"],
    ["cur?", "", "warum?"],
    ["nunc (Adv.)", "", "jetzt, nun"],
    ["non", "", "nicht"],
    ["pensum n.", "2.F. pensi", "Aufgabe"],
    ["magnus/a/um", "", "groß"],
    ["itaque", "", "deshalb, daher"],
    ["gaudet", "gavisus sum", "er/sie/es freut sich"],
    ["diu (Adv.)", "", "lange"],
    ["laborat", "laboravi, laboratum", "er/sie/es arbeitet"],
    ["libenter (Adv.)", "", "gern"],
    ["interrogat", "interrogavi, -atum", "er/sie/es fragt"],
    ["respondet", "respondi, responsum", "er/sie/es antwortet"],
    ["tum (= tunc)", "", "dann, damals"],
    ["clamat", "clamavi, clamatum", "er/sie/es ruft, schreit"],
    ["laudat", "laudavi, laudatum", "er/sie/es lobt"],
  ],
  2: [
    ["quid?", "", "was?"],
    ["docet", "docui, doctum", "er/sie/es lehrt, unterrichtet"],
    ["ubi?", "", "wo?"],
    ["iam", "", "schon"],
    ["exspectat", "exspectavi, -atum", "er/sie/es erwartet"],
    ["intrat", "intravi, intratum", "er/sie/es tritt ein, betritt"],
    ["salve!/salvete!", "", "sei/seid gegrüßt!"],
    ["magister m.", "2.F. magistri", "Lehrer"],
    ["amat", "amavi, amatum", "er/sie/es liebt"],
    ["non solum – sed etiam", "", "nicht nur – sondern auch"],
    ["etiam", "", "auch, sogar"],
    ["lingua f.", "2.F. linguae", "1) Zunge; 2) Sprache"],
    ["Latinus/a/um", "", "lateinisch", "Adjektiv!"],
    ["Graecus/a/um", "", "griechisch", "Adjektiv!"],
    ["liber m.", "2.F. libri", "Buch"],
    ["quam", "", "wie"],
    ["pulcher/chra/chrum", "", "schön, hübsch"],
    ["verbum n.", "2.F. verbi", "Wort"],
    ["secum", "", "mit sich, bei sich"],
    ["cogitat", "cogitavi, cogitatum", "er/sie/es denkt"],
    ["puer m.", "2.F. pueri", "Bub"],
    ["puella f.", "2.F. puellae", "Mädchen"],
    ["quod", "", "weil"],
    ["quis?", "", "wer?"],
    ["habet", "habui, habitum", "er/sie/es hat"],
    ["spectat", "spectavi, -atum", "er/sie/es schaut an, er/sie/es betrachtet"],
    ["oculus m.", "2.F. oculi", "Auge"],
    ["tuus/a/um", "", "dein"],
    ["monet", "monui, monitum", "er/sie/es (er)mahnt"],
    ["iratus/a/um", "", "zornig, erzürnt"],
  ],
  3: [
    ["Roma f.", "2.F. Romae", "Rom"],
    ["per (Präp. + Akk.)", "", "durch"],
    ["via f.", "2.F. viae", "Weg, Straße"],
    ["ambulo, -as", "ambulavi, ambulatum", "gehen, spazieren"],
    ["multi/ae/a (Plural)", "", "viele"],
    ["multum (n. Sg.)", "", "viel"],
    ["aedificium n.", "2.F. aedificii", "Gebäude"],
    ["video, -es", "vidi, visum", "sehen"],
    ["-que", "", "und"],
    ["clarus/a/um", "", "1) berühmt; 2) hell"],
    ["monstro, -as", "monstravi, monstratum", "zeigen"],
    ["spectaculum n.", "2.F. spectaculi", "Schauspiel"],
    ["ibi", "", "dort"],
    ["statua f.", "2.F. statuae", "Statue"],
    ["vir m.", "2.F. viri", "Mann"],
    ["-ne", "", "Fragepartikel (unübersetzt)"],
    ["certe (Adv.)", "", "sicherlich"],
    ["forum n.", "2.F. fori", "Forum; Marktplatz"],
    ["Romanus/a/um", "", "römisch"],
    ["templum n.", "2.F. templi", "Tempel"],
    ["tam", "", "so"],
    ["deus m.", "2.F. dei", "Gott"],
    ["dea f.", "2.F. deae", "Göttin"],
    ["ante (Präp. + Akk.)", "", "vor"],
    ["post (Präp. + Akk.)", "", "nach; hinter"],
    ["solum (Adv.)", "", "nur"],
    ["ad (Präp. + Akk.)", "", "zu, an, bei"],
  ],
  6: [
    ["filia", "filiae f.", "Tochter"],
    ["tamen", "", "dennoch, trotzdem"],
    ["duo/duae/duo", "", "zwei"],
    ["filius", "filii m.", "Sohn"],
    ["parvus/a/um", "", "klein"],
    ["paulo post", "", "wenig später"],
    ["post (nach Abl.)", "", "später"],
    ["appropinquare", "appropinquo 1, -avi, -atum", "sich nähern"],
    ["liberi (Pl.)", "liberorum m.", "die Kinder"],
    ["autem", "", "aber", "immer nachgestellt"],
    ["deinde", "", "dann"],
    ["portare", "porto 1, portavi, -atum", "tragen, bringen"],
    ["annus", "anni m.", "Jahr"],
    ["oppidum", "oppidi n.", "Stadt"],
    ["aedificare", "aedifico 1, -avi, -atum", "erbauen"],
    ["regnare", "regno 1, regnavi, -atum", "herrschen, regieren"],
    ["posse", "possum, potui, –", "können"],
    ["sex", "", "sechs"],
    ["duodecim", "", "zwölf"],
    ["dis = deis", "", "den Göttern", "3./6.F. Pl. m."],
    ["di = dei (= dii)", "", "die Götter", "1.F. Pl. m."],
    ["gratus/a/um", "", "1) dankbar; 2) lieb, angenehm"],
    ["esse", "sum, fui, –", "(zu) sein"],
    ["auxilium", "auxilii n.", "Hilfe"],
    ["nonnulli/ae/a (Pl.)", "", "einige"],
    ["magnificus/a/um", "", "großartig, prächtig"],
    ["trans (+ Akk.)", "", "über; jenseits von"],
  ],
  4: [
    ["de (Präp. + Abl.)", "", "1) von (... herab); 2) über"],
    ["cum (Präp. + Abl.)", "", "mit"],
    ["sine (Präp. + Abl.)", "", "ohne"],
    ["femina", "feminae f.", "Frau"],
    ["gaudium", "gaudii n.", "Freude"],
    ["narro, -as", "narravi, narratum", "erzählen"],
    ["Romani (Pl.)", "Romanorum m.", "die Römer"],
    ["copia", "copiae f.", "Menge, Vorrat"],
    ["e / ex (Präp. + Abl.)", "", "aus, von"],
    ["terra", "terrae f.", "Land; Erde"],
    ["alienus/a/um", "", "fremd"],
    ["pugno, -as", "pugnavi, -atum", "kämpfen"],
    ["neco, -as", "necavi, -atum", "töten"],
    ["placeo, -es", "placui, -itum", "gefallen"],
    ["novus/a/um", "", "neu"],
    ["alius/a/ud", "", "ein anderer"],
    ["alius – alius", "", "der eine – der andere"],
    ["gladius", "gladii m.", "Schwert"],
    ["postremo (Adv.)", "", "schließlich, endlich"],
    ["supero, -as", "superavi, superatum", "1) besiegen; 2) übertreffen"],
    ["si", "", "wenn, falls"],
    ["bene (Adv.)", "", "gut"],
    ["vita", "vitae f.", "Leben"],
    ["dono, -as", "donavi, donatum", "schenken"],
    ["pro (Präp. + Abl.)", "", "für"],
    ["suus/a/um", "", "sein, ihr"],
    ["a / ab (Präp. + Abl.)", "", "von"],
    ["prae (Präp. + Abl.)", "", "vor"],
    ["neque (= nec)", "", "und nicht"],
  ],
  7: [
    ["venire", "venio 4, veni, ventum", "kommen"],
    ["habitare", "habito 1, -avi, -atum", "wohnen; bewohnen"],
    ["ut", "", "1) wie; 2) als"],
    ["apud (+ Akk.)", "", "bei"],
    ["legere", "lego 3, legi, lectum", "lesen"],
    ["consilium", "consilii n.", "Plan, Beschluss; Rat"],
    ["capere", "capio M, cepi, captum", "1) fassen, ergreifen; 2) fangen; 3) nehmen"],
    ["nuntius", "nuntii m.", "Bote; Nachricht"],
    ["populus", "populi m.", "Volk"],
    ["mittere", "mitto 3, misi, missum", "schicken"],
    ["dicere", "dico 3, dixi, dictum", "1) sagen; 2) nennen"],
    ["parare", "paro 1, paravi, -atum", "1) vorbereiten, bereiten; 2) erwerben"],
    ["audire", "audio 4, audivi, -itum", "hören"],
    ["nam", "", "denn, nämlich"],
    ["dum (+ Präsens)", "", "während"],
    ["subito (Adv.)", "", "plötzlich"],
    ["rapere", "rapio M, rapui, raptum", "rauben"],
    ["domum", "", "nach Hause"],
    ["arma (Pl.)", "armorum n.", "Waffen"],
    ["adiuvare", "adiuvo 1, -iuvi, -iutum", "unterstützen, helfen"],
    ["relinquere", "relinquo 3, reliqui, relictum", "1) verlassen; 2) zurücklassen"],
    ["domi", "", "zu Hause"],
    ["iniuria", "iniuriae f.", "Unrecht"],
    ["tolerare", "tolero 1, -avi, -atum", "ertragen"],
    ["bellum", "belli n.", "Krieg"],
    ["bellum gerere", "gerere 3, gessi, gestum", "Krieg führen"],
    ["inter (+ Akk.)", "", "zwischen"],
    ["contendere", "contendo 3, -tendi, -tentum", "1) eilen; 2) kämpfen"],
    ["necesse est", "", "es ist notwendig"],
  ],
  8: [
    ["tres (m./f.)", "tria (n.)", "drei"],
    ["hora", "horae f.", "Stunde"],
    ["facere", "facio M, feci, factum", "tun, machen"],
    ["neque – neque", "", "weder – noch", "= nec – nec"],
    ["dormire", "dormio 4, -ivi, -itum", "schlafen"],
    ["solus/a/um", "2.F. solius, 3.F. soli", "allein"],
    ["duo/duae/duo", "", "zwei"],
    ["unus/a/um", "2.F. unius, 3.F. uni", "1) ein; 2) einzig"],
    ["primus/a/um", "", "der erste"],
    ["castra (Pl.)", "castrorum n.", "das Lager (Sg.)"],
    ["resistere", "resisto 3, restiti, –", "sich widersetzen, Widerstand leisten"],
    ["committere", "committo 3, commisi, commissum", "begehen (ein Verbrechen); beginnen (einen Krieg)"],
    ["nisi", "", "wenn nicht, falls nicht"],
    ["parere", "pareo 2, parui, –", "gehorchen"],
    ["servus", "servi m.", "Sklave"],
    ["non iam", "", "nicht mehr"],
    ["culpa", "culpae f.", "Schuld"],
    ["nullus/a/um", "2.F. nullius, 3.F. nulli", "kein"],
    ["exemplum", "exempli n.", "Beispiel"],
    ["maxime (Adv.)", "", "sehr; am meisten"],
    ["familia", "familiae f.", "Familie"],
    ["expellere", "expello 3, expuli, expulsum", "1) vertreiben; 2) verjagen"],
  ],
  9: [
    ["quem?", "", "wen?"],
    ["timere", "timeo 2, timui, –", "fürchten; sich fürchten"],
    ["Galli", "Gallorum m.", "die Gallier (= Kelten)"],
    ["flumen", "fluminis n.", "Fluss"],
    ["miles", "militis m.", "Soldat"],
    ["fugere (+ Akk.)", "fugio M, fugi, –", "flüchten (vor), fliehen"],
    ["occupare", "occupo 1, -avi, -atum", "besetzen"],
    ["delere", "deleo 2, delevi, deletum", "zerstören"],
    ["oppugnare", "oppugno 1, -avi, -atum", "bestürmen, belagern"],
    ["expugnare", "expugno 1, -avi, -atum", "erobern"],
    ["nox", "noctis f.", "Nacht", "2.F. Pl. -ium"],
    ["constituere", "constituo 3, constitui, constitutum", "beschließen, festsetzen"],
    ["clam (Adv.)", "", "heimlich"],
    ["ascendere", "ascendo 3, ascendi, ascensum", "hinaufsteigen, besteigen"],
    ["homo", "hominis m.", "Mensch"],
    ["canis", "canis m.", "Hund"],
    ["Iuno", "Iunonis f.", "Juno (griech. Hera)"],
    ["sacer/cra/crum", "", "1) heilig; 2) geweiht"],
    ["quamquam", "", "obwohl"],
    ["carere (+ Abl.)", "careo 2, carui, –", "frei sein (von ...), nicht haben"],
    ["vox", "vocis f.", "Stimme"],
    ["clamor", "clamoris m.", "Geschrei, Lärm"],
    ["statim (Adv.)", "", "sofort, sogleich"],
    ["ceteri/ae/a (Pl.)", "", "die übrigen"],
    ["servare", "servo 1, -avi, -atum", "1) retten; 2) bewahren"],
    ["gloria", "gloriae f.", "Ruhm, Ehre"],
    ["nomen", "nominis n.", "Name"],
    ["accipere", "accipio M, accepi, acceptum", "1) erhalten, 2) aufnehmen, 3) annehmen"],
  ],
  5: [
    ["mihi / tibi / sibi (Dativ)", "", "mir / dir / sich"],
    ["me / te / se (Akkusativ)", "", "mich / dich / sich"],
    ["delectare", "delecto 1, -avi, -atum", "(jemanden) erfreuen"],
    ["nonne?", "", "nicht?"],
    ["ego / tu", "", "ich / du"],
    ["Graeci (Pl.)", "Graecorum m.", "die Griechen"],
    ["ita", "", "so"],
    ["inquit", "", "er/sie sagt(e)"],
    ["num?", "", "etwa?"],
    ["vester/tra/trum", "", "euer, eure"],
    ["quoque", "", "auch", "nachgestellt"],
    ["nobis / vobis (Dativ)", "", "uns / euch"],
    ["noster/tra/trum", "", "unser, unsere"],
    ["in (+ Abl.)", "", "in, auf", "Frage WO?"],
    ["animus", "animi m.", "1) Sinn, Geist; 2) Mut"],
    ["in animo habere", "", "vorhaben"],
    ["nos / vos (Nom. + Akk.)", "", "wir; uns / ihr; euch"],
    ["quis nostrum", "", "wer von uns"],
    ["quis vestrum", "", "wer von euch"],
    ["nobiscum / vobiscum", "", "mit uns / mit euch"],
    ["in (+ Akk.)", "", "in, nach; gegen", "Frage WOHIN?"],
    ["manere", "maneo 2, mansi, mansum", "bleiben"],
    ["properare", "propero 1, -avi, -atum", "eilen"],
    ["aqua", "aquae f.", "Wasser"],
    ["iterum (Adv.)", "", "wieder(um)"],
    ["minime (Adv.)", "", "keineswegs; nein"],
    ["licet (nur 3.P. Sg.)", "licuit", "es ist erlaubt, es ist möglich"],
    ["otium", "otii n.", "Freizeit, Erholung, Muße"],
    ["sub (+ Akk.)", "", "unter (...hin)", "Frage WOHIN?"],
    ["sub (+ Abl.)", "", "unter", "Frage WO?"],
    ["terrere", "terreo 2, terrui, territum", "(jemanden) erschrecken"],
  ],
  10: [
    ["imperator", "imperatoris m.", "1) Feldherr; 2) Kaiser"],
    ["virtus", "virtutis f.", "1) Tapferkeit; 2) Tugend"],
    ["copiae (Pl.)", "copiarum f.", "Truppen"],
    ["ducere", "duco 3, duxi, ductum", "führen"],
    ["navis", "navis f.", "Schiff"],
    ["mare", "maris n.", "Meer"],
    ["audere", "audeo 2, ausus sum", "wagen"],
    ["amittere", "amitto 3, amisi, amissum", "verlieren"],
    ["pugna", "pugnae f.", "Kampf"],
    ["vincere", "vinco 3, vici, victum", "siegen, besiegen"],
    ["pars", "partis f.", "Teil"],
    ["timor", "timoris m.", "Furcht, Angst"],
    ["ne ... quidem", "", "nicht einmal ..."],
    ["prohibere", "prohibeo 2, -ui, -itum", "1) ab-, fernhalten; 2) hindern, verhindern"],
    ["occidere", "occido 3, occidi, occisum", "töten"],
    ["porta", "portae f.", "Tor, Tür"],
    ["urbs", "urbis f.", "Stadt"],
    ["summus/a/um", "", "der höchste; sehr hoch"],
    ["honor", "honoris m.", "Ehre, Ansehen"],
    ["facere", "", "zu etwas machen", "mit doppeltem Akk."],
    ["patria", "patriae f.", "Heimat"],
    ["pax", "pacis f.", "Friede"],
    ["hostis", "hostis m.", "Feind"],
    ["liberare (+ Abl.)", "libero 1, -avi, -atum", "befreien (von)"],
  ],
  11: [
    ["Iuppiter", "Iovis m.", "Jupiter"],
    ["scire", "scio 4, scivi, scitum", "wissen"],
    ["is, ea, id", "", "1) dieser/e/es; 2) er, sie, es"],
    ["vocare", "voco 1, -avi, -atum", "1) rufen; 2) nennen"],
    ["imperare", "impero 1, -avi, -atum", "befehlen"],
    ["mons", "montis m.", "Berg"],
    ["rex", "regis m.", "König"],
    ["litus", "litoris n.", "Küste, Strand"],
    ["eius", "", "dessen/deren", "2.F. Sg."],
    ["eorum/earum", "", "deren", "2.F. Pl."],
    ["iussum", "iussi n.", "Befehl"],
    ["conficere", "conficio M, confeci, confectum", "1) ausführen, anfertigen; 2) beenden"],
    ["solere", "soleo 2, solitus sum", "gewohnt sein, pflegen"],
    ["idem, eadem, idem", "", "der-, die-, dasselbe"],
    ["locus", "loci m.", "Ort, Stelle, Platz"],
    ["virgo", "virginis f.", "Mädchen, Jungfrau"],
    ["ludere", "ludo 3, lusi, lusum", "spielen"],
    ["taurus", "tauri m.", "Stier"],
    ["multitudo", "multitudinis f.", "Menge"],
    ["conspicere", "conspicio M, conspexi, conspectum", "erblicken"],
    ["pulchritudo", "pulchritudinis f.", "Schönheit"],
    ["primo (Adv.)", "", "zuerst"],
    ["tangere", "tango 3, tetigi, tactum", "berühren"],
    ["corpus", "corporis n.", "Körper"],
    ["mox (Adv.)", "", "bald"],
    ["insula", "insulae f.", "Insel"],
  ],
  12: [
    ["pater", "patris m.", "Vater"],
    ["quaerere", "quaero 3, quaesivi, quaesitum", "1) suchen (+ Akk.); 2) fragen (+ ab/ex)"],
    ["parentes (Pl.)", "parentum m.", "Eltern"],
    ["qui, quae, quod", "", "1) welcher/e/es; 2) der/die/das"],
    ["nihil", "", "nichts"],
    ["nihil nisi", "", "nichts außer; nur"],
    ["debere (+ Inf.)", "debeo 2, -ui, -itum", "müssen"],
    ["caput", "capitis n.", "Kopf, Haupt"],
    ["periculum", "periculi n.", "Gefahr"],
    ["interficere", "interficio M, interfeci, interfectum", "töten"],
    ["miser/era/erum", "", "1) arm, elend; 2) unglücklich"],
    ["navigare", "navigo 1, -avi, -atum", "segeln, mit dem Schiff fahren"],
    ["adulescens", "adulescentis m.", "junger Mann"],
    ["iuvare", "iuvo 1, iuvi, iutum", "unterstützen, helfen"],
    ["nemo", "", "niemand"],
    ["invenire", "invenio 4, inveni, inventum", "1) finden; 2) erfinden"],
    ["cura", "curae f.", "Sorge"],
    ["quomodo", "", "wie"],
    ["modus", "modi m.", "Art, Weise"],
    ["dare", "do 1, dedi, datum", "geben"],
    ["medius/a/um", "", "der mittlere; in der Mitte"],
    ["medio in labyrintho", "", "mitten im Labyrinth"],
    ["paratus/a/um", "", "bereit"],
    ["atque (= ac)", "", "und"],
  ],
  13: [
    ["amor", "amoris m.", "Liebe"],
    ["cupere", "cupio M, cupivi, -itum", "wünschen, begehren"],
    ["petere", "peto 3, petivi, petitum", "anstreben"],
    ["petere a/ab", "", "bitten, erbitten", "+ Abl."],
    ["manus", "manus f.", "Hand"],
    ["artificium", "artificii n.", "Kunstwerk"],
    ["res", "rei f.", "Sache"],
    ["ars", "artis f.", "1) Kunst; 2) Technik"],
    ["casus", "casus m.", "1) Fall; 2) Zufall; 3) Unglücksfall"],
    ["coniungere", "coniungo 3, coniunxi, coniunctum", "1) verbinden; 2) vereinigen"],
    ["dies", "diei m.", "Tag"],
    ["opus", "operis n.", "Werk"],
    ["meridies", "meridiei m.", "Mittag"],
    ["sol", "solis m.", "Sonne"],
    ["caelum", "caeli n.", "Himmel"],
    ["metus", "metus m.", "Furcht, Angst"],
    ["denique (Adv.)", "", "schließlich, endlich"],
    ["neglegere", "neglego 3, neglexi, neglectum", "missachten, ignorieren"],
    ["solvere", "solvo 3, solvi, solutum", "auflösen, lösen"],
    ["cadere", "cado 3, cecidi, –", "fallen"],
    ["mortuus/a/um", "", "tot, gestorben"],
  ],
  14: [
    ["fuit", "", "er/sie/es war", "Perfekt von est"],
    ["hic, haec, hoc", "", "dieser/e/es"],
    ["cena", "cenae f.", "Mahlzeit, Mahl"],
    ["invitare", "invito 1, -avi, invitatum", "einladen"],
    ["quidam, quaedam, quoddam", "2.F. cuiusdam, 3.F. cuidam", "Sg.: ein (gewisser); Pl.: einige"],
    ["facinus", "facinoris n.", "1) Tat; 2) Untat"],
    ["prudentia", "prudentiae f.", "Klugheit"],
    ["intellegere", "intellego 3, intellexi, intellectum", "erkennen, einsehen"],
    ["reddere", "reddo 3, reddidi, redditum", "zurückgeben"],
    ["poena", "poenae f.", "Strafe"],
    ["poenas solvere", "", "eine Strafe verbüßen"],
    ["stare", "sto 1, steti, statum", "stehen"],
    ["arbor", "arboris f.", "Baum"],
    ["sitis", "sitis f.", "Durst", "i-Stamm"],
    ["fames", "famis f.", "Hunger"],
    ["cum (Konjunktion)", "", "1) wenn, sooft; 2) als"],
    ["bibere", "bibo 3, bibi, –", "trinken"],
    ["improbus/a/um", "", "schlecht, böse"],
    ["scelus", "sceleris n.", "Verbrechen"],
    ["mors", "mortis f.", "Tod"],
    ["contra (+ Akk.)", "", "gegen"],
    ["natura", "naturae f.", "Natur"],
    ["genus", "generis n.", "1) Art; 2) Geschlecht"],
    ["punire", "punio 4, punivi, -itum", "bestrafen"],
    ["saxum", "saxi n.", "Fels"],
    ["vis (Sg.)", "vim, vi f.", "1) Kraft; 2) Gewalt", "vim = 4. Fall, vi = 6. Fall"],
    ["vires (Pl.)", "virium f.", "die Kräfte"],
    ["paene (Adv.)", "", "fast, beinahe"],
  ],
  15: [
    ["ille, illa, illud", "", "jener/e/es"],
    ["et ... et", "", "sowohl ... als auch"],
    ["animal", "animalis n.", "1) Tier; 2) Lebewesen", "i-Stamm"],
    ["carmen", "carminis n.", "Lied"],
    ["canere", "cano 3, cecini, –", "singen, besingen"],
    ["olim (Adv.)", "", "einst"],
    ["matrimonium", "matrimonii n.", "Ehe"],
    ["in matrimonium ducere", "", "heiraten (vom Mann aus)"],
    ["dolor", "doloris m.", "Schmerz"],
    ["flere", "fleo 2, flevi, fletum", "weinen"],
    ["dolere", "doleo 2, dolui, –", "trauern, Schmerz empfinden"],
    ["ipse, ipsa, ipsum", "", "selbst"],
    ["regina", "reginae f.", "Königin"],
    ["movere", "moveo 2, movi, motum", "bewegen; beeindrucken"],
    ["postquam", "", "nachdem", "+ Perfekt"],
    ["cuncti/ae/a (Pl.!)", "", "alle; alles (n.)"],
    ["frustra (Adv.)", "", "vergeblich"],
    ["desinere", "desino 3, desii, –", "aufhören, ablassen"],
    ["considere", "consido 3, consedi, –", "sich niedersetzen"],
    ["ignotus/a/um", "", "unbekannt"],
    ["eram, eras ... (etc.)", "", "ich war, du warst ... (etc.)"],
    ["condicio", "condicionis f.", "Bedingung"],
    ["uxor", "uxoris f.", "Gattin, Ehefrau"],
    ["iter", "itineris n.", "1) Weg; 2) Reise"],
    ["iter facere", "", "reisen, marschieren"],
    ["vertere", "verto 3, verti, versum", "wenden, drehen"],
    ["domus", "domus f.", "Haus"],
    ["longus/a/um", "", "lang"],
    ["lux", "lucis f.", "Licht"],
  ],
  16: [
    ["natio", "nationis f.", "Volk"],
    ["nobilis/e", "", "1) vornehm; 2) adelig"],
    ["natus/a/um", "", "1) geboren; 2) abstammend"],
    ["fortis/e", "", "tapfer"],
    ["gladiator", "gladiatoris m.", "Gladiator"],
    ["crudelis/e", "", "grausam"],
    ["varius/a/um", "", "verschieden"],
    ["discere", "disco 3, didici, –", "lernen"],
    ["difficilis/e", "", "schwierig"],
    ["exercitus", "exercitus m.", "Heer"],
    ["brevis/e", "", "kurz"],
    ["tempus", "temporis n.", "Zeit"],
    ["agere", "ago 3, egi, actum", "1) tun; 2) verbringen"],
    ["vitam agere", "", "das Leben verbringen"],
    ["exercere", "exerceo 2, -ui, -itum", "trainieren, üben"],
    ["celer/eris/ere", "", "schnell"],
    ["ager", "agri m.", "Feld; Pl.: Gebiet(e)"],
    ["latus/a/um", "", "weit, breit"],
    ["recipere", "recipio M, recepi, receptum", "aufnehmen"],
    ["se recipere", "", "sich zurückziehen"],
    ["continere", "contineo 2, continui, –", "1) zusammenhalten; 2) enthalten"],
    ["cupiditas", "cupiditatis f.", "Begierde, Gier"],
    ["adductus/a/um", "", "veranlasst"],
    ["senatus", "senatus m.", "Senat"],
    ["cognoscere", "cognosco 3, cognovi, cognitum", "1) erkennen; 2) erfahren; 3) kennenlernen"],
    ["atrox (m./f./n.)", "atrocis", "wild, grässlich", "2. Fall"],
    ["crux", "crucis f.", "Kreuz"],
  ],
  17: [
    ["littera", "litterae f.", "Buchstabe"],
    ["litterae (Pl.!)", "litterarum f.", "1) Wissenschaft; 2) Brief"],
    ["iuvenis", "iuvenis m.", "junger Mann (30–45 Jahre)"],
    ["orator", "oratoris m.", "Redner"],
    ["res publica", "rei publicae f.", "Staat"],
    ["iustitia", "iustitiae f.", "Gerechtigkeit"],
    ["incola", "incolae m.", "Bewohner, Einwohner"],
    ["provincia", "provinciae f.", "Provinz"],
    ["divitiae (Pl.!)", "divitiarum f.", "Reichtum"],
    ["antiquus/a/um", "", "alt"],
    ["ferre", "fero, fers, tuli, latum", "tragen, bringen; ertragen"],
    ["nobilitas", "nobilitatis f.", "Adel"],
    ["ius", "iuris n.", "Recht"],
    ["oratio", "orationis f.", "Rede"],
    ["iudicium", "iudicii n.", "Urteil"],
    ["sponte sua", "", "freiwillig"],
    ["exilium", "exilii n.", "Exil, Verbannung"],
    ["ire", "eo, is, ii, itum", "gehen"],
    ["Romae", "", "in Rom", "Lokativ"],
    ["studere (+ Dat.)", "studeo 2, studui, –", "sich bemühen (um), streben (nach)"],
    ["cogere", "cogo 3, coegi, coactum", "1) sammeln; 2) zwingen"],
    ["consul", "consulis m.", "Konsul"],
    ["convocare", "convoco 1, -avi, -atum", "zusammenrufen"],
    ["senator", "senatoris m.", "Senator"],
    ["fere", "", "1) ungefähr; 2) fast"],
    ["exire", "exeo, exis, exii, exitum", "hinausgehen"],
    ["iubere (+ Akk.)", "iubeo 2, iussi, iussum", "befehlen; lassen (+ Inf.)"],
    ["socius", "socii m.", "Gefährte"],
    ["comprehendere", "comprehendo 3, comprehendi, -prehensum", "1) ergreifen; 2) erfassen (auch geistig)"],
    ["afficere", "afficio M, affeci, affectum", "erfüllen, versehen (mit)"],
    ["priusquam", "", "bevor"],
    ["adire", "adeo, adis, adii, aditum", "1) hingehen; 2) sich wenden (an); 3) angreifen"],
  ],
  18: [
    ["C. Iulius Caesar", "Iulii Caesaris", "Gaius Julius Cäsar"],
    ["prudens (m./f./n.)", "prudentis", "klug", "2. Fall"],
    ["quam", "", "als", "nach Komparativ"],
    ["civitas", "civitatis f.", "1) Stamm; 2) Gemeinde; 3) Staat"],
    ["Gallia", "Galliae f.", "Gallien"],
    ["tradere", "trado 3, tradidi, traditum", "1) ausliefern; 2) überliefern"],
    ["se tradere", "", "sich ergeben"],
    ["amicitia", "amicitiae f.", "Freundschaft"],
    ["legio", "legionis f.", "Legion"],
    ["pauci/ae/a", "", "wenige"],
    ["totus/a/um", "2.F. totius, 3.F. toti", "ganz"],
    ["at", "", "aber"],
    ["auctoritas", "auctoritatis f.", "Ansehen, Einfluss"],
    ["omnis/e (Sg.)", "", "1) jeder; 2) ganz"],
    ["omnes (Pl. m./f.)", "2.F. omnium", "alle (Pl. m./f.)"],
    ["omnia (Pl. neutrum)", "", "alles (Sg. neutrum!)"],
    ["proelium", "proelii n.", "Schlacht"],
    ["qui, quae, quod", "", "dieser, diese, dieses", "am Satzanfang"],
    ["circumvenire", "circumvenio 4, circumveni, -ventum", "umzingeln"],
    ["advenire", "advenio 4, -veni, -ventum", "hinkommen, ankommen"],
    ["frumentum", "frumenti n.", "Getreide"],
    ["concilium", "concilii n.", "Versammlung"],
    ["honestus/a/um", "", "ehrenhaft, ehrenvoll"],
    ["servitus", "servitutis f.", "Sklaverei"],
    ["aetas", "aetatis f.", "1) Alter; 2) Zeitalter, Zeit"],
    ["aut", "", "oder"],
    ["ubi (+ Perfekt)", "", "sobald"],
    ["prior (m./f.), prius (n.)", "", "der/die/das frühere"],
    ["acer/acris/acre", "", "1) heftig; 2) spitz, scharf"],
    ["incipere", "incipio M, coepi, coeptum", "beginnen, anfangen"],
  ],
  19: [
    ["maximus/a/um", "", "der größte, sehr groß"],
    ["potestas", "potestatis f.", "Macht"],
    ["dictator", "dictatoris m.", "Diktator"],
    ["perpetuus/a/um", "", "ununterbrochen, ewig"],
    ["civis", "civis m.", "Bürger"],
    ["persuadere", "persuadeo 2, persuasi, persuasum", "1) überreden; 2) überzeugen"],
    ["persuadeo tibi", "", "ich überrede dich", "Dativ!"],
    ["mos", "moris m.", "Sitte, Brauch"],
    ["lex", "legis f.", "Gesetz"],
    ["libertas", "libertatis f.", "Freiheit"],
    ["melior (m./f.)", "melius (n.)", "besser"],
    ["caedes", "caedis f.", "Ermordung, Mord"],
    ["vivere", "vivo 3, vixi, –", "leben"],
    ["facilis/e", "", "leicht"],
    ["plurimi/ae/a", "", "die meisten"],
    ["statuere", "statuo 3, statui, statutum", "1) beschließen; 2) aufstellen"],
    ["futurus/a/um", "", "zukünftig"],
    ["adesse", "adsum, ades, adfui, –", "da sein, anwesend sein"],
    ["quidem", "", "zwar, freilich"],
    ["iste, ista, istud", "", "dieser/e/es (da)"],
    ["defendere", "defendo 3, defendi, defensum", "verteidigen"],
    ["vulnus", "vulneris n.", "Wunde"],
    ["ultimus/a/um", "", "der/die/das letzte"],
  ],
  20: [
    ["convenire", "convenio 4, conveni, conventum", "zusammenkommen"],
    ["mulier", "mulieris f.", "Frau"],
    ["finis (Sg.)", "finis m.", "1) Grenze; 2) Ende"],
    ["fines (Pl.)", "finium m.", "Gebiet(e)"],
    ["regnum", "regni n.", "1) Königreich, Reich; 2) Herrschaft"],
    ["augere", "augeo 2, auxi, auctum", "vergrößern, steigern, vermehren"],
    ["donum", "doni n.", "Geschenk"],
    ["mihi gaudio est", "", "es bereitet mir Freude"],
    ["ingens (m./f./n.)", "ingentis", "riesig, gewaltig", "2. Fall"],
    ["antea (Adv.)", "", "vorher, früher"],
    ["clades", "cladis f.", "Niederlage"],
    ["classis", "classis f.", "Flotte"],
    ["animadvertere", "animadverto 3, animadverti, -versum", "bemerken, wahrnehmen"],
    ["cedere", "cedo 3, cessi, cessum", "weggehen, weichen"],
    ["claudere", "claudo 3, clausi, clausum", "einschließen; schließen"],
    ["custos", "custodis m.", "Wächter"],
    ["ponere", "pono 3, posui, positum", "stellen, legen"],
    ["enim", "", "denn, nämlich", "nachgestellt!"],
    ["auferre", "aufero, aufers, abstuli, ablatum", "wegtragen, wegnehmen"],
    ["serva", "servae f.", "Sklavin"],
  ],
  21: [
    ["praeter (+ Akk.)", "", "außer"],
    ["discordia", "discordiae f.", "Zwietracht, Streit"],
    ["controversia", "controversiae f.", "Auseinandersetzung"],
    ["iacere", "iacio M, ieci, iactum", "werfen, schleudern"],
    ["Venus", "Veneris f.", "Venus"],
    ["certare", "certo 1, -avi, -atum", "1) streiten; 2) wetteifern"],
    ["iudicare", "iudico 1, -avi, -atum", "1) urteilen, beurteilen; 2) richten"],
    ["deligere", "deligo 3, -legi, -lectum", "auswählen"],
    ["praemium", "praemii n.", "Belohnung, Preis"],
    ["praeterea (Adv.)", "", "außerdem"],
    ["dives (m./f./n.)", "divitis", "reich", "2. Fall"],
    ["fortitudo", "fortitudinis f.", "Tapferkeit"],
    ["quia", "", "weil"],
    ["Graecia", "Graeciae f.", "Griechenland"],
    ["decernere", "decerno 3, decrevi, decretum", "beschließen"],
    ["eo (Adv.)", "", "dorthin"],
    ["fides", "fidei f.", "Treue, Vertrauen (hier: Schutz)"],
    ["mandare", "mando 1, -avi, -atum", "anvertrauen"],
    ["occasio", "occasionis f.", "Gelegenheit"],
    ["iungere", "iungo 3, iunxi, iunctum", "verbinden"],
    ["maritus", "mariti m.", "Gatte, Ehemann"],
    ["aut ... aut", "", "entweder ... oder"],
    ["eiusmodi", "", "derartig", "= huiusmodi"],
    ["Troia", "Troiae f.", "Troja"],
  ],
  22: [
    ["ira", "irae f.", "Zorn"],
    ["moenia (Pl.)", "moenium n.", "(Stadt-)Mauern", "3. Dekl."],
    ["altus/a/um", "", "1) hoch; 2) tief"],
    ["ut (+ Konj.)", "", "dass; damit; sodass"],
    ["Troiani (Pl.)", "Troianorum m.", "die Trojaner"],
    ["tenere", "teneo 2, tenui, –", "halten"],
    ["abstinere", "abstineo 2, abstinui, –", "(sich) fernhalten (von)"],
    ["imperium", "imperii n.", "1) Befehl; 2) Herrschaft; 3) Reich"],
    ["obtinere", "obtineo 2, obtinui, –", "innehaben, besitzen"],
    ["incendere", "incendo 3, incendi, incensum", "anzünden"],
    ["ne (+ Konj.)", "", "dass nicht; damit nicht"],
    ["putare", "puto 1, putavi, -atum", "1) glauben; 2) halten für"],
    ["interesse (+ Dat.)", "intersum, interfui, –", "beiwohnen, teilnehmen (an)"],
    ["complures (m./f.)", "complura (n.)", "mehrere"],
    ["caedere", "caedo 3, cecidi, caesum", "(fällen =) töten"],
    ["deponere", "depono 3, deposui, depositum", "ablegen, weglegen"],
    ["equus", "equi m.", "Pferd"],
    ["trahere", "traho 3, traxi, tractum", "ziehen"],
    ["magis (Adv.)", "", "mehr"],
    ["preces (Pl.)", "precum f.", "die Bitten", "3. Dekl."],
    ["aurum", "auri n.", "Gold"],
    ["frater", "fratris m.", "Bruder"],
    ["Apollo", "Apollinis m.", "Apoll"],
  ],
  23: [
    ["Troianus/a/um", "", "trojanisch"],
    ["Ulixes", "Ulixis m.", "Odysseus"],
    ["etsi", "", "wenn auch, obwohl"],
    ["firmus/a/um", "", "stark"],
    ["numquam (Adv.)", "", "niemals"],
    ["includere", "includo 3, inclusi, inclusum", "einschließen"],
    ["cum (+ Konj.)", "", "1) als; 2) weil; 3) obwohl"],
    ["apparere", "appareo 2, apparui, –", "erscheinen"],
    ["intra (+ Akk.)", "", "innerhalb"],
    ["favere (+ Dat.)", "faveo 2, favi, fautum", "begünstigen, bevorzugen"],
    ["arx", "arcis f.", "Burg"],
    ["victoria", "victoriae f.", "Sieg"],
    ["vinum", "vini n.", "Wein"],
    ["celebrare", "celebro 1, -avi, -atum", "feiern"],
    ["universi/ae/a", "", "alle (gemeinsam)"],
    ["interea (Adv.)", "", "inzwischen"],
    ["redire", "redeo, redii, reditum", "zurückkehren"],
    ["aperire", "aperio 4, aperui, apertum", "öffnen"],
    ["flamma", "flammae f.", "Flamme"],
    ["consumere", "consumo 3, consumpsi, consumptum", "1) vernichten; 2) verbrauchen"],
  ],
};

const CSS = `
*{box-sizing:border-box}
:root{--bg:#f6f1e7;--card:#fffdf8;--ink:#2b2420;--muted:#7a6e64;--accent:#9b2c2c;--accent2:#c2873a;--ok:#2f7d4f;--bad:#b3261e;--line:#e6dccb}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--ink);min-height:100vh}
.wrap{max-width:720px;margin:0 auto;padding:24px 16px 60px}
h1{font-family:Georgia,"Times New Roman",serif;color:var(--accent);margin:0 0 4px;font-size:2rem}
h2{font-family:Georgia,serif;margin:0 0 12px}
.sub{color:var(--muted);margin:0 0 24px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px;box-shadow:0 4px 18px rgba(80,50,20,.06);margin-bottom:16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px}
button{font:inherit;cursor:pointer;border:none;border-radius:12px;padding:12px 16px;background:var(--accent);color:#fff;font-weight:600;transition:transform .05s,opacity .2s}
button:active{transform:scale(.97)}
button.sec{background:#efe6d6;color:var(--ink)}
button.unit{background:#fff;border:1px solid var(--line);color:var(--ink);text-align:left;padding:12px}
button.unit:hover{border-color:var(--accent2)}
button.unit b{display:block;font-size:1.05rem}
button.unit small{color:var(--muted)}
button.big{width:100%;padding:16px;font-size:1.1rem}
.row{display:flex;gap:10px;flex-wrap:wrap}
.row>button{flex:1}
label.opt{display:flex;align-items:center;gap:8px;margin-top:14px;color:var(--muted)}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;color:var(--muted);font-size:.95rem}
.bar{height:8px;background:#eadfcd;border-radius:99px;overflow:hidden;margin-bottom:18px}
.bar>div{height:100%;background:linear-gradient(90deg,var(--accent2),var(--accent));transition:width .3s}
.word{font-family:Georgia,serif;font-size:2.1rem;text-align:center;margin:8px 0 4px;word-break:break-word}
.note{text-align:center;color:var(--muted);font-size:.95rem;min-height:1.2em;margin-bottom:12px}
.field{margin-top:14px}
.field label{display:block;font-size:.9rem;color:var(--muted);margin-bottom:6px}
input[type=text]{width:100%;font:inherit;font-size:1.1rem;padding:12px 14px;border:2px solid var(--line);border-radius:12px;background:#fff;color:var(--ink);outline:none}
input[type=text]:focus{border-color:var(--accent2)}
input.ok{border-color:var(--ok);background:#eef8f1}
input.bad{border-color:var(--bad);background:#fdeeee}
.fb{margin-top:6px;font-size:.95rem}
.fb.ok{color:var(--ok)}
.fb.bad{color:var(--bad)}
.actions{margin-top:18px;display:flex;gap:10px;flex-wrap:wrap}
.actions button{flex:1}
.score{font-size:3rem;text-align:center;font-family:Georgia,serif;margin:6px 0}
.pct{text-align:center;color:var(--muted);margin-bottom:16px}
.mist{list-style:none;padding:0;margin:0}
.mist li{border-top:1px solid var(--line);padding:10px 0}
.mist li:first-child{border-top:none}
.mist .la{font-weight:700;font-family:Georgia,serif}
.mist .you{color:var(--bad);font-size:.9rem}
.mist .sol{color:var(--ok);font-size:.9rem}
.pick{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 12px;cursor:pointer;user-select:none}
.pick:has(input:checked){border-color:var(--accent);background:#fbf1ee}
.pick input{width:18px;height:18px;accent-color:var(--accent);margin:0}
.pick b{display:block}
.pick small{color:var(--muted)}
button:disabled{cursor:not-allowed}
.hint{color:var(--muted);font-size:.85rem;margin-top:10px;text-align:center}
`;

/* ---------------- Client-Code (läuft im Browser) ---------------- */
function client(VOCAB) {
  const app = document.getElementById("app");
  const units = Object.keys(VOCAB).map(Number).sort((a, b) => a - b);
  let state = null;
  let askForms = localStorage.getItem("askForms") !== "0";

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- Normalisierung & Prüfung ----------
  function norm(s) {
    return String(s)
      .toLowerCase()
      .replace(/ß/g, "ss")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[–—]/g, "-")
      .replace(/[^a-z0-9\- ]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function lev(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }

  const PREFIX = /^(er sie es|der die das|er|sie|es|der|die|das|ein|eine)\s+/;
  function variants(str) {
    const out = new Set();
    const add = (s) => {
      const n = norm(s);
      if (!n) return;
      out.add(n);
      let p = n, q;
      while ((q = p.replace(PREFIX, "")) !== p && q) { p = q; out.add(p); }
    };
    // a) Klammerinhalt weg, b) nur Klammern weg -> "wieder(um)" = "wieder" / "wiederum"
    [str.replace(/\([^)]*\)/g, " "), str.replace(/[()]/g, "")].forEach((s) => add(s));
    return out;
  }

  function translationParts(de) {
    let s = de
      .replace(/\b(Sg|Pl)\.\s*:/g, ";")
      .replace(/\b\d\)\s*/g, ";")
      .replace(/\(hier:[^)]*\)/g, "")
      .replace(/\(\+[^)]*\)/g, "");
    const parts = s.split(/[;,]/).map((x) => x.trim()).filter(Boolean);
    const set = new Set();
    parts.forEach((p) => variants(p).forEach((v) => set.add(v)));
    variants(de).forEach((v) => set.add(v));
    return set;
  }

  function checkTranslation(input, de) {
    const answers = translationParts(de);
    const given = String(input).split(/[;,]/).map((x) => x.trim()).filter(Boolean);
    if (!given.length) return { ok: false };
    const allGiven = new Set();
    given.forEach((g) => variants(g).forEach((v) => allGiven.add(v)));
    variants(input).forEach((v) => allGiven.add(v));
    for (const g of allGiven) if (answers.has(g)) return { ok: true };
    for (const g of allGiven) for (const a of answers) {
      if (a.length >= 5 && lev(g, a) <= 1) return { ok: true, typo: true };
    }
    return { ok: false };
  }

  const SKIP = new Set(["m", "f", "n", "1", "2", "3", "4", "2f", "3f", "4f", "6f", "-", "sg", "pl"]);
  function formTokens(s) {
    return norm(String(s).replace(/\b(\d)\.\s*F\./gi, " ").replace(/\([^)]*\)/g, " ").replace(/,/g, " "))
      .split(" ").filter((t) => t && !SKIP.has(t));
  }

  function checkForms(input, form) {
    const exp = formTokens(form);
    const got = formTokens(input);
    if (!exp.length) return { ok: true };
    if (got.length !== exp.length) return { ok: false };
    for (let i = 0; i < exp.length; i++) {
      const e = exp[i], g = got[i];
      if (e.startsWith("-")) {
        const tail = e.slice(1);
        if (!(g === e || g === tail || (g.endsWith(tail) && g.length > tail.length))) return { ok: false };
      } else if (g.replace(/^-/, "") !== e) return { ok: false };
    }
    return { ok: true };
  }

  // ---------- Screens ----------
  function home() {
    state = null;
    const total = units.reduce((s, u) => s + VOCAB[u].length, 0);
    app.innerHTML = `
      <h1>Vocabularium</h1>
      <p class="sub">Latein-Vokabeltrainer · ${units.length} Units · ${total} Vokabeln</p>
      <div class="card">
        <h2>Units gemischt</h2>
        <button class="big" id="all">Units auswählen &amp; gemischt abfragen</button>
        <label class="opt"><input type="checkbox" id="forms" ${askForms ? "checked" : ""}> Formen (2. Spalte) mit abfragen</label>
      </div>
      <div class="card">
        <h2>Eine Unit üben</h2>
        <div class="grid">
          ${units.map((u) => `<button class="unit" data-u="${u}"><b>Unit ${u}</b><small>${VOCAB[u].length} Vokabeln</small></button>`).join("")}
        </div>
      </div>`;
    document.getElementById("forms").onchange = (e) => {
      askForms = e.target.checked;
      localStorage.setItem("askForms", askForms ? "1" : "0");
    };
    document.getElementById("all").onclick = selectUnits;
    app.querySelectorAll("button.unit").forEach((b) => {
      b.onclick = () => {
        const u = Number(b.dataset.u);
        start(VOCAB[u].map((v) => mk(v, u)), "Unit " + u);
      };
    });
  }

  function selectUnits() {
    state = null;
    app.innerHTML = `
      <h1>Units auswählen</h1>
      <p class="sub">Wähle die Units, die gemischt abgefragt werden sollen.</p>
      <div class="card">
        <div class="row" style="margin-bottom:14px">
          <button class="sec" id="selAll">Alle auswählen</button>
          <button class="sec" id="selNone">Keine</button>
        </div>
        <div class="grid">
          ${units.map((u) => `<label class="pick"><input type="checkbox" value="${u}" checked><span><b>Unit ${u}</b><small>${VOCAB[u].length} Vokabeln</small></span></label>`).join("")}
        </div>
      </div>
      <button class="big" id="go"></button>
      <div class="row" style="margin-top:10px"><button class="sec" id="back">Zurück</button></div>`;
    const boxes = Array.from(app.querySelectorAll(".pick input"));
    const go = document.getElementById("go");
    const update = () => {
      const sel = boxes.filter((b) => b.checked).map((b) => Number(b.value));
      const n = sel.reduce((s, u) => s + VOCAB[u].length, 0);
      go.disabled = !sel.length;
      go.style.opacity = sel.length ? 1 : 0.5;
      go.textContent = sel.length ? `Start · ${sel.length} Units · ${n} Vokabeln` : "Mindestens eine Unit auswählen";
      return sel;
    };
    boxes.forEach((b) => (b.onchange = update));
    document.getElementById("selAll").onclick = () => { boxes.forEach((b) => (b.checked = true)); update(); };
    document.getElementById("selNone").onclick = () => { boxes.forEach((b) => (b.checked = false)); update(); };
    document.getElementById("back").onclick = home;
    go.onclick = () => {
      const sel = update();
      if (!sel.length) return;
      const items = [];
      sel.forEach((u) => VOCAB[u].forEach((v) => items.push(mk(v, u))));
      const title = sel.length === units.length ? "Alle Units" : sel.length === 1 ? "Unit " + sel[0] : "Units " + sel.join(", ");
      start(items, title);
    };
    update();
  }

  function mk(v, u) {
    return { la: v[0], form: v[1] || "", de: v[2], note: v[3] || "", unit: u };
  }

  function start(items, title, isRepeat) {
    const mixed = new Set(items.map((x) => x.unit)).size > 1 || (isRepeat && state && state.mixed);
    state = { title, mixed, isRepeat: !!isRepeat, all: items, queue: shuffle(items), i: 0, right: 0, wrong: [], answered: false };
    question();
  }

  function question() {
    const q = state.queue[state.i];
    const n = state.queue.length;
    const withForms = askForms && q.form;
    state.answered = false;
    app.innerHTML = `
      <div class="top"><span>${esc(state.title)}${state.isRepeat ? " · Fehler wiederholen" : ""}</span><span>${state.i + 1} / ${n} · ✔ ${state.right}</span></div>
      <div class="bar"><div style="width:${(state.i / n) * 100}%"></div></div>
      <div class="card">
        <div class="word">${esc(q.la)}</div>
        <div class="note">${q.note ? esc(q.note) : ""}${state.mixed ? (q.note ? " · " : "") + "Unit " + q.unit : ""}</div>
        <div class="field">
          <label for="tr">Übersetzung</label>
          <input type="text" id="tr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Deutsche Bedeutung …">
          <div class="fb" id="fbTr"></div>
        </div>
        ${withForms ? `
        <div class="field">
          <label for="fo">Formen (2. Spalte)</label>
          <input type="text" id="fo" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="z. B. Stammformen / 2. Fall + Geschlecht">
          <div class="fb" id="fbFo"></div>
        </div>` : ""}
        <div class="actions" id="act">
          <button id="check">Prüfen</button>
          <button class="sec" id="skip">Weiß ich nicht</button>
        </div>
        <div class="hint">Enter = Prüfen / Weiter</div>
      </div>
      <div class="row"><button class="sec" id="quit">Beenden</button></div>`;
    const tr = document.getElementById("tr");
    const fo = document.getElementById("fo");
    tr.focus();
    document.getElementById("check").onclick = () => evaluate(false);
    document.getElementById("skip").onclick = () => evaluate(true);
    document.getElementById("quit").onclick = () => { if (confirm("Abfrage beenden?")) finish(); };
    const onKey = (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      if (state.answered) { next(); return; }
      if (e.target === tr && fo && !fo.value.trim()) { fo.focus(); return; }
      evaluate(false);
    };
    tr.onkeydown = onKey;
    if (fo) fo.onkeydown = onKey;
  }

  function evaluate(gaveUp) {
    if (state.answered) return;
    state.answered = true;
    const q = state.queue[state.i];
    const tr = document.getElementById("tr");
    const fo = document.getElementById("fo");
    const rTr = gaveUp ? { ok: false } : checkTranslation(tr.value, q.de);
    const rFo = fo ? (gaveUp ? { ok: false } : checkForms(fo.value, q.form)) : { ok: true };
    const ok = rTr.ok && rFo.ok;

    tr.readOnly = true; tr.classList.add(rTr.ok ? "ok" : "bad");
    document.getElementById("fbTr").className = "fb " + (rTr.ok ? "ok" : "bad");
    document.getElementById("fbTr").innerHTML = (rTr.ok ? (rTr.typo ? "✔ Richtig (kleiner Tippfehler) – " : "✔ Richtig – ") : "✘ Lösung: ") + esc(q.de);
    if (fo) {
      fo.readOnly = true; fo.classList.add(rFo.ok ? "ok" : "bad");
      document.getElementById("fbFo").className = "fb " + (rFo.ok ? "ok" : "bad");
      document.getElementById("fbFo").innerHTML = (rFo.ok ? "✔ Richtig – " : "✘ Lösung: ") + esc(q.form);
    }

    const record = { q, ok, you: tr.value + (fo ? " | " + fo.value : "") };
    state.last = record;
    if (ok) state.right++; else state.wrong.push(q);

    const act = document.getElementById("act");
    act.innerHTML = `<button id="next">${state.i + 1 < state.queue.length ? "Weiter" : "Ergebnis anzeigen"}</button>` +
      (!ok && !gaveUp ? `<button class="sec" id="override">Hatte ich doch richtig</button>` : "");
    document.getElementById("next").onclick = next;
    const ov = document.getElementById("override");
    if (ov) ov.onclick = () => {
      state.right++;
      state.wrong.pop();
      ov.remove();
      tr.classList.replace("bad", "ok");
      if (fo) fo.classList.replace("bad", "ok");
      next();
    };
    // Fokus auf ein Feld halten, damit Enter "Weiter" auslöst
    tr.focus();
  }

  function next() {
    state.i++;
    if (state.i >= state.queue.length) finish(); else question();
  }

  function finish() {
    const done = state.answered ? state.i + (state.i < state.queue.length ? 1 : 0) : state.i;
    const total = Math.min(done, state.queue.length);
    const pct = total ? Math.round((state.right / total) * 100) : 0;
    const wrong = state.wrong.slice();
    const title = state.title;
    const msg = pct === 100 ? "Optime! Alles richtig 🎉" : pct >= 80 ? "Bene! Sehr gut gemacht." : pct >= 50 ? "Nicht schlecht – wiederhole deine Fehler!" : "Weiter üben – das wird!";
    const all = state.all;
    const mixed = state.mixed;
    app.innerHTML = `
      <h1>Ergebnis</h1>
      <p class="sub">${esc(title)}${state.isRepeat ? " · Fehler-Wiederholung" : ""}</p>
      <div class="card">
        <div class="score">${state.right} / ${total}</div>
        <div class="pct">${pct}% richtig · ${msg}</div>
        <div class="row">
          ${wrong.length ? `<button id="rep">Fehler wiederholen (${wrong.length})</button>` : ""}
          <button class="sec" id="again">Nochmal (alle, neu gemischt)</button>
        </div>
        <div class="row" style="margin-top:10px"><button class="sec" id="home">Zur Übersicht</button></div>
      </div>
      ${wrong.length ? `<div class="card"><h2>Deine Fehler</h2><ul class="mist">
        ${wrong.map((q) => `<li><div class="la">${esc(q.la)}${mixed ? ` <small style="color:var(--muted);font-weight:400">(Unit ${q.unit})</small>` : ""}</div>
          <div class="sol">${esc(q.de)}${q.form ? " · " + esc(q.form) : ""}</div></li>`).join("")}
      </ul></div>` : ""}`;
    const rep = document.getElementById("rep");
    if (rep) rep.onclick = () => start(wrong, title, true);
    document.getElementById("again").onclick = () => start(all, title);
    document.getElementById("home").onclick = home;
  }

  home();
}

/* ---------------- HTML-Seite ---------------- */
function page() {
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Latein Vokabeltrainer</title>
<style>${CSS}</style>
</head>
<body>
<div class="wrap" id="app"></div>
<script>(${client.toString()})(${JSON.stringify(VOCAB).replace(/</g, "\\u003c")});</script>
</body>
</html>`;
}

/* ---------------- Server (Vercel + lokal) ---------------- */
function handler(req, res) {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600");
  res.end(page());
}

module.exports = handler;

if (require.main === module) {
  const port = process.env.PORT || 3000;
  require("http").createServer(handler).listen(port, () => console.log("Läuft auf http://localhost:" + port));
}
