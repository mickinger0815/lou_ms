/**
 * Zentrale Konfiguration für das 10-stellige Ziel-Passwort und alle 10 Rätselseiten.
 *
 * ANPASSUNG DES PASSWORTS:
 * Ändere einfach den Wert von SECRET_KEY auf ein beliebiges 10-stelliges Wort/Code
 * (genau 10 Zeichen). Position 1 gehört zu Seite 1, Position 2 zu Seite 2 usw.
 */
export const SECRET_KEY = 'SYSADMIN42';

export const ATTEMPT_WINDOW_MS = 30 * 60 * 1000; // 30 Minuten
export const MAX_WRONG_ATTEMPTS = 3;

export type PuzzleKind = 'crossword' | 'mcq' | 'driving' | 'placeholder';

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
    subtitle: 'Beantworte alle 5 amtlichen Theoriefragen. Wie in der echten Prüfung können mehrere Antworten zutreffen.',
    kind: 'driving',
    status: 'ready',
    keyChar: KEY_CHARS[2],
  },
  {
    id: 4,
    title: 'Rätsel 04 — In Vorbereitung',
    shortTitle: 'Rätsel 04',
    category: 'Platzhalter · Folgt später',
    subtitle: 'Dieser Slot ist bereits für die vierte Rätselseite vorbereitet und schaltet Position 4 im Schlüssel frei.',
    kind: 'placeholder',
    status: 'upcoming',
    keyChar: KEY_CHARS[3],
  },
  {
    id: 5,
    title: 'Rätsel 05 — In Vorbereitung',
    shortTitle: 'Rätsel 05',
    category: 'Platzhalter · Folgt später',
    subtitle: 'Dieser Slot ist bereits für die fünfte Rätselseite vorbereitet und schaltet Position 5 im Schlüssel frei.',
    kind: 'placeholder',
    status: 'upcoming',
    keyChar: KEY_CHARS[4],
  },
  {
    id: 6,
    title: 'Rätsel 06 — In Vorbereitung',
    shortTitle: 'Rätsel 06',
    category: 'Platzhalter · Folgt später',
    subtitle: 'Dieser Slot ist bereits für die sechste Rätselseite vorbereitet und schaltet Position 6 im Schlüssel frei.',
    kind: 'placeholder',
    status: 'upcoming',
    keyChar: KEY_CHARS[5],
  },
  {
    id: 7,
    title: 'Rätsel 07 — In Vorbereitung',
    shortTitle: 'Rätsel 07',
    category: 'Platzhalter · Folgt später',
    subtitle: 'Dieser Slot ist bereits für die siebte Rätselseite vorbereitet und schaltet Position 7 im Schlüssel frei.',
    kind: 'placeholder',
    status: 'upcoming',
    keyChar: KEY_CHARS[6],
  },
  {
    id: 8,
    title: 'Rätsel 08 — In Vorbereitung',
    shortTitle: 'Rätsel 08',
    category: 'Platzhalter · Folgt später',
    subtitle: 'Dieser Slot ist bereits für die achte Rätselseite vorbereitet und schaltet Position 8 im Schlüssel frei.',
    kind: 'placeholder',
    status: 'upcoming',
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
