// Inhalte übernommen und neu strukturiert aus der bisherigen arrabbiata.de

const KUNDEN = [
  { cat: "Forst- und Landwirtschaft", names: ["Landesbetrieb Hessen-Forst", "Mitteldeutsches Zwiebelkontor", "Privatwaldförderung Thüringen"] },
  { cat: "Gastronomie", names: ["Ristorante Da Mario", "Ristorante Da Vinci", "Ristorante Vinci Due"] },
  { cat: "Gesundheit", names: ["B. Braun Melsungen", "Cora Familycare", "Smith & Nephew"] },
  { cat: "Groß- und Einzelhandel", names: ["Kaufmannschaft FES Kassel", "Siebert Technischer Großhandel", "W. & L. Jordan"] },
  { cat: "Haustechnik", names: ["Heinrich Kopp", "Reuß Elektrosicherheit", "Schmidt – Die Hebeschiebetür"] },
  { cat: "Hotellerie", names: ["ACHAT Hotels", "LOGINN Hotels und Apartments", "Hotel Hochheide"] },
  { cat: "Informationstechnologie", names: ["DELLIT Services", "ekom21", "Micromata"] },
  { cat: "Kirche und Kultur", names: ["Deutsches Hugenotten-Museum", "Kath. Kirchengemeinde St. Michael", "Kath. Pfarrgemeinde St. Jacobus"] },
  { cat: "Kunststoffe", names: ["GÜNTHER Heisskanaltechnik", "Technoform Kunststoffprofile", "Folienwerk Wolfen"] },
  { cat: "Lifestyle", names: ["American Apparel", "iF International Forum Design", "Lemmi Fashion"] },
  { cat: "Maschinenbau", names: ["Henschel Maschinenbau", "Hanf & Erdmann", "ANTROK Lotz Barde"] },
  { cat: "Messtechnik", names: ["3DIMETIK", "Brüel & Kjaer", "Casim"] },
  { cat: "Mobility", names: ["Car-Xpress", "DB Mobility Logistics", "Kasseler Verkehrs-Gesellschaft"] },
  { cat: "Packaging", names: ["INNOVA Supply & Services", "Seufert Transparente Verpackungen", "Arius Kunststoffe"] },
  { cat: "Sicherheitstechnik", names: ["Burgwächter", "MH Intelligent Safety", "Landwehr + Schulz"] },
  { cat: "Ver- und Entsorgung", names: ["EWB, EEW, EBB", "K + S Entsorgung", "Städtische Werke Kassel"] },
  { cat: "Wärme- und Klimatechnik", names: ["Stiebel Eltron", "Viessmann", "Weiss Klimatechnik"] },
  { cat: "Wirtschaftsförderung", names: ["Bauernhof- und Landurlaub Hessen", "Cassel Creative Competence e.V.", "Wirtschaftsförderung Region Kassel"] },
  { cat: "Architektur", names: ["Allianz BIPV", "HHS Planer und Architekten", "RSE Planungsgesellschaft"] },
  { cat: "Automotive", names: ["A.T.U – Auto Teile Unger", "MDC Power", "Volkswagen"] },
  { cat: "Banken", names: ["PSD Bank Rhein-Ruhr", "Kreissparkasse Schwalm-Eder", "VR-Bank Werra-Meißner"] },
  { cat: "Bau", names: ["IVH – Industrieverband Hartschaum", "MENKE Systembau", "WeberHaus"] },
  { cat: "Consulting", names: ["B&P Assekuranz-Makler", "ESC – Certification", "Profiles International"] },
  { cat: "Druck und Medien", names: ["Grunewald – Digitaldruck", "Mannheimer Morgen", "Wilhelm – Stadtmagazin"] },
  { cat: "Engineering", names: ["Pacoma", "Schmale Logtec", "Schunk Group"] },
  { cat: "Finanzdienstleistungen", names: ["Kirix Vermögensverwaltung", "Jung, DMS & Cie.", "Steward & Spencer WPHB"] },
  { cat: "Fördertechnik", names: ["AMF Bruns", "sera", "Venti Oelde"] },
];

const REFERENZEN = [
  {
    cat: "Slogans",
    items: [
      { client: "Dellit Services", title: "... and IT works", agency: "arrabbiata", body: "Ein Slogan, der IT-Kompetenz und Verlässlichkeit in vier Worten auf den Punkt bringt." },
      { client: "Ristorante Da Mario", title: "Gustoso dal 1974", agency: "arrabbiata", body: "Tradition seit 1974 – italienischer Geschmack, direkt im Slogan verankert." },
      { client: "MENKE Systembau GmbH", title: "Genau meine Halle", agency: "arrabbiata", body: "Eine persönliche Ansprache für individuell geplante Hallenlösungen." },
    ],
  },
  {
    cat: "Imagebroschüren",
    items: [
      { client: "K+S Entsorgung (Schweiz) AG", title: "Sicheres Management gefährlicher Abfälle", agency: "arrabbiata", body: "Vertrauen schaffen durch Klarheit – auch bei einem komplexen, sensiblen Thema." },
      { client: "ekom21 GmbH", title: "Full-Service in der Datenverarbeitung", agency: "B.L.&P. Communication GmbH", body: "Kompetenz im öffentlichen IT-Sektor, verständlich auf den Punkt gebracht." },
      { client: "Kirix Vermögensverwaltung AG", title: "Willkommen auf Erfolgskurs", agency: "arrabbiata", body: "Ein einladender Einstieg für anspruchsvolle Vermögensverwaltung." },
    ],
  },
  {
    cat: "Produktbroschüren",
    items: [
      { client: "MENKE Systembau GmbH", title: "Wir machen das", agency: "arrabbiata", body: "Selbstbewusst, direkt, unaufgeregt – Handwerk, das für sich spricht." },
      { client: "Heinrich Kopp GmbH", title: "Die Leichtigkeit Designs", agency: "zentralkommunikation werbeagentur", body: "Elektroinstallation, die durch Gestaltung besticht statt durch Technikjargon." },
      { client: "Stiebel Eltron", title: "Wo der Komfort zu Hause ist", agency: "B.L.&P. Communication GmbH", body: "Wärmetechnik, die man nicht mehr als Technik wahrnimmt, sondern als Wohlgefühl." },
    ],
  },
  {
    cat: "Geschäftsberichte",
    items: [
      { client: "B. Braun Melsungen AG", title: "Schnittstellen", agency: "BusinessWerbung GmbH", body: "Ein Konzernbericht, der Verbindungen sichtbar macht statt nur Zahlen zu listen." },
      { client: "PSD Bank Rhein-Ruhr eG", title: "Erfolgreich mit stabilen Werten", agency: "Insignio GmbH", body: "Genossenschaftliche Stabilität als roter Faden durch den Geschäftsbericht." },
      { client: "VR-Bank Werra-Meißner", title: "Verantwortung für die Region", agency: "B.L.&P. Communication GmbH", body: "Regionale Verankerung als Kernbotschaft eines Bankberichts." },
    ],
  },
  {
    cat: "Folder",
    items: [
      { client: "Wirtschaftsförderung Region Kassel GmbH", title: "Alles was Sie brauchen", agency: "arrabbiata", body: "Ein Standort-Folder, der Ansiedlungsargumente kompakt bündelt." },
      { client: "Allianz BIPV", title: "Eine Allianz, ein Ziel", agency: "arrabbiata", body: "Gemeinsame Vision, prägnant formuliert für ein Bau-Konsortium." },
      { client: "Arius GmbH Kunststoffe", title: "Vielfalt in Folie", agency: "arrabbiata", body: "Materialvielfalt als Markenkern, spielerisch im Titel verpackt." },
    ],
  },
  {
    cat: "Websites",
    items: [
      { client: "Pacoma GmbH", title: "Hydraulic Technology", agency: "BusinessWerbung GmbH", body: "Präzisionstechnik, international und selbstbewusst positioniert." },
      { client: "WMU Weser Metall Umformtechnik GmbH", title: "Alles in Bestform", agency: "BusinessWerbung GmbH", body: "Ein Wortspiel, das Metallumformung greifbar macht." },
      { client: "MH Intelligent Safety GmbH & Co. KG", title: "Dreihundert Jahre Erfahrung", agency: "zentral kommunikation werbeagentur", body: "Historie als Vertrauensanker für Sicherheitstechnik." },
    ],
  },
  {
    cat: "Mailings",
    items: [
      { client: "Profiles International", title: "Seit 15 Jahren Marktführer", agency: "CREATUR E.K.", body: "Marktführerschaft als Türöffner für ein Direktmailing." },
      { client: "A.T.U – Auto Teile Unger", title: "15 gute Gründe", agency: "B.L.&P. Communication GmbH", body: "Argumente zählen statt behaupten – ein klassisches Verkaufsmailing." },
      { client: "Heinrich Kopp GmbH", title: "Die Leichtigkeit Designs", agency: "zentral kommunikation werbeagentur", body: "Design und Funktion in einem Mailing-Konzept vereint." },
    ],
  },
  {
    cat: "Stellenanzeigen",
    items: [
      { client: "Beck Garten- und Landschaftsbau", title: "Wir suchen eine/n wie Sie", agency: "arrabbiata", body: "Direkte Ansprache statt Floskeln – auf Augenhöhe mit Bewerber:innen." },
      { client: "MENKE Systembau GmbH", title: "Es gibt viel zu tun", agency: "arrabbiata", body: "Ehrlich statt beschönigend – und gerade deshalb einladend." },
      { client: "American Apparel", title: "Wanted!", agency: "arrabbiata", body: "Kurz, prägnant, markengerecht lässig." },
    ],
  },
  {
    cat: "Printanzeigen",
    items: [
      { client: "American Apparel", title: "Fußballfieber", agency: "arrabbiata", body: "Eine saisonale Kampagne, die Sportbegeisterung in Mode übersetzt." },
      { client: "K+S Entsorgung GmbH", title: "Ihre [Ent]Sorgen hätten wir gern ...", agency: "B.L.&P. Communication GmbH", body: "Ein Wortspiel, das Entsorgung mit einem Augenzwinkern erklärt." },
      { client: "GÜNTHER Heisskanaltechnik GmbH", title: "Leuchtendes Beispiel", agency: "zentralkommunikation werbeagentur", body: "Technik, die durch eine bildstarke Headline zum Vorbild wird." },
    ],
  },
  {
    cat: "Festschriften",
    items: [
      { client: "Katholische Kirchengemeinde St. Michael", title: "Wer ist wie Gott", agency: "arrabbiata", body: "Eine Jubiläumsschrift, die Glauben und Gemeindegeschichte verbindet." },
      { client: "Schunk Group", title: "Ein Jahrhundert Fortschritt", agency: "Werbeagentur Glock", body: "Hundert Jahre Unternehmensgeschichte, erzählt als Fortschrittsgeschichte." },
      { client: "sera – Seybert & Rahier GmbH & Co. KG", title: "The Blue Book", agency: "arrabbiata", body: "Eine Festschrift mit eigenem Markenzeichen – dem blauen Buch." },
    ],
  },
  {
    cat: "Kundenzeitschriften & Newsletter",
    items: [
      { client: "grunewald Digital- und Printmedien", title: "Big News, Freunde!", agency: "arrabbiata", body: "Ein Kundenmagazin mit Nähe und Tempo statt Corporate-Distanz." },
      { client: "sera – Seybert & Rahier GmbH & Co. KG", title: "An den Grenzen der Physik", agency: "arrabbiata", body: "Technische Innovation, spannend erzählt für ein Fachpublikum." },
      { client: "IVH – Industrieverband Hartschaum e. V.", title: "Positive Halbjahresbilanz", agency: "afa – Agentur für Absatzförderung GmbH", body: "Marktzahlen, verständlich aufbereitet für Verbandsmitglieder." },
    ],
  },
];

const NETZWERK = [
  { cat: "Gestaltung", icon: "🎨", partners: [{ name: "Paulo Reigadas", url: "https://pauloreigadas.com" }, { name: "Martin Dillschneider", url: "https://martin-dillschneider.de" }] },
  { cat: "Fotografie", icon: "📷", partners: [{ name: "Jens Distelberg", url: "https://jensdistelberg.de" }] },
  { cat: "Film", icon: "🎬", partners: [{ name: "ATMS Film", url: "https://atms-film.de" }] },
  { cat: "Programmierung", icon: "💻", partners: [{ name: "Kanatli", url: "https://kanatli.de" }] },
  { cat: "Druck", icon: "🖨️", partners: [{ name: "Grunewald Kassel", url: "https://grunewaldkassel.de" }] },
  { cat: "Berufsverband", icon: "🤝", partners: [{ name: "CCC e.V.", url: "https://cccev.de" }] },
];
