/**
 * Zentrale Konfiguration für das 10-stellige Ziel-Passwort und alle 10 Rätselseiten.
 *
 * ANPASSUNG DES PASSWORTS:
 * Ändere einfach den Wert von SECRET_KEY auf ein beliebiges 10-stelliges Wort/Code
 * (genau 10 Zeichen). Position 1 gehört zu Seite 1, Position 2 zu Seite 2 usw.
 */
export const SECRET_KEY = 'SYSADMIN42';

export const ATTEMPT_WINDOW_MINUTES = 8;
export const ATTEMPT_WINDOW_MS = ATTEMPT_WINDOW_MINUTES * 60 * 1000; // 8 Minuten
export const MAX_WRONG_ATTEMPTS = 3;

export type PuzzleKind =
  | 'crossword'
  | 'mcq'
  | 'driving'
  | 'teneriffa'
  | 'yesno'
  | 'youth'
  | 'instant'
  | 'vintage'
  | 'placeholder';

export interface PuzzlePageConfig {
  id: number; // 1..10
  title: string;
  shortTitle: string;
  category: string;
  subtitle: string;
  kind: PuzzleKind;
  status: 'ready' | 'upcoming';
  keyChar: string;
}

const KEY_CHARS = SECRET_KEY.padEnd(10, 'X').slice(0, 10).split('');

export const PUZZLE_PAGES: PuzzlePageConfig[] = [
  {
    id: 1,
    title: 'Fachinformatiker Systemintegration',
    shortTitle: 'Kreuzworträtsel',
    category: 'Kreuzworträtsel · 12 Begriffe',
    subtitle: 'Löse alle 12 Fachbegriffe aus Netzwerktechnik, Betriebssystemen und IT-Infrastruktur.',
    kind: 'crossword',
    status: 'ready',
    keyChar: KEY_CHARS[0],
  },
  {
    id: 2,
    title: 'Netzwerke & Betriebssysteme',
    shortTitle: 'Technik-Quiz',
    category: 'Multiple-Choice · 6 Fragen',
    subtitle: 'Wähle zu jeder technischen Frage die eine korrekte Antwort aus.',
    kind: 'mcq',
    status: 'ready',
    keyChar: KEY_CHARS[1],
  },
  {
    id: 3,
    title: 'Theoretische Fahrprüfung (Klasse B)',
    shortTitle: 'Fahrprüfung',
    category: 'Pkw-Theorie · 5 Fragen',
    subtitle: 'Beantworte alle 5 amtlichen Theoriefragen — je nach Frage mit Einfach- oder Mehrfachauswahl.',
    kind: 'driving',
    status: 'ready',
    keyChar: KEY_CHARS[2],
  },
  {
    id: 4,
    title: 'Inselwissen Teneriffa',
    shortTitle: 'Teneriffa',
    category: 'Multiple-Choice · 5 Fragen',
    subtitle: 'Teste dein Wissen über die größte Insel der Kanaren — jeweils eine Antwort ist richtig.',
    kind: 'teneriffa',
    status: 'ready',
    keyChar: KEY_CHARS[3],
  },
  {
    id: 5,
    title: 'Allgemeinwissen 2025–2026',
    shortTitle: 'Ja / Nein',
    category: 'Ja / Nein · 10 Fragen',
    subtitle: 'Stimmt die Aussage aus den Jahren 2025 und 2026? Wähle jeweils Ja oder Nein.',
    kind: 'yesno',
    status: 'ready',
    keyChar: KEY_CHARS[4],
  },
  {
    id: 6,
    title: 'Worte der Jugend',
    shortTitle: 'Jugendwörter',
    category: 'Multiple-Choice · 5 Fragen',
    subtitle: 'Kennst du die Bedeutung aktueller Jugendwörter? Pro Frage ist genau eine der vier Optionen richtig.',
    kind: 'youth',
    status: 'ready',
    keyChar: KEY_CHARS[5],
  },
  {
    id: 7,
    title: 'Direkt-Freischaltung',
    shortTitle: 'Direkt lösen',
    category: 'Ein-Klick-Station',
    subtitle: 'Ein einziger Klick genügt, um diese Seite automatisch zu lösen und Zeichen 7 freizuschalten.',
    kind: 'instant',
    status: 'ready',
    keyChar: KEY_CHARS[6],
  },
  {
    id: 8,
    title: 'Vergessene Wörter von früher',
    shortTitle: 'Alte Wörter',
    category: 'Multiple-Choice · 7 Fragen',
    subtitle: 'Das Gegenstück zu den Jugendwörtern: Kennst du noch die Bedeutung dieser Ausdrücke aus der Zeit vor 1980?',
    kind: 'vintage',
    status: 'ready',
    keyChar: KEY_CHARS[7],
  },
  {
    id: 9,
    title: 'Rätsel 09 — In Vorbereitung',
    shortTitle: 'Rätsel 09',
    category: 'Platzhalter · Folgt später',
    subtitle: 'Dieser Slot ist bereits für die neunte Rätselseite vorbereitet und schaltet Position 9 im Schlüssel frei.',
    kind: 'placeholder',
    status: 'upcoming',
    keyChar: KEY_CHARS[8],
  },
  {
    id: 10,
    title: 'Rätsel 10 — In Vorbereitung',
    shortTitle: 'Rätsel 10',
    category: 'Platzhalter · Folgt später',
    subtitle: 'Dieser Slot ist bereits für die zehnte Rätselseite vorbereitet und schaltet Position 10 im Schlüssel frei.',
    kind: 'placeholder',
    status: 'upcoming',
    keyChar: KEY_CHARS[9],
  },
];

/* ==========================================================================
   SEITE 1: KREUZWORTRÄTSEL (FACHINFORMATIKER FÜR SYSTEMINTEGRATION)
   11 Zeilen (0..10) x 12 Spalten (0..11), 12 sauber verknüpfte Fachbegriffe
   ========================================================================== */

export type CrosswordDirection = 'across' | 'down';

export interface CrosswordWord {
  id: string;
  number: number;
  direction: CrosswordDirection;
  row: number;
  col: number;
  answer: string;
  clue: string;
}

export const CROSSWORD_ROWS = 11;
export const CROSSWORD_COLS = 12;

export const CROSSWORD_WORDS: CrosswordWord[] = [
  {
    id: '1-across',
    number: 1,
    direction: 'across',
    row: 0,
    col: 1,
    answer: 'FIREWALL',
    clue: 'Sicherheitssystem, das ein- und ausgehenden Netzwerkverkehr nach definierten Regeln filtert.',
  },
  {
    id: '2-down',
    number: 2,
    direction: 'down',
    row: 0,
    col: 3,
    answer: 'ROUTER',
    clue: 'Netzwerkgerät auf OSI-Schicht 3, das Datenpakete zwischen verschiedenen Netzen weiterleitet.',
  },
  {
    id: '3-down',
    number: 3,
    direction: 'down',
    row: 0,
    col: 8,
    answer: 'LINUX',
    clue: 'Weit verbreitetes Open-Source-Betriebssystem für Server, Container und Administration.',
  },
  {
    id: '4-down',
    number: 4,
    direction: 'down',
    row: 1,
    col: 0,
    answer: 'DNS',
    clue: 'Protokoll zur Übersetzung von Domainnamen (z. B. beispiel.de) in IP-Adressen.',
  },
  {
    id: '5-across',
    number: 5,
    direction: 'across',
    row: 2,
    col: 8,
    answer: 'NAT',
    clue: 'Verfahren, das private IP-Adressen eines lokalen Netzes in eine öffentliche IP-Adresse übersetzt.',
  },
  {
    id: '6-across',
    number: 6,
    direction: 'across',
    row: 3,
    col: 0,
    answer: 'SWITCH',
    clue: 'Koppelungselement auf OSI-Schicht 2, das Frames gezielt anhand von MAC-Adressen verteilt.',
  },
  {
    id: '7-across',
    number: 7,
    direction: 'across',
    row: 5,
    col: 1,
    answer: 'SERVER',
    clue: 'Zentraler Rechner im Netzwerk, der Dienste, Dateien oder Datenbanken für Clients bereitstellt.',
  },
  {
    id: '7-down',
    number: 7,
    direction: 'down',
    row: 5,
    col: 1,
    answer: 'SSH',
    clue: 'Standardprotokoll (Port 22) für den verschlüsselten Kommandozeilen-Fernzugriff.',
  },
  {
    id: '8-down',
    number: 8,
    direction: 'down',
    row: 5,
    col: 4,
    answer: 'VLAN',
    clue: 'Logische Trennung eines physischen Netzwerks in getrennte Broadcast-Domänen (IEEE 802.1Q).',
  },
  {
    id: '9-across',
    number: 9,
    direction: 'across',
    row: 7,
    col: 3,
    answer: 'BACKUP',
    clue: 'Regelmäßige Datensicherung zum Schutz vor Datenverlust, Ausfällen oder Ransomware.',
  },
  {
    id: '10-down',
    number: 10,
    direction: 'down',
    row: 7,
    col: 8,
    answer: 'PING',
    clue: 'Diagnose-Werkzeug auf ICMP-Basis zur Prüfung der Erreichbarkeit und Antwortzeit eines Hosts.',
  },
  {
    id: '11-across',
    number: 11,
    direction: 'across',
    row: 9,
    col: 5,
    answer: 'SUBNETZ',
    clue: 'Durch eine Maske (z. B. /24) abgegrenzter Teilbereich innerhalb eines größeren IP-Netzwerks.',
  },
];

/* ==========================================================================
   SEITE 2: MULTIPLE-CHOICE-QUIZ (NETZWERKE & BETRIEBSSYSTEME)
   ========================================================================== */

export interface McqQuestion {
  id: string;
  topic: string;
  question: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
}

export const TECH_QUIZ_QUESTIONS: McqQuestion[] = [
  {
    id: 'net-osi',
    topic: 'OSI-Modell',
    question: 'Auf welcher Schicht des OSI-Referenzmodells arbeitet das TCP-Protokoll?',
    options: [
      { id: 'a', label: 'Schicht 2 — Sicherungsschicht (Data Link Layer)' },
      { id: 'b', label: 'Schicht 3 — Vermittlungsschicht (Network Layer)' },
      { id: 'c', label: 'Schicht 4 — Transportschicht (Transport Layer)' },
      { id: 'd', label: 'Schicht 7 — Anwendungsschicht (Application Layer)' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'net-subnet',
    topic: 'IPv4-Subnetting',
    question: 'Wie viele nutzbare Host-Adressen bietet ein IPv4-Subnetz mit der CIDR-Notation /26?',
    options: [
      { id: 'a', label: '30 nutzbare Hosts' },
      { id: 'b', label: '62 nutzbare Hosts' },
      { id: 'c', label: '64 nutzbare Hosts' },
      { id: 'd', label: '126 nutzbare Hosts' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'net-arp',
    topic: 'Netzwerkprotokolle',
    question: 'Welche Aufgabe übernimmt das Address Resolution Protocol (ARP) in einem lokalen IPv4-Netzwerk?',
    options: [
      { id: 'a', label: 'Es weist neuen Clients automatisch eine IPv4-Adresse zu.' },
      { id: 'b', label: 'Es löst eine bekannte IPv4-Adresse in die zugehörige MAC-Adresse auf.' },
      { id: 'c', label: 'Es verschlüsselt den Datenverkehr zwischen Browser und Webserver.' },
      { id: 'd', label: 'Es meldet unerreichbare Zielnetze über Fehlermeldungen zurück.' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'os-chmod',
    topic: 'Linux-Rechte',
    question: 'Welche Zugriffsrechte setzt der Linux-Befehl „chmod 750 skript.sh“?',
    options: [
      { id: 'a', label: 'Besitzer: rwx, Gruppe: r-x, Andere: ---' },
      { id: 'b', label: 'Besitzer: rwx, Gruppe: rwx, Andere: r-x' },
      { id: 'c', label: 'Besitzer: rw-, Gruppe: r--, Andere: ---' },
      { id: 'd', label: 'Besitzer: r-x, Gruppe: rwx, Andere: --x' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'os-kernel',
    topic: 'Betriebssystem-Architektur',
    question: 'Was ist eine zentrale Aufgabe des Betriebssystem-Kernels?',
    options: [
      { id: 'a', label: 'Formatierung von HTML-Seiten im Webbrowser' },
      { id: 'b', label: 'Verwaltung von Prozessen, Arbeitsspeicher und Hardware-Zugriffen' },
      { id: 'c', label: 'Auflösung externer DNS-Namen über Root-Nameserver' },
      { id: 'd', label: 'Erstellung von RAID-Paritäten ausschließlich im BIOS-Setup' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'net-ports',
    topic: 'Standard-Ports',
    question: 'Welcher TCP-Standardport wird für unverschlüsseltes SMTP (E-Mail-Versand zwischen Servern) bzw. HTTPS genutzt?',
    options: [
      { id: 'a', label: 'SMTP: Port 21 · HTTPS: Port 80' },
      { id: 'b', label: 'SMTP: Port 25 · HTTPS: Port 443' },
      { id: 'c', label: 'SMTP: Port 53 · HTTPS: Port 443' },
      { id: 'd', label: 'SMTP: Port 110 · HTTPS: Port 8080' },
    ],
    correctOptionId: 'b',
  },
];

/* ==========================================================================
   SEITE 3: THEORETISCHE FAHRPRÜFUNG (AUTO / KLASSE B — 5 FRAGEN)
   Authentisches Mehrfachauswahl-Format (1 bis 3 richtige Antworten pro Frage)
   ========================================================================== */

export interface DrivingQuestion {
  id: string;
  code: string;
  topic: string;
  question: string;
  options: { id: string; label: string }[];
  correctOptionIds: string[];
}

export const DRIVING_QUESTIONS: DrivingQuestion[] = [
  {
    id: 'drive-1',
    code: 'Frage 1',
    topic: 'Bremsweg-Faustformel',
    question:
      'Sie fahren mit Ihrem Pkw 100 km/h auf einer ebenen, trockenen Fahrbahn. Wie lang ist der normale Bremsweg nach der Faustformel?',
    options: [
      { id: 'a', label: '30 Meter' },
      { id: 'b', label: '50 Meter' },
      { id: 'c', label: '100 Meter' },
    ],
    correctOptionIds: ['c'],
  },
  {
    id: 'drive-2',
    code: 'Frage 2',
    topic: 'Linien- und Schulbusse',
    question:
      'Ein Linienbus nähert sich einer Haltestelle und hat bereits das Warnblinklicht eingeschaltet. Wie müssen Sie sich verhalten?',
    options: [
      { id: 'a', label: 'Ich darf den Bus nicht mehr überholen.' },
      { id: 'b', label: 'Ich darf den Bus mit mindestens 1,5 m Seitenabstand zügig überholen.' },
      { id: 'c', label: 'Ich muss meine Geschwindigkeit verringern und bremsbereit bleiben.' },
    ],
    correctOptionIds: ['a', 'c'],
  },
  {
    id: 'drive-3',
    code: 'Frage 3',
    topic: 'Rettungsgasse auf der Autobahn',
    question:
      'Auf einer dreispurigen Autobahn gerät der Verkehr ins Stocken. Wo muss die Rettungsgasse gebildet werden?',
    options: [
      { id: 'a', label: 'Zwischen dem äußersten linken und dem mittleren Fahrstreifen.' },
      { id: 'b', label: 'Zwischen dem mittleren und dem rechten Fahrstreifen.' },
      { id: 'c', label: 'Ausschließlich auf dem Seitenstreifen (Standstreifen).' },
    ],
    correctOptionIds: ['a'],
  },
  {
    id: 'drive-4',
    code: 'Frage 4',
    topic: 'Vorfahrt — Rechts vor Links',
    question:
      'Sie nähern sich einer gleichberechtigten Kreuzung ohne Verkehrszeichen und ohne Ampel. Welche Regeln gelten hier?',
    options: [
      { id: 'a', label: 'Fahrzeuge, die von rechts kommen, haben Vorfahrt.' },
      { id: 'b', label: 'Wer auf der breiteren Straße fährt, hat immer Vorfahrt.' },
      { id: 'c', label: 'Bei Fahrzeugen, die aus einem abgesenkten Bordstein kommen, gilt „Rechts vor Links“ nicht.' },
    ],
    correctOptionIds: ['a', 'c'],
  },
  {
    id: 'drive-5',
    code: 'Frage 5',
    topic: 'Fußgängerüberweg (Zebrastreifen)',
    question:
      'Sie nähern sich einem Fußgängerüberweg, an dem Personen erkennbar die Fahrbahn überqueren wollen. Was ist richtig?',
    options: [
      { id: 'a', label: 'Ich muss mit mäßiger Geschwindigkeit heranfahren und notfalls warten.' },
      { id: 'b', label: 'Bei stockendem Verkehr darf ich nicht auf dem Fußgängerüberweg zum Stehen kommen.' },
      { id: 'c', label: 'Ich darf andere Fahrzeuge direkt auf dem Fußgängerüberweg überholen, wenn niemand quert.' },
    ],
    correctOptionIds: ['a', 'b'],
  },
];

/* ==========================================================================
   SEITE 4: 5 FRAGEN ZU TENERIFFA (EINFACHAUSWAHL / RADIOBUTTONS)
   ========================================================================== */

export const TENERIFFA_QUESTIONS: McqQuestion[] = [
  {
    id: 'teneriffa-1',
    topic: 'Größe',
    question: 'Welche Aussage zur Größe von Teneriffa trifft zu?',
    options: [
      { id: 'a', label: 'Sie ist die größte Insel der Kanaren.' },
      { id: 'b', label: 'Sie ist die zweitgrößte Insel hinter Gran Canaria.' },
      { id: 'c', label: 'Sie ist die kleinste der sieben kanarischen Hauptinseln.' },
      { id: 'd', label: 'Sie ist flächenmäßig genau halb so groß wie Fuerteventura.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'teneriffa-2',
    topic: 'Bevölkerung',
    question: 'Wie viele Einwohner leben ungefähr dauerhaft auf Teneriffa?',
    options: [
      { id: 'a', label: 'Etwa 150.000 Einwohner' },
      { id: 'b', label: 'Etwa 420.000 Einwohner' },
      { id: 'c', label: 'Fast eine Million Einwohner' },
      { id: 'd', label: 'Über drei Millionen Einwohner' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'teneriffa-3',
    topic: 'Entstehung & Alter',
    question: 'Wie alt ist Teneriffa geologisch gesehen ungefähr?',
    options: [
      { id: 'a', label: 'Etwa zwei Millionen Jahre alt' },
      { id: 'b', label: 'Etwa zwölf Millionen Jahre alt' },
      { id: 'c', label: 'Etwa 65 Millionen Jahre alt' },
      { id: 'd', label: 'Etwa 250 Millionen Jahre alt' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'teneriffa-4',
    topic: 'Geografie',
    question: 'Wie heißt der 3.718 Meter hohe Vulkan im Zentrum Teneriffas und zugleich höchste Berg Spaniens?',
    options: [
      { id: 'a', label: 'Roque de los Muchachos' },
      { id: 'b', label: 'Pico de las Nieves' },
      { id: 'c', label: 'Pico del Teide' },
      { id: 'd', label: 'Montaña de Timanfaya' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'teneriffa-5',
    topic: 'Hauptstadt',
    question: 'Welche Stadt ist die Hauptstadt der Insel Teneriffa?',
    options: [
      { id: 'a', label: 'Las Palmas de Gran Canaria' },
      { id: 'b', label: 'Santa Cruz de Tenerife' },
      { id: 'c', label: 'Puerto de la Cruz' },
      { id: 'd', label: 'Los Cristianos' },
    ],
    correctOptionId: 'b',
  },
];

/* ==========================================================================
   SEITE 5: 10 JA/NEIN-FRAGEN ALLGEMEINWISSEN AUS 2025 BIS 2026
   ========================================================================== */

export interface YesNoQuestion {
  id: string;
  year: string;
  topic: string;
  statement: string;
  correctAnswer: 'ja' | 'nein';
}

export const YES_NO_2025_2026_QUESTIONS: YesNoQuestion[] = [
  {
    id: 'news-2526-1',
    year: '2025',
    topic: 'Politik',
    statement: 'Fand die vorgezogene Bundestagswahl in Deutschland im Februar 2025 statt?',
    correctAnswer: 'ja',
  },
  {
    id: 'news-2526-2',
    year: '2025',
    topic: 'Europa',
    statement: 'Wurden Bulgarien und Rumänien am 1. Januar 2025 Vollmitglieder des Schengen-Raums?',
    correctAnswer: 'ja',
  },
  {
    id: 'news-2526-3',
    year: '2026',
    topic: 'Sport',
    statement: 'Fanden die Olympischen Winterspiele 2026 in Norwegen statt?',
    correctAnswer: 'nein',
  },
  {
    id: 'news-2526-4',
    year: '2026',
    topic: 'Sport',
    statement: 'Wurde die Fußball-Weltmeisterschaft der Männer 2026 gemeinsam in den USA, Kanada und Mexiko ausgetragen?',
    correctAnswer: 'ja',
  },
  {
    id: 'news-2526-5',
    year: '2025',
    topic: 'Politik',
    statement: 'Wurde Friedrich Merz im Mai 2025 zum deutschen Bundeskanzler gewählt?',
    correctAnswer: 'ja',
  },
  {
    id: 'news-2526-6',
    year: '2026',
    topic: 'Alltag & Mobilität',
    statement: 'Sank der Preis für das Deutschlandticket zum 1. Januar 2026 wieder unter 50 Euro pro Monat?',
    correctAnswer: 'nein',
  },
  {
    id: 'news-2526-7',
    year: '2026',
    topic: 'Raumfahrt',
    statement: 'Umrundeten Astronauten im Jahr 2026 im Rahmen der Mission Artemis 2 erstmals seit 1972 wieder den Mond?',
    correctAnswer: 'ja',
  },
  {
    id: 'news-2526-8',
    year: '2026',
    topic: 'Sport',
    statement: 'Gewann die deutsche Fußball-Nationalmannschaft den Weltmeistertitel bei der WM 2026?',
    correctAnswer: 'nein',
  },
  {
    id: 'news-2526-9',
    year: '2025',
    topic: 'Weltgeschehen',
    statement: 'Trat Donald Trump im Januar 2025 seine zweite Amtszeit als Präsident der Vereinigten Staaten an?',
    correctAnswer: 'ja',
  },
  {
    id: 'news-2526-10',
    year: '2026',
    topic: 'Wirtschaft',
    statement: 'Lag der gesetzliche Mindestlohn in Deutschland auch im Jahr 2026 noch unter 12 Euro pro Stunde?',
    correctAnswer: 'nein',
  },
];

/* ==========================================================================
   SEITE 6: 5 FRAGEN ZU WORTEN DER JUGEND (4 OPTIONEN, RADIOBUTTONS)
   ========================================================================== */

export const YOUTH_WORDS_QUESTIONS: McqQuestion[] = [
  {
    id: 'jugend-1',
    topic: 'Jugendwort 2026',
    question: 'Was bedeutet der Begriff „Ragebait“ (Jugendwort des Jahres 2026)?',
    options: [
      { id: 'a', label: 'Ein besonders spannendes Finale in einem Videospiel' },
      { id: 'b', label: 'Inhalte, die absichtlich provozieren, um Wut und viele Reaktionen auszulösen' },
      { id: 'c', label: 'Eine bewusste Auszeit von Smartphone und sozialen Netzwerken' },
      { id: 'd', label: 'Ein geheimer Gutschein-Code für Online-Shops' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'jugend-2',
    topic: 'Jugendwort 2025',
    question: 'Wie wird der Ausdruck „Das crazy“ (Jugendwort des Jahres 2025) typischerweise eingesetzt?',
    options: [
      { id: 'a', label: 'Als strenge Warnung vor einer gefährlichen Situation' },
      { id: 'b', label: 'Als universelle, knappe Reaktion, wenn man überrascht oder sprachlos ist bzw. das Gespräch locker weiterführt' },
      { id: 'c', label: 'Als Bezeichnung für eine besonders schwierige Klassenarbeit' },
      { id: 'd', label: 'Als formelle Verabschiedung unter Lehrkräften' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'jugend-3',
    topic: 'Jugendsprache',
    question: 'Was ist gemeint, wenn Jugendliche einen Film, Song oder Moment als „Peak“ bezeichnen?',
    options: [
      { id: 'a', label: 'Etwas ist überbewertet und eher langweilig' },
      { id: 'b', label: 'Etwas ist der absolute Höhepunkt oder „das Beste vom Besten“' },
      { id: 'c', label: 'Etwas wurde kurzfristig abgesagt' },
      { id: 'd', label: 'Etwas wirkt unangenehm oder peinlich' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'jugend-4',
    topic: 'Jugendsprache',
    question: 'Wofür steht der Ausdruck „Crashout“ in der Jugendsprache?',
    options: [
      { id: 'a', label: 'Komplett die Fassung verlieren, ausrasten oder völlig überreagieren' },
      { id: 'b', label: 'Ein unerwarteter Neustart eines Smartphones nach einem Update' },
      { id: 'c', label: 'Eine besonders gelungene Überraschungsfeier' },
      { id: 'd', label: 'Am Wochenende besonders lange auszuschlafen' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'jugend-5',
    topic: 'Jugendsprache',
    question: 'Welche Bedeutung hat der Zusatz „Checkst du?“ am Ende einer Aussage?',
    options: [
      { id: 'a', label: '„Hast du das Geld schon überwiesen?“' },
      { id: 'b', label: '„Verstehst du, was ich meine?“' },
      { id: 'c', label: '„Kommst du heute Nachmittag noch vorbei?“' },
      { id: 'd', label: '„Hast du das schon im Internet nachgeschlagen?“' },
    ],
    correctOptionId: 'b',
  },
];

/* ==========================================================================
   SEITE 8: VERGESSENE WÖRTER VON FRÜHER (7 FRAGEN, JE 3 RADIOBUTTONS)
   ========================================================================== */

export const VINTAGE_WORDS_QUESTIONS: McqQuestion[] = [
  {
    id: 'alt-1',
    topic: 'Alltag früher',
    question: 'Was bezeichnete man früher mit dem Wort „Trottoir“?',
    options: [
      { id: 'a', label: 'Einen befestigten Gehweg bzw. Bürgersteig neben der Straße' },
      { id: 'b', label: 'Einen kleinen Handwagen zum Transport von Kohlen' },
      { id: 'c', label: 'Einen überdachten Vorraum vor dem Hauseingang' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'alt-2',
    topic: 'Umgangssprache',
    question: 'Was tat man früher, wenn man miteinander „poussierte“?',
    options: [
      { id: 'a', label: 'Man stritt sich lautstark über politische Themen' },
      { id: 'b', label: 'Man flirtete miteinander oder bandelte romantisch an' },
      { id: 'c', label: 'Man spielte ein Kartenspiel im Gasthaus' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'alt-3',
    topic: 'Verkehr früher',
    question: 'Wofür stand früher der Begriff „Droschke“?',
    options: [
      { id: 'a', label: 'Eine schwere gusseiserne Bratpfanne' },
      { id: 'b', label: 'Ein einfaches Klappbett für Gäste' },
      { id: 'c', label: 'Eine Pferdekutsche zur Personenbeförderung bzw. ein frühes Taxi' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'alt-4',
    topic: 'Umgangssprache',
    question: 'Was war gemeint, wenn jemand etwas als „knorke“ lobte?',
    options: [
      { id: 'a', label: 'Etwas ist ausgezeichnet, großartig oder prima' },
      { id: 'b', label: 'Etwas ist trocken, hart und kaum noch genießbar' },
      { id: 'c', label: 'Etwas ist altmodisch und aus der Mode gekommen' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'alt-5',
    topic: 'Freizeit',
    question: 'Was bedeutete der Ausdruck, jemand habe ein bestimmtes „Steckenpferd“?',
    options: [
      { id: 'a', label: 'Eine besonders anstrengende Pflichtaufgabe im Beruf' },
      { id: 'b', label: 'Eine Lieblingsbeschäftigung bzw. ein leidenschaftliches Hobby' },
      { id: 'c', label: 'Ein wiederkehrendes Missgeschick im Haushalt' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'alt-6',
    topic: 'Umgangssprache',
    question: 'Welche Bedeutung hatte das Wort „dufte“ in der früheren Umgangssprache?',
    options: [
      { id: 'a', label: 'Stark parfümiert oder nach Blumen riechend' },
      { id: 'b', label: 'Müde, erschöpft und abgespannt' },
      { id: 'c', label: 'Toll, klasse oder hervorragend' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'alt-7',
    topic: 'Umgangssprache',
    question: 'Wann sprach man früher von „Kokolores“?',
    options: [
      { id: 'a', label: 'Bei Unsinn, Humbug oder unnötigem Quatsch' },
      { id: 'b', label: 'Bei einem festlichen Umzug am Sonntag' },
      { id: 'c', label: 'Bei besonders buntem Zuckergebäck auf dem Jahrmarkt' },
    ],
    correctOptionId: 'a',
  },
];


