// Generatore delle 40 schede progetto reali (da perbellini_content_audit_completo.md).
// Esclude il seminario NZEB (→ /media, come da audit). Refusi corretti, slug puliti.
// Uso: node scripts/generate-projects.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const UP = "https://alessandroperbellini.it/wp-content/uploads/";

const CAT_LABEL = {
  residenziale: "Residenziale",
  direzionale: "Direzionale",
  commerciale: "Commerciale",
  pubblico: "Pubblico",
  urbanistico: "Urbanistico",
};

/** @type {Array<Record<string, any>>} */
const P = [
  { slug: "garibaldi-14-palazzo-buri-fumanelli", title: "Garibaldi 14 — Palazzo Buri-Fumanelli", categoria: "residenziale", year: 2019, classe: "A", ubicazione: "Via Garibaldi 14, Verona (VR)", committente: "Privato", superficie: "1200 mq", stesura: "2016", realizzazione: "2017–2019", tipologia: "Restauro conservativo, muratura storica", featured: true, order: 1, legacyHero: UP + "2020/04/3-1-960x500.jpg",
    excerpt: "Restauro conservativo di un palazzo veronese le cui origini risalgono al XIV secolo, riportato in classe energetica A.",
    body: "Le origini del fabbricato si possono ricondurre alla metà del XIV secolo. La presenza di uno stemma in marmo rosso, collocato su una parete laterale della corte interna, attribuisce la proprietà del fabbricato alla nobile famiglia dei Fumanelli, il cui insediamento a Verona nella contrada di San Pietro in Monastero si registra a partire dal 1450.\n\nNel Seicento il palazzo risulta proprietà della famiglia dei conti Buri, un esponente dei quali è menzionato in una lapide del cortile, sormontata dallo stemma familiare. Sempre nel corso del Seicento il palazzo fu rimodernato dall'architetto Andrea Zanoni, mentre nuovi interventi di restauro a opera di Michelangelo Zorzi e Pietro Mariani sono documentati negli archivi storici.\n\nIl restauro conservativo ha coniugato la tutela del valore storico-architettonico con la riqualificazione energetica dell'edificio, riportato in classe energetica A." },

  { slug: "caprara", title: "Privato 103 — Caprara", categoria: "residenziale", year: 2015, classe: "CasaClima Gold", ubicazione: "Via Caprara 12, Verona (VR)", committente: "Privato", superficie: "350 mq", stesura: "2013", realizzazione: "2014–2015", tipologia: "Muratura, C.A., copertura in legno", featured: true, order: 2, legacyHero: UP + "2015/02/1-960x500.jpg",
    excerpt: "Abitazione unifamiliare «casa passiva» con fabbisogno inferiore a 15 kWh/m²·anno e certificazione CasaClima Gold.",
    body: "Il progetto dell'abitazione unifamiliare dedica la massima importanza a un duplice aspetto: l'integrazione di una tipologia edilizia tradizionale in un contesto di confine tra il suburbano e l'agricolo, e la massima attenzione rivolta al risparmio energetico.\n\nL'edificio è concepito secondo lo standard «casa passiva», con fabbisogno energetico complessivo inferiore a 15 kWh/m²·anno, e ha ottenuto la prestigiosa certificazione energetica CasaClima Gold." },

  { slug: "fph2020-dogana", title: "FPH2020 — Dogana", categoria: "residenziale", year: 2019, classe: "Passivhaus", ubicazione: "Via Dogana, San Giovanni Lupatoto (VR)", committente: "Immobiliare", superficie: "750 mq", stesura: "2019", realizzazione: "In fase di progettazione esecutiva", tipologia: "Muratura, C.A., legno", featured: true, order: 3, legacyHero: UP + "2020/04/5-Copia-960x500.jpg",
    excerpt: "Cinque ville indipendenti contemporanee progettate per la certificazione Passivhaus o CasaClima Gold.",
    body: "Realizzazione di cinque ville indipendenti moderne e contemporanee che seguono linee pulite e richiamano forme semplici; ogni abitazione dispone di terrazze affacciate al parco e alla campagna.\n\nCinque abitazioni funzionali, molto spaziose e ben strutturate, elevate su due livelli con garage al piano terra, progettate per ottenere la certificazione energetica Passivhaus o CasaClima Gold." },

  { slug: "corte-linetti", title: "Corte Linetti", categoria: "residenziale", year: 2020, classe: "A · Passivhaus", ubicazione: "Via Battisti, San Giovanni Lupatoto (VR)", committente: "Privato", superficie: "350 mq", stesura: "2018", realizzazione: "2019–2020", tipologia: "Muratura, C.A., copertura in legno", featured: true, order: 4, legacyHero: UP + "2015/02/l23-residenziale-960x500.jpg",
    excerpt: "Riqualificazione concepita secondo lo standard casa passiva, con fabbisogno inferiore a 15 kWh/m²·anno.",
    body: "Riqualificazione architettonica ed energetica di un edificio residenziale, concepito secondo lo standard «casa passiva» con fabbisogno energetico complessivo inferiore a 15 kWh/m²·anno." },

  { slug: "five-eco-hause-lazise", title: "Five-Eco-Hause", categoria: "residenziale", year: 2019, classe: "A", ubicazione: "Lazise (VR)", committente: "Privati", stesura: "2015", realizzazione: "2017–2019", tipologia: "Muratura e C.A.", featured: true, order: 5, legacyHero: UP + "2020/05/IMG_4129-min-Copia-960x500.jpg",
    excerpt: "Cinque case eco a basso consumo sul Lago di Garda, il progetto più documentato del portfolio.",
    body: "Cinque case eco a basso consumo energetico a Lazise, sul Lago di Garda. È il progetto più documentato del portfolio dello studio, con un'estesa campagna fotografica di esterni, interni e viste sul lago." },

  { slug: "megafono", title: "Megafono", categoria: "pubblico", year: 2014, classe: "A+", ubicazione: "Parco ai Cotoni, San Giovanni Lupatoto (VR)", committente: "Comune di San Giovanni Lupatoto", superficie: "150 mq", stesura: "2010–2011", realizzazione: "2012–2014", tipologia: "Muratura e C.A.", featured: true, order: 6, legacyHero: UP + "2015/02/meg_043-960x500.jpg",
    excerpt: "Sede per le associazioni di volontariato comunali, edificio a bassissimo consumo in standard passive house.",
    body: "Rendere l'edificio e gli ambienti il più possibile accoglienti, luminosi e adattabili alle esigenze del fruitore è stato il criterio guida dell'intera progettazione. La destinazione d'uso — accogliere alcune organizzazioni di volontariato del Comune di San Giovanni Lupatoto — è particolarmente delicata, caratterizzata da esigenze di sicurezza e contenimento ma anche di visibilità e integrazione con il contesto.\n\nIl piano terra ospita un grande salone per le attività dell'associazione di volontariato, il piano primo una sala riunioni. Gli spazi interni dialogano con quelli esterni, parzialmente pavimentati e protetti da un sottile pergolato trasparente. L'intervento si configura come un edificio a bassissimo consumo energetico, rientrante negli standard della passive house." },

  { slug: "privato-102", title: "Privato 102", categoria: "residenziale", year: 2021, classe: "A4", ubicazione: "Via XXIV Giugno, Verona (VR)", committente: "Privato", superficie: "210 mq", tipologia: "Muratura e C.A.", legacyHero: UP + "2021/01/Enscape_2021-01-12-13-50-40-960x500.jpg",
    body: "Edificio residenziale unifamiliare a basso consumo energetico, in classe energetica A4." },

  { slug: "privato-100", title: "Privato 100", categoria: "residenziale", year: 2021, classe: "A4", ubicazione: "Via Zenati, Buttapietra (VR)", committente: "Privato", superficie: "250 mq", tipologia: "Muratura e C.A.", legacyHero: UP + "2021/01/FACCIATA-FRONTALE-B-1-960x500.jpg",
    body: "Edificio residenziale unifamiliare a basso consumo energetico, in classe energetica A4." },

  { slug: "privato-115", title: "Privato 115", categoria: "residenziale", year: 2019, classe: "CasaClima A", ubicazione: "Via XXIV Maggio, San Giovanni Lupatoto (VR)", committente: "Privato", superficie: "350 mq", stesura: "2017", realizzazione: "2018–2019", tipologia: "Muratura e C.A.", legacyHero: UP + "2020/04/25-960x500.jpg",
    body: "Edificio residenziale unifamiliare a basso consumo energetico, in classe energetica CasaClima A." },

  { slug: "residenza-sara", title: "Residenza Sara", categoria: "residenziale", year: 2017, classe: "A4", ubicazione: "Via Strà, San Giovanni Lupatoto (VR)", committente: "Privato", superficie: "200 mq", stesura: "2015", realizzazione: "2016–2017", tipologia: "Muratura e C.A.", legacyHero: UP + "2020/04/1-min-960x500.jpg",
    body: "Edificio residenziale a basso consumo energetico, in classe energetica A4." },

  { slug: "mf", title: "M&F", categoria: "residenziale", year: 2013, classe: "B", ubicazione: "Via Roma 43, San Giovanni Lupatoto (VR)", committente: "M&F Costruzioni S.r.l.", superficie: "4000 mq", stesura: "2008–2010", realizzazione: "2010–2013", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/IMG_0746-960x500.jpg",
    body: "Edificio residenziale plurifamiliare a basso consumo energetico, in classe energetica B, composto da 41 appartamenti." },

  { slug: "privato-101", title: "Privato 101", categoria: "residenziale", year: 2013, classe: "A", ubicazione: "Via Sesto Alpini 11, San Giovanni Lupatoto (VR)", committente: "Privato", superficie: "190 mq", stesura: "2011", realizzazione: "2012–2013", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/BAU-3.3-960x500.jpg",
    excerpt: "Riqualificazione architettonica ed energetica di un'unifamiliare anni Settanta, portata in classe A.",
    body: "Riqualificazione architettonica ed energetica di un edificio residenziale unifamiliare edificato negli anni Settanta. L'intervento è stato concepito con l'intento di mantenere gli aspetti formali dell'edificio preesistente: il risultato ha determinato il rinnovamento estetico dell'immobile pur conservandone l'impianto originario. L'edificio ha raggiunto la classe energetica A." },

  { slug: "la-liberta", title: "La Libertà", categoria: "residenziale", year: 2010, classe: "CasaClima B", ubicazione: "Via Garofoli 266, San Giovanni Lupatoto (VR)", committente: "La Libertà S.r.l.", superficie: "1500 mq", stesura: "2007–2008", realizzazione: "2009–2010", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/IMG_0764-960x500.jpg",
    body: "Edificio residenziale plurifamiliare a basso consumo energetico, con certificazione CasaClima B (certificazione nazionale A), composto da 15 unità di diverse tipologie architettoniche." },

  { slug: "biaza", title: "Biaza", categoria: "residenziale", year: 2009, classe: "A", ubicazione: "Via Monte Baldo 10, Castelletto di Brenzone (VR)", committente: "Alessandro Perbellini", superficie: "350 mq", stesura: "2007–2008", realizzazione: "2009", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/IMG_2081-960x500.jpg",
    body: "Riqualificazione architettonica ed energetica di una porzione di rustico a Castelletto di Brenzone, sul Lago di Garda." },

  { slug: "home-planner", title: "Home Planner", categoria: "residenziale", year: 2011, classe: "A", ubicazione: "Via Fratelli Bandiera 6, San Giovanni Lupatoto (VR)", committente: "Home Planner S.a.s.", superficie: "800 mq", stesura: "2007–2008", realizzazione: "2009–2011", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/IMG_0768-960x500.jpg",
    body: "Edificio residenziale plurifamiliare composto da 8 appartamenti a basso consumo energetico, in classe energetica A." },

  { slug: "madonnina", title: "Madonnina", categoria: "residenziale", year: 2013, classe: "A", ubicazione: "Via Madonnina 25-27, San Giovanni Lupatoto (VR)", committente: "Privato", superficie: "145 mq", stesura: "2010–2011", realizzazione: "2012–2013", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/IMG_1514-960x500.jpg",
    excerpt: "Restauro e riqualificazione di un bifamiliare nel centro storico, affaccio rinnovato con materiali tradizionali.",
    body: "Restauro, riqualificazione architettonica ed energetica di un edificio residenziale bifamiliare. L'edificio è posto nel centro storico di San Giovanni Lupatoto e si affaccia su una piazzetta nelle vicinanze della chiesa della Madonnina. L'intervento ha rinnovato l'affaccio principale utilizzando materiali tradizionali in veste moderna. L'edificio ha raggiunto la classe energetica A." },

  { slug: "tridentina", title: "Tridentina", categoria: "residenziale", year: 2014, classe: "A", ubicazione: "Via Tridentina, San Giovanni Lupatoto (VR)", committente: "Privato", superficie: "220 mq", stesura: "2012", realizzazione: "2013–2014", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/camera-7-residenziale-960x500.jpg",
    body: "Riqualificazione architettonica ed energetica di un edificio residenziale unifamiliare, in classe energetica A." },

  { slug: "monte", title: "Monte", categoria: "residenziale", year: 2009, classe: "B", ubicazione: "Via Vesan, Sant'Ambrogio di Valpolicella (VR)", committente: "Albea S.r.l.", superficie: "1000 mq", stesura: "2008", realizzazione: "2009", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/Inserimento_01-1-960x500.jpg",
    body: "Complesso immobiliare residenziale di 15 unità, in classe energetica B." },

  { slug: "porto-san-pancrazio", title: "Porto San Pancrazio", categoria: "residenziale", year: 2013, classe: "A", ubicazione: "Via Generale Gaetano Giardino 5, Verona (VR)", committente: "Giuliani S.r.l.", superficie: "800 mq", stesura: "2012", realizzazione: "2013", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/Benini-01-960x500.jpg",
    body: "Edificio residenziale plurifamiliare composto da 9 appartamenti a basso consumo energetico, in classe energetica A." },

  { slug: "marciaga", title: "Marciaga", categoria: "residenziale", year: 2008, classe: "B", ubicazione: "Località Virle, Costermano (VR)", committente: "Stoppel S.r.l.", superficie: "400 mq", stesura: "2006", realizzazione: "2007–2008", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/virle-1-960x500.jpg",
    body: "Complesso residenziale plurifamiliare composto da 8 unità abitative a basso consumo energetico, in classe energetica B." },

  { slug: "via-arno", title: "Via Arno", categoria: "residenziale", year: 2010, classe: "A", ubicazione: "Via Arno 14, San Giovanni Lupatoto (VR)", committente: "Perbeplus S.r.l.", superficie: "500 mq", stesura: "2007", realizzazione: "2010", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/Ramponi_03_1600x1200_300dpi-960x500.jpg",
    body: "Edificio residenziale plurifamiliare composto da 6 appartamenti a basso consumo energetico, in classe energetica A." },

  { slug: "comotto", title: "Comotto", categoria: "residenziale", year: 2010, ubicazione: "Via Cesare Battisti 182, San Giovanni Lupatoto (VR)", committente: "Edil T.C. S.n.c.", superficie: "2000 mq", stesura: "2007–2008", realizzazione: "2009–2010", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/rend_comotto_007-960x500.jpg",
    body: "Complesso immobiliare composto da 8 villette bifamiliari e 13 appartamenti." },

  { slug: "edilclima", title: "Edilclima", categoria: "residenziale", year: 2014, classe: "A", ubicazione: "Via IV Novembre 67, San Giovanni Lupatoto (VR)", committente: "Edilclima S.r.l.", superficie: "800 mq", stesura: "2011–2012", realizzazione: "2013–2014", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/Bell-2_13-residenziale-960x500.jpg",
    body: "Edificio residenziale plurifamiliare composto da 8 appartamenti a basso consumo energetico, in classe energetica A." },

  { slug: "oto", title: "OTO", categoria: "residenziale", year: 2009, classe: "A", ubicazione: "Via Bellini, San Giovanni Lupatoto (VR)", committente: "O.T.O. S.r.l.", superficie: "600 mq", stesura: "2009", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/t1-960x500.jpg",
    excerpt: "Progetto-manifesto sull'efficienza: setti ombreggianti scorrevoli per gestire apporti solari estate/inverno.",
    body: "Il progetto dedica estrema importanza alla questione climatica ed energetica: il conseguimento di una maggiore efficienza dell'edificio è il metodo più rapido ed economico per ridurre i costi di gestione dell'immobile. L'obiettivo è ridurre le perdite di calore grazie a un buon isolamento e a serramenti molto prestanti.\n\nIl progetto prevede inoltre una serie di setti ombreggianti scorrevoli su binario: in estate evitano il surriscaldamento delle pareti finestrate e opache, mentre in inverno possono essere posizionati per massimizzare gli apporti solari gratuiti." },

  { slug: "porto-132", title: "Porto 132", categoria: "residenziale", year: 2013, classe: "CasaClima A", ubicazione: "Via Porto 132, San Giovanni Lupatoto (VR)", committente: "Cosbat S.r.l.", superficie: "700 mq", stesura: "2010–2011", realizzazione: "2012–2013", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/IMG_0722-960x500.jpg",
    body: "Edificio residenziale plurifamiliare a basso consumo energetico, classe energetica A (CasaClima A), composto da 7 appartamenti." },

  { slug: "porto-180", title: "Porto 180", categoria: "residenziale", year: 2009, classe: "A", ubicazione: "Via Porto 180, San Giovanni Lupatoto (VR)", committente: "Stopper S.r.l.", stesura: "2006–2007", realizzazione: "2008–2009", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/IMG_4690-960x500.jpg",
    body: "Edificio residenziale plurifamiliare a basso consumo energetico, in classe energetica A." },

  { slug: "monte-comun", title: "Monte Comun", categoria: "residenziale", year: 2010, ubicazione: "Via Monte Comun 9, San Giovanni Lupatoto (VR)", committente: "Tagliente Costruzioni S.r.l.", superficie: "350 mq", stesura: "2008", realizzazione: "2009–2010", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/custom_resized_0e6a0c05-8431-40d9-bea5-1b94fbe35264-960x500.jpg",
    body: "Riqualificazione architettonica ed energetica di una palazzina uffici trasformata in residenza." },

  { slug: "porto-186", title: "Porto 186", categoria: "residenziale", year: 2014, classe: "A", ubicazione: "Via Porto 186, San Giovanni Lupatoto (VR)", committente: "Privato", superficie: "800 mq", stesura: "2013–2014", realizzazione: "In fase di progettazione esecutiva", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/fm2nosottotetto-residenziale-960x500.jpg",
    body: "Edificio residenziale plurifamiliare a basso consumo energetico, in classe energetica A." },

  { slug: "tasso-15", title: "Tasso 15", categoria: "residenziale", year: 2014, classe: "A", ubicazione: "Via Torquato Tasso 15, San Giovanni Lupatoto (VR)", committente: "Perbeplus S.r.l.", superficie: "300 mq", stesura: "2013", realizzazione: "2013–2014", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/render010-960x500.jpg",
    body: "Edificio residenziale bifamiliare a basso consumo energetico, in classe energetica A." },

  { slug: "tommy", title: "Tommy", categoria: "residenziale", year: 2014, classe: "A", ubicazione: "Via Borgo Case Popolari, San Giovanni Lupatoto (VR)", committente: "Tommy S.r.l.", superficie: "600 mq", stesura: "2009–2011", realizzazione: "2012–2014", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/pop05-960x500.jpg",
    body: "Edificio residenziale composto da 5 unità immobiliari a basso consumo energetico, in classe energetica A." },

  { slug: "treviolo", title: "Treviolo", categoria: "residenziale", year: 2013, ubicazione: "Treviolo (BG)", committente: "Privato", superficie: "800 mq", stesura: "2013", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/t31-960x500.jpg",
    body: "Progetto preliminare di edificio residenziale plurifamiliare." },

  { slug: "casa-magnolia", title: "Casa Magnolia", categoria: "residenziale", year: 2013, classe: "A", ubicazione: "Via Salvo D'Acquisto 4, San Giovanni Lupatoto (VR)", committente: "Privato", superficie: "400 mq", stesura: "Concorso 2011", realizzazione: "2012–2013", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/sq12-960x500.jpg",
    body: "Edificio residenziale plurifamiliare composto da 4 appartamenti a basso consumo energetico, in classe energetica A." },

  { slug: "nuova-agora", title: "Nuova Agorà", categoria: "direzionale", year: 2020, classe: "A", ubicazione: "Via Garofoli, San Giovanni Lupatoto (VR)", committente: "DIR.COM S.r.l.", superficie: "6000 mq", stesura: "2017–2019", realizzazione: "2019–2020", tipologia: "Muratura e C.A.", legacyHero: UP + "2020/04/16-e1588148902688-960x500.jpg",
    body: "Complesso commerciale-direzionale di 6.000 mq edificabili a San Giovanni Lupatoto, progettato a basso consumo energetico in classe A." },

  { slug: "centro-direzionale-giendem", title: "Centro Direzionale Giendem", categoria: "direzionale", year: 2020, classe: "A+", ubicazione: "San Giovanni Lupatoto (VR)", committente: "Giendem S.r.l.", superficie: "3500 mq", stesura: "2018", realizzazione: "2019–2020", tipologia: "Muratura e C.A.", legacyHero: UP + "2020/05/00_ESTERNO-1-960x500.jpg",
    body: "Edificio commerciale-direzionale a basso consumo energetico, in classe energetica A+." },

  { slug: "agora", title: "Agorà", categoria: "direzionale", year: 2015, classe: "A", ubicazione: "Via Garofoli 233, San Giovanni Lupatoto (VR)", committente: "DIR.COM S.r.l.", superficie: "6000 mq", stesura: "2009–2014", realizzazione: "2014–2015", tipologia: "Muratura e C.A.", legacyHero: UP + "2014/12/19-960x500.jpg",
    excerpt: "Ristrutturazione di un complesso commerciale-direzionale con forte attenzione all'isolamento termo-acustico.",
    body: "Il progetto ha come obiettivo la ristrutturazione edilizia di un complesso commerciale e direzionale, previa parziale demolizione e ricostruzione con differente sagoma. È stato affrontato cercando un risultato rispettoso del contesto e funzionale all'ambito di intervento: un edificio dalla volumetria stereometrica, posizionato nella parte più interna del lotto per lasciare libera l'area in fregio alla strada, adibita a parcheggio.\n\nOltre agli aspetti estetici e funzionali, il progetto si sofferma sulle caratteristiche costruttive e di isolamento termo-acustico dell'intero involucro: la maggiore efficienza energetica è il metodo più rapido ed economico per ridurre i costi di gestione e di utilizzo dell'immobile." },

  { slug: "malfer-garda", title: "Malfer Garda", categoria: "commerciale", year: 2013, classe: "A", ubicazione: "Via XX Settembre, Garda (VR)", committente: "Alberto Alessandro Malfer", superficie: "200 mq", stesura: "2011", realizzazione: "2012–2013", tipologia: "Muratura in pietra, solai in legno", legacyHero: UP + "2015/02/IMG_2576-960x500.jpg",
    body: "Restauro e riqualificazione architettonica ed energetica, in classe A, di un edificio a destinazione terziaria nel centro di Garda." },

  { slug: "ex-baita", title: "Ex Baita", categoria: "pubblico", year: 2011, classe: "A", ubicazione: "Viale Olimpia, San Giovanni Lupatoto (VR)", committente: "Comune di San Giovanni Lupatoto", superficie: "500 mq", stesura: "Concorso 2011", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/Baita-01-960x500.jpg",
    excerpt: "Centro civico ricreativo: un edificio-sentiero che reinterpreta la baita di montagna come luogo d'incontro.",
    body: "Il progetto evidenzia il tentativo di non snaturare l'originaria destinazione d'uso dell'immobile preesistente, ma di richiamarla: da qui il gioco di rilievi, il morbido avvallamento e la passerella che evocano un edificio di montagna da raggiungere e scoprire lungo un sentiero.\n\nGli interventi sugli spazi interni si alleano alla razionalizzazione delle facciate e della copertura, mantenendo inalterate geometrie e proporzioni originarie. Il centro civico ricreativo «ex-baita» si pone come luogo d'incontro e d'informazione, con vocazione a ospitare mostre nella sala polivalente e piccoli convegni nella sala conferenze, sede delle associazioni lupatotine e del Progetto Anziani." },

  { slug: "scuola-gazzolo", title: "Scuola Gazzolo", categoria: "pubblico", year: 2013, classe: "A", ubicazione: "Gazzolo, Arcole (VR)", committente: "Comune di Arcole", superficie: "450 mq", stesura: "2009–2010", realizzazione: "2011–2013", tipologia: "Muratura e C.A.", legacyHero: UP + "2015/02/IMG_3091-960x500.jpg",
    excerpt: "Ampliamento e riqualificazione energetica della scuola elementare: nuove aule, laboratorio e biblioteca.",
    body: "L'ampliamento della scuola elementare di Gazzolo prevede al piano primo tre aule didattiche, un laboratorio informatico, una biblioteca e i servizi igienici, esattamente incolonnati con quelli sottostanti; al piano terra viene ripristinata per intero la zona adibita a palestra.\n\nL'intervento comprende la riqualificazione energetica dell'intero immobile attraverso un nuovo isolamento termico, restituendo a fine lavori un edificio a basso consumo energetico." },

  { slug: "torre-acqua", title: "Torre Acqua", categoria: "pubblico", tipologia: undefined, legacyHero: UP + "2015/02/TORRE-Inserimento-960x500.jpg",
    excerpt: "Studio per una torre idrica — scheda in completamento.",
    body: "Scheda in fase di completamento. Studio per una torre idrica: ubicazione, committente e dati tecnici sono in aggiornamento." },

  { slug: "piazza-san-giovanni-lupatoto", title: "Piazza San Giovanni Lupatoto", categoria: "urbanistico", year: 2013, ubicazione: "Piazza Umberto I, San Giovanni Lupatoto (VR)", committente: "Comune di San Giovanni Lupatoto", superficie: "55.000 mq", stesura: "2013", tipologia: "Intervento urbanistico", legacyHero: UP + "2015/02/home-960x500.jpg",
    excerpt: "Concorso di idee per la piazza principale del Comune: integrazione delle attività e nuove occasioni d'incontro.",
    body: "Concorso di idee per la piazza principale del Comune di San Giovanni Lupatoto. Il progetto valorizza i punti di forza del luogo attraverso l'integrazione delle varie attività e una progettazione urbanistica tesa a moltiplicare le occasioni di incontro e socializzazione." },
];

// ---- helpers ----
const yamlStr = (v) => `"${String(v).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
const firstSentence = (s) => {
  const clean = s.replace(/\n+/g, " ").trim();
  const m = clean.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : clean).trim();
};

const svg = (title, sub) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" role="img" aria-label="${title} — placeholder">
  <rect width="800" height="600" fill="#e8e8e8"/>
  <rect width="800" height="600" fill="url(#g)"/>
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0f0f0"/><stop offset="1" stop-color="#d8d8d8"/></linearGradient></defs>
  <g stroke="#bdbdbd" stroke-width="1" fill="none"><path d="M0 420 L300 250 L520 360 L800 180"/><rect x="120" y="300" width="180" height="180"/><rect x="360" y="350" width="140" height="130"/><line x1="120" y1="300" x2="210" y2="240"/><line x1="300" y1="300" x2="390" y2="240"/><line x1="210" y1="240" x2="390" y2="240"/></g>
  <text x="48" y="520" font-family="Inter, system-ui, sans-serif" font-size="34" font-weight="700" fill="#1a1a1a">${title}</text>
  <text x="48" y="552" font-family="Inter, system-ui, sans-serif" font-size="15" font-weight="700" fill="#888888" letter-spacing="3">${sub}</text>
  <text x="48" y="60" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#aaaaaa" letter-spacing="3">PLACEHOLDER — FOTO DA SCATTARE</text>
</svg>`;

const xml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

let count = 0;
for (const p of P) {
  const cover = `/images/progetti/${p.slug}/hero.svg`;
  const excerpt = p.excerpt ?? firstSentence(p.body);

  const fm = ["---", `title: ${yamlStr(p.title)}`, `categoria: ${p.categoria}`];
  if (p.year != null) fm.push(`year: ${p.year}`);
  fm.push(`excerpt: ${yamlStr(excerpt)}`);
  fm.push(`cover: ${yamlStr(cover)}`);
  if (p.legacyHero) fm.push(`legacyHero: ${yamlStr(p.legacyHero)}`);
  if (p.featured) fm.push(`featured: true`, `order: ${p.order}`);
  if (p.ubicazione) fm.push(`ubicazione: ${yamlStr(p.ubicazione)}`);
  if (p.committente) fm.push(`committente: ${yamlStr(p.committente)}`);
  if (p.superficie) fm.push(`superficie: ${yamlStr(p.superficie)}`);
  if (p.stesura) fm.push(`progetto: ${yamlStr(p.stesura)}`);
  if (p.realizzazione) fm.push(`realizzazione: ${yamlStr(p.realizzazione)}`);
  if (p.tipologia) fm.push(`tipologia: ${yamlStr(p.tipologia)}`);
  if (p.classe) fm.push(`classeEnergetica: ${yamlStr(p.classe)}`);
  fm.push("---", "");

  writeFileSync(join(ROOT, "src/content/progetti", `${p.slug}.md`), fm.join("\n") + "\n" + p.body + "\n", "utf8");

  const imgDir = join(ROOT, "public/images/progetti", p.slug);
  mkdirSync(imgDir, { recursive: true });
  const sub = [CAT_LABEL[p.categoria], p.year].filter(Boolean).join(" · ").toUpperCase();
  writeFileSync(join(imgDir, "hero.svg"), svg(xml(p.title), xml(sub)), "utf8");
  count++;
}

console.log(`Generati ${count} progetti (md + placeholder SVG).`);
