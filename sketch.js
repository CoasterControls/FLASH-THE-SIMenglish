let imgs = []; // Array für die Hintergründe
let frameImg; // Das Rahmenbild
let currentBackground = 0; // Aktueller Hintergrund 0 
let offsetX = 2070; // Kamera-Verschiebung X
let offsetY = 1200; // Kamera-Verschiebung Y
let zoom = 0.75; // Zoom-Faktor
let startTime;
let timeMultiplier = 2; // ingamezeit einstellen
let gameHours = 0;    // Stunden in der Spielzeit
let gameminutes = 30;
let waitTime = 1; // Anfangswert der Wartezeit 
let path = [
{ name: "punkt", x: 5467, y: 1084},
{ name: "punkt", x: 4931, y: 1318}, 
{ name: "punkt", x: 3130, y: 1610},  
{ name: "punkt", x: 2920, y: 1524},
{ name: "punkt", x: 2788, y: 1522},
{ name: "punkt", x: 2812, y: 1352},
{ name: "punkt", x: 2680, y: 1346},
{ name: "punkt", x: 2674, y: 1500},
{ name: "punkt", x: 2254, y: 1517},
{ name: "punkt", x: 2268, y: 1434},
{ name: "punkt", x: 2582, y: 1434},
{ name: "punkt", x: 2578, y: 1358},
{ name: "punkt", x: 2128, y: 1364},
{ name: "punkt", x: 2140, y: 1528},
{ name: "punkt", x: 1644, y: 1524},
{ name: "punkt", x: 1637, y: 1449},
{ name: "punktfake", x: 1637, y: 1449},
];
let pathFR = [
{ name: "punkt", x: 3130, y: 1610},
{ name: "punkt", x: 2879, y: 1609}, 
{ name: "punkt", x: 1428, y: 1614},  
{ name: "punkt", x: 1423, y: 1453},
{ name: "punktfake", x: 1423, y: 1453},
];

let pathSR = [
{ name: "punkt", x: 5454, y: 1014},
{ name: "punkt", x: 4904, y: 1258}, 
{ name: "punkt", x: 3124, y: 1536},  
{ name: "punkt", x: 3050, y: 1456},
{ name: "punkt", x: 3038, y: 1364},
{ name: "punkt", x: 2928, y: 1356},
{ name: "punkt", x: 2920, y: 1282},
{ name: "punkt", x: 2062, y: 1274},
{ name: "punkt", x: 2078, y: 1403},
{ name: "punkt", x: 1795, y: 1400},
{ name: "punktfake", x: 1795, y: 1400},
]; 

let pathVL0 = [
{ name: "punkt", x: 972, y: 2759},
{ name: "punkt", x: 1157, y: 2541}, 
//{ name: "punkt", x: 1298, y: 2489},  
{ name: "punktfake", x: 1157, y: 2541},
]; 
let pathVLselect = [
{ name: "punkt", x: 1157, y: 2541},
{ name: "punkt", x: 1299, y: 2488}, 
{ name: "punktfake", x: 1299, y: 2488},  
];
let pathVL = [
{ name: "punkt", x: 1299, y: 2488},
{ name: "punkt", x: 1574, y: 2393}, 
{ name: "punkt", x: 1555, y: 2337},  
{ name: "punkt", x: 1351, y: 2364},   
{ name: "punkt", x: 1283, y: 1962}, 
{ name: "punkt", x: 1100, y: 1996}, 
{ name: "punkt", x: 1096, y: 1919},
{ name: "punkt", x: 1270, y: 1868},  
{ name: "punkt", x: 1258, y: 1448},   
{ name: "punktfake", x: 1258, y: 1448},  
];
let pathrideOPhin = [
{ name: "punkt", x: 1053, y: 1235},
{ name: "punkt", x: 2021, y: 1235},
{ name: "punktfake", x: 2021, y: 1235},
];
let pathrideOPzurück = [
{ name: "punkt", x: 2021, y: 1235},
{ name: "punkt", x: 1053, y: 1235},
{ name: "punktfake", x: 1053, y: 1235},
];

let pathreihe1 = [ 
{ name: "punkt", x: 1424, y: 1388},
{ name: "punkt", x: 1353, y: 1379},
{ name: "punkt", x: 1169, y: 1280},
{ name: "punkt", x: 1169, y: 1275}, //wartepos.
{ name: "punkt", x: 1171, y: 1172}, //einstieg
{ name: "punkt", x: 1181, y: 1042}, //-2
{ name: "punkt", x: 1171, y: 1172}, //-1
{ name: "punktfake", x: 1171, y: 1172}, //0
];
let pathreihe2 = [ 
{ name: "punkt", x: 1614, y: 1359},
{ name: "punkt", x: 1494, y: 1330},
{ name: "punkt", x: 1248, y: 1300},
{ name: "punkt", x: 1248, y: 1275}, //wartepos.
{ name: "punkt", x: 1238, y: 1172}, //einstieg
{ name: "punkt", x: 1245, y: 1049},//-2
{ name: "punkt", x: 1238, y: 1172}, //-1
{ name: "punktfake", x: 1238, y: 1172}, //0
];
let pathreihe3 = [ 
{ name: "punkt", x: 1614, y: 1359},
{ name: "punkt", x: 1494, y: 1330},
{ name: "punkt", x: 1346, y: 1300},
{ name: "punkt", x: 1346, y: 1275}, //wartepos.
{ name: "punkt", x: 1343, y: 1172}, //einstieg
{ name: "punkt", x: 1343, y: 1051},//-2
{ name: "punkt", x: 1343, y: 1172}, //-1
{ name: "punktfake", x: 1343, y: 1172}, //0
];
let pathreihe4 = [ 
{ name: "punkt", x: 1614, y: 1359},
{ name: "punkt", x: 1494, y: 1330},
{ name: "punkt", x: 1427, y: 1300},
{ name: "punkt", x: 1427, y: 1275}, //wartepos.
{ name: "punkt", x: 1420, y: 1172}, //einstieg
{ name: "punkt", x: 1417, y: 1051},//-2
{ name: "punkt", x: 1420, y: 1172}, //-1
{ name: "punktfake", x: 1420, y: 1172}, //0
];
let pathreihe5 = [ 
{ name: "punkt", x: 1614, y: 1359},
{ name: "punkt", x: 1528, y: 1300},
{ name: "punkt", x: 1528, y: 1275}, //wartepos.
{ name: "punkt", x: 1510, y: 1172}, //einstieg
{ name: "punkt", x: 1519, y: 1051},//-2
{ name: "punkt", x: 1510, y: 1172}, //-1
{ name: "punktfake", x: 1510, y: 1172}, //0
];
let pathreihe6 = [ 
{ name: "punkt", x: 1614, y: 1359},
{ name: "punkt", x: 1607, y: 1300},
{ name: "punkt", x: 1607, y: 1275}, //wartepos.
{ name: "punkt", x: 1593, y: 1172}, //einstieg
{ name: "punkt", x: 1583, y: 1051},//-2
{ name: "punkt", x: 1593, y: 1172}, //-1
{ name: "punktfake", x: 1593, y: 1172}, //0
];
let pathreihe7 = [ 
{ name: "punkt", x: 1614, y: 1359},
{ name: "punkt", x: 1710, y: 1300},
{ name: "punkt", x: 1710, y: 1275}, //wartepos.
{ name: "punkt", x: 1697, y: 1172}, //einstieg
{ name: "punkt", x: 1699, y: 1051},//-2
{ name: "punkt", x: 1697, y: 1172}, //-1
{ name: "punktfake", x: 1697, y: 1172}, //0
];
let pathreihe8 = [ 
{ name: "punkt", x: 1614, y: 1359},
{ name: "punkt", x: 1782, y: 1300},
{ name: "punkt", x: 1782, y: 1275}, //wartepos.
{ name: "punkt", x: 1789, y: 1172}, //einstieg
{ name: "punkt", x: 1778, y: 1051},//-2
{ name: "punkt", x: 1789, y: 1172}, //-1
{ name: "punktfake", x: 1789, y: 1172}, //0
];
let pathreihe9 = [ 
{ name: "punkt", x: 1614, y: 1359},
{ name: "punkt", x: 1742, y: 1330},
{ name: "punkt", x: 1890, y: 1300},
{ name: "punkt", x: 1890, y: 1275}, //wartepos.
{ name: "punkt", x: 1873, y: 1172}, //einstieg
{ name: "punkt", x: 1883, y: 1051},//-2
{ name: "punkt", x: 1873, y: 1172}, //-1
{ name: "punktfake", x: 1873, y: 1172}, //0
];
let pathreihe10 = [ 
{ name: "punkt", x: 1614, y: 1359},
{ name: "punkt", x: 1742, y: 1330},
{ name: "punkt", x: 1962, y: 1300},
{ name: "punkt", x: 1962, y: 1275}, //wartepos.
{ name: "punkt", x: 1949, y: 1172}, //einstieg
{ name: "punkt", x: 1927, y: 1051},//-2
{ name: "punkt", x: 1949, y: 1172}, //-1
{ name: "punktfake", x: 1949, y: 1172}, //0
];




let pathschummler1 = [ 
{ name: "punkt", x: 1231, y: 968},
{ name: "punkt", x: 1119, y: 1072},
{ name: "punkt", x: 808, y: 1082},
{ name: "punktfake", x: 808, y: 1082},
];
let pathschummler2 = [ 
{ name: "punkt", x: 1999, y: 985},
{ name: "punkt", x: 2003, y: 1061},
{ name: "punkt", x: 2451, y: 1089},
{ name: "punktfake", x: 2451, y: 1089},
];




const pathtrain = [ 
 { name: "T1", type: "line", x: 6720, y: 400, speed: 1 },  
  { name: "T2", type: "line", x: 5629, y: 626, speed: 5 }, 
  { name: "T2.5", type: "line", x: 4954, y: 847, speed: 1.5 }, 
  { name: "T3", type: "line", x: 4280, y: 1069, speed: 1.5 }, //halt Block 5
  { name: "T4", type: "line", x: 4053, y: 1149, speed: 1.5 }, 
 { name: "T5", type: "curve", x: 3903, y: 1168, cx: 3916, cy: 674, radius: 493, speed: 1.5 },  
   { name: "T5", type: "line", x: 3903, y: 1168, speed: 1.5 }, 
  { name: "T6", type: "line", x: 3102, y: 1170, speed: 1.5 }, //halt Block6
   { name: "T6.1", type: "line", x: 3050, y: 1170, speed: 2 },
  { name: "T7", type: "line", x: 2170, y: 1170, speed: 2 }, //halt Block 7
  { name: "T7.1", type: "line", x: 2160, y: 1170, speed: 2 },
  { name: "T8", type: "line", x: 1540, y: 1170, speed: 2 }, //mitte station
  { name: "T9", type: "line", x: 1209, y: 1170, speed: 2 }, //station halt
  { name: "T10", type: "line", x: 909, y: 1170, speed: 1.9 }, 
{ name: "T11", type: "curve", x: 569, y: 1672, cx: 896, cy: 1526, radius: 356, speed: 1.9 },
 { name: "T12", type: "line", x: 705, y: 1960, speed: 1.9 },
{ name: "T13", type: "curve", x: 1129, y: 2184, cx: 1074, cy: 1775, radius: 412, speed: 1.9 },
  { name: "T14", type: "line", x: 1853, y: 2073, speed: 1.9 },
  { name: "T14.1", type: "line", x: 1867, y: 2071, speed: 1.9 },
  { name: "T15", type: "line", x: 2913, y: 1903, speed: 10, timer: 6500}, 
 { name: "T15.1", type: "line", x: 3048, y: 1880, speed: 12},
  { name: "T16", type: "line", x: 5916, y: 1429, speed: 12},
 { name: "T17", type: "line", x: 5916, y: 1429, speed: 12 },
];

const pathtrainback = [
{ name: "T20", type: "line", x: -1000, y: -200, speed: 12},
{ name: "T21", type: "line", x: -400, y: -200, speed: 0.7 },
{ name: "T22", type: "line", x: 2500, y: -200, speed: 0.7 }, //block 4 halt
{ name: "T22.1", type: "line", x: 2520, y: -200, speed: 2 },
{ name: "T23", type: "line", x: 5000, y: -200, speed: 2 },

];


let speed = 1; // Geschwindigkeit der Bewegung
let currentPos = 0; // Startpunkt im Pfad
let currentAngle = 90; // Startwinkel der Figur
let figures = []; // Array für alle Menschen
let mensch1, mensch2; // Bilder für die Menschen
let spawnInterval = 5000; // Alle 5 Sekunden
let spawnInterval2 = 5000;
let spawnInterval3 = 5000;
let lastSpawnTime = 0; // Letzter Spawn-Zeitpunkt
let lastSpawnTime2 = 0;
let lastSpawnTime3= 0;
let figureTypes = []; // Pool aus möglichen Figuren
let queue1Open = false; // Anfangszustand: Warteschlange 1 ist offen
let queue2Open = false;
let queue3Open = false;
let trainRow;
let trains = []; 
let zufriedenheit = 80; 
let wetter = 270; 
let letzterWetterUpdate = 0; 
let Block1 = false; 
let Block2 = false;
let Block3 = false;
let Block4 = false;
let Block5 = false;
let Block6 = false;
let Block7 = false;
let Block1Besetzt = false; 
let Block1manuell = true; 
let Block1emergency = false;
let Block2Besetzt = false; 
let Block2manuell = false;
let Block2emergency = false;
let Block3Besetzt = false; 
let Block3manuell = false;
let Block3emergency = false;
let Block4Besetzt = false; 
let Block4manuell = false;
let Block4emergency = false;
let Block5Besetzt = false; 
let Block5manuell = false;
let Block5emergency = false;
let Block6Besetzt = false; 
let Block6manuell = true;
let Block6emergency = false;
let Block7Besetzt = false; 
let Block7manuell = false;
let Block7emergency = false;
let gameLog = [];
let Störung = false;
let techniker1 = false;
let notarzt = false;
let feuerwehr = false;
let sicherheitsdienst = false;
let technikerStart = 0;
let diagnoseStart = 0;
let Notausmanuell = false;
let Notaus = false;
let fehlerdiagnose = false;
let fehler1 = false;
let intervalGestartet = false;
let letzterZufriedenheitsCheck = 0;
let intervallZufriedenheit = 30000; 
let durchsageStörung = false;
let durchsagekapatzität = false;
let geöffnet = true;
let morgens = false;
let mittags = false;
let abends = false;
let diagnoseläuft = false;
let fehler2 = false;
let notausVorher = false;
let eingestiegeneBilder = [];
let zwischengespeicherteFiguren = [];
let achtungaktiv = false;
let OP1 = false;
let OP2 = false;
let OP3 = false;
let OP4 = false;

let timerStart = 0;
let homescreen = true;
let durchsagezugfährtlos = false;
let Offmodus = true;
let bewertung = 50;
let fehlerMeldungen = [];
let aktuelleFehlermeldung = "";
let traincount = 0;
let letzterTrainCountCheck = 0;
let karriereplan = false;
let durchsagetestride = false;
let hinweisauffehler = false;
let durchsagerauchverbot = false;
let durchsagewetter = false;
let gameStartMillis = null; // Startzeitpunkt, sobald Homescreen verlassen wird
let devmode = false;
let auswertung = false;
let sliderX;
let sliderMin = 645;  // linke Grenze
let sliderMax = 912;  // rechte Grenze
let sliderY = 235;    // Y-Position
let dragging = false;
let slider2X;
let slider2Min = 645;  // linke Grenze
let slider2Max = 912;  // rechte Grenze
let slider2Y = 290;    // Y-Position
let dragging2 = false;
let slider3X;
let slider3Min = 645;  // linke Grenze
let slider3Max = 912;  // rechte Grenze
let slider3Y = 345;    // Y-Position
let dragging3 = false;

let icon1;
let icon2;
let icon3;
let nichtsbesetzt = true;
let störungscheck = 10000;
let respawntime = 500;
let trainSpeed = 1;
let popupText = "";
let popupExpire = 0;   
let popupText3 = "";
let popupText4 = "";
let popup3Y = 0;
let popupActive = false;
let popup4Y = 0;
let popupActive2 = false;
let infomail = false;
let lastPinchDist = -1;
let prevTouchX, prevTouchY;
let p5jstest = false;
let soundtrackON = false;
let beleuchtungON = false;
let Benachrichtigung1 = false;
let Benachrichtigung2 = false;
let Benachrichtigung3 = false;
let fehler3 = false;
let fehler4 = false;
let fehler5 = false;
let fehler6 = false;
let gatesopen = false;
let gateAngle = 0; // aktueller Winkel der "Türen"
let aktuelleReihe = 0;      // 1–7
let position0 = true;
let position1;
let position2;
let position3;
let positionlock = false;
let r1b1 = false;
let r1b2 = false;
let r2b1 = false;
let r2b2 = false;
let r3b1 = false;
let r3b2 = false;
let r4b1 = false;
let r4b2 = false;
let r5b1 = false;
let r5b2 = false;
let r6b1 = false;
let r6b2 = false;
let r7b1 = false;
let r7b2 = false;
let r8b1 = false;
let r8b2 = false;
let r9b1 = false;
let r9b2 = false;
let r10b1 = false;
let r10b2 = false;
let dispatch = false;
let zugangekommen = false;
let zugangekommen2 = false;
let dispatch2 = false;
let dispatchTimer2;
let dispatchTimer;
let auslöserhin = false;
let rideOPready = false;
let löschen = false;
let löschen2 = false;
let fpsAnzeige = 0;
let fpsTimer = 0;
let VVopen = false;
let FFopen = false;
let trainremove = false;
let VRanfrage = false;
let NNopen = true;
let SSopen = false;
let singlebenötigt = false;
let pause = false;
let entscheidungGetroffen = false;
let bonierhalten = false;
let personenanz = 0;
let passiertepersonen = 0;
let geprüft = false;
let genutzteReihen = [];   // speichert Reihen dieser Gruppe
let gruppeGeprüft = false;
let letzteGruppengröße = 0;
let operatorX = 0;
let operatorY = 0;
let operatorAngle = 0;
let targetX = null;
let targetY = null;
let operatorSpeed = 0;
let operatorMaxSpeed = 2;
let operatorAccel = 0.15;
let operatorTurnSpeed = 0.12;
let row1check = 0;
let r1b1Timer = null;
let row2check = 0;
let row3check = 0;
let row4check = 0;
let row5check = 0;
let row6check = 0;
let row7check = 0;
let row8check = 0;
let row9check = 0;
let row10check = 0;
let r2b1Timer = null;
let r3b1Timer = null;
let r4b1Timer = null;
let r5b1Timer = null;
let r6b1Timer = null;
let r7b1Timer = null;
let r8b1Timer = null;
let r9b1Timer = null;
let r10b1Timer = null;
let rideOPready2 = false;
let holdStart = null;
let holdMaxTime = 3000; // 3 Sekunden
let cheatHoldTimer = null;
let dispatchfehler = false;
let gecheckt = false;
let verbotenePerson = false;
let strafebügel;
let DispatchTimerOP = null;
let closing = false;
let schummler = false;
let pauseUntil = 0;
let nextPauseCheck = 0;
let augeaktiv = false;
let handyKoordinaten = [
{ x: 1191, y: 1137, aktiv: false }, //7
{ x: 1271, y: 1202, aktiv: false }, //6
{ x: 1432, y: 1161, aktiv: false }, //5
{ x: 1633, y: 1135, aktiv: false }, //4
{ x: 1727, y: 1133, aktiv: false }, //3
{ x: 1920, y: 1135, aktiv: false }, //2
{ x: 1998, y: 1204, aktiv: false }, //1
];
let lastHandySpawn = 0;
let handySpawnIntervall = 5000;
let zugPhase = 0;
let auslöserhandy = false;
let zugTimer = null;
let zugTimer2 = null;
let aktuellesFeld = 0;
let buegelHoldStart = null;

let tastatur = false;
let tagesabschluss = 1;
let gameTimeMinutes = 8 * 60 + 30; // Startzeit
let lastUpdateMillis = 0;
let timeRunning = false;
let leerenok = true;
let readytoremove = false;
let videoTest;
let videoTest2;
let checkkontrolle = false;
let zustiegok = false;
let VLzuteilung = false;
let dualstation = false;
let ausstiegkomplett = false;
let launch = false;
let telefon = false;
let eingegebeneNummer = "";
let eingabe = false;
let freigabe = false;
let bestätigt = false;
let randomLimit = 3; // Startwert
let handyX = 500;
let handyY = 500;
let draggingHandy = false;
let offsetHandyX = 0;
let offsetHandyY = 0;
let check = false;
let karteX = 500;
let karteY = 500;
let draggingKarte = false;
let offsetKarteX = 0;
let offsetKarteY = 0;
let check2 = false;
let scannerX = 630;
let scannerY = 300;
let scannerZoneW = 150;
let scannerZoneH = 150;
let clickCounter = 0;
let realCount = 0;
let zurück = false;
let fehlerCounter = 0;
let istok = false;
let eintritt = false;
let drawbbsnummern = false;
let bbsnummer = 11111;
let torWinkel = 0; // 0 = geschlossen, 90 = offen
let gateopen = false;
let torOffset = 0;
let gate2open = false;
let alphaWert = 0;
let fadeIn = true;
let effekt1 = false;
let effekt2 = false;
let effekt3 = false;
let effekt4 = false;
let transferY = 1212;
let targettransferY;
let bewegungok = false;
let movemodus = 0;
let Rückwärtsblock = false;
let Vorwärtsblock1 = false;
let Vorwärtsblock2 = false;
let Vorwärtsblock3 = false;
let transferaktiv = false;
let bewegungssperre = false;
let bewegungsperretimer;
let effectsaktive = true;
let anzdispatches = 0;
let bügelöffnenok = true;
let wetterbelohnung = false;
let cooldownclack1 = 0;
let cooldownclack2 = 0;
let Gamecode = "";
let ingamestart = 0;
let ingametime = 0;
let anzpersonen = 0;
let extraschicht = 0;
let anzdurchsagen = 0;
let perfektionist = 0;
let behobeneprobleme = 0;
let gesammeltesmarthphones = 0;
let vollbesetzt = 0;
let richtigeentscheidungen = 0;
let anzlaunchaktiv = 0;
let blitzeinschlag = 0;
let brueckentag = 0;
let praktikant = 0;
let neuesgewitter = true;
let anzgewitter = 0;
let gelaufenePixel = 0;
let gelaufeneMeter = 0;
let saveBestaetigt = false;
let input;
let buegelmanuell = 0;
let gemeldetepersonen = 0;
let richtigebbseintritt = 0;
let gespickt = false;
let reiheQueue = [];
let peepsinrow1 = 0;
let peepsinrow2 = 0;
let peepsinrow3 = 0;
let peepsinrow4 = 0;
let peepsinrow5 = 0;
let peepsinrow6 = 0;
let peepsinrow7 = 0;
let peepsinrow8 = 0;
let peepsinrow9 = 0;
let peepsinrow10 = 0;
let bewertungerhalten = 0;

class Figure {
  constructor(image, path, speed) {
    this.image = image;
    this.path = path;
    this.speed = speed;
    this.currentPos = currentPos; // Startpunkt im Pfad
    this.x = path[0].x;  // Startposition X
    this.y = path[0].y;  // Startposition Y
    this.angle = 0;      // Startwinkel
this.isSitting = false;
 this.visible = true;
    this.noiseOffset = random(1000);
this.bildGemalt = false;
this.currentSpeed = 0;
this.acceleration = 0.02; // Wie schnell sie beschleunigen
this.waitTimer = -1; // -1 bedeutet: Timer wurde noch nicht gestartet
this.single = false;
this.hatReiheErreicht = false;
this.entschieden = false;
this.number = 0;
this.gewechselt2 = false;
  }
update() {
   if (!this.visible) return;

  if (this.currentPos < this.path.length - 1) {
        let next = this.path[this.currentPos + 1];
        let dx = next.x - this.x;
        let dy = next.y - this.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        // **Sanfte Bewegung mit Orientierung am übernächsten Punkt (aber begrenzt!)**
        let targetX = next.x;
        let targetY = next.y;

        if (this.currentPos < this.path.length - 2) {
            let afterNext = this.path[this.currentPos + 2];

            // Mischung aus nächstem und übernächstem Punkt (sanfte Kurve)
            let mixFactor = 0.8; // Wie stark der übernächste Punkt berücksichtigt wird
            let tempX = lerp(next.x, afterNext.x, mixFactor);
            let tempY = lerp(next.y, afterNext.y, mixFactor);

            // **Maximale Abweichung vom Hauptpfad (z. B. 15 Pixel)**
            let maxOffset = 15;
            let offsetDx = tempX - next.x;
            let offsetDy = tempY - next.y;
            let offsetDist = Math.sqrt(offsetDx * offsetDx + offsetDy * offsetDy);
 if (offsetDist > maxOffset) {
                let scale = maxOffset / offsetDist;
                tempX = next.x + offsetDx * scale;
                tempY = next.y + offsetDy * scale;
            }
  targetX = tempX;
            targetY = tempY;
        }
  let targetDx = targetX - this.x;
        let targetDy = targetY - this.y;
        let targetDist = Math.sqrt(targetDx * targetDx + targetDy * targetDy);

   

   let eigeneWarteschlange = figures.filter(fig => fig.path === this.path);
        let eigeneIndex = eigeneWarteschlange.indexOf(this);

        if (eigeneIndex > 0) {
            let vordermann = eigeneWarteschlange[eigeneIndex - 1];
            let dxV = vordermann.x - this.x;
            let dyV = vordermann.y - this.y;
            let distToVordermann = Math.sqrt(dxV * dxV + dyV * dyV);

            let minAbstand = 40;

            if (distToVordermann < minAbstand) {
            this.currentSpeed = 0;
              return; // Bewegung pausieren, wenn Abstand zu klein
            }
        }

 
  // Zielgeschwindigkeit langsam erreichen
  if (this.currentSpeed < this.speed) {
    this.currentSpeed += this.acceleration;
    if (this.currentSpeed > this.speed) {
      this.currentSpeed = this.speed;
    }
  }


// Bewegung durchführen
if (targetDist > this.currentSpeed) {
  this.x += (targetDx / targetDist) * this.currentSpeed;
  this.y += (targetDy / targetDist) * this.currentSpeed;
} else {
  this.currentPos++;  
}

        // *** Sanfte Drehung ***
        let targetAngle = Math.atan2(targetDy, targetDx);
        let angleDiff = targetAngle - this.angle;

        if (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        if (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

        this.angle += angleDiff * 0.05;
  //++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  
  let countOnPath = figures.filter(fig => fig.path === path).length;
  let countOnPathFR = figures.filter(fig => fig.path === pathFR).length;
  let countOnPathVL = figures.filter(fig => fig.path === pathVL).length;
  let countOnPathVLselect = figures.filter(fig => fig.path === pathVLselect).length;
  let countOnPathreihe1 = figures.filter(fig => fig.path === pathreihe1).length;
let countOnPathreihe2 = figures.filter(fig => fig.path === pathreihe2).length;
let countOnPathreihe3 = figures.filter(fig => fig.path === pathreihe3).length;
let countOnPathreihe4 = figures.filter(fig => fig.path === pathreihe4).length;
let countOnPathreihe5 = figures.filter(fig => fig.path === pathreihe5).length;
let countOnPathreihe6 = figures.filter(fig => fig.path === pathreihe6).length;
let countOnPathreihe7 = figures.filter(fig => fig.path === pathreihe7).length;
let countOnPathreihe8 = figures.filter(fig => fig.path === pathreihe8).length;
let countOnPathreihe9 = figures.filter(fig => fig.path === pathreihe9).length;
let countOnPathreihe10 = figures.filter(fig => fig.path === pathreihe10).length;
    
if(this.path === path && this.currentPos >= this.path.length - 15 && !this.entschieden) {
if(random(100) < 15 && countOnPathFR < 20 && gameHours < 17) {
this.path = pathFR;
this.currentPos = 0;
this.speed = 2;

}
this.entschieden = true;
}

if(countOnPathVL > 9 && aktuelleReihe === 2) {VLzuteilung = true;}   
if(countOnPathVL < 1) {VLzuteilung = false;}   

if ((this.path === path || this.path === pathFR || this.path === pathVL) && this.currentPos >= this.path.length - 2) {

this.gewechselt2 = false;  

  if (this.path === pathFR && !gatesopen && aktuelleReihe === 1 && FFopen && !OP1) {      
    this.path = pathreihe1;     
    this.currentPos = 0;
    this.speed = 2;
    this.currentSpeed = 2;
    this.gewechselt2 = true;
   anzpersonen++;
  } 

 
if((OP1 && reiheQueue.length > 0) || (!OP1 && aktuelleReihe > 1 && aktuelleReihe < 11)){
if (((this.path === path && !VLzuteilung && NNopen) ||(this.path === pathVL && VLzuteilung && VVopen) || (this.path === pathFR && FFopen && OP1)) && !gatesopen) {
  if(OP1) {
  let zielReihe = reiheQueue.shift(); // 🔥 nimmt erstes Element raus
  if (zielReihe === 1) this.path = pathreihe1;
  if (zielReihe === 2) this.path = pathreihe2;
  if (zielReihe === 3) this.path = pathreihe3;
  if (zielReihe === 4) this.path = pathreihe4;
  if (zielReihe === 5) this.path = pathreihe5;
  if (zielReihe === 6) this.path = pathreihe6;
  if (zielReihe === 7) this.path = pathreihe7;
  if (zielReihe === 8) this.path = pathreihe8;
  if (zielReihe === 9) this.path = pathreihe9;
  if (zielReihe === 10) this.path = pathreihe10;
  } 
    
  
  if(!OP1) {
  if (aktuelleReihe === 2) {this.path = pathreihe2;}
  if (aktuelleReihe === 3) {this.path = pathreihe3;}
  if (aktuelleReihe === 4) {this.path = pathreihe4;}
  if (aktuelleReihe === 5) {this.path = pathreihe5;}
  if (aktuelleReihe === 6) {this.path = pathreihe6;}
  if (aktuelleReihe === 7) {this.path = pathreihe7;}
  if (aktuelleReihe === 8) {this.path = pathreihe8;}
  if (aktuelleReihe === 9) {this.path = pathreihe9;}
  if (aktuelleReihe === 10) {this.path = pathreihe10;}
  
  }
  this.currentPos = 0;
  this.speed = 2;
  this.currentSpeed = 2;
  this.gewechselt2 = true;

  if (OP1 && NNopen) passiertepersonen++;
  anzpersonen++;
}
}
  // ❗ NUR stoppen wenn wirklich NICHT gewechselt wurde
  if (!this.gewechselt2) {
    this.speed = 0;
    this.currentSpeed = 0;
  }
let maxGruppe = min(6,figures.filter(fig => fig.path === path && fig.currentPos >= path.length - 4).length);
if (personenanz === 0 && NNopen && OP1 && maxGruppe > 0 && this.path === path) {
if (random(100) < 70) {
personenanz = floor(random(1, maxGruppe + 1));
if (letzteGruppengröße === 0) {
  letzteGruppengröße = personenanz;
  genutzteReihen = [];        // 🔥 WICHTIG
  gruppeGeprüft = false;
}
} else {personenanz = -1;}
}
}
   
if (this.path === pathSR && this.currentPos >= this.path.length - 2) {

if(!gatesopen && SSopen && ((OP1 && reiheQueue.length > 0) || (!OP1 && singlebenötigt))) {
 if(OP1) {
  let zielReihe = reiheQueue.shift(); // 🔥 nimmt erstes Element raus
  if (zielReihe === 1) this.path = pathreihe1;
  if (zielReihe === 2) this.path = pathreihe2;
  if (zielReihe === 3) this.path = pathreihe3;
  if (zielReihe === 4) this.path = pathreihe4;
  if (zielReihe === 5) this.path = pathreihe5;
  if (zielReihe === 6) this.path = pathreihe6;
  if (zielReihe === 7) this.path = pathreihe7;
  if (zielReihe === 8) this.path = pathreihe8;
  if (zielReihe === 9) this.path = pathreihe9;
  if (zielReihe === 10) this.path = pathreihe10;
  this.currentPos = 0;
  this.speed = 2;
 }
if(!OP1) {
  if (aktuelleReihe === 1) this.path = pathreihe1;
  if (aktuelleReihe === 2) this.path = pathreihe2;
  if (aktuelleReihe === 3) this.path = pathreihe3;
  if (aktuelleReihe === 4) this.path = pathreihe4;
  if (aktuelleReihe === 5) this.path = pathreihe5;
  if (aktuelleReihe === 6) this.path = pathreihe6;
  if (aktuelleReihe === 7) this.path = pathreihe7;
  if (aktuelleReihe === 8) this.path = pathreihe8;
  if (aktuelleReihe === 9) this.path = pathreihe9;
  if (aktuelleReihe === 10) this.path = pathreihe10;
  this.currentPos = 0;
  this.speed = 2;
  singlebenötigt = false;
}
    
anzpersonen++;
} else {
  this.speed = 0;
  this.currentSpeed = 0; 
}
}  
  
if(this.path === pathSR)  {this.single = true;} 

let pathrowlist = [pathreihe1, pathreihe2, pathreihe3, pathreihe4, pathreihe5, pathreihe6, pathreihe7, pathreihe8, pathreihe9, pathreihe10]; 

if(pathrowlist.includes(this.path)){
 
if (!gatesopen){
if(this.single === false && this.currentPos >= this.path.length - 5){
this.speed = 0;
this.currentSpeed = 0;
if((this.path === pathreihe1 && countOnPathreihe1 > 2) || (this.path === pathreihe2 && countOnPathreihe2 > 2) || (this.path === pathreihe3 && countOnPathreihe3 > 2) || (this.path === pathreihe4 && countOnPathreihe4 > 2) || (this.path === pathreihe5 && countOnPathreihe5 > 2) || (this.path === pathreihe6 && countOnPathreihe6 > 2) || (this.path === pathreihe7 && countOnPathreihe7 > 2) || (this.path === pathreihe8 && countOnPathreihe8 > 2) || (this.path === pathreihe9 && countOnPathreihe9 > 2) || (this.path === pathreihe10 && countOnPathreihe10 > 2)){
this.visible = false;
}
} 

if (this.single === true && this.currentPos >= this.path.length - 6){
this.speed = 0;
this.currentSpeed = 0;
}
} else if (gatesopen) {this.speed = 1;}
}      
  
if (pathrowlist.includes(this.path) && this.currentPos >= this.path.length - 3) {
    if (this.waitTimer === -1) {
      this.waitTimer = millis(); // Starte Timer
      this.speed = 0;
      this.currentSpeed = 0;
   this.waitDuration = random(2000, 7000);
    } else if (millis() - this.waitTimer >= this.waitDuration) {
      this.speed = 1; this.angle = 90; 
    } else {
      this.speed = 0;
      this.currentSpeed = 0;
      this.angle = -90;
    }
}

    
    
    
    
if (this.path === pathrideOPhin && this.currentPos === this.path.length - 3) {
  if (!auslöserhin) {
    this.speed = 0;
    this.currentSpeed = 0;
    return;
  }
  if (millis() < pauseUntil) {
    this.speed = 0;
    this.currentSpeed = 0;
    this.angle = 30;
    return;
  }

  if (millis() > nextPauseCheck) {
    nextPauseCheck = millis() + 3500;
if (random() < 0.3) { // 20 %
      pauseUntil = millis() + random(1000, 3000);
      this.speed = 0;
      this.currentSpeed = 0;
      this.angle = 30;
      return;
    }
  }
if(OP1) {this.speed = 1
} else {this.speed = 2.5}
this.angle = 30;  
}

if(this.path === pathrideOPhin && this.currentPos >= this.path.length - 2){
if(!OP3){
if(!dispatch){
  this.speed = 0;
  this.currentSpeed = 0;
  this.angle = 80;
  rideOPready = true;
} else {
this.path = pathrideOPzurück;
this.speed = 2.5;
this.angle = 10;
this.currentPos = 0;
}
} else {
if(rideOPready === false) {rideOPready = true;}
if(auslöserhin){
this.speed = 0;
this.currentSpeed = 0; 
this.angle = 80;
} else {
this.path = pathrideOPzurück;
this.speed = 2;
this.angle = 10;
this.currentPos = 0;  
}

}  
  
}
 
if(this.path === pathrideOPzurück && this.currentPos >= this.path.length - 2){
this.path = pathrideOPhin;
this.speed = 0;
this.currentPos = 0;
rideOPready = false;
}   


    if (gatesopen && this.number === 0 && (this.path === pathreihe1 || this.path === pathreihe2 || this.path === pathreihe3 || this.path === pathreihe4 || this.path === pathreihe5 || this.path === pathreihe6 || this.path === pathreihe7 || this.path === pathreihe8 || this.path === pathreihe9 || this.path === pathreihe10)) {

  // === Basis bestimmen ===
  let basis = 0;

  if (this.path === pathreihe1) basis = 1;
  else if (this.path === pathreihe2) basis = 3;
  else if (this.path === pathreihe3) basis = 5;
  else if (this.path === pathreihe4) basis = 7;
  else if (this.path === pathreihe5) basis = 9;
  else if (this.path === pathreihe6) basis = 11;
  else if (this.path === pathreihe7) basis = 13;
  else if (this.path === pathreihe8) basis = 15;
  else if (this.path === pathreihe9) basis = 17;
  else if (this.path === pathreihe10) basis = 19;

  // === ALLE Figuren dieser Reihe holen ===
  let gleicheReihe = figures
    .filter(f => f.path === this.path && !f.eingestiegen)
    .sort((a, b) => a.currentPos - b.currentPos);

  // === NUMMERN VERGEBEN (für beide gleichzeitig!) ===
  if (gleicheReihe[1]) gleicheReihe[1].number = basis;
  if (gleicheReihe[0]) gleicheReihe[0].number = basis + 1; 
}
if(this.number % 2 === 0 && this.currentPos >= this.path.length - 4) { //gerade
 moveFigureToRow(this);
   }    
    
if ((this.path === pathreihe1 || this.path === pathreihe2 || this.path === pathreihe3 ||this.path === pathreihe4 || this.path === pathreihe5 || this.path === pathreihe6 || this.path === pathreihe7 || this.path === pathreihe8 || this.path === pathreihe9 || this.path === pathreihe10) && this.currentPos >= this.path.length - 2) {
 moveFigureToRow(this);
}

 





if(this.path === pathschummler1 || this.path === pathschummler2) {
if(schummler && this.currentPos >= this.path.length - 2){
Notausmanuell = true; schummler = false; hinweisauffehler = true;
this.visible = false; launch = false;
zufriedenheit -= 5;
addToLog2("Person in danger zone! Emergency stop triggered!");
addToLog4("-5");
addToLog("Emergency stop triggered!\nEmergency stop of the blocks initiated!\nReset and resume operation! 3")
Block1manuell = true; Block2manuell = true; Block3manuell = true; Block4manuell = true; Block5manuell = true; Block6manuell = true; Block7manuell = true; 
} else if (!schummler) {this.visible = false;}
}
  
if (this.path === pathVL0 && this.currentPos >= this.path.length - 2) {
    if (OP4) {
    if (countOnPathVLselect < randomLimit && !bestätigt && !zurück && !check && !check2) {
   this.path = pathVLselect;
    this.speed = 2
    this.currentPos = 0;
    } else {
    this.speed = 0;
    this.currentSpeed = 0;
    }
    } 
  if (!OP4){
   if(countOnPathVLselect < 3) {
    this.path = pathVLselect;
    this.currentPos = 0;
    this.speed = 2;
  } else {
    this.speed = 0;
    this.currentSpeed = 0;
  }
} 
}    
 if (this.path === pathVLselect && this.currentPos >= this.path.length - 2) {
    if (OP4) {
    if(countOnPathVL < 70 && bestätigt === true) {
    this.path = pathVL;
    this.speed = 2
    this.currentPos = 0;
    } else if(zurück === true) {
    this.visible = false;
   } else {
    this.speed = 0;
    this.currentSpeed = 0;
    }
    } 
  if (!OP4){
   if(countOnPathVL < 70) {
    this.path = pathVL;
    this.currentPos = 0;
    this.speed = 2;
  } else {
    this.speed = 0;
    this.currentSpeed = 0;
  }
} 
}       
  if(countOnPathVLselect < 1) {  
    bestätigt = false
   zurück = false
 
 istok = false
  }
  
 
   
  }    
}
 draw() {
  push();
  translate(this.x, this.y);
  rotate(this.angle + PI / 2);
  imageMode(CENTER);
  image(this.image, 0, 0, 30, 20);
  pop();

}
}

const frameOriginalWidth = 4439; // Originalbreite des Rahmens
const frameOriginalHeight = 2477; // Originalhöhe des Rahmens
let opPanelVisible = false; // Status, ob das Panel sichtbar ist
let opPanelImg; // Bild für das Operations-Panel-
const opPanelWidth = 1200; // Breite des Panels (anpassen)
const opPanelHeight = 700; // Höhe des Panels (anpassen)
const pathOrder = [pathtrain, pathtrainback]; 

function preload() {
imgs.push(loadImage("Hintergrundtest.jpg"));
frameImg = loadImage("Rahmen.png");
opPanelImg = loadImage("Oppanel.jpg"); 
mensch1 = loadImage('MenschX1test.png'); 
mensch2 = loadImage('MenschX2test.png'); 
mensch3 = loadImage('MenschX3test.png'); 
mensch4 = loadImage('MenschX4test.png'); 
mensch5 = loadImage('MenschX5test.png');  
mensch6 = loadImage('MenschX6test.png'); 
reihe1 = loadImage ('Frontrow2test.png'); 
reihe2 = loadImage ('Backrow2test.png'); 
reihe3 = loadImage ('Backrow2test.png'); 
reihe4 = loadImage ('Backrow2test.png'); 
reihe5 = loadImage ('Backrow2test.png'); 
bügel = loadImage ('bügel.png');
bügeloffen = loadImage ('bügeloffen.png');
figureTypes = [mensch1, mensch2, mensch3, mensch4, mensch5, mensch6]; 
störungsound = loadSound("Störungsound.MP3")
beine1 = loadImage("Füße1test.png")
beine2 = loadImage("Füße2test.png")
beine3 = loadImage("Füße3test.png")
beine4 = loadImage("Füße4test.png")
beine5 = loadImage("Füße5test.png")
achtung = loadImage("Achtungtest.png")
klick = loadSound("klick.MP3")
katsching = loadSound("erfolgreich.mp3")
grünerbutton = loadImage("grünerbutton.png")
grauerbutton = loadImage("grauerbutton.png")
roterbutton = loadImage("roterbutton.png")
gelberbutton = loadImage("gelberbutton.png")
grummeln1 = loadSound("grummeln1.MP3")
grummeln2 = loadSound("grummeln2.MP3")
homescreenimg = loadImage("homescreen.jpg")
OP0icon = loadImage("OP0picture.png")
OP2icon = loadImage("OP2picture.png")
OP3icon = loadImage("OP3picture.png")
OP4icon = loadImage("OP4icon.png")
OP1icon = loadImage("OP1picture.png")
karriereplanpic = loadImage("menue.jpg")
fehlersound = loadSound("fehlersound.MP3")
operator = loadImage("Operatortest.png") 
pauseimg = loadImage("pauseimg.png")
buttonwievieleimg = loadImage("Buttonwievieltest.png")
textfeld = loadImage("textfeld.png")
operationspanel = loadImage("Operationspanel.png")
schalter = loadImage("Schaltertest.png")
buttonverboten = loadImage("Buttongefahrtest.png")
buttonhandy = loadImage("Buttonhandytest.png")
mobilephone = loadImage("Handy.png")
telefonpanel = loadImage("Telefonpanel.jpg")
untersuchen = loadImage("Buttondokument.png")
zähler = loadImage("zählertest.png")
bbsbutton = loadImage("Buttonliste.png")  
bbsnummern = loadImage("bbsnumbers.png")  
handy = loadImage("handytest.png") 
scanner = loadImage("scannertest.png")
bbskarte = loadImage("Babyswitchpass.png")
akzeptiert = loadImage("ButtonPersonakzept.png")
abgelehnt = loadImage("ButtonPersonabweisen.png")
erkannt = loadImage("erkannt.png")
nichterkannt = loadImage("nichterkannt2.png")
checking = loadImage("checking.png")
richtig = loadSound("richtig.mp3")
falsch = loadSound("falsch.mp3")
processing = loadSound("processing.mp3")
wetterrad = loadImage("rad1.png")  
blauerkreis = loadImage("Blauerkreis.png")
weißerkreis = loadImage("Weißerkreis.png")
roterkreis = loadImage("Roterkreis.png")
transfertrack = loadImage("Verschiebegleistest.png")
Verdeckung = loadImage("Verdeckung.png")
transfermini = loadImage("Transfertrackmini.png")
alarm = loadSound("Feuerarlarm.mp3")
flashtelefon = loadSound("Flashtelefon.MP3")
flashblitz = loadSound("Flashblitz.MP3")
haken = loadImage("haken2.png")
klacksound = loadSound("Flashclack.MP3")
pfeil = loadImage("Pfeil.png")
  
if (!p5jstest){ 
kapatzität = loadSound("Durchsage2kapa.MP3"); //j
testride = loadSound("Durchsage4test.MP3"); //j
störung = loadSound("Durchsage3störung.MP3"); //j
zugfährtlos = loadSound("Durchsagefahrbetrieb.mp3"); //j
rauchen = loadSound("Durchsagerauchverbot.mp3"); //j
wettersound = loadSound("Durchsagewetter.MP3"); //j
flashbrake = loadSound("Flashbrake.MP3"); //j
flashhintergrund = loadSound("Flashhintergrund.MP3"); //j
flashschluss = loadSound("Flashschluss.MP3"); //j
flashdispatch1 = loadSound("Flashmusik.MP3"); //j
flashdispatch2 = loadSound("Flashmusik2.MP3"); //j
flashregen = loadSound("Flashregen.MP3"); //j
}
}
function setup() {
const canvasWidth = 1200;
const canvasHeight = (frameOriginalHeight / frameOriginalWidth) * canvasWidth;
createCanvas(canvasWidth, canvasHeight);
offsetX = 3106
offsetY = 2571
startTime = millis(); // Startzeit des Spiels
timerStart = millis();
figures.push(new Figure(operator, pathrideOPhin, 1));
videoTest = createVideo("Videotest_2.webm");
videoTest.hide();   // wichtig: versteckt das HTML-Videoelement
 
  if(!p5jstest) {flashhintergrund.loop();}
  
sliderX = (sliderMin + sliderMax) / 2;
slider2X = (slider2Min + slider2Max) / 2;
slider3X = (slider3Min + slider3Max) / 2;
if(homescreen){
input = createInput("");
  input.attribute("maxlength", "8");

  // RIESIGES klickbares Feld
  input.position(0, 0);
  input.size(1600, 1200);
  input.style("font-size", "200");   // egal, wird unsichtbar
  input.style("color", "transparent"); // Text unsichtbar
  input.style("background", "transparent");
  input.style("border", "none");
  input.style("outline", "none");
}
}
function drawShortcutButtons() {
  
drawRotatedRect(1630, 1385, 10, 80, 90, NNopen);
drawRotatedRect(1425, 1400, 10, 50, 90, FFopen);
drawRotatedRect(1270, 1368, 10, 120, 90, VVopen);
drawRotatedRect(1770, 1370, 10, 50, 0, SSopen);
}
function drawRotatedRect(x, y, w, h, angle, isActive) {
 if (opPanelVisible) return;
  push();
  translate(x + w / 2, y + h / 2);
  rotate(radians(angle));
  
  if (isActive) {
    fill(0, 128, 0, 100)
    strokeWeight(3); 
    stroke(0, 128, 0)
  } else {
   fill(255, 0, 0, 100)
    strokeWeight(3); 
    stroke(255, 0, 0)
  }
  
  rect(-w / 2, -h / 2, w, h);
  pop();
}
function drawRestraint1(rowInstance) { 
let imageToDraw1 = rowInstance.bügel1 ? bügeloffen : bügel;
let imageToDraw2 = rowInstance.bügel2 ? bügeloffen : bügel;
let imageToDraw3 = rowInstance.bügel3 ? bügeloffen : bügel;
let imageToDraw4 = rowInstance.bügel4 ? bügeloffen : bügel;

if (!rowInstance.isVisible) return;

push();
imageMode(CENTER);
translate(rowInstance.x, rowInstance.y + (rowInstance.offsetY || 0));

if (rowInstance.backward) {
  rotate(rowInstance.angle - HALF_PI);
} else {
  rotate(rowInstance.angle + HALF_PI);
}

scale(rowInstance.scale || 1);

image(imageToDraw1, -23, -12, 45, 45);
image(imageToDraw2, 23, -12, 45, 45);
image(imageToDraw3, -23, 68, 45, 45);
image(imageToDraw4, 23, 68, 45, 45);




//++++ZUGNUMMER++++++++++++        
push(); 
translate(50, -70);
rotate(radians(0)); 

// Jetzt zeichnen
let r = 20;
if(rowInstance.trainID === 7) {stroke(0, 0, 255);
} else {stroke(212,175,55);}
strokeWeight(2);
fill(100, 100, 100, 180);
ellipse(0, 0, r, r); // Mittelpunkt ist jetzt (0,0)
fill(255);
noStroke();
textSize(16);
textAlign(CENTER, CENTER);
textStyle(BOLD);
text(rowInstance.trainID, 0, 0);
pop();
//+++++++++++++++++++++++++++++
pop();
}
function drawRestraint2(rowInstance) { 
let imageToDraw1 = rowInstance.bügel5 ? bügeloffen : bügel;
let imageToDraw2 = rowInstance.bügel6 ? bügeloffen : bügel;
let imageToDraw3 = rowInstance.bügel7 ? bügeloffen : bügel;
let imageToDraw4 = rowInstance.bügel8 ? bügeloffen : bügel;


if (!rowInstance.isVisible) return;
push();
imageMode(CENTER);
translate(rowInstance.x, rowInstance.y + (rowInstance.offsetY || 0));

if (rowInstance.backward) {
  rotate(rowInstance.angle - HALF_PI);
} else {rotate(rowInstance.angle + HALF_PI);}
scale(rowInstance.scale || 1);

image(imageToDraw1, -23, -24, 45, 45);
image(imageToDraw2, 23, -24, 45, 45);
image(imageToDraw3, -23, 55, 45, 45);
image(imageToDraw4, 23, 55, 45, 45);      
pop();
}
function drawRestraint3(rowInstance) { 
let imageToDraw1 = rowInstance.bügel9 ? bügeloffen : bügel;
let imageToDraw2 = rowInstance.bügel10 ? bügeloffen : bügel;
let imageToDraw3 = rowInstance.bügel11 ? bügeloffen : bügel;
let imageToDraw4 = rowInstance.bügel12 ? bügeloffen : bügel;


if (!rowInstance.isVisible) return;
push();
imageMode(CENTER);
translate(rowInstance.x, rowInstance.y + (rowInstance.offsetY || 0));

if (rowInstance.backward) {
  rotate(rowInstance.angle  - HALF_PI);
} else {rotate(rowInstance.angle + HALF_PI);}
scale(rowInstance.scale || 1);

image(imageToDraw1, -23, -24, 45, 45);
image(imageToDraw2, 23, -24, 45, 45);
image(imageToDraw3, -23, 55, 45, 45);
image(imageToDraw4, 23, 55, 45, 45);      
pop();
}
function drawRestraint4(rowInstance) { 
let imageToDraw1 = rowInstance.bügel13 ? bügeloffen : bügel;
let imageToDraw2 = rowInstance.bügel14 ? bügeloffen : bügel;
let imageToDraw3 = rowInstance.bügel15 ? bügeloffen : bügel;
let imageToDraw4 = rowInstance.bügel16 ? bügeloffen : bügel;


if (!rowInstance.isVisible) return;
push();
imageMode(CENTER);
translate(rowInstance.x, rowInstance.y + (rowInstance.offsetY || 0));

if (rowInstance.backward) {
  rotate(rowInstance.angle  - HALF_PI);
} else {rotate(rowInstance.angle + HALF_PI);}
scale(rowInstance.scale || 1);

image(imageToDraw1, -23, -24, 45, 45);
image(imageToDraw2, 23, -24, 45, 45);
image(imageToDraw3, -23, 55, 45, 45);
image(imageToDraw4, 23, 55, 45, 45);      
pop();
}
function drawRestraint5(rowInstance) { 
let imageToDraw1 = rowInstance.bügel17 ? bügeloffen : bügel;
let imageToDraw2 = rowInstance.bügel18 ? bügeloffen : bügel;
let imageToDraw3 = rowInstance.bügel19 ? bügeloffen : bügel;
let imageToDraw4 = rowInstance.bügel20 ? bügeloffen : bügel;


if (!rowInstance.isVisible) return;
push();
imageMode(CENTER);
translate(rowInstance.x, rowInstance.y + (rowInstance.offsetY || 0));

if (rowInstance.backward) {
  rotate(rowInstance.angle  - HALF_PI);
} else {rotate(rowInstance.angle + HALF_PI);}
scale(rowInstance.scale || 1);

image(imageToDraw1, -23, -24, 45, 45);
image(imageToDraw2, 23, -24, 45, 45);
image(imageToDraw3, -23, 55, 45, 45);
image(imageToDraw4, 23, 55, 45, 45);      
pop();
}

function drawRestraints(index, rowInstance) {
    
    if (index === 0) drawRestraint5(rowInstance);
    if (index === 1) drawRestraint4(rowInstance);
    if (index === 2) drawRestraint3(rowInstance);
    if (index === 3) drawRestraint2(rowInstance);
    if (index === 4) drawRestraint1(rowInstance);
}
function spawnTrain(trainID, path, startOffset, offsetY, inposition) {
  let train = [];

  train.push(new TrainRow(reihe5, path, trainSpeed, startOffset, "reihe5", trainID, offsetY, inposition));
  train.push(new TrainRow(reihe4, path, trainSpeed, startOffset + 0.20, "reihe4", trainID, offsetY, inposition));
  train.push(new TrainRow(reihe3, path, trainSpeed, startOffset + 0.40, "reihe3", trainID, offsetY, inposition));
  train.push(new TrainRow(reihe2, path, trainSpeed, startOffset + 0.60, "reihe2", trainID, offsetY, inposition));
  train.push(new TrainRow(reihe1, path, trainSpeed, startOffset + 0.81, "reihe1", trainID, offsetY, inposition));

  trains.push(train);
}

function handleBlockStatus(row) {
  let currentWaypoint = row.path[row.currentPos];

if(row.inposition === 0) {
Block1Besetzt = trains.some(train =>
  train.some(r => ["T10", "T11", "T12", "T13", "T14"].includes(r.path[r.currentPos]?.name)));

Block1 = Block1manuell || Block1Besetzt || Block1emergency;
if (currentWaypoint?.name === "T9" && (Block1 === true || !dispatch)){ 
  row.speed = 0;
}
Block2Besetzt = trains.some(train =>
  train.some(r => ["T14.1", "T15"].includes(r.path[r.currentPos]?.name)));

Block2 = Block2manuell || Block2Besetzt || Block2emergency;
if (currentWaypoint?.name === "T14" && Block2 === true){ 
  row.speed = 0;
}
Block3Besetzt = trains.some(train =>
  train.some(r => ["T16", "T20", "T21", "T22"].includes(r.path[r.currentPos]?.name)));

Block3 = Block3manuell || Block3Besetzt || Block3emergency || launch !== true;
if (currentWaypoint?.name === "T15" && Block3 === true){ 
  row.speed = 0;
}
Block4Besetzt = trains.some(train =>
  train.some(r => ["T22.1", "T23", "T1", "T2", "T2.5"].includes(r.path[r.currentPos]?.name)));

Block4 = Block4manuell || Block4Besetzt || Block4emergency;
if (currentWaypoint?.name === "T22" && Block4 === true){ 
  row.speed = 0;
}
Block5Besetzt = trains.some(train =>
  train.some(r => ["T4", "T5", "T6"].includes(r.path[r.currentPos]?.name)));

Block5 = Block5manuell || Block5Besetzt || Block5emergency || position0 !== true || !positionlock;
if (currentWaypoint?.name === "T3" && Block5 === true){ 
  row.speed = 0;
}
Block6Besetzt = trains.some(train =>
  train.some(r => ["T6.1"].includes(r.path[r.currentPos]?.name) && r.inposition === 0));

Block6 = Block6manuell || Block6Besetzt || Block6emergency || !positionlock;
if (currentWaypoint?.name === "T6" && Block6 === true){ 
  row.speed = 0;
}
Block7Besetzt = trains.some(train =>
  train.some(r => ["T7.1"].includes(r.path[r.currentPos]?.name) && r.inposition === 0));

Block7 = Block7manuell || Block7Besetzt || Block7emergency || (dualstation && !ausstiegkomplett) || (OP3 && dualstation && !freigabe);
if (currentWaypoint?.name === "T7" && Block7 === true){ 
  row.speed = 0; if(freigabe) freigabe = false;
}
if (currentWaypoint?.name === "T7" && dualstation && zugangekommen2 === false) { 
if(!Offmodus) zugangekommen2 = true; 
}
} else {  
if (currentWaypoint?.name === "T7.1" && !row.backward) {   
row.speed = 0;
 } 
}
Rückwärtsblock = trains.some(train =>
  train.some(r => ["T5", "T6"].includes(r.path[r.currentPos]?.name)));

Vorwärtsblock1 = trains.some(train =>
  train.some(r => r.inposition === 1));
Vorwärtsblock2 = trains.some(train =>
  train.some(r => r.inposition === 2));
Vorwärtsblock3 = trains.some(train =>
  train.some(r => r.inposition === 3));

if (currentWaypoint?.name === "T9" && row.speed === 0 && zugangekommen === false) { 
if(!Offmodus) {
zugangekommen = true; 
} else if (Offmodus) {
if(!Block1) {
let train = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T9"));
if (train) {
train.forEach(row => {for (let i = 1; i <= 20; i++) {row["bügel" + i] = false;}});}
dispatch = true; gateopen = true;
setTimeout(() => {
dispatch = false;
}, 5000);
} 
}
}



}
function addToLog(message) {
 
  let timestamp = "|" + nf(gameHours, 2) + ":" + nf(gameminutes, 2) + "|";
  gameLog.push(`${timestamp} ${message}`);
  
  // Optional: Begrenzung
  if (gameLog.length > 50) {
    gameLog.shift();
  }
}
function displayGameLog() {
  let x = 95;
  let y = height - 377;
  let logWidth = 525;
  let logHeight = 230;
  let lineHeight = 19;

  noFill(); // Halbtransparentes Schwarz
  noStroke();
  rect(x, y, logWidth, logHeight);

  fill(100, 150, 100); // Ruhiges Olivgrün
  textSize(16);
  textFont("monospace"); 
  textStyle(BOLD);  // Macht den Text fett – wenn möglich
  textAlign(LEFT, TOP);
 
  let totalLines = 0;
  let linesPerMsg = [];

  for (let i = 0; i < gameLog.length; i++) {
    let msg = gameLog[i];
    let lineCount = int(msg.charAt(msg.length - 1)); 
    linesPerMsg.push(lineCount);
    totalLines += lineCount;
  }  
  let visibleLines = floor(logHeight / lineHeight);
  let startIndex = gameLog.length - 1;
  let shownMessages = [];

  let accumulated = 0;
  while (startIndex >= 0 && accumulated + linesPerMsg[startIndex] <= visibleLines) {
    shownMessages.unshift({ 
      text: gameLog[startIndex].substring(0, gameLog[startIndex].length - 2), 
      lines: linesPerMsg[startIndex] 
    });
    accumulated += linesPerMsg[startIndex];
    startIndex--;
  }
  let ypos = y + logHeight - lineHeight * accumulated;

  for (let i = 0; i < shownMessages.length; i++) {
    text(shownMessages[i].text, x + 5, ypos);
    ypos += lineHeight * shownMessages[i].lines;
  }
}
function managestörungen() {
if (Störung || Notausmanuell) {
Notaus = true;
} else {
Notaus = false;
}
   if (Notaus === true) {
  Block1emergency = true;
  Block2emergency = true;
  Block3emergency = true;
  Block4emergency = true;
  Block5emergency = true;
  Block6emergency = true;
  Block7emergency = true;
   } else {
  Block1emergency = false;
  Block2emergency = false;
  Block3emergency = false;
  Block4emergency = false;
  Block5emergency = false;
  Block6emergency = false;
  Block7emergency = false;
   }
if (Notaus === true && notausVorher === false) {störungsound.play();}
notausVorher = Notaus;

if (diagnoseläuft && millis() - diagnoseStart >= 10000) {
fehlerdiagnose = true;
diagnoseläuft = false;
}  
  
if (techniker1 && millis() - technikerStart >= 25000) {
techniker1 = false;
if (!fehler1) {
addToLog("The technician was unable to help\nsolve the problem. 2")
} else {
if (random(100) < 80) {    
fehler1 = false; behobeneprobleme++;
Störung = false;
addToLog("The issue has been successfully resolved! 1");
} else {addToLog("The technician didn't solve the problem.\nTry again! 2");}
}
}
if (sicherheitsdienst && millis() - technikerStart >= 25000) {
sicherheitsdienst = false;
if (!fehler2) {
addToLog("Security was unable to help\nsolve the problem. 2")
} else {
if (random(100) < 80) {    
fehler2 = false; behobeneprobleme++;
Störung = false;
addToLog("The issue has been successfully resolved! 1");
} else {addToLog("Security didn't solve the problem.\nTry again! 2");}
}
}
if (notarzt && millis() - technikerStart >= 25000) {
notarzt = false;
if (!fehler3 && !fehler6) {
addToLog("The emergency doctor was unable to help\nresolve the problem. 2")
} else {
if (random(100) < 80) {    
fehler3 = false; fehler6 = false; behobeneprobleme++;
Störung = false;
addToLog("The issue has been successfully resolved! 1");
} else {addToLog("The emergency doctor didn't solve the problem.\nTry again! 2");}
}
}
if (feuerwehr && millis() - technikerStart >= 25000) {
feuerwehr = false;
if (!fehler4 && !fehler5) {
addToLog("The fire department was unable to help\nsolve the problem. 2")
} else {
if (random(100) < 90) {     
fehler4 = false; fehler5 = false; behobeneprobleme++;
Störung = false; alarm.stop();
addToLog("The issue has been successfully resolved! 1");
} else {addToLog("The fire department did not solve the problem.\nTry again! 2");}
}
}
  if (!intervalGestartet) { 
setInterval(() => {
  if (Störung) return;
 if (!geöffnet) return;
  
if (random(100) < 2.5 && !Störung) { //Techniker
Störung = true;
fehler1 = true; launch = false;
addToLog("FAULT TRIGGERED!\nPerform fault diagnosis or call a technician! 2");
addToLog2("SERVICE INTERRUPTED DUE TO A MALFUNCTION!");
  }
if (random(100) < 2.5 && !Störung) { //Vandalismus
Störung = true;
fehler2 = true; launch = false;
addToLog("FAULT TRIGGERED!\nPerform fault diagnosis or call a technician! 2");
addToLog2("SERVICE INTERRUPTED DUE TO A MALFUNCTION!");
}
if(random(100) < 2.5 && !Störung) { //arzt
Störung = true;
fehler3 = true; launch = false;
addToLog("FAULT TRIGGERED!\nPerform fault diagnosis or call a technician! 2");
addToLog2("SERVICE INTERRUPTED DUE TO A MALFUNCTION!");
}
if(random(100) < 2.5 && !Störung) { //feuerwehr
Störung = true;
fehler4 = true; launch = false;
addToLog("FAULT TRIGGERED!\nPerform fault diagnosis or call a technician! 2");
addToLog2("SERVICE INTERRUPTED DUE TO A MALFUNCTION!");
}
if(random(100) < 15 && !Störung && !durchsagerauchverbot && geöffnet) {
Störung = true;
fehler5 = true; alarm.loop(); launch = false;
addToLog("Fire alarm system 015 triggered! 1");
addToLog2("SERVICE INTERRUPTED DUE TO A MALFUNCTION!");
}

}, störungscheck); 
intervalGestartet = true;
}
 
  
  


  
if (fehlerdiagnose === true && fehler1 === true) {
 let logs = [
"Faulty sensor reported! 1",
"Inaccurate sensor data reported! 1",
"A sensor appears to be malfunctioning. 1",
"Friction wheel issue detected! 1",
"Operator reports a lost phone on the\ntrack! 2",
"Wristwatch blocking a friction wheel! 1",
"Cause of the issue could not be\nidentified! 2",
"Guest reports a loud bang during\nthe ride! 2",
"Server not responding to\ntrain position requests! 2",
"Brief power outage disrupted\nthe system! 2",
"Magnetic field sensor in the brake run triggered! 1",
"Air pressure on some friction brakes below target value! 1",
];
  addToLog(random(logs));
  addToLog2("Bericht der Diagnose verfügbar!")
  fehlerdiagnose = false;
}
if (fehlerdiagnose === true && fehler2 === true) {
  let logs2 = [
"Operator reports people on the track! 1",
"Operator reports vandalism to a\nload-bearing support! 2",
"Operator reports people throwing\nobjects at riders! 2",
"Rider harassed others during the ride! 1",
"Guest refuses to follow an operator's instructions\nand insists on entering the\ndanger zone! 3",
"Several teenagers gained unauthorized\naccess to critical technical facilities! 2",
"Intoxicated individuals causing disturbances\nin the queue area! 1",
"Family caught stealing numerous\ntheming elements! 2",
"Guest with a loudspeaker disturbing other riders! 1",
];
  addToLog(random(logs2));
  addToLog2("Bericht der Diagnose verfügbar!")
  fehlerdiagnose = false;
}
if (fehlerdiagnose === true && fehler3 === true) {
  let logs3 = [
"Motion sickness caused dizziness! 1",
"Stroke reported in the queue line! 1",
"Laceration after collision with a smartphone! 1",
"Severe vomiting by a guest reported! 1",
"Guest's pacemaker failed! 1",
"Guest's panic attack is affecting operations! 1",
];
  addToLog(random(logs3));
  addToLog2("Bericht der Diagnose verfügbar!")
  fehlerdiagnose = false;
}
if (fehlerdiagnose === true && fehler4 === true) {
  let logs4 = [
"Guest noticed a smell of fire during the ride! 1",
"A launch stator is emitting smoke! 1",
"Strong smell of burning detected in the station! 1",
"Sunlight ignited a trash can! 1",
"Bush ignited due to violation of the smoking ban! 2",
];
  addToLog(random(logs4));
  addToLog2("Diagnostic report available!")
  fehlerdiagnose = false;
}
if (fehlerdiagnose === true && fehler5 === true) {
  addToLog("Fire alarm system in the waiting area triggered by smokers!\nForgot to make the announcement! 2");
  addToLog2("Diagnostic report available!")
  fehlerdiagnose = false;
}
if (fehlerdiagnose === true && fehler6 === true) {
  addToLog("Unconsciousness after a lightning strike! 1");
  addToLog2("Diagnostic report available!")
  fehlerdiagnose = false;
}

}
function moveFigureToRow(figur) {

  if (!gatesopen || figur.eingestiegen) return;

  const gültigePunkte = ["T9", "T8", "T7.1"];

  let train = trains.find(t =>
    gültigePunkte.includes(t[0].path[t[0].currentPos]?.name)
  );

  if (!train) return;

  let offset; //-12
  let row;

  // === SITZ-ZUWEISUNG ÜBER NUMBER ===

  if (figur.number === 1) { offset = { x: 21, y: -12 }; row = train[4]; }
  if (figur.number === 2) { offset = { x: -21, y: -12 }; row = train[4]; }

  if (figur.number === 3) { offset = { x: 21, y: 67 }; row = train[4]; }
  if (figur.number === 4) { offset = { x: -21, y: 67 }; row = train[4]; }

  if (figur.number === 5) { offset = { x: 22, y: -22 }; row = train[3]; }
  if (figur.number === 6) { offset = { x: -22, y: -22 }; row = train[3]; }

  if (figur.number === 7) { offset = { x: 22, y: 57 }; row = train[3]; }
  if (figur.number === 8) { offset = { x: -22, y: 57 }; row = train[3]; }

  if (figur.number === 9)  { offset = { x: 22, y: -22 }; row = train[2]; }
  if (figur.number === 10) { offset = { x: -22, y: -22 }; row = train[2]; }

  if (figur.number === 11) { offset = { x: 22, y: 57 }; row = train[2]; }
  if (figur.number === 12) { offset = { x: -22, y: 57 }; row = train[2]; }

  if (figur.number === 13) { offset = { x: 22, y: -22 }; row = train[1]; }
  if (figur.number === 14) { offset = { x: -22, y: -22 }; row = train[1]; }

  if (figur.number === 15) { offset = { x: 22, y: 57 }; row = train[1]; }
  if (figur.number === 16) { offset = { x: -22, y: 57 }; row = train[1]; }

  if (figur.number === 17) { offset = { x: 22, y: -22 }; row = train[0]; }
  if (figur.number === 18) { offset = { x: -22, y: -22 }; row = train[0]; }

  if (figur.number === 19) { offset = { x: 22, y: 57 }; row = train[0]; }
  if (figur.number === 20) { offset = { x: -22, y: 57 }; row = train[0]; }
  
 

  if (!offset || !row) return;

  figur.zielOffset = offset;
  figur.zielRowInstance = row;

  moveFigureToSeat(figur);
}
function moveFigureToSeat(figur) {

  let offset = figur.zielOffset;

  if (!figur.bildGemalt) {

    let randomBein = random([beine1, beine2, beine3, beine4, beine5]);
    

    eingestiegeneBilder.push({
      image: figur.image,
      beinImage: randomBein,
      offset: offset,
      rowInstance: figur.zielRowInstance,
      figur: figur
    });

    figur.bildGemalt = true;
  }

  figur.visible = false;
  figur.eingestiegen = true;
  figur.path = null;
}
function drawFakePassengers(rowInstance) {
  if (löschen) {
  let punkt = rowInstance.path[rowInstance.currentPos]?.name;
  if (punkt === "T9" || punkt === "T8" || punkt === "T7.1") {
    eingestiegeneBilder = eingestiegeneBilder.filter(b => b.rowInstance !== rowInstance);
    rowInstance.besetzt = false;
    return;
  }
}
 if (löschen2) {
  let punkt = rowInstance.path[rowInstance.currentPos]?.name;
  if (punkt === "T7" || punkt === "T6.1") {
    eingestiegeneBilder = eingestiegeneBilder.filter(b => b.rowInstance !== rowInstance);
    rowInstance.besetzt = false;
    return;
  }
}


  
  if (!rowInstance.isVisible) return;

  for (let bild of eingestiegeneBilder) {
    if (bild.rowInstance !== rowInstance) continue;
    if (!bild.figur || !bild.figur.eingestiegen) continue;
 rowInstance.besetzt = true; 
    push();
    translate(rowInstance.x, rowInstance.y);
    rotate(rowInstance.angle + HALF_PI);
    imageMode(CENTER);
    scale(rowInstance.scale || 1);
    if (bild.beinImage) {
      image(bild.beinImage, bild.offset.x, bild.offset.y - 15, 25, 45); 
    }
    image(bild.image, bild.offset.x, bild.offset.y, 28, 19);
   
    pop();
  }
}
function updateSpeedAtWaypoints(currentPointName, trainRow) {
    let path = null;

    if (pathtrain.some(point => point.name === currentPointName)) {
        path = pathtrain;
    } 

    if (pathtrainback.some(point => point.name === currentPointName)) {
        path = pathtrainback;
    } 
    
  

    if (path) {
        let currentWaypoint = path.find(point => point.name === currentPointName);
        if (currentWaypoint) {
            trainRow.speed = currentWaypoint.speed || 0;
        }
    }
}
function addToLog2(message) {
  popupText = message;
  popupExpire = millis() + 4000; 
}
function addToLog3(message) {
  popupText3 = message;
  popup3Y = 35;      
  popupActive = true;
}
function addToLog4(message) {
  popupText4 = message;
    popup4Y = 5;      
  popupActive2 = true;
}
function drawGates() {
 
 let speed = 1.5; // Grad pro Frame

if (gatesopen && gateAngle < 0) {
  gateAngle += speed; // Richtung öffnen
  if (gateAngle > 0) gateAngle = 0;
} else if (!gatesopen && gateAngle > -90) {
  gateAngle -= speed; // Richtung schließen
  if (gateAngle < -90) gateAngle = -90;
}

if (opPanelVisible) return;
  // Einstellungen für Position und Abstände
  let startX = 1180;        // Start X der Reihe
  let startY = 1250;        // Start Y der Reihe
  let gateSpacingA = 30;
let gateSpacingB = 60;     // Abstand zwischen den Gates
  let gateWidth = 45;      // Abstand zwischen den beiden Linien eines Gates
  let gateLength = 20;      // Länge der Linien
  let gateThickness = 5;    // Linienstärke
  let gateRotation = 0;    // Gesamtdrehung der Reihe

  push();
  translate(startX, startY);
  rotate(radians(gateRotation));
  stroke(30, 130, 30);
  strokeWeight(gateThickness);
  noFill();

  for (let i = 0; i < 10; i++) {
   let gateX = 0;

for (let j = 0; j < i; j++) {
  let spacing = (j % 2 === 0) ? gateSpacingA : gateSpacingB;
  gateX += gateWidth + spacing;
}

    // Linke Tür (am äußeren Ende befestigt)
    push();
    translate(gateX - gateWidth / 2, 0); // Basisposition des linken Flügels
    rotate(radians(-gateAngle));         // öffnet nach außen
    line(0, -gateLength, 0, 0);          // Linie nach oben, unten befestigt
    pop();

    // Rechte Tür (am äußeren Ende befestigt)
    push();
    translate(gateX + gateWidth / 2, 0); // Basisposition des rechten Flügels
    rotate(radians(gateAngle));          // öffnet nach außen
    line(0, -gateLength, 0, 0);          // Linie nach oben, unten befestigt
    pop();
  }

  pop();
}
function prüfeZufriedenheit() {
 if (durchsagetestride && gameHours < 9 && bonierhalten === false) {
zufriedenheit += 5;
addToLog3("Announcement +5")
bonierhalten = true;
}
if (geöffnet || gameHours > 16) {

if(OP1){
let countOnPathreihe1 = figures.filter(fig => fig.path === pathreihe1).length;
let countOnPathreihe2 = figures.filter(fig => fig.path === pathreihe2).length;
let countOnPathreihe3 = figures.filter(fig => fig.path === pathreihe3).length;
let countOnPathreihe4 = figures.filter(fig => fig.path === pathreihe4).length;
let countOnPathreihe5 = figures.filter(fig => fig.path === pathreihe5).length;
let countOnPathreihe6 = figures.filter(fig => fig.path === pathreihe6).length;
let countOnPathreihe7 = figures.filter(fig => fig.path === pathreihe7).length;
let countOnPathreihe8 = figures.filter(fig => fig.path === pathreihe8).length;
let countOnPathreihe9 = figures.filter(fig => fig.path === pathreihe9).length;
let countOnPathreihe10 = figures.filter(fig => fig.path === pathreihe10).length;
  
  
  let countOnPath = figures.filter(fig => fig.path === path).length;
  
let allePersonen = [countOnPathreihe1,countOnPathreihe2,countOnPathreihe3,countOnPathreihe4,countOnPathreihe5,countOnPathreihe6,countOnPathreihe7,countOnPathreihe8,countOnPathreihe9,countOnPathreihe10];

let gesamtPersonen = allePersonen.reduce((sum, val) => sum + val, 0);

if (gatesopen && !geprüft && countOnPath > 20) {
if (gesamtPersonen >= 20) {
  addToLog3("+4 All seats taken");
  zufriedenheit += 4;
  vollbesetzt++;
} else if (gesamtPersonen > 15) {
  addToLog4("-2 A few spots available");
  zufriedenheit -= 2;

} else {
  addToLog4("-4 Plenty of spaces available");
  zufriedenheit -= 4;
}
  geprüft = true;
}

if (personenanz === 0 && !gruppeGeprüft && genutzteReihen.length > 0) {

  if (letzteGruppengröße <= 1) {
    genutzteReihen = [];
    gruppeGeprüft = true;
    letzteGruppengröße = 0;
    return;
  }
let maxErlaubteReihen = Math.ceil(letzteGruppengröße / 2);
let verwendeteReihen = genutzteReihen.length;

  if (verwendeteReihen > 1) {
    let minReihe = Math.min(...genutzteReihen);
    let maxReihe = Math.max(...genutzteReihen);
    let reihenAbstand = maxReihe - minReihe;

    if (reihenAbstand > maxErlaubteReihen - 1) {
      zufriedenheit -= 3;
      addToLog4("-3 Group positioned too far apart");
    }
  }
  genutzteReihen = [];
  gruppeGeprüft = true;
  letzteGruppengröße = 0;
}
} 
 
if(OP2){ 
if(keyIsDown(UP_ARROW) || keyIsDown(DOWN_ARROW)) {
if (cheatHoldTimer === null) cheatHoldTimer = millis();
if (millis() - cheatHoldTimer >= 800) {
    zufriedenheit -= 10;
    addToLog4("-10 KEYBOARD MISUSE");
    addToLog2("Do not hold down any keys!")
    cheatHoldTimer = millis(); // neu starten → alle 3 Sekunden erneut
  }
} else {cheatHoldTimer = null; }

if(strafebügel === true){
  zufriedenheit -= 3;
  addToLog4("-3");
  addToLog2("Pressed too hard!");
  strafebügel = false;
 setTimeout(() => {
 strafebügel = undefined;
}, 2000); 
}
if(dispatch && DispatchTimerOP !== null){
let Dispatchzeit = millis() - DispatchTimerOP;
if(Dispatchzeit > 60000){zufriedenheit -= 5; addToLog4("-5"); addToLog2("Very slow Dispatch");
} else if (Dispatchzeit > 45000){zufriedenheit -=2; addToLog4("-2"); addToLog2("Slow Dispatch")
} else if (Dispatchzeit < 40000){zufriedenheit +=3; addToLog3("+3 Dispatch");}
DispatchTimerOP = null;
}
}  
  
if(OP3){
if(dispatch && DispatchTimerOP !== null){
let Dispatchzeit = millis() - DispatchTimerOP;
if(Dispatchzeit > 50000) {zufriedenheit -= 5; addToLog4("-5"); addToLog2("Slow Dispatch");
} else if (Dispatchzeit < 40000) {zufriedenheit += 3; addToLog3("+3 Dispatch");}
DispatchTimerOP = null;
}
}
  

if (millis() - letzterZufriedenheitsCheck > intervallZufriedenheit) {
    letzterZufriedenheitsCheck = millis();
 fehlerMeldungen = [];

if(OP2 && random(100) < 8)  {
verbotenePerson = true;
}  
let abweichung = abs(realCount - clickCounter);
if (OP4 && abweichung >= 3) {zufriedenheit -= 5; fehlerMeldungen.push("Klick-Counter not correctly!");} 


  let countOnPathreihe1 = figures.filter(fig => fig.path === pathreihe1).length;
if(random(100) < 15 && OP3 && !Notausmanuell && !Offmodus && !schummler && countOnPathreihe1 > 0 && !Störung){
 let randomIndex = floor(random(figureTypes.length));
let randomImage = figureTypes[randomIndex];

let pathschummler = random() < 0.5 ? pathschummler1 : pathschummler2;

let newFigure = new Figure(randomImage, pathschummler, 0.5);
figures.push(newFigure);
schummler = true;
}
if (wetter >= 160 && wetter <= 205 && launch === true) {
zufriedenheit -= 15;
fehlerMeldungen.push("Operations continuing despite severe weather!");  
addToLog2("Deactivate the launch during severe weather! DANGER OF LIGHTNING STRIKE!");
if(random(100) < 20 && !Störung) { //Blitzeinschlag
Störung = true; blitzeinschlag++;
fehler6 = true; if(!flashblitz.isPlaying()) {flashblitz.play();}
addToLog("FAULT TRIGGERED! Perform fault diagnosis or\ncall a technician! 2");
addToLog2("SERVICE INTERRUPTED DUE TO A MALFUNCTION!");
}
}
if (wetter >= 160 && wetter <= 205 && durchsagewetter && !wetterbelohnung) {
zufriedenheit += 3; addToLog3("+3 Announcement"); wetterbelohnung = true;
}

    
if (Störung === true) { 
zufriedenheit -= 10;
fehlerMeldungen.push("A fault is active!");
    }
if (queue1Open === false && !Störung && geöffnet) {
      zufriedenheit -= 5;
fehlerMeldungen.push("A queue is closed!");  
}
if (queue2Open === false && !Störung && geöffnet) {
      zufriedenheit -= 5;
fehlerMeldungen.push("A queue is closed!");  
}    
if (queue3Open === false && !Störung && geöffnet) {
      zufriedenheit -= 5;
fehlerMeldungen.push("A queue is closed!");  
}  
 

if (Störung === true && durchsageStörung === true) { 
zufriedenheit += 5;
addToLog3("Announcement +5");
}    
  
      
    let relevantePfade = [path];

let countOnPath = figures.filter(fig => relevantePfade.includes(fig.path)).length;
//console.log("c", countOnPath)  
  let korrektMinuten; // Ziel-Minuten, die korrekt wären


if (countOnPath <= 50) { korrektMinuten = 5;
} else if (countOnPath <= 65) { korrektMinuten = 10;
} else if (countOnPath <= 80) { korrektMinuten = 15;
} else if (countOnPath <= 115) { korrektMinuten = 20;
} else if (countOnPath <= 130) { korrektMinuten = 25;
} else if (countOnPath <= 150) { korrektMinuten = 30;
} else if (countOnPath <= 180) { korrektMinuten = 35;
} else if (countOnPath <= 210) { korrektMinuten = 40;
} else if (countOnPath <= 250) { korrektMinuten = 45;
} else if (countOnPath <= 275) { korrektMinuten = 50;
} else if (countOnPath <= 300) { korrektMinuten = 55;
} else { korrektMinuten = 60;}
//console.log(korrektMinuten)
let differenz = waitTime - korrektMinuten;

if (abs(differenz) <= 5) {
  zufriedenheit += 2;
  achtungaktiv = false;
} else {
  zufriedenheit -= 7;
  achtungaktiv = true;

  if (differenz > 0) {
    fehlerMeldungen.push("Wait time display too high!");
  } else {
    fehlerMeldungen.push("Wait time display too low!");
  }
}
    

zufriedenheit = constrain(zufriedenheit, 0, 100);

if (zufriedenheit <= 19) {bewertung = bewertung - 5; bewertungerhalten = bewertungerhalten - 5;}
if (zufriedenheit >= 20 && zufriedenheit <= 39) {bewertung = bewertung - 3; bewertungerhalten = bewertungerhalten - 3;}
if (zufriedenheit >= 50 && zufriedenheit <= 69) {bewertung = bewertung + 2; bewertungerhalten = bewertungerhalten + 2;}
if (zufriedenheit >= 70 && zufriedenheit <= 89) {bewertung = bewertung + 3; bewertungerhalten = bewertungerhalten + 3;}
if (zufriedenheit >= 90) {bewertung = bewertung + 5; bewertungerhalten = bewertungerhalten + 5;}
 
 if (fehlerMeldungen.length > 0) {
    aktuelleFehlermeldung = random(fehlerMeldungen);
  } else {
    aktuelleFehlermeldung = ""; // Nichts anzeigen
  }  
  
  }
}
}
function zeigeZufriedenheit() {
  
 let count = bewertung / 100;
    bewertung = constrain(bewertung, 0, 100);
    noStroke();
    fill(212, 175, 55);
    rect(862, 16, 225 * count, 12);

}
function drawvideos(){
push();
if(!OP1) {
// Farbe je nach Status
let col = zustiegok ? color(200, 0, 0) : color(0, 200, 0);

// halbtransparentes Feld
fill(red(col), green(col), blue(col), 100); // transparent
stroke(col); // Rahmen NICHT transparent
strokeWeight(3);

// Rechteck mit runden Ecken
rectMode(CENTER);
rect(1530, 1560, 95, 40, 10);

// Text
noStroke();
fill(col);
textAlign(CENTER, CENTER);
textStyle(BOLD);
textSize(14);

if (!zustiegok) { text("OPEN", 1530, 1560);
} else {text("CLOSE", 1530, 1560);}
}


  
  
pop();   
 if(!effectsaktive || Störung) return;
  if(!videoTest.elt.ended){
videoTest.speed(0.7)
   push();
    translate(2820,1690);
  rotate(radians(345));
  image(videoTest, 0, 0, 300, 300);
  pop(); 
 push();
  translate(2870,2120);
  rotate(radians(180));
  scale(-1, 1);
   image(videoTest, 0, 0, 300, 300);
  pop(); 
 }
}
function updateWetter() {
  if (millis() - letzterWetterUpdate > 10000) { 
    letzterWetterUpdate = millis();
if (random() < 0.4) {wetter -= 5;
} else {wetter += 10;}

    if (wetter > 360) {wetter = 5;}
    if (wetter < 0) {wetter = 360;}
  }
if(!p5jstest){
if(wetter >= 110 && wetter <= 255 && !flashregen.isPlaying()){
  flashregen.play();
} 
}
if (wetter >= 160 && wetter <= 205 && neuesgewitter === true) {
neuesgewitter = false; anzgewitter++;}
if ((wetter < 35 || wetter > 330) && neuesgewitter === false) {
neuesgewitter = true;}

}
function zeichneWetter() {
  push();
  resetMatrix();

  // Clipping-Bereich festlegen: nur bis y = 42 sichtbar
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(0, 0, width, 64);
  drawingContext.clip();

  // Mittelpunkt als Drehzentrum setzen
  translate(550 + 60, 25 + 60);
  rotate(radians(wetter));
  imageMode(CENTER);
  image(wetterrad, 0, 0, 120, 120);

  drawingContext.restore();
  

  // Weißes Dreieck zeichnen (manuell platzierbar)
  fill(212,175,55);
  noStroke();
  // Spitze unten (z. B. bei 610, 140)
  triangle(605, 15, 615, 15,610, 27);  
pop();
}
function showeffects(){
 

  push();
  translate(1021, 1058);
  stroke(120, 60, 15);
  strokeWeight(10);
  // 🔹 Animation
  if (gateopen && torWinkel < 90) torWinkel += 1;
  if (!gateopen && torWinkel > 0) torWinkel -= 1;
  let laenge = 100;
  // 🔹 oberer Flügel (dreht um oberen Punkt)
  push();
  translate(0, 0); // oberer Fixpunkt
  rotate(radians(torWinkel));
  line(0, 0, 0, laenge);
  pop();
  // 🔹 unterer Flügel (dreht um unteren Punkt)
  push();
  translate(0, laenge * 2); // unterer Fixpunkt
  rotate(radians(-torWinkel));
  line(0, 0, 0, -laenge);
  pop();

  pop();

  push();
  translate(3110, 1945); // Position anpassen
  rotate(radians(171));   // damit es nicht mehr senkrecht ist

  stroke(0);
  strokeWeight(8);

  let laenge2 = 150;
 
  if (gate2open && torOffset < laenge2/2) torOffset += 2;
  if (!gate2open && torOffset > 0) torOffset -= 2;

  // oberer Teil (zieht sich nach oben zurück)
  line(0, 0, 0, laenge2/2 - torOffset);

  // unterer Teil (zieht sich nach unten zurück)
  line(0, laenge2, 0, laenge2/2 + torOffset);

  pop();
if(!effectsaktive) return;

if (gateopen) {
   push();
  imageMode(CENTER);
  image(blauerkreis, 1142, 1170, 400, 400)
  pop();
}
if(gate2open && frameCount % 60 === 0){image(weißerkreis, 2797, 2040, 50, 50);}
if(effekt1 && frameCount % 60 === 0){image(weißerkreis, 339, 1602, 50, 50);}
if(effekt4 && (frameCount % 60 === 0 || frameCount % 60 === 20 || frameCount % 60 === 40)){image(weißerkreis, 2782, 1771, 300, 300);}
  push(); 
   imageMode(CENTER);
  if(effekt2){
  image(blauerkreis, 617, 1759, 200, 200);
  image(blauerkreis, 701, 1959, 200, 200);
  image(blauerkreis, 909, 2154, 200, 200);
  } 
  
  if (fadeIn) {
    alphaWert += 5; 
    if (alphaWert >= 255) fadeIn = false;
  } else {
    alphaWert -= 5; 
    if (alphaWert <= 0) fadeIn = true; 
  }

  tint(255, alphaWert); 
  if(effekt3){
  image(roterkreis, 1541, 2026, 100, 100); 
  image(roterkreis, 1577, 2202, 100, 100); //breich3
  image(roterkreis, 2615, 2110, 100, 100);
  image(roterkreis, 2419, 1778, 100, 100);
  image(roterkreis, 1942, 2062, 200, 200);
  image(roterkreis, 2347, 1992, 200, 200);  
  image(roterkreis, 2707, 1932, 200, 200);
  } 
  if(effekt1){
  image(blauerkreis, 600, 1062, 100, 100); //bereich1
  image(roterkreis, 371, 1248, 50, 50);
  image(roterkreis, 500, 1719, 100, 100);
  }
  if(effekt2){
  image(roterkreis, 756, 2117, 100, 100); //bereich2
  image(roterkreis, 1089, 2259, 100, 100);
  }
    noTint(); 
pop();
}
function drawtransfertrack(){
 
  if(bewegungssperre){
  if (!bewegungsperretimer) bewegungsperretimer = millis();  
  if (millis() - bewegungsperretimer > 10000) {
  bewegungssperre = false; bewegungsperretimer = undefined; 
  }
  }
  push();
  imageMode(CENTER);
  
  if(position0 === false) targettransferY = 1212;
  if(position1 === false) targettransferY = 695; 
  if(position2 === false) targettransferY = 532; 
  if(position3 === false) targettransferY = 362;

  let speed = 2;

  if (transferY < targettransferY) transferY += speed;
  if (transferY > targettransferY) transferY -= speed;

  if (abs(transferY - targettransferY) < speed) {
    transferY = targettransferY;

    if (position0 === false) position0 = true;
    if (position1 === false) position1 = true;
    if (position2 === false) position2 = true;
    if (position3 === false) position3 = true;
  }
  if (!opPanelVisible){
  image(transfertrack, 3460, transferY, 920, 183); 
 } else {
   resetMatrix();
   if(position0 && !telefon) image(transfermini, 772, 473, 100, 15)
   if(position1 && !telefon) image(transfermini, 772, 440, 100, 15)
   if(position2 && !telefon) image(transfermini, 772, 415, 100, 15)
   if(position3 && !telefon) image(transfermini, 772, 393, 100, 15)
 if(!transferaktiv && !telefon){
fill(100, 100, 100, 200);
noStroke();
rectMode(CENTER);
rect(740, 460 , 290, 270);

// Text
fill(0); // graue Schrift
textAlign(CENTER, CENTER);
textSize(24);
textStyle(BOLD);
text("DISPLAY BLOCKED", 740, 460);  
textSize(15);
text("Transfer track power\nsupply interrupted!", 740, 500);   
 }
 
 
 }
  pop();
}

class TrainRow {
  constructor(image, path, speed, startPos = 0, rowName, trainID, offsetY, inposition) {
    this.image = image;
    this.path = path;
    this.speed = speed;
   this.targetSpeed = speed;  // Zielgeschwindigkeit
this.acceleration = 0.03; 

      this.stopTimer = 0;  // Speichert, wann der Zug wieder 
this.isStopped = false; // Ob der Zug gerade anhält
  this.angle = PI;  // immer zuerst sicher initialisieren

    this.currentPos = Math.floor(startPos);
    this.progress = startPos - this.currentPos;
    this.x = lerp(path[this.currentPos].x, path[this.currentPos + 1].x, this.progress);
    this.y = lerp(path[this.currentPos].y, path[this.currentPos + 1].y, this.progress);
    this.inCurve = false;
    this.curveCenter = null;
    this.curveAngle = 0;
    this.offset = startPos;
    this.trainID = trainID;
      this.isVisible = true;
  this.scale = 1;
this.bounceActive = false;
this.bounceTriggered = false;
this.bounceStartTime = 0;
this.bounceStartDelay = 0;
this.row = rowName;  // Neue Eigenschaft für den Namen der Reihe
this.backward = false; // default: vorwärts
this.hasFlipped = false;
this.forceSpeed = false;
this.forceSpeedTimeout = null;
this.bügel1 = false;
this.bügel2 = false;
this.bügel3 = false;
this.bügel4 = false;
this.bügel5 = false;
this.bügel6 = false;
this.bügel7 = false;
this.bügel8 = false;
this.bügel9 = false;
this.bügel10 = false;
this.bügel11 = false;
this.bügel12 = false;
this.bügel13 = false;
this.bügel14 = false;
this.bügel15 = false;
this.bügel16 = false;
this.bügel17 = false;
this.bügel18 = false;
this.bügel19 = false;
this.bügel20 = false;
this.offsetY = offsetY;
this.inposition = inposition;
this.besetzt = false;
    }

update(speedOverride = null) {
   if (!this.isVisible) return;

let waypoint = this.path[this.currentPos];

// this.checkBounceAnimation();
if (waypoint?.speed !== undefined) {
if (this.forceSpeed) {
this.targetSpeed = 1;
} else { 
this.targetSpeed = waypoint.speed;
    }
}

if (this.trainID === 1 || this.trainID === 2 || this.trainID === 3 || this.trainID === 4) {
    let train = trains.find(t => t[0].trainID === this.trainID); // Eigenen Zug finden
    let firstRow = train[4]; 

    if (this.row === "reihe1") {
        let isNewStop = !firstRow.isAtStop && waypoint?.timer !== undefined && firstRow.hasLeftStop !== false;

        if (isNewStop) {
            firstRow.stopTimer = millis() + waypoint.timer;
            firstRow.hasStopped = true;
            firstRow.targetSpeed = 0;
            firstRow.isAtStop = true;
            firstRow.hasLeftStop = false;
            
        }

        if (firstRow.hasStopped && millis() < firstRow.stopTimer) {
            train.forEach(row => {
                row.speed = 0;
                row.targetSpeed = 0;
            });
            return;
        }

        if (firstRow.hasStopped && millis() >= firstRow.stopTimer) {
           // console.log(`✅ Zug ${this.trainID}: Timer vorbei, Zug fährt weiter`);
            train.forEach(row => {
                if (waypoint?.speed !== undefined) {
                    row.targetSpeed = waypoint.speed;
                }
            });
            firstRow.stopTimer = null;
            firstRow.hasStopped = false;
            firstRow.isAtStop = false;

            setTimeout(() => {
                firstRow.hasLeftStop = true;
            }, 8000);
        }
    }
}

// Liste der Punkte, an denen acceleration deaktiviert ist
if (["H8.5"].includes(this.path[this.currentPos].name)) {
    this.speed = this.targetSpeed;  // Sofortige Änderung der Geschwindigkeit
} else {
    // Geschwindigkeit sanft anpassen
    if (this.speed < this.targetSpeed) {
        this.speed = min(this.speed + this.acceleration, this.targetSpeed);
    } else if (this.speed > this.targetSpeed) {
        this.speed = max(this.speed - this.acceleration, this.targetSpeed);
    }
}


let speed = speedOverride !== null ? speedOverride : this.speed;

handleBlockStatus(this);





  if ((!this.backward && this.currentPos < this.path.length - 1) ||(this.backward && this.currentPos > 0)) {
let current = this.path[this.currentPos];
let next = this.backward ? this.path[this.currentPos - 1] : this.path[this.currentPos + 1];




   
 if (this.path === pathtrain && waypoint.name === "T16") {
            gate2open = false;
            this.path = pathtrainback;
            this.currentPos = 0;
            this.x = this.path[0].x;
            this.y = this.path[0].y;
            return;
        }
 if (this.path === pathtrain && waypoint.name === "T14.1" && this.row === "reihe5") { 
if (videoTest.elt.paused && launch) {
  videoTest.play();
setTimeout(() => {gate2open = true;}, 4000);
setTimeout(() => {effekt4 = true;}, 6000);
}    
 }
    
 if (this.path === pathtrain && waypoint.name === "T6.1" && this.row === "reihe1") {   
 ausstiegkomplett = false;
  zugangekommen2 = false;
 freigabe = false;
 }
 if (this.path === pathtrain && waypoint.name === "T11" && this.row === "reihe2" && gateopen) {   
 gateopen = false; anzdispatches ++;
 }


bewegungok = true;
for (let train of trains) {
  for (let row of train) {
    let waypoint = row.path[row.currentPos];
if (waypoint && (waypoint.name === "T4" || (waypoint.name === "T6.1" && row.row === "reihe1") || (waypoint.name === "T3" && row.row !== "reihe1"))) {    
      bewegungok = false;
      break;
    }
  }
  if (!bewegungok) break;
}

    
if (this.path === pathtrain && waypoint.name === "T10" && this.row === "reihe1") { effekt1 = true; }
if (this.path === pathtrain && waypoint.name === "T11" && this.row === "reihe5") { effekt1 = false; }
if (this.path === pathtrain && waypoint.name === "T11" && this.row === "reihe1") { effekt2 = true; }   
if (this.path === pathtrain && waypoint.name === "T13" && this.row === "reihe5") { effekt2 = false; }
if (this.path === pathtrain && waypoint.name === "T13" && this.row === "reihe1") { effekt3 = true; }   
if (this.path === pathtrain && waypoint.name === "T15.1" && this.row === "reihe5") { effekt3 = false; effekt4 = false;}    
if(!p5jstest) {
if (waypoint.name === "T2" && this.row === "reihe1" && !flashbrake.isPlaying()) { flashbrake.play();} 
if (waypoint.name === "T2" && this.row === "reihe2" && !flashschluss.isPlaying() && !flashdispatch1.isPlaying() && !flashdispatch2.isPlaying() && !Offmodus && (this.trainID === 1 || this.trainID === 3)) { flashschluss.play();} 
}
if (waypoint.name === "T6.1" && this.row === "reihe1" && !klacksound.isPlaying() && this.inposition === 0 && millis() - cooldownclack1 >= 15000) {klacksound.play(); cooldownclack1 = millis();}
if (waypoint.name === "T7.1" && this.row === "reihe1" && !klacksound.isPlaying() && this.inposition === 0 && millis() - cooldownclack2 >= 15000) {klacksound.play(); cooldownclack2 = millis();}
    
let alleFrei = true;
for (let train of trains) {
  for (let row of train) {
    if (row.besetzt) alleFrei = false;
  }
}
if (alleFrei) {nichtsbesetzt = true;} else {nichtsbesetzt = false;}
   
if (waypoint.name === "T5" || waypoint.name === "T6") {
if(movemodus === 1 && (position1 === false || position2 === false || position3 === false)) { this.offsetY -= 2; }
if(movemodus === 2 && (position0 === false || position1 === false || position2 === false)) { this.offsetY += 2; }   
}
if(waypoint.name === "T8") {
this.offsetY = 0;
}
    

if(waypoint.name === "T6" && this.backward === true && this.row === "reihe1"){
   let train = trains.find(t => t[0].trainID === this.trainID);
    if (train) {
   train.forEach(row => row.backward = false);
   train.forEach(row => row.inposition = 0);
   train.forEach(row => row.speed = 0);
      }
   }


// Handhabung von Kurven
      if (next.type === "curve" && !this.inCurve) {
    this.inCurve = true;
    this.curveRadius = next.radius;
    this.curveCenter = { x: next.cx, y: next.cy };

    // Berechne aktuellen Winkel zur Kreismitte
    this.curveAngle = Math.atan2(this.y - next.cy, this.x - next.cx);

    
let endX = next.x;
let endY = next.y;
this.targetAngle = Math.atan2(endY - next.cy, endX - next.cx);


    // Berechne minimale Winkeldifferenz
   let angleDiff = this.targetAngle - this.curveAngle;




if (angleDiff > PI) angleDiff -= TWO_PI;
if (angleDiff < -PI) angleDiff += TWO_PI;

this.curveDirection = angleDiff > 0 ? 1 : -1;

}

if (this.inCurve) {
    this.curveAngle += this.curveDirection * speed / this.curveRadius;

    // Neue x/y Position auf Kreisbahn
    this.x = this.curveCenter.x + Math.cos(this.curveAngle) * this.curveRadius;
    this.y = this.curveCenter.y + Math.sin(this.curveAngle) * this.curveRadius;

    // Rotation des Zuges
    let targetRot = this.curveAngle + (this.curveDirection === 1 ? HALF_PI : -HALF_PI);
    let angleDiff = targetRot - this.angle;
    if (angleDiff > PI) angleDiff -= TWO_PI;
    if (angleDiff < -PI) angleDiff += TWO_PI;
    this.angle += constrain(angleDiff, -0.1, 0.1);
let doneDiff = this.targetAngle - this.curveAngle;

// Normalisiere Winkel auf Bereich [-PI, PI]
if (doneDiff > PI) doneDiff -= TWO_PI;
if (doneDiff < -PI) doneDiff += TWO_PI;

// Bei Rechtskurven (curveDirection = -1) umdrehen
doneDiff *= this.curveDirection;

// Rückwärtsfahrt berücksichtigen
if (this.backward) doneDiff = -doneDiff;

// Wenn der Winkel (Richtungsbereinigt) nahe 0 ist → fertig
if (doneDiff < 0.05) {
    this.inCurve = false;
    if (this.backward) {
        this.currentPos--;
    } else {
        this.currentPos++;
    }
}

} else {
    // Dein bestehender Code bleibt hier unverändert
    if (this.backward && !this.hasFlipped) {
        this.angle += PI;
        this.hasFlipped = true;
    } else if (!this.backward && this.hasFlipped) {
        this.angle -= PI;
        this.hasFlipped = false;
    }

   

    let dx = next.x - this.x;
    let dy = next.y - this.y;
    let dist = sqrt(dx * dx + dy * dy);

    if (dist < abs(speed)) {
        if (this.backward) {
            this.currentPos--;
        } else {
            this.currentPos++;
        }
    } else {
        let targetAngle = Math.atan2(dy, dx);
        let angleDiff = targetAngle - this.angle;
        if (angleDiff > PI) angleDiff -= TWO_PI;
        if (angleDiff < -PI) angleDiff += TWO_PI;

        let rotationSpeed = 0.1;
        this.angle += constrain(angleDiff, -rotationSpeed, rotationSpeed);

        this.x += cos(this.angle) * speed;
        this.y += sin(this.angle) * speed;
    }
}

    } else {
    this.isVisible = false;
    this.handleTrainDespawn();
}


}


   
draw() {
  if (!this.isVisible) return;

  push();
 translate(this.x, this.y + (this.offsetY || 0));
 let drawAngle = this.angle + PI / 2;
 if (this.backward) {
  drawAngle += PI;
}

  rotate(drawAngle);
  scale(this.scale || 1);
  imageMode(CENTER);

 if (this.image === reihe1){
    image(this.image, 0, 0, 110, 220);
} else{
  image(this.image,0,0,110,200);
}


  pop();
}

startForceSpeed(duration = 1000) {
  this.forceSpeed = true;
  if (this.forceSpeedTimeout) {
clearTimeout(this.forceSpeedTimeout); // Vorherigen Timer abbrechen
  }

  this.forceSpeedTimeout = setTimeout(() => {
    this.forceSpeed = false;
    this.forceSpeedTimeout = null;
  }, duration);

}


handleTrainDespawn() {
    // Alle Reihen dieses Zugs finden (im train-Array oder global verfügbar)
    let trainRows = trains.find(t => t[0].trainID === this.trainID); // dein Array mit allen Reihen des Zugs
    if (!trainRows) return;

    // Alle sofort unsichtbar setzen
    trainRows.forEach(r => r.isVisible = false);

    // Minimal warten → schöner Effekt
    setTimeout(() => {
        trainRows.forEach(r => {

            // Nächsten Pfad bestimmen
            let currentIndex = pathOrder.indexOf(r.path);
            let nextIndex = (currentIndex + 1) % pathOrder.length;
            r.path = pathOrder[nextIndex];

            // Start am Anfang
            r.currentPos = 0;

            // ---- OFFSETS JE NACH REIHE ----
            if (r.row === "reihe5") r.offset = 0;
            if (r.row === "reihe4") r.offset = 0.16;
            if (r.row === "reihe3") r.offset = 0.32;
            if (r.row === "reihe2") r.offset = 0.48;
            if (r.row === "reihe1") r.offset = 0.65;

            // ---- Zwischen Punkt 0 und 1 interpolieren ----
            let A = r.path[0];
            let B = r.path[1];
            let t = r.offset;

            r.x = A.x + (B.x - A.x) * t;
            r.y = A.y + (B.y - A.y) * t;
            r.speed = A.speed || 0;

            // Winkel berechnen
            //r.angle = Math.atan2(B.y - r.y, B.x - r.x);
            r.angle = -10;
            // Sichtbar machen
            r.isVisible = true;
        });
    }, 30);
}
}
   

function draw() {
  background(200);
// Kamera anpassen und Hintergrund zeichnen
translate(width / 2, height / 2);
  scale(zoom);
  translate(-offsetX, -offsetY);
 
const img = imgs[currentBackground];

let scaleFactor = 1; // 130% Größe
image(img, 0, 0, img.width * scaleFactor, img.height * scaleFactor);

let maxTimeMinutes = 21 * 60; 


if (timeRunning) {
  let delta = millis() - lastUpdateMillis;
  gameTimeMinutes += delta / (1000 * timeMultiplier);
  lastUpdateMillis = millis();
}

if (gameTimeMinutes >= maxTimeMinutes) {
  gameTimeMinutes = maxTimeMinutes;
  timeRunning = false;
}

if (auswertung) {
  push();
  resetMatrix();
  pause = true;

  // Hintergrund (leicht abgedunkelt)
  fill(0, 0, 0, 220);
  rect(0, 0, 1200, 700);

  // Zentrales Panel
  let px = 200;
  let py = 90;
  let pw = 800;
  let ph = 520;

  // Schatten
  noStroke();
  fill(0, 0, 0, 120);
  rect(px + 6, py + 6, pw, ph, 20);

  // Panel
  fill(18);
  rect(px, py, pw, ph, 20);

  // Goldene Akzentlinie oben
  stroke(212, 175, 55);
  strokeWeight(3);
  line(px + 40, py + 60, px + pw - 40, py + 60);

  noStroke();
  textAlign(CENTER, CENTER);

  // Sterne bestimmen
  let sterne = 0;
  if (bewertung >= 30 && bewertung < 60) sterne = 1;
  else if (bewertung >= 60 && bewertung < 80) sterne = 2;
  else if (bewertung >= 80) sterne = 3;

  // Titel
  fill(212, 175, 55);
  textSize(36);
  text("CONGRATULATIONS", 600, py + 35);

  textSize(22);
  fill(240);
  text("You mastered this day.", 600, py + 90);
  textSize(15)
  text("If you were logged in, your progress has just been credited to your CoasterControls account.", 600, py + 120);
  // Bewertungsbox
  fill(30);
  rect(450, py + 140, 300, 70, 12);

  fill(212, 175, 55);
  textSize(20);
  text("EVALUATION", 600, py + 160);

  textSize(26);
  text(bewertung + " / 100", 600, py + 190);

  // Sterne-Bereich
  fill(212, 175, 55);
  textSize(42);
  if (sterne > 0) {
    text("★".repeat(sterne), 600, py + 250);
  } else {
    textSize(18);
    fill(180);
    text("Things will go better tomorrow – hang in there.", 600, py + 250);
  }
textSize(20);
 text("Count Dispatches: " + anzdispatches, 600, 375)
 
  imageMode(CENTER);
  image(icon1, 520, 425, 55, 55);
  image(icon2, 600, 425, 55, 55);
  image(icon3, 680, 425, 55, 55);
  // Trennlinie unten
  stroke(80);
  strokeWeight(1);
  line(px + 60, py + 380, px + pw - 60, py + 380);
  noStroke();

  // Footer-Text
  fill(170);
  textSize(16);
  text("Thank you for playing FLASH–THE SIM!", 600, py + 420);

  textSize(14);
  text("Not enough roller coaster action yet?", 600, py + 450);
  text("You can find more games on CoasterControls.com.", 600, py + 470);

  pop();
}

if(pause) {
push();
resetMatrix();
if(!auswertung) image(pauseimg, 0, -40, 1230, 750);
if(!p5jstest) {flashhintergrund.setVolume(0);}
pop();
return;
}






if (opPanelVisible) { //OPpanel anzeigen
    push();
    resetMatrix();
    imageMode(CORNER);
    const opPanelWidth = 1130; 
    const opPanelHeight = 650; 
    image(opPanelImg, width / 2 - opPanelWidth / 2, height / 2 - opPanelHeight / 2 + 18, opPanelWidth, opPanelHeight);
  drawAllHealthBars();
 displayGameLog();
   
  if (aktuelleFehlermeldung !== "") {
  fill(248, 44, 0); 
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(20);
  text(aktuelleFehlermeldung, 345, 572);
}  else {
  fill(0, 128, 0); 
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(20);
  text("No active errors! Keep it up!", 345, 572);
} 
 
  noFill();
  stroke(0, 255, 0, 150); // Leuchtendes Grün mit Transparenz
  strokeWeight(6);        // Dickere Kontur für Schimmer
  rectMode(CORNER);       // Standard-Modus

 noFill();
stroke(0, 255, 0, 150);  // leuchtendes Grün mit Transparenz
strokeWeight(6);


 if (techniker1 || sicherheitsdienst || notarzt || feuerwehr) {
let verstricheneZeit = millis() - technikerStart;
let balkenBreite = map(verstricheneZeit, 0, 25000, 0, 120); 
    fill(41,49,51);
    stroke(180);
    strokeWeight(2);
   rect(940, 220, 120, 20); 
    noStroke();
    fill(113, 16, 15); //dunkles rot
    rect(940, 220, constrain(balkenBreite, 0, 120), 20);  
  } 
     
 
 if (diagnoseläuft) {
let verstricheneZeit = millis() - diagnoseStart;
let balkenBreite = map(verstricheneZeit, 0, 10000, 0, 120); 
    fill(41,49,51);
    stroke(180);
    strokeWeight(2);
   rect(940, 220, 120, 20); 
    noStroke();
    fill(19, 81, 216);
    rect(940, 220, constrain(balkenBreite, 0, 120), 20); 
  }     

if (frameCount % 60 < 30 && Notausmanuell) { // blinkt im 1-Sekunden-Takt (30 Frames an, 30 aus)
fill(255, 0, 0, 100); // halbtransparentes Rot
noStroke();
ellipse(155, 181, 80, 80); 
  }
pop();  
}

if (homescreen) {
push();
resetMatrix();
image(homescreenimg, 0, -40, 1200, 750); 
fill(255); 
textSize(15);
text("Version 1.1.0", 90, 15);
if (popupText !== "" && millis() < popupExpire) {
   push();
  resetMatrix();
    noStroke();
    fill(255,165,0);
    textStyle(BOLD);
  textSize(24);
  text(popupText, 220, 630);
  pop();
}
drawingContext.letterSpacing = "4px";
  Gamecode = input.value();
  textStyle(BOLD);
  fill(255);
  textSize(24);
  text(Gamecode, 705, 635);
 

  pop();

  return;
}
if (karriereplan) {
push();
resetMatrix();
image(karriereplanpic, 0, -40, 1200, 740); 
karrieremodus() 
textAlign(CENTER, CENTER);


  if (popupText !== "" && millis() < popupExpire) {
   push();
  resetMatrix();
    noStroke();
    fill(255,165,0);
    textStyle(BOLD);
  textSize(24);
  text(popupText, 600, 640);
  pop();
}
pop();

  push();
  resetMatrix();
  fill(255,255,255);
  stroke(212,175,55);
  strokeWeight(3);
  rect(sliderX, sliderY, 10, 30);
  timeMultiplier = map(sliderX, sliderMin, sliderMax, 5, 1.5);
  rect(slider2X, slider2Y, 10,30);
  respawntime = round(map(slider2X, slider2Min, slider2Max, 0, 30));
  rect(slider3X, slider3Y, 10,30);
  störungscheck = round(map(slider3X, slider3Min, slider3Max, 180000, 40000));

  fill(0,128,0);
if(tastatur){
ellipse(873, 408, 20 ,20);
} else {ellipse(873, 444, 20,20);}

if(tagesabschluss === 1){
ellipse(625, 526, 20,20); 
} else if (tagesabschluss === 2){
ellipse(625, 563, 20,20);
} else {ellipse(625, 600, 20,20);}
  
  noStroke();  

if(icon1){image(icon1, 241, 422, 49, 49);}
if(icon2){image(icon2, 241, 489, 49, 49);}
if(icon3){image(icon3, 241, 554, 49, 49);}
  pop();
 //drawhelp(); 
if(!p5jstest) {flashhintergrund.setVolume(0);} 
  return;
}



  
let transformedMouseX = (mouseX - width / 2) / zoom + offsetX;
let transformedMouseY = (mouseY - height / 2) / zoom + offsetY;
 drawtelefon();
 if(devmode){
 push();
fill(255, 0, 132);

resetMatrix();
text(mouseX, 600, 300);
text(mouseY, 600, 350);

pop();
 }
  
  
  if (devmode) {
  fill(233);
  textSize(50);
  text(`Transformed Mouse X: ${Math.round(transformedMouseX)}`, 1250, height + 550);
  text(`Transformed Mouse Y: ${Math.round(transformedMouseY)}`, 1250, height + 580);

  
   
    text(`Transformed Mouse X: ${Math.round(transformedMouseX)}`, 1500, height + 1450);
  text(`Transformed Mouse Y: ${Math.round(transformedMouseY)}`, 1500, height + 1480);

  

    text(`Transformed Mouse X: ${Math.round(transformedMouseX)}`, 4800, height + 800);
  text(`Transformed Mouse Y: ${Math.round(transformedMouseY)}`, 4800, height + 850);
 
   
   fill(100, 200, 100);
  push();
  resetMatrix();
  fill(100, 200, 100);
 fill(0, 128, 0); 
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(50);
   pop(); 
  }

  for (let figure of figures) {
    figure.update();
  }

let countOnPathreihe1 = figures.filter(fig => fig.path === pathreihe1).length;
let countOnPathreihe2 = figures.filter(fig => fig.path === pathreihe2).length;
let countOnPathreihe3 = figures.filter(fig => fig.path === pathreihe3).length;
let countOnPathreihe4 = figures.filter(fig => fig.path === pathreihe4).length;
let countOnPathreihe5 = figures.filter(fig => fig.path === pathreihe5).length;
let countOnPathreihe6 = figures.filter(fig => fig.path === pathreihe6).length;
let countOnPathreihe7 = figures.filter(fig => fig.path === pathreihe7).length;
let countOnPathreihe8 = figures.filter(fig => fig.path === pathreihe8).length;
let countOnPathreihe9 = figures.filter(fig => fig.path === pathreihe9).length;
let countOnPathreihe10 = figures.filter(fig => fig.path === pathreihe10).length;
let countOnPathSR = figures.filter(fig => fig.path === pathSR).length;
let countOnPath = figures.filter(fig => fig.path === path).length;
let countOnPathFR = figures.filter(fig => fig.path === pathFR).length;

if(VLzuteilung && !OP1) {VVopen = true;}
 if(!OP1) { 
if (!gatesopen) {

  if (aktuelleReihe === 0 && zustiegok) {aktuelleReihe = 1; NNopen = true; SSopen = true; FFopen = true;}
 
  
  if (aktuelleReihe > 10 || aktuelleReihe < 1 || !zustiegok) {
    NNopen = false; SSopen = false; FFopen = false; VVopen = false;
  } else {

  let countAktuell = 0;
  if (aktuelleReihe === 1) countAktuell = countOnPathreihe1;
  if (aktuelleReihe === 2) countAktuell = countOnPathreihe2;
  if (aktuelleReihe === 3) countAktuell = countOnPathreihe3;
  if (aktuelleReihe === 4) countAktuell = countOnPathreihe4;
  if (aktuelleReihe === 5) countAktuell = countOnPathreihe5;
  if (aktuelleReihe === 6) countAktuell = countOnPathreihe6;
  if (aktuelleReihe === 7) countAktuell = countOnPathreihe7;
  if (aktuelleReihe === 8) countAktuell = countOnPathreihe8;
  if (aktuelleReihe === 9) countAktuell = countOnPathreihe9;
  if (aktuelleReihe === 10) countAktuell = countOnPathreihe10;
    // 🔴 Sonderfall: normale Schlange leer → Singles füllen komplett
if (countOnPath === 0 && countOnPathSR > 0 && countAktuell < 2) {
  singlebenötigt = true;
}

 if (countAktuell === 1 && !entscheidungGetroffen) {

  entscheidungGetroffen = true;

if (countOnPath > 0 && random(100) < 65) {
    singlebenötigt = false; //kein Single

  } else if (countOnPathSR > 0) {
    singlebenötigt = true;

  // ⚫ niemand da → nächste Reihe
  } else {
    aktuelleReihe++;
    entscheidungGetroffen = false;
  }
}
if(aktuelleReihe === 1 && countOnPathFR < 1) { //keiner für erste Reihe da
  aktuelleReihe = 2;
}
    
 if (countAktuell >= 2) {
  aktuelleReihe++;
    
  singlebenötigt = false;
  entscheidungGetroffen = false;
}
}
} else {NNopen = false; SSopen = false; FFopen = false; VVopen = false;}}


let currentPoint = null;

if (this.path === pathtrain) {
    currentPoint = pathtrain[trainRow.currentPos]?.name;
} 
if (this.path === pathtrainback) {
    currentPoint = pathtrainback[trainRow.currentPos]?.name;
} 

 readytoremove = false;   
    // Geschwindigkeit an bestimmten Wegpunkten anpassen
   updateSpeedAtWaypoints(currentPoint, trainRow);
  
  for (let train of trains) {
    let firstRowSpeed = train[4].speed; // Geschwindigkeit der ersten Reihe speichern

    // Gehe durch alle Reihen des Zuges
    for (let row of train) {
        row.update(firstRowSpeed); // Alle Reihen benutzen die Geschwindigkeit der ersten
    }
}


if (geöffnet) {
spawnFigure(); // Figuren regelmäßig spawnen
spawnFigure2();
spawnFigure3();
}

managestörungen();

drawtransfertrack();
if(OP2) {updateOperatorMovement();}
if(OP2) {updateAktuellesFeld();}


  if (!opPanelVisible) {  

     for (let train of trains) {
        for (let i = 0; i < train.length; i++) { 
            let rowInstance = train[i]; 

            if ([pathtrainback, pathtrain].includes(rowInstance.path)) {
                rowInstance.draw();
               drawFakePassengers(rowInstance);
            drawRestraints(i, rowInstance);
            }
        }
    }

push();
translate(1317, 2148);
scale(0.43); 
imageMode(CENTER);
image(Verdeckung, 0, 0); //treppe
pop();
    
for (let figure of figures) {  
        if (figure.visible !== false) {
       
            figure.draw();  
        }  
    }  
   
if(OP2) {drawOperator();}
showeffects();

  }//wenn OPPanel nicht sichtbar ist  

drawGates();
  
  if (devmode) {
  let cx = 3916;
  let cy = 674;
  let radius = 493;
 
  // Kreis zeichnen
  noFill();
  stroke(200, 0, 0); // rot für gute Sichtbarkeit
  strokeWeight(2);
  ellipse(cx, cy, radius * 2, radius * 2);

  // Mittelpunkt markieren
  fill(0);
  noStroke();
  ellipse(cx, cy, 5, 5);

 let alleReihenPfad = [pathtrain, path, pathSR, pathtrainback, pathreihe1, pathreihe2, pathreihe3, pathreihe4, pathreihe5, pathreihe6, pathreihe7, pathreihe8, pathreihe9, pathreihe10, pathVL0, pathVLselect, pathVL, pathFR];

for (let pfad of alleReihenPfad) {
  for (let i = 0; i < pfad.length; i++) {
    fill(255, 0, 0);
    ellipse(pfad[i].x, pfad[i].y, 10, 10);
    textSize(12);
    fill(0);
    // Name und Koordinaten anzeigen
    text(`${pfad[i].name} (${pfad[i].x}, ${pfad[i].y})`, pfad[i].x + 10, pfad[i].y);
  }
}


  }
  noStroke();
  push();
  resetMatrix();
  fill(0, 0, 0);
  rect(0, 0, 1300, 10); //damit man die ränder nicht sieht
  //rect(0, 660, 1300, 10);
  rect(0, 0, 10, 680);
  pop();
  drawShortcutButtons(); 


if ((zugangekommen === true || zugangekommen === undefined) && !OP3) {
  // Nur beim ersten Frame, wenn der Zug ankommt
let train = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T9"));
if (zugangekommen === true && !dispatch && train) {
if (train[4].bügel1) {zugTimer = millis() - 6000;} else {zugTimer = millis();}
zugPhase = 0;        // Startphase
zugangekommen = undefined;
DispatchTimerOP = millis();
  }
if (zugTimer !== null) {


  let t = millis() - zugTimer; 

  if (t > 2000 && zugPhase === 0) {


  if (train) {
    train.forEach(row => {
for (let i = 1; i <= 20; i++) {
        row["bügel" + i] = true;}});
  }
  löschen = true;
  zugPhase = 1;
}

  if (t > 7000 && zugPhase === 1) {
    gatesopen = true;
    zugPhase = 2;
   löschen = false;
row1check = 0; row2check = 0; row3check = 0; row4check = 0; row5check = 0; row6check = 0; row7check = 0; row8check = 0; row9check = 0; row10check = 0;
  }

  if (t > 20000 && zugPhase === 2 && countOnPathreihe1 < 1 && countOnPathreihe2 < 1 && countOnPathreihe3 < 1 && countOnPathreihe4 < 1 && countOnPathreihe5 < 1 && countOnPathreihe6 < 1 && countOnPathreihe7 < 1 && countOnPathreihe8 < 1 && countOnPathreihe9 < 1 && countOnPathreihe10 < 1) {
  gatesopen = false; reiheQueue.length = 0
  aktuelleReihe = 0;
  peepsinrow1 = 0; peepsinrow2 = 0; peepsinrow3 = 0; peepsinrow4 = 0; peepsinrow5 = 0; peepsinrow6 = 0; peepsinrow7 = 0; peepsinrow8 = 0; peepsinrow9 = 0; peepsinrow10 = 0;
  if(!OP1) {NNopen = true;SSopen = true; FFopen = true;}
  zugPhase = 3;
  }
 
  
 if (t > 20000 && zugPhase === 3) {

  if (train) {

    // 🔹 Alle Bügel des Zuges in ein Array packen (für einfaches zufälliges Ausschalten)
    let buegelArray = [];
    train.forEach(row => {
      for (let i = 1; i <= 20; i++) {
        buegelArray.push(row["bügel" + i]);
      }
    });

    // 🔹 Indizes der offenen Bügel ermitteln
    let offeneIndizes = [];
    for (let i = 0; i < buegelArray.length; i++) {
      if (buegelArray[i] === true) offeneIndizes.push(i);
    }

    // 🔹 Zufällig einen offenen Bügel schließen
    if (offeneIndizes.length > 0 && random() < 0.3) {
      let zufallIndex = floor(random(offeneIndizes));
      buegelArray[zufallIndex] = false;
    }

    // 🔹 Änderungen zurück in die Rows schreiben
    let counter = 0;
    train.forEach(row => {
      for (let i = 1; i <= 20; i++) {
        row["bügel" + i] = buegelArray[counter];
        counter++;
      }
    });

    // 🔹 Prüfen, ob alle Bügel geschlossen sind
    let alleGeschlossen = buegelArray.every(b => b === false);
    if (alleGeschlossen) {
      zugPhase = 4;
    auslöserhin = true; 
      if(!OP2)  {rideOPready2 = true; }
    }
if(OP2){
if(train[4].bügel2 === false && row1check === 0) {row1check = 1;}
if(train[4].bügel4 === false && row2check === 0) {row2check = 1;}
if(train[3].bügel6 === false && row3check === 0) {row3check = 1;}
if(train[3].bügel8 === false && row4check === 0) {row4check = 1;}
if(train[2].bügel10 === false && row5check === 0) {row5check = 1;}
if(train[2].bügel12 === false && row6check === 0) {row6check = 1;}
if(train[1].bügel14 === false && row7check === 0) {row7check = 1;}
if(train[1].bügel16 === false && row8check === 0) {row8check = 1;}
if(train[0].bügel18 === false && row9check === 0) {row9check = 1;}
if(train[0].bügel20 === false && row10check === 0) {row10check = 1;}
}
  }

} 
  

if(OP2 && keyIsDown(13) && zugPhase === 4 && aktuellesFeld === 11 && row1check === 3 && row2check === 3 && row3check === 3 && row4check === 3 && row5check === 3 && row6check === 3 && row7check === 3 && row8check === 3 && row9check === 3 && row10check === 3 && !dispatchfehler && !Block1 && rideOPready && !verbotenePerson) {
if(rideOPready2 === false) {
if(random(100) < 20){
dispatchfehler = true;
} else {rideOPready2 = true; klick.play();}
} else if (rideOPready2 === undefined) {addToLog2("First, reset the dispatch at the other end of the station!");}
}
 
  
if (zugPhase === 4 && !Block1 && rideOPready && rideOPready2 === true && !Block2) {
  dispatch = true; gateopen = true;
  auslöserhin = false; zugPhase = 5;

row1check = 0; row2check = 0; row3check = 0; row4check = 0; row5check = 0; row6check = 0; row7check = 0; row8check = 0; row9check = 0; row10check = 0;
    if (!dispatchTimer) dispatchTimer = millis();
if(!p5jstest){
if(!flashdispatch1.isPlaying() && !flashdispatch2.isPlaying() && !flashschluss.isPlaying()){
if(random(100) < 35) {flashdispatch1.play();
} else {flashdispatch2.play();}}
}
} 
  
  if (millis() - dispatchTimer > 5000) {
      // Reset nach 5 Sekunden
    dispatch = false;
setTimeout(() => {
zugangekommen = false;
}, 5000); //extra zeit
      zugPhase = undefined;
      dispatchTimer = undefined;
      rideOPready = false;
       rideOPready2 = undefined;
      geprüft = false; //für zufriedenheit ob alle gates besetzt sind
  }
}
}
 
if ((zugangekommen2 === true || zugangekommen2 === undefined) && dualstation && !OP3){
if (zugangekommen2 === true) {
zugTimer2 = millis(); // Zeitpunkt merken
zugangekommen2 = undefined;
  }  
 let t = millis() - zugTimer2; 
let train = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T7"));

if (t > 2000 && train) {

train.forEach(row => {for (let i = 1; i <= 20; i++) {
row["bügel" + i] = true;}});
 
löschen2 = true;
}

if(t > 10000) {ausstiegkomplett = true;  löschen2 = false;}
}
  
if (zugangekommen === true && OP3) {
zugangekommen = undefined;
DispatchTimerOP = millis();
}
if ((zugangekommen2 === true || zugangekommen2 === undefined) && dualstation && OP3){
if (zugangekommen2 === true) {
zugTimer2 = millis(); // Zeitpunkt merken
zugangekommen2 = undefined;
  }  
 let t = millis() - zugTimer2; 
let train = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T7"));
let alleBügelAuf = train && train.every(row => {
  for (let i = 1; i <= 20; i++) {if (!row["bügel" + i]) {return false;}}
  return true;
});

if(t > 10000 && alleBügelAuf) {ausstiegkomplett = true;  löschen2 = false;}

} 
  
  
if(!opPanelVisible) drawvideos();
if(OP1) drawOP1();
if(OP3) drawOP3();
if(OP4 && !opPanelVisible) drawOP4();  

  drawFrame();
 
  // ** Uhrzeit-Anzeige **
 push();
resetMatrix();

let elapsedMinutes = Math.floor(gameTimeMinutes);
gameHours = Math.floor(elapsedMinutes / 60) % 24;
gameminutes = elapsedMinutes % 60;

   if (gameHours >= 9 && gameHours < 18) {
     geöffnet = true;
  } else {
    geöffnet = false;
  }
 if (gameHours >= 9 && gameHours < 12) {
    morgens = true;
  } else {
    morgens = false;
  }
  if (gameHours >= 12 && gameHours < 15) {
    mittags = true;
  } else {
    mittags = false;
  }
 if (gameHours >= 15 && gameHours < 18) {
    abends = true;
  } else {
    abends = false;
  }
 textStyle(BOLD); 
  fill(255);
  stroke(255);
  noStroke();
  textSize(39);
  textAlign(RIGHT, TOP);
  let timeString = nf(gameHours, 2) + "  " + nf(gameminutes, 2); 
  text(timeString, 393, 58);
   textStyle(NORMAL);
  pop();

  

if(!infomail){addToLog("Welcome to FLASH-THE SIM!\n-Trigger announcement 3!\n-Deactivate the block holds to move the trains!\n-Activate announcement 1 and activate the launch!\n-Start the test runs! 5"); infomail = true;}
  // ** Wartezeit-Anzeige **
  push();
  resetMatrix();
  fill(255,255, 255);
  noStroke();
  textSize(40);
  textAlign(CENTER, CENTER);
  text(waitTime, 745, 60);
  pop();

   push(); // Speichert den Zeichenkontext VOR möglichen Verschiebungen
  resetMatrix(); // Setzt alle Transformationen zurück
 zeigeZufriedenheit();
  pop(); // Setzt den Zeichenkontext zurück
if (Notaus) { //Notaus
    if (frameCount % 60 < 30) { // blinkt im 1-Sekunden-Takt (30 Frames an, 30 aus)
      push(); 
  resetMatrix();
     fill(255, 0, 0, 80); // halbtransparentes Rot
    noStroke();
    ellipse(250, 641, 50, 50); // größerer Lichtschein
      fill(255, 0, 0); // rot
      noStroke();
      ellipse(250, 641, 18, 18); // (x, y, Breite, Höhe)
  pop();
    }
}
if (Offmodus) { //op mode
    if (frameCount % 60 < 50) { 
      push(); 
  resetMatrix();
     fill(0, 200, 0, 80); 
    noStroke();
    ellipse(131, 641, 50, 50); // größerer Lichtschein
      fill(0, 200, 0); 
      noStroke();
      ellipse(131, 641, 18, 18); 
  pop();
    }
}
  
  if (achtungaktiv) {
  push();
  resetMatrix();
  imageMode(CENTER);
  image(achtung, 774, 58, 52, 58); 
  pop();
}
if (wetter >= 160 && wetter <= 205 && frameCount % 60 < 30) {
  push();
  resetMatrix();
  imageMode(CENTER);
  image(achtung, 560, 25, 52, 58); 
  pop();
}

figures = figures.filter(figur => figur.visible);
updateWetter();
zeichneWetter();

prüfeZufriedenheit();
zufriedenheit = constrain(zufriedenheit, 0, 100);
push();
resetMatrix();
 let c;
if (zufriedenheit <= 50) {
 c = lerpColor(color(255,0,0), color(255,255,0), map(zufriedenheit, 0, 50, 0, 1));

} else {
  c = lerpColor(color(255,255,0), color(0,200,0), map(zufriedenheit, 50, 100, 0, 1));
}

fill(c);
textSize(25);
textStyle(BOLD);   
textAlign(RIGHT,BOTTOM)
noStroke();
text(zufriedenheit, 517, 47);

  pop();
  
  
karrieremodus() 

if (popupText !== "" && millis() < popupExpire) {
  push();
  resetMatrix();

  let x = width / 2;
  let y = 90;

  textSize(26);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);

  // ------------------------
  // Hauptfeld (eckiges Rechteck)
  // ------------------------
  let w = textWidth(popupText) + 180;
  let h = 60;

  // Grauer Farbverlauf für Füllung
  let ctx = drawingContext;
  let grad = ctx.createLinearGradient(x, y - h/2, x, y + h/2);
  grad.addColorStop(0, "#202020"); // dunkelgrau oben
  grad.addColorStop(1, "#555555"); // hellgrau unten
  ctx.fillStyle = grad;

  noStroke();
  rectMode(CENTER);
  rect(x, y, w, h); // eckiges Rechteck

  // ------------------------
  // Dunkelgrauer Rahmen außen
  // ------------------------
  stroke("#1a1a1a"); // dunkelgrau
  strokeWeight(4);
  noFill();
  rect(x, y, w, h);

  // ------------------------
  // Feiner hellblauer LED-Streifen innen
  // ------------------------
  let inset = 4; // Abstand vom Rand
  stroke(100, 200, 255, 220); // hellblau
  strokeWeight(2); // dünner LED-Streifen
  drawingContext.shadowBlur = 12;
  drawingContext.shadowColor = color(100, 200, 255);

  noFill();
  rect(x, y, w - inset*2, h - inset*2);
  drawingContext.shadowBlur = 0;

  // ------------------------
  // Hexagon-Info oben (bleibt unverändert)
  // ------------------------
  let infoSize = 42;
  fill(80);
  stroke(100, 200, 255);
  strokeWeight(2);
  drawingContext.shadowBlur = 15;
  drawingContext.shadowColor = color(100, 200, 255);

  beginShape();
  for (let i = 0; i < 6; i++) {
    let angle = TWO_PI / 6 * i - PI/6;
    let px = x + cos(angle) * infoSize/2;
    let py = y - h/2 - 30 + sin(angle) * infoSize/2;
    vertex(px, py);
  }
  endShape(CLOSE);

  drawingContext.shadowBlur = 0;
  noStroke();
  fill(200, 220, 250);
  textSize(16);
  text("ℹ", x, y - h/2 - 30);

  // ------------------------
  // Text
  // ------------------------
  fill(220);
  textSize(20);
  text(popupText, x, y);

  pop();
}
  
  
if (popupActive && popupText3 !== "") {
  push();
  resetMatrix();
  
  let x = 550;
  let y = popup3Y;

  // Text messen, um Hintergrundgröße zu bestimmen
  textSize(22);
  textStyle(BOLD);
  let paddingX = 20;
  let paddingY = 10;
  let w = textWidth(popupText3) + paddingX * 2;
  let h = 30 + paddingY * 2;  

  // --------------------
  // Hintergrund zeichnen
  // --------------------
  rectMode(CENTER);
  noStroke();
  fill(0, 128, 0, 180); // dunkles, leicht transparentes Grün
  rect(x, y, w, h, 10);  // runde Ecken mit Radius 10

  // --------------------
  // Text zeichnen
  // --------------------
 let scaleFactor = 1 + 0.05 * sin(frameCount * 0.2);
push();
translate(x, y);
scale(scaleFactor);
 fill(180, 255, 180); // hellgrün
 textAlign(CENTER, CENTER);
text(popupText3, 0, 0);
pop();
  pop();

  popup3Y -= 0.5; // leicht schneller nach oben

  if (popup3Y <= 0) {
    popupText3 = "";
    popupActive = false;
  }
}

if (popupActive2 && popupText4 !== "") {
  push();
  resetMatrix();
  
  let x = 550;
  let y = popup4Y;

  // Text messen, um Hintergrundgröße zu bestimmen
  textSize(22);
  textStyle(BOLD);
  let paddingX = 20;
  let paddingY = 10;
  let w = textWidth(popupText4) + paddingX * 2;
  let h = 30 + paddingY * 2;  

  rectMode(CENTER);
  noStroke();
  fill(128, 0, 0, 180); // dunkles Rot, leicht transparent
  rect(x, y, w, h, 10);  // runde Ecken

  let scaleFactor = 1 + 0.05 * sin(frameCount * 0.2);
  push();
  translate(x, y);
  scale(scaleFactor);
  fill(255, 0, 0); // helles Rot
  textAlign(CENTER, CENTER);
  text(popupText4, 0, 0);
  pop();

  pop();

  popup4Y += 0.5; // etwas schneller

  if (popup4Y >= 50) {
    popupText4 = "";
    popupActive2 = false;
  }
}

if(hinweisauffehler) {
if (!fehlersound.isPlaying()) {
    fehlersound.play();
}
push();
resetMatrix();
fill(255, 0, 0, 150); 
noStroke();           
rect(0, 0, 1300, 800);  
setTimeout(() => {
hinweisauffehler = false;
}, 300); 
  pop();

}
if(!p5jstest) {
flashhintergrund.setVolume(0.5);
kapatzität.setVolume(2);
testride.setVolume(1.3); 
störung.setVolume(1.7);
zugfährtlos.setVolume(1.5); 
rauchen.setVolume(1.3); 
wettersound.setVolume(2.2);
flashregen.setVolume(0.3);
alarm.setVolume(1.5);
}
if(Störung && !p5jstest) {
flashschluss.setVolume(0);
flashdispatch1.setVolume(0);
flashdispatch2.setVolume(0);
}
if(geöffnet) { //hier muss das ! weg
let verbleibend = intervallZufriedenheit - (millis() - letzterZufriedenheitsCheck);
if (verbleibend < 0) verbleibend = 0; // keine negativen Werte
let sekunden = ceil(verbleibend / 1000);

push();
resetMatrix();
fill(255, 255, 255);
textSize(20);
textStyle(BOLD);   
text(sekunden, 835, 30);
pop();
}
//drawhelp();

 
if(devmode){
push();
resetMatrix();
  fill(255, 255, 255);
  textSize(15);
  textStyle(NORMAL);   
  textAlign(CENTER,CENTER)
 // text("Drücke i um Tipps zu erhalten",180, 645);
 // rect(60, 100, 130, 130)
 // FPS nur alle 500ms aktualisieren
if (millis() - fpsTimer > 500) {
  fpsAnzeige = floor(frameRate());
  fpsTimer = millis();
}

// Warnfarbe festlegen
let warnFarbe;
if (fpsAnzeige >= 50) {
  warnFarbe = color(0, 255, 0);      // grün: gut
} else if (fpsAnzeige >= 30) {
  warnFarbe = color(255, 165, 0);    // orange: kritisch
} else {
  warnFarbe = color(255, 0, 0);      // rot: schlecht
}

// Anzeige zeichnen
push();
resetMatrix();

// Hintergrundbox
fill(0, 150);
rect(10, 10, 140, 45, 8);

// Text
fill(255);
textSize(24);
text("FPS: " + fpsAnzeige, 30, 40);

// Warnleuchte
fill(warnFarbe);
ellipse(130, 32, 20, 20);

pop();
}




} 

function drawAllHealthBars() {

imageMode(CENTER);
if(Block1manuell){ 
  image(grünerbutton, 647, 174, 50, 50);
} else if (!Block1manuell){
  image(grauerbutton, 647, 174, 50, 50);
}
if(Block2manuell){ 
  image(grünerbutton, 651, 248, 50, 50);
} else if (!Block2manuell){
  image(grauerbutton, 651, 248, 50, 50);
}
if(Block3manuell){ 
  image(grünerbutton, 693, 243, 50, 50);
} else if (!Block3manuell){
  image(grauerbutton, 693, 243, 50, 50);
}
if(Block4manuell){ 
  image(grünerbutton, 740, 295, 50, 50);
} else if (!Block4manuell){
  image(grauerbutton, 740, 295, 50, 50);
}
if(Block5manuell){ 
  image(grünerbutton, 780, 165, 50, 50);
} else if (!Block5manuell){
  image(grauerbutton, 780, 165, 50, 50);
} 
if(Block6manuell){ 
  image(grünerbutton, 730, 174, 50, 50);
} else if (!Block6manuell){
  image(grauerbutton, 730, 174, 50, 50);
} 
if(Block7manuell){ 
  image(grünerbutton, 690, 174, 50, 50);
} else if (!Block7manuell){
  image(grauerbutton, 690, 174, 50, 50);
} 
if(queue1Open){ 
  image(grünerbutton, 943, 575, 40, 40);
} else if (!queue1Open){
  image(grauerbutton, 943, 575, 40, 40);
} 
if(queue2Open){ 
  image(grünerbutton, 998, 575, 40, 40);
} else if (!queue2Open){
  image(grauerbutton, 998, 575, 40, 40);
} 
if(queue3Open){ 
  image(grünerbutton, 1053, 575, 40, 40);
} else if (!queue3Open){
  image(grauerbutton, 1053, 575, 40, 40);
}  
  
if(Offmodus){
  image(grünerbutton, 345, 132, 80, 80);
} else if (!Offmodus){
  image(grauerbutton, 345, 132, 80, 80);
}
if(transferaktiv){ //transfer
  image(grünerbutton, 258, 132, 80, 80);
} else if (!transferaktiv){
  image(grauerbutton, 258, 132, 80, 80);
}
if(launch === true) {
  image(grünerbutton, 258, 200, 80, 80);
} else if (launch !== true){
  image(grauerbutton, 258, 200, 80, 80);
}

if (frameCount % 60 < 30 && launch === undefined) {
image(roterbutton, 258, 200, 80, 80);
 }

if(dualstation){ //dual
  image(grünerbutton, 345, 200, 80, 80);
} else if (!dualstation){
  image(grauerbutton, 345, 200, 80, 80);
} 
  
if(position1 === false || position2 === false || position3 === false || position0 === false) {
  image(gelberbutton, 857, 529, 50, 50);
} else {
  image(grauerbutton, 857, 529, 50, 50);
} 
if(positionlock) {
  image(grünerbutton, 857, 562, 50, 50);
} else if(!positionlock) {
  image(grauerbutton, 857, 562, 50, 50);
} 

}
function drawFrame() {
  push();
  resetMatrix(); 
 imageMode(CENTER); 
 
  const frameWidth = width; 
  const frameHeight = (frameOriginalHeight / frameOriginalWidth) * frameWidth; 

image(frameImg, width / 2, height / 2, frameWidth, frameHeight); 
  
  if(effectsaktive){
   image(haken, 699, 644, 35, 35);
  } 
  pop();
}
function spawnFigure() {
let countOnPath = figures.filter(fig => fig.path === path).length;
  if (!queue1Open || countOnPath > 200) return;

let andrangScore = 0;

if (gameHours < 12) {andrangScore += 30;}

if (mittags) {andrangScore += 15;}

if (abends) {andrangScore += 20;}

if (wetter < 35 || wetter > 330) {andrangScore += 20;}
else if ((wetter >= 35 && wetter < 70) || (wetter > 295 && wetter <= 330)) {andrangScore += 15;}
else if ((wetter >= 70 && wetter < 110) || (wetter > 255 && wetter <= 295)) {andrangScore += 5;}
else if ((wetter >= 110 && wetter < 160) || (wetter > 205 && wetter <= 255)) {andrangScore -= 5;}
else if (wetter >= 160 && wetter <= 205) {andrangScore -= 10;}

andrangScore += respawntime;


andrangScore = constrain(andrangScore, 0, 100);


if (millis() - lastSpawnTime >= 1400) {

  lastSpawnTime = millis();
//console.log(andrangScore)
  // Spawnchance abhängig vom Score
  if (random(100) < andrangScore) {

    let randomIndex = floor(random(figureTypes.length));
    let randomImage = figureTypes[randomIndex];

    let newFigure = new Figure(randomImage, path, 2);

    newFigure.index = figures.length;
    figures.push(newFigure);
  }
}
}
function spawnFigure2() {
  if (queue2Open && millis() - lastSpawnTime2 >= spawnInterval2) {
    lastSpawnTime2 = millis();

    let randomIndex = floor(random(figureTypes.length));
    let randomImage = figureTypes[randomIndex];

    let newFigure = new Figure(randomImage, pathSR, 2);
    newFigure.index = figures.length;
    figures.push(newFigure);

    spawnInterval2 = random(8000, 15000);

  }
}
function spawnFigure3() {
let countOnPathVL0 = figures.filter(fig => fig.path === pathVL0).length;
  if (!queue3Open || countOnPathVL0 > 15) return;
  if (millis() - lastSpawnTime3 >= spawnInterval3) {
    lastSpawnTime3 = millis();

    let randomIndex = floor(random(figureTypes.length));
    let randomImage = figureTypes[randomIndex];

    let newFigure = new Figure(randomImage, pathVL0, 1.5);
    newFigure.index = figures.length;
    figures.push(newFigure);
    spawnInterval3 = random(15000, 20000); //15000, 20000
  }
}
function karrieremodus() {


if (gameHours >= 9 && gameHours < 12) {
 if(icon1 === OP0icon){OP0 = true; OP1 = false; OP2 = false; OP3 = false; OP4 = false;}
 if(icon1 === OP1icon){OP0 = false; OP1 = true; OP2 = false; OP3 = false; OP4 = false;}
 if(icon1 === OP2icon){OP0 = false; OP1 = false; OP2 = true; OP3 = false; OP4 = false;}
 if(icon1 === OP3icon){OP0 = false; OP1 = false; OP2 = false; OP3 = true; OP4 = false;}
 if(icon1 === OP4icon){OP0 = false; OP1 = false; OP2 = false; OP3 = false; OP4 = true;}
if(!Benachrichtigung1) {
if(!OP0) {addToLog2("New operator position active!");} Benachrichtigung1 = true;
addToLog("The park is open! Open the queues! \nPark management wishes you a successful workday! 2")
//if(OP1){aktuelleReihe = 0;}
}
}

if (gameHours >= 12 && gameHours < 16) {
if(icon1 === OP3icon && icon2 !== OP3icon && !Benachrichtigung2) {
if(zugangekommen === undefined){
if(dispatch){setTimeout(() => {dispatch = false; zugangekommen = false;}, 5000); 
} else {zugangekommen = true;}
}
}
if(icon2 === OP0icon){OP0 = true; OP1 = false; OP2 = false; OP3 = false; OP4 = false;}
 if(icon2 === OP1icon){OP0 = false; OP1 = true; OP2 = false; OP3 = false; OP4 = false;}
 if(icon2 === OP2icon){OP0 = false; OP1 = false; OP2 = true; OP3 = false; OP4 = false;}
 if(icon2 === OP3icon){OP0 = false; OP1 = false; OP2 = false; OP3 = true; OP4 = false;}
 if(icon2 === OP4icon){OP0 = false; OP1 = false; OP2 = false; OP3 = false; OP4 = true;}
if(!Benachrichtigung2) {
addToLog2("New operator position active!"); Benachrichtigung2 = true;
//if(OP1){aktuelleReihe = 0;}

}
}

if (gameHours >= 16 && gameHours < 19) {
if(icon2 === OP3icon && icon3 !== OP3icon && !Benachrichtigung3) {
if(zugangekommen === undefined) {
if(dispatch){setTimeout(() => {dispatch = false; zugangekommen = false;}, 5000); 
} else {zugangekommen = true;}
} 
}
 if(icon3 === OP0icon){OP0 = true; OP1 = false; OP2 = false; OP3 = false; OP4 = false;}
 if(icon3 === OP1icon){OP0 = false; OP1 = true; OP2 = false; OP3 = false; OP4 = false;}
 if(icon3 === OP2icon){OP0 = false; OP1 = false; OP2 = true; OP3 = false; OP4 = false;}
 if(icon3 === OP3icon){OP0 = false; OP1 = false; OP2 = false; OP3 = true; OP4 = false;}
 if(icon3 === OP4icon){OP0 = false; OP1 = false; OP2 = false; OP3 = false; OP4 = true;} 
if(!Benachrichtigung3) {
addToLog2("New operator position active!"); Benachrichtigung3 = true;
//if(OP1){aktuelleReihe = 0;}
}
} 




push();
resetMatrix();
imageMode(CENTER);
if(icon1 && icon2 && icon3 && !karriereplan && !homescreen){
image(icon1, 960, 123, 33, 33);
image(icon2, 1005, 127, 40, 40);
image(icon3, 1052, 123, 33, 33);
}
pop(); 

let countOnPath = figures.filter(fig => fig.path === path).length;
let countOnPathSR = figures.filter(fig => fig.path === pathSR).length;


if(((tagesabschluss === 1 && gameHours === 19) || (tagesabschluss === 2 && countOnPath < 1 && countOnPathSR < 1 && gameHours >= 19) || (tagesabschluss === 3 && countOnPath < 1 && countOnPathSR < 1 && nichtsbesetzt && gameHours >= 19)) && !auswertung) { 
auswertung = true; testAPI();
}

}
function updateOperatorMovement() {
  if (targetX === null || targetY === null) return;

  let dx = targetX - operatorX;
  let dy = targetY - operatorY;
  let dist = sqrt(dx * dx + dy * dy);

  // Ziel erreicht → sanft abbremsen
  if (dist < 2) {
    operatorSpeed *= 0.8;
    if (operatorSpeed < 0.05) operatorSpeed = 0;
    return;
  }

  // Zielwinkel
  let targetAngle = atan2(dy, dx);
let angleDiff = atan2(sin(targetAngle - operatorAngle), cos(targetAngle - operatorAngle));

// Wenn Ziel sehr nah ist oder Winkel zu groß → direkt setzen
if (dist < 15 && abs(angleDiff) > PI / 2) {
  operatorAngle = targetAngle;
} else {
  operatorAngle += angleDiff * operatorTurnSpeed;
}

// Beschleunigen
operatorSpeed += operatorAccel;
if (operatorSpeed > operatorMaxSpeed) operatorSpeed = operatorMaxSpeed;

// Bewegung
operatorX += cos(operatorAngle) * operatorSpeed;
operatorY += sin(operatorAngle) * operatorSpeed;

gelaufenePixel += operatorSpeed;
gelaufeneMeter = gelaufenePixel / 75;

}
function drawOperator() {
  push();
  if(operatorX === 0 && OP2){ operatorX = 1115; operatorY = 1079; } 
  translate(operatorX, operatorY);
  rotate(operatorAngle + HALF_PI);
  imageMode(CENTER);
  image(operator, 0, 0, 30, 20);
  pop();

let train = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T9"));
  
if (frameCount % 60 < 40 && row1check === 3 && row2check === 3 && row3check === 3 && row4check === 3 && row5check === 3 && row6check === 3 && row7check === 3 && row8check === 3 && row9check === 3 && row10check === 3 && !dispatchfehler && OP2) {
push();
  fill(0, 255, 0);
  noStroke();
  rect(2095, 1067, 8, 8);
pop();
}

if (frameCount % 60 < 40 && rideOPready2 === undefined && OP2) {
push();
  fill(0, 255, 0);
  noStroke();
  rect(1046, 1053, 8, 8);
pop();
}


if (dispatchfehler && train) {

  let r = floor(random(1, 8)); // Zufallszahl 1–7

  if (r === 1) {let rowInstance = train[4]; rowInstance.bügel2 = false; row1check = 0; addToLog2("Row 1 not closed correctly! Check it!");}
  else if (r === 2) { let rowInstance = train[4]; rowInstance.bügel4 = false; row2check = 0; addToLog2("Row 2 not closed correctly! Check it!");}
  else if (r === 3) { let rowInstance = train[3]; rowInstance.bügel8 = false; row4check = 0; addToLog2("Row 4 not closed correctly! Check it!");}
  else if (r === 4) { let rowInstance = train[2]; rowInstance.bügel10 = false; row5check = 0; addToLog2("Row 5 not closed correctly! Check it!");}
  else if (r === 5) { let rowInstance = train[2]; rowInstance.bügel12 = false; row6check = 0; addToLog2("Row 6 not closed correctly! Check it!");}
  else if (r === 6) { let rowInstance = train[1]; rowInstance.bügel16 = false; row8check = 0; addToLog2("Row 8 not closed correctly! Check it!");}
  else if (r === 7) { let rowInstance = train[0]; rowInstance.bügel20 = false; row10check = 0; addToLog2("Row 10 not closed correctly! Check it!");}
rideOPready2 = false;
dispatchfehler = false;
}
if(verbotenePerson) {
push();
image(mensch4, 1249, 1055, 36, 21);
pop();
}
  
  
if(zugangekommen !== false) {
push();
fill(row1check >= 1 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1185, 1080, 10, 10);    
fill(row1check >= 2 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1200, 1080, 10, 10); 
fill(row1check === 3 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1215, 1080, 10, 10); 

fill(row2check >= 1 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1255, 1080, 10, 10);    
fill(row2check >= 2 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1270, 1080, 10, 10); 
fill(row2check === 3 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1285, 1080, 10, 10);  
  
fill(row3check >= 1 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1355, 1080, 10, 10);    
fill(row3check >= 2 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1370, 1080, 10, 10); 
fill(row3check === 3 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1385, 1080, 10, 10); 
  
fill(row4check >= 1 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1430, 1080, 10, 10);    
fill(row4check >= 2 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1445, 1080, 10, 10); 
fill(row4check === 3 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1460, 1080, 10, 10); 
 
fill(row5check >= 1 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1535, 1080, 10, 10);    
fill(row5check >= 2 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1550, 1080, 10, 10); 
fill(row5check === 3 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1565, 1080, 10, 10);   
  
fill(row6check >= 1 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1600, 1080, 10, 10);    
fill(row6check >= 2 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1615, 1080, 10, 10); 
fill(row6check === 3 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1630, 1080, 10, 10);  
 
fill(row7check >= 1 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1710, 1080, 10, 10);    
fill(row7check >= 2 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1725, 1080, 10, 10); 
fill(row7check === 3 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1740, 1080, 10, 10); 
 
fill(row8check >= 1 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1780, 1080, 10, 10);    
fill(row8check >= 2 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1795, 1080, 10, 10); 
fill(row8check === 3 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1810, 1080, 10, 10);  
  
fill(row9check >= 1 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1885, 1080, 10, 10);    
fill(row9check >= 2 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1900, 1080, 10, 10); 
fill(row9check === 3 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1915, 1080, 10, 10); 

fill(row10check >= 1 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1965, 1080, 10, 10);    
fill(row10check >= 2 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1980, 1080, 10, 10); 
fill(row10check === 3 ? 'rgb(0,255,0)' : 'rgb(255,105,97)'); noStroke(); rect(1995, 1080, 10, 10); 
  pop();
}
if (holdStart !== null) {
  let elapsed = millis() - holdStart;
  let progress = constrain(elapsed / holdMaxTime, 0, 1);

  let x = 600, y = 130;
  let w = 140, h = 60;        // Gesamtfeld
  let barW = 120, barH = 20;   // Balken

  push();
  resetMatrix();
  // === Rahmenfeld ===
  stroke(180);
  strokeWeight(3);
  fill(60);
  rect(x - w / 2, y - h / 2, w, h, 6);
  // === Text ===
  noStroke();
  fill(220);
  textAlign(CENTER, CENTER);
  textSize(18);
  text("Pressure", x, y - 12);
  // === Balken-Hintergrund ===
  fill(120);
  rect(x - barW / 2, y + 6, barW, barH, 2.8);
  // === Balken-Farbe ===
  if (elapsed < 2000) fill(251, 232, 112);
  else if (elapsed < 2500) fill(0, 200, 0);
  else {fill(200, 0, 0);
if(strafebügel === undefined) strafebügel = true;  
}
  // === Fortschritt ===
  rect(x - barW / 2, y + 6, barW * progress, barH, 2.8);
  pop();
}

}
function updateAktuellesFeld(){
aktuellesFeld = 0;
 let train = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T9"));

if (operatorX > 1180 && operatorX < 1225 && operatorY > 1080 && operatorY < 1115) aktuellesFeld = 1;
else if (operatorX > 1250 && operatorX < 1295 && operatorY > 1080 && operatorY < 1115) aktuellesFeld = 2;
else if (operatorX > 1350 && operatorX < 1395 && operatorY > 1080 && operatorY < 1115) aktuellesFeld = 3;
else if (operatorX > 1430 && operatorX < 1475 && operatorY > 1080 && operatorY < 1115) aktuellesFeld = 4;
else if (operatorX > 1530 && operatorX < 1575 && operatorY > 1080 && operatorY < 1115) aktuellesFeld = 5;
else if (operatorX > 1600 && operatorX < 1645 && operatorY > 1080 && operatorY < 1115) aktuellesFeld = 6;
else if (operatorX > 1710 && operatorX < 1755 && operatorY > 1080 && operatorY < 1115) aktuellesFeld = 7;
else if (operatorX > 1780 && operatorX < 1825 && operatorY > 1080 && operatorY < 1115) aktuellesFeld = 8;
else if (operatorX > 1880 && operatorX < 1925 && operatorY > 1080 && operatorY < 1115) aktuellesFeld = 9;
else if (operatorX > 1960 && operatorX < 2005 && operatorY > 1080 && operatorY < 1115) aktuellesFeld = 10;
else if (operatorX > 2050 && operatorX < 2085 && operatorY > 1050 && operatorY < 1090) aktuellesFeld = 11; // hinten
else if (operatorX > 1035 && operatorX < 1070 && operatorY > 1050 && operatorY < 1090) aktuellesFeld = 12; // vorn
else if (operatorX > 1220 && operatorX < 1265 && operatorY > 1050 && operatorY < 1080) aktuellesFeld = 13; 
 
if (keyIsDown(RIGHT_ARROW) && aktuellesFeld > 0 && aktuellesFeld < 11 && !gatesopen && (zugangekommen === true || zugangekommen === undefined) && !dispatch) {
  if (holdStart === null) holdStart = millis();
} else {
  holdStart = null;
if(keyIsDown(RIGHT_ARROW) && (aktuellesFeld === 0 || aktuellesFeld >= 11)){addToLog2("The operator is not standing next to any row!");}
if(keyIsDown(RIGHT_ARROW) && gatesopen){addToLog2("Wait until the gates are closed!");}
}

  
if (keyIsDown(RIGHT_ARROW) && !gatesopen) {
  if (aktuellesFeld === 1 && r1b1Timer === null) r1b1Timer = millis();
  if (aktuellesFeld === 2 && r2b1Timer === null) r2b1Timer = millis();
  if (aktuellesFeld === 3 && r3b1Timer === null) r3b1Timer = millis();
  if (aktuellesFeld === 4 && r4b1Timer === null) r4b1Timer = millis();
  if (aktuellesFeld === 5 && r5b1Timer === null) r5b1Timer = millis();
  if (aktuellesFeld === 6 && r6b1Timer === null) r6b1Timer = millis();
  if (aktuellesFeld === 7 && r7b1Timer === null) r7b1Timer = millis();
  if (aktuellesFeld === 8 && r8b1Timer === null) r8b1Timer = millis();
  if (aktuellesFeld === 9 && r9b1Timer === null) r9b1Timer = millis();
  if (aktuellesFeld === 10 && r10b1Timer === null) r10b1Timer = millis();
} else {
  // Pfeiltaste losgelassen → Timer zurücksetzen
  if (aktuellesFeld === 1) r1b1Timer = null;
  if (aktuellesFeld === 2) r2b1Timer = null;
  if (aktuellesFeld === 3) r3b1Timer = null;
  if (aktuellesFeld === 4) r4b1Timer = null;
  if (aktuellesFeld === 5) r5b1Timer = null;
  if (aktuellesFeld === 6) r6b1Timer = null;
  if (aktuellesFeld === 7) r7b1Timer = null;
  if (aktuellesFeld === 8) r8b1Timer = null;
  if (aktuellesFeld === 9) r9b1Timer = null;
  if (aktuellesFeld === 10) r10b1Timer = null;
}

 if(train){ 
if(r1b1Timer !== null && millis() - r1b1Timer >= 2000) {let rowInstance = train[4]; rowInstance.bügel2 = false; r1b1Timer = null; row1check = 1; buegelmanuell++;} 
if(r2b1Timer !== null && millis() - r2b1Timer >= 2000) {let rowInstance = train[4]; rowInstance.bügel4 = false; r2b1Timer = null; row2check = 1; buegelmanuell++;} 
if(r3b1Timer !== null && millis() - r3b1Timer >= 2000) {let rowInstance = train[3]; rowInstance.bügel6 = false; r3b1Timer = null; row3check = 1; buegelmanuell++;} 
if(r4b1Timer !== null && millis() - r4b1Timer >= 2000) {let rowInstance = train[3]; rowInstance.bügel8 = false; r4b1Timer = null; row4check = 1; buegelmanuell++;}
if(r5b1Timer !== null && millis() - r5b1Timer >= 2000) {let rowInstance = train[2]; rowInstance.bügel10 = false; r5b1Timer = null; row5check = 1; buegelmanuell++;} 
if(r6b1Timer !== null && millis() - r6b1Timer >= 2000) {let rowInstance = train[2]; rowInstance.bügel12 = false; r6b1Timer = null; row6check = 1; buegelmanuell++;}  
if(r7b1Timer !== null && millis() - r7b1Timer >= 2000) {let rowInstance = train[1]; rowInstance.bügel14 = false; r7b1Timer = null; row7check = 1; buegelmanuell++;} 
if(r8b1Timer !== null && millis() - r8b1Timer >= 2000) {let rowInstance = train[1]; rowInstance.bügel16 = false; r8b1Timer = null; row8check = 1; buegelmanuell++;} 
if(r9b1Timer !== null && millis() - r9b1Timer >= 2000) {let rowInstance = train[0]; rowInstance.bügel18 = false; r9b1Timer = null; row9check = 1; buegelmanuell++;} 
if(r10b1Timer !== null && millis() - r10b1Timer >= 2000) {let rowInstance = train[0]; rowInstance.bügel20 = false; r10b1Timer = null; row10check = 1; buegelmanuell++;}  
 }  
  
if(keyIsDown(DOWN_ARROW)){
if(aktuellesFeld === 1 && row1check === 1) {row1check = 2}
if(aktuellesFeld === 2 && row2check === 1) {row2check = 2}
if(aktuellesFeld === 3 && row3check === 1) {row3check = 2}
if(aktuellesFeld === 4 && row4check === 1) {row4check = 2}
if(aktuellesFeld === 5 && row5check === 1) {row5check = 2}
if(aktuellesFeld === 6 && row6check === 1) {row6check = 2}
if(aktuellesFeld === 7 && row7check === 1) {row7check = 2}
if(aktuellesFeld === 8 && row8check === 1) {row8check = 2}
if(aktuellesFeld === 9 && row9check === 1) {row9check = 2}
if(aktuellesFeld === 10 && row10check === 1) {row10check = 2}
}
if(keyIsDown(UP_ARROW)){
if(aktuellesFeld === 1 && row1check === 2) {row1check = 3}
if(aktuellesFeld === 2 && row2check === 2) {row2check = 3}
if(aktuellesFeld === 3 && row3check === 2) {row3check = 3}
if(aktuellesFeld === 4 && row4check === 2) {row4check = 3}
if(aktuellesFeld === 5 && row5check === 2) {row5check = 3}
if(aktuellesFeld === 6 && row6check === 2) {row6check = 3}
if(aktuellesFeld === 7 && row7check === 2) {row7check = 3}
if(aktuellesFeld === 8 && row8check === 2) {row8check = 3}
if(aktuellesFeld === 9 && row9check === 2) {row9check = 3}
if(aktuellesFeld === 10 && row10check === 2) {row10check = 3}
}



  
if(aktuellesFeld === 12 && rideOPready2 === undefined && keyIsDown(13)) {rideOPready2 = false; addToLog3("+1"); zufriedenheit++; klick.play();}
if(aktuellesFeld === 13 && verbotenePerson) {verbotenePerson = false; addToLog3("+5"); zufriedenheit += 5; katsching.play();}

if(aktuellesFeld === 11 && keyIsDown(13) && (row1check < 3 || row2check < 3 || row3check < 3 || row4check < 3 || row5check < 3 || row6check < 3 || row7check < 3 || row8check < 3 || row9check < 3 || row10check < 3) && !dispatch && !dispatchfehler && popupText === '') {addToLog2("First, close and check all safety bars using the arrow keys!"); return;}

if(aktuellesFeld === 11 && keyIsDown(13) && Block1) {addToLog2("Dispatch impossible because Block 1 is active!"); return;}

if(aktuellesFeld === 11 && keyIsDown(13) && verbotenePerson) {addToLog2("Dispatch blocked because a guest is in the station – shoo them away!")}


}
function drawOP3(){
let train = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T9"));
if(!opPanelVisible) {
push();
resetMatrix();
imageMode(CENTER);  
image(operationspanel, 870, 500, 445, 180)
image(buttonhandy, 1020, 220, 125, 120); //pos2
image(buttonverboten, 1020, 347, 125, 120); //pos3

 
let alleBügelZu = train && train.every(row => {
  for (let i = 1; i <= 20; i++) {if (row["bügel" + i]) {return false;}}
  return true; // alle sind geschlossen
});

  
if((alleBügelZu && rideOPready && !Block1 && zugangekommen !== false) || (dualstation && !Block7Besetzt && !Block7manuell && ausstiegkomplett && !freigabe)){  
if (frameCount % 60 < 40) { 
fill(136, 255, 0, 100); 
noStroke();
ellipse(1006, 518, 45, 45); 
} 
}
  
translate(735, 520);
if(!gatesopen) {rotate(radians(35));
} else {rotate(radians(325));}
image(schalter, 0, 0, 70, 70);


pop();
for (let h of handyKoordinaten) {
  if (h.aktiv) {
    image(mobilephone, h.x - 13 / 2, h.y - 18 / 2, 10, 15);
  }
}
}

if(closing && train){
  // 🔹 Alle Bügel des Zuges in ein Array packen (für einfaches zufälliges Ausschalten)
    let buegelArray = [];
    train.forEach(row => {
      for (let i = 1; i <= 20; i++) {
        buegelArray.push(row["bügel" + i]);
      }
    });

    // 🔹 Indizes der offenen Bügel ermitteln
    let offeneIndizes = [];
    for (let i = 0; i < buegelArray.length; i++) {
      if (buegelArray[i] === true) offeneIndizes.push(i);
    }

    // 🔹 Zufällig einen offenen Bügel schließen
    if (offeneIndizes.length > 0 && random() < 0.3) {
      let zufallIndex = floor(random(offeneIndizes));
      buegelArray[zufallIndex] = false;
    }

    // 🔹 Änderungen zurück in die Rows schreiben
    let counter = 0;
    train.forEach(row => {
      for (let i = 1; i <= 20; i++) {
        row["bügel" + i] = buegelArray[counter];
        counter++;
      }
    });

    // 🔹 Prüfen, ob alle Bügel geschlossen sind
    let alleGeschlossen = buegelArray.every(b => b === false);
    if (alleGeschlossen) {
    closing = false;
    }  
}

if (millis() - dispatchTimer > 5000) {
dispatch = false;
setTimeout(() => {
zugangekommen = false;
}, 5000); //extra zeit
dispatchTimer = undefined;
  }

let countOnPathreihe1 = figures.filter(fig => fig.path === pathreihe1).length;  
if (auslöserhandy  && !Offmodus) {

  let r = random();
  let anzahl = (r < 0.5) ? 0 : (r < 0.8) ? 1 : 2;
  let inaktive = handyKoordinaten.filter(h => !h.aktiv);
  for (let i = 0; i < anzahl && inaktive.length > 0; i++) {
    let h = random(inaktive);
    h.aktiv = true;
    inaktive.splice(inaktive.indexOf(h), 1); // nicht doppelt
  } 
  auslöserhandy = false;
}



let transformedMouseX = (mouseX - width / 2) / zoom + offsetX;
let transformedMouseY = (mouseY - height / 2) / zoom + offsetY;
if (augeaktiv) {
  noStroke();
  fill(255, 0, 0, 100);
  ellipse(transformedMouseX, transformedMouseY, 50);
}




} 
function drawOP1(){
if(!opPanelVisible){  
push();
resetMatrix();
//image(reihenpanelimg, 1000, 150, 115, 450);
image(buttonwievieleimg, 110, 470, 125, 120); //pos2
fill(255)
stroke(0)
pop();
push();
if(personenanz > 0 && NNopen){
image(textfeld, 1658, 1397, 60, 50);
textSize(45);
fill(0);
text(personenanz, 1675, 1435);}

if(peepsinrow1 < 2 && (FFopen || SSopen)) {image(pfeil, 1160, 1300, 40, 40);}
if(peepsinrow2 < 2 && (NNopen || SSopen || VVopen)) {image(pfeil, 1234, 1300, 40, 40);}
if(peepsinrow3 < 2 && (NNopen || SSopen || VVopen)) {image(pfeil, 1339, 1300, 40, 40);}
if(peepsinrow4 < 2 && (NNopen || SSopen || VVopen)) {image(pfeil, 1409, 1300, 40, 40);}
if(peepsinrow5 < 2 && (NNopen || SSopen || VVopen)) {image(pfeil, 1511, 1300, 40, 40);}
if(peepsinrow6 < 2 && (NNopen || SSopen || VVopen)) {image(pfeil, 1589, 1300, 40, 40);}
if(peepsinrow7 < 2 && (NNopen || SSopen || VVopen)) {image(pfeil, 1693, 1300, 40, 40);}
if(peepsinrow8 < 2 && (NNopen || SSopen || VVopen)) {image(pfeil, 1771, 1300, 40, 40);}
if(peepsinrow9 < 2 && (NNopen || SSopen || VVopen)) {image(pfeil, 1872, 1300, 40, 40);}
if(peepsinrow10 < 2 && (NNopen || SSopen || VVopen)) {image(pfeil, 1948, 1300, 40, 40);}
pop();
}
if(passiertepersonen >= personenanz && personenanz !== -1) {
personenanz = 0;
passiertepersonen = 0;
}
// Merken, welche Reihen für die aktuelle Gruppe benutzt werden
if (aktuelleReihe > 0 && !genutzteReihen.includes(aktuelleReihe) && NNopen) {
  genutzteReihen.push(aktuelleReihe);
}
if(!NNopen && !FFopen && !SSopen && VVopen){
  VLzuteilung = true;
} else {VLzuteilung = false;}


}
function drawOP4(){
textAlign(CENTER, CENTER);
 
let countOnPathVLselect = figures.filter(fig => fig.path === pathVLselect).length; 

if (countOnPathVLselect > 0 && !bestätigt && !zurück){
image(untersuchen, 1234, 2425, 55, 50)
} 
  push();
  resetMatrix();
  imageMode(CENTER);
image(zähler, 185, 500, 160, 170);
if(drawbbsnummern) { image(bbsnummern, 400, 350, 450, 500)}
if(check) {image(handy, handyX, handyY, 178, 239); image(scanner, 630, 200, 327, 351); }
if(check2) {image(bbskarte, karteX, karteY, 340, 200);
fill(0);
textSize(27); 
textFont('Courier New');
text(bbsnummer, karteX -10, karteY + 75);
}
image(bbsbutton, 1020, 220, 125, 120)
if(check || check2){
image(akzeptiert, 1020, 474, 125, 120);
image(abgelehnt, 1020, 347, 125, 120);
if (richtig.isPlaying()){image(erkannt, 570, 152, 55, 80);} 
if (falsch.isPlaying()){image(nichterkannt, 630, 155, 200, 75);} 
if (processing.isPlaying()){image(checking, 650, 155, 260, 90);}
}  
  
pop(); 
  

  push();
resetMatrix();
let paddedCounter = nf(clickCounter, 4); // z. B. "0001"
let startX = 135;
let startY = 510;
let spacing = 25; // Abstand zwischen den Ziffern
fill(255);
noStroke(); 
textSize(28);
for (let i = 0; i < paddedCounter.length; i++) {
  text(paddedCounter[i], startX + i * spacing, startY);
}
pop();
  
}
function testAPI(){
ingametime = floor((millis() - ingamestart) / 60000);
if(tagesabschluss === 2 && auswertung) {extraschicht = 1;}
if(tagesabschluss === 3 && auswertung) {extraschicht = 2;}
if(bewertung === 100 && auswertung) {perfektionist = 1;}
if(respawntime === 30 && auswertung) {brueckentag = 1;}
if(icon1 === OP0icon && icon2 === OP0icon && icon3 === OP0icon && auswertung) {praktikant = 1;}
if(bewertungerhalten < 0) {bewertungerhalten = 0;}
if(Gamecode === ""){console.log("no gamecode"); return;}
console.log(Gamecode)
 
  
  fetch("https://coastercontrols.com/wp-json/mygame/v1/test", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    game_code: Gamecode,
    anzdispatches: anzdispatches,
    ingametime: ingametime,
    anzpersonen: anzpersonen,
    extraschicht: extraschicht,
    anzdurchsagen: anzdurchsagen,
    perfektionist: perfektionist,
    behobeneprobleme: behobeneprobleme,
    gesammeltesmarthphones: gesammeltesmarthphones,
    vollbesetzt: vollbesetzt,
    richtigeentscheidungen: richtigeentscheidungen,
    anzlaunchaktiv: anzlaunchaktiv,
    blitzeinschlag: blitzeinschlag,
    brueckentag: brueckentag,
    praktikant: praktikant,
    anzgewitter: anzgewitter,
    gelaufeneMeter: gelaufeneMeter,
    buegelmanuell: buegelmanuell,
    gemeldetepersonen: gemeldetepersonen,
    richtigebbseintritt: richtigebbseintritt,
    bewertungerhalten: bewertungerhalten
  })
})
.then(res => res.json())
.then(data => {
  console.log("Antwort:", data);
})
.catch(err => {
  console.error("Fehler:", err);
});
}
function startGameTime() {
  if (!timeRunning) {
    lastUpdateMillis = millis();
    timeRunning = true;
  }
}
function stopGameTime() {
  if (timeRunning) {
    let delta = millis() - lastUpdateMillis;
    gameTimeMinutes += delta / (1000 * timeMultiplier);
    timeRunning = false;
  }
}
function drawtelefon(){
push();
resetMatrix();
imageMode(CENTER);
textAlign(LEFT, CENTER);
if(telefon){
image(telefonpanel, 600, 350, 760, 447)
textStyle(BOLD);
textSize(30);
fill(43,44,124);
if (eingabe === undefined) {textSize(20); text("Calling...", 712, 300);}
if(eingabe === false) {text(eingegebeneNummer, 712, 300);}
}
pop();

if(eingabe === true){
if(!Störung){addToLog2("No fault active!"); eingegebeneNummer = ""; eingabe = false; return;}
if(sicherheitsdienst || notarzt || techniker1 || feuerwehr){addToLog2("Help is already on the way!"); eingegebeneNummer = ""; eingabe = false; return;}
if(diagnoseläuft){addToLog2("Wait until diagnostics are complete!"); eingegebeneNummer = ""; eingabe = false; return;}

if(eingegebeneNummer === "00123"){
addToLog("Diagnosis is being performed. Please wait... 1");
diagnoseläuft = true;
diagnoseStart = millis();
eingegebeneNummer = ""; eingabe = false; telefon = false; 
} else if (eingegebeneNummer === "45187") {
sicherheitsdienst = true;
technikerStart = millis();
addToLog("Security was alerted... 1");
eingegebeneNummer = ""; eingabe = false; telefon = false;
} else if(eingegebeneNummer === "81569") {
notarzt = true;
technikerStart = millis();
addToLog("An emergency doctor was summoned... 1");
eingegebeneNummer = ""; eingabe = false; telefon = false; 
} else if(eingegebeneNummer === "46525") {
techniker1 = true;
technikerStart = millis();
addToLog("A technician has been notified... 1");
eingegebeneNummer = ""; eingabe = false; telefon = false;
} else if(eingegebeneNummer === "112") {
feuerwehr = true;
technikerStart = millis();
addToLog("The fire department was alerted... 1");
eingegebeneNummer = ""; eingabe = false; telefon = false;
} else {addToLog2("Nummer unbekannt!"); eingegebeneNummer = ""; eingabe = false;}




}  
  
  
}

function doubleClicked() {
 if ( klick.isPlaying() || telefon) return;
  
  let randabstand = 85;
  if (
    mouseX > randabstand &&
    mouseX < width - randabstand &&
    mouseY > randabstand &&
    mouseY < height - randabstand
  ) {
    opPanelVisible = !opPanelVisible; 
  }
} 
function mouseWheel(event) {
  if (opPanelVisible || homescreen || auswertung) return; 
  zoom -= event.delta * 0.001;
  zoom = constrain(zoom, 0.5, 1);
}
function touchMoved() {
  if (opPanelVisible || homescreen || auswertung) return;

  if (touches.length === 1) {
  
    let x = touches[0].x;
    let y = touches[0].y;

    if (prevTouchX !== undefined && prevTouchY !== undefined) {
      handleDrag(x, y, prevTouchX, prevTouchY);
    }

    prevTouchX = x;
    prevTouchY = y;
  }

  return false; 
}



function touchEnded() {
  // Pinch-Zoom zurücksetzen
  if (touches.length < 2) {
    lastPinchDist = -1;
  }

  // Dragging-Zustände zurücksetzen
  prevTouchX = undefined;
  prevTouchY = undefined;

  // Handle Release-Logik aufrufen
  handleRelease();

  return false; // verhindert Scrollen der Seite
}  
function mouseDragged() {
  handleDrag(mouseX, mouseY, pmouseX, pmouseY);
}
function handleDrag(x, y, px, py) {
  if (dragging) sliderX  = constrain(x, sliderMin, sliderMax);
  if (dragging2) slider2X = constrain(x, slider2Min, slider2Max);
  if (dragging3) slider3X = constrain(x, slider3Min, slider3Max);



  if (auswertung) return;
  if (opPanelVisible) return;
  let randabstand = 85;
let img = imgs[currentBackground];
let scaleFactor = 1; 
let imgWidth = img.width * scaleFactor;
let imgHeight = img.height * scaleFactor;
if (check) {
    if (draggingHandy) {
      handyX = x - offsetHandyX;
      handyY = y - offsetHandyY;
    }
    return;
  }

  if (check2) {
    if (draggingKarte) {
      karteX = x - offsetKarteX;
      karteY = y - offsetKarteY;
    }
    return;
  }

  if (x > randabstand && x < width - randabstand &&
      y > randabstand && y < height - randabstand) {
    offsetX -= (x - px) / zoom;
    offsetY -= (y - py) / zoom;

   
  }
  const halfWidth = width / (2 * zoom);
  const halfHeight = height / (2 * zoom);
  const leftLimit   = halfWidth;
  const rightLimit  = imgWidth - halfWidth;
  const topLimit    = halfHeight;
  const bottomLimit = imgHeight - halfHeight;

  offsetX = constrain(offsetX, leftLimit, rightLimit);
  offsetY = constrain(offsetY, topLimit, bottomLimit);
}
function mouseReleased() {
  handleRelease();
}
function handleRelease() {
  
  dragging = false;
  dragging2 = false;
  dragging3 = false;
if (OP4) {
    draggingHandy = false;
    draggingKarte = false;
if (handyX > scannerX - scannerZoneW / 2 && handyX < scannerX + scannerZoneW / 2 && handyY > scannerY - scannerZoneH / 2 && handyY < scannerY + scannerZoneH / 2 && !processing.isPlaying() && check) {
      setTimeout(() => {
        if (random(100) < 60) {   
          richtig.play();
          fehlerCounter = 0;
          eintritt = true;
          handyX = 500;
          handyY = 500;
        } else {
          handyX = random(200, 1000);
          handyY = random(200, 600);
          falsch.play();
          fehlerCounter++;
          if (fehlerCounter >= 3) {
            istok = true;
          }
        }
      }, 2300);

      if (!processing.isPlaying()) {
        processing.play();
      }
    }
  
  
  }


}
function mousePressed() {
  handlePress(mouseX, mouseY);
}
function touchStarted() {
  // nur echten Finger zulassen
  if (touches.length > 0) {
    // x/y des ersten Fingers
    handlePress(touches[0].x, touches[0].y);
  }

  return false; // blockiert Scrollen/Zoom
}
function drawhelp(){
  push();
  resetMatrix();
  noFill();
  stroke(0,0,255);
rect(680, 626, 40, 40);

  pop();
push();
stroke(255, 0, 0)
noFill();
strokeWeight(2);
rect(1160, 1300, 50, 50); //reihe1
rect(1234, 1300, 50, 50); //reihe2
rect(1339, 1300, 50, 50); //reihe3
rect(1409, 1300, 50, 50); //reihe4
rect(1511, 1300, 50, 50); //reihe5
rect(1589, 1300, 50, 50); //reihe6
rect(1693, 1300, 50, 50); //reihe7
rect(1771, 1300, 50, 50); //reihe8
rect(1872, 1300, 50, 50); //reihe9  
rect(1948, 1300, 50, 50); //reihe10
  pop();

}
function handlePress(x, y) {
  let transformedMouseX = (x - width / 2) / zoom + offsetX;
  let transformedMouseY = (y - height / 2) / zoom + offsetY;
 
if(homescreen) {
if (x >= 180 && x <= 180 + 250 && y >= 320 && y <= 320 + 270) { 
if(gameHours >= 10){addToLog2("Refresh the page before starting another day!"); return;}
homescreen = false;  
karriereplan = true;
spawnTrain(2, pathtrainback, 3, 0, 0);  //sonst pathtrain, 4
spawnTrain(1, pathtrain, 8, 0 ,0);
spawnTrain(3, pathtrain, 8, -510, 1);
spawnTrain(4, pathtrain, 8, -685, 2); 
 input.remove();
  klick.play();
  return;
}
if (x >= 450 && x <= 450 + 250 && y >= 320 && y <= 320 + 270) {  
window.open("https://coastercontrols.com", "_blank");
klick.play();
return;
}
if (x >= 740 && x<= 740 + 250 && y >= 320 && y <= 320 + 270) {  
window.open("https://coastercontrols.com", "_blank");
klick.play();
return;
}
 
 } 
  
if(karriereplan) {
 
if (dist(x, y, sliderX, sliderY) < 20) {
  dragging = true; klick.play();
 }  
if (dist(x, y, slider2X, slider2Y) < 20) {
    dragging2 = true; klick.play();
  }  
if (dist(x, y, slider3X, slider3Y) < 20) {
    dragging3 = true; klick.play();
  }  
   
   
if (x >= 1000 && x <= 1000 + 170 && y >= 550 && y <= 550 + 100) { 
if(!tastatur && (icon1 === OP2icon || icon2 === OP2icon || icon3 === OP2icon)) {addToLog2("Operator position 2 not possible without keyboard!"); return;}
if(icon1 && icon2 && icon3) {
karriereplan = false; 
klick.play();
startGameTime();
bewertung = 0;
zufriedenheit = 50;
ingamestart = millis();
} else {
addToLog2("First, select 3 operator positions!")
}

}
if (x >= 855 && x <= 855 + 30 && y >= 395 && y <= 395 + 30) { 
tastatur = true; klick.play();
}
if (x >= 855 && x <= 855 + 30 && y >= 430 && y <= 430 + 30) { 
tastatur = false; klick.play();
}
if (x >= 300 && x <= 300 + 50 && y >= 422 && y <= 422 + 50) { icon1 = OP0icon; klick.play();}
if (x >= 355 && x <= 355 + 50 && y >= 422 && y <= 422 + 50) { icon1 = OP1icon; klick.play();}
if (x >= 410 && x <= 410 + 50 && y >= 422 && y <= 422 + 50) { icon1 = OP2icon; klick.play();}
if (x >= 465 && x <= 465 + 50 && y >= 422 && y <= 422 + 50) { icon1 = OP3icon; klick.play();}
if (x >= 520 && x <= 520 + 50 && y >= 422 && y <= 422 + 50) { icon1 = OP4icon; klick.play();}
if (x >= 300 && x <= 305 + 50 && y >= 490 && y <= 490 + 50) { icon2 = OP0icon; klick.play();}
if (x >= 355 && x <= 355 + 50 && y >= 490 && y <= 490 + 50) { icon2 = OP1icon; klick.play();}
if (x >= 410 && x <= 410 + 50 && y >= 490 && y <= 490 + 50) { icon2 = OP2icon; klick.play();}
if (x >= 465 && x <= 465 + 50 && y >= 490 && y <= 490 + 50) { icon2 = OP3icon; klick.play();}
if (x >= 520 && x <= 520 + 50 && y >= 490 && y <= 490 + 50) { icon2 = OP4icon; klick.play();}
if (x >= 300 && x <= 300 + 50 && y >= 558 && y <= 558 + 50) { icon3 = OP0icon; klick.play();}
if (x >= 355 && x <= 355 + 50 && y >= 558 && y <= 558 + 50) { icon3 = OP1icon; klick.play();}
if (x >= 410 && x <= 410 + 50 && y >= 558 && y <= 558 + 50) { icon3 = OP2icon; klick.play();}
if (x >= 465 && x <= 465 + 50 && y >= 558 && y <= 558 + 50) { icon3 = OP3icon; klick.play();}
if (x >= 520 && x <= 520 + 50 && y >= 558 && y <= 558 + 50) { icon3 = OP4icon; klick.play();}

 
if (x >= 220 && x <= 220 + 150 && y >= 150 && y <= 150 + 60) { 
slider2X = 720;
slider3X = 660;
icon1 = OP0icon; icon2 = OP3icon; icon3 = OP0icon;
tagesabschluss = 1; klick.play();
}
if (x >= 415 && x <= 415 + 150 && y >= 150 && y <= 150 + 60) { 
slider2X = 780;
slider3X = 700;
icon1 = OP3icon; icon2 = OP0icon; icon3 = OP4icon;
tagesabschluss = 1; klick.play();
}  
if (x >= 605 && x <= 605 + 150 && y >= 150 && y <= 150 + 60) { 
slider2X = 800;
slider3X = 850;
icon1 = OP4icon; icon2 = OP1icon; icon3 = OP3icon;
tagesabschluss = 2; klick.play();
}
if (x >= 795 && x <= 795 + 150 && y >= 150 && y <= 150 + 60) { 
slider2X = 912;
slider3X = 890;
icon1 = OP1icon; icon2 = OP2icon; icon3 = OP3icon;
tagesabschluss = 3; klick.play();
}  
if (x >= 607 && x <= 607 + 30 && y >= 510 && y <= 510 + 30) { 
tagesabschluss = 1; klick.play();
} 
if (x >= 607 && x <= 607 + 30 && y >= 547 && y <= 547 + 30) { 
tagesabschluss = 2; klick.play();
}  
if (x >= 607 && x <= 607 + 30 && y >= 585 && y <= 585 + 30) { 
tagesabschluss = 3; klick.play();
}  
}
  
   
  

if(pause){
if (x >= 470 && x <= 470 + 300 && y >= 170 && y <= 170 + 300) {
pause = false; startGameTime();
klick.play();
}  
} 
  

  
if (x >= 1110 && x <= 1110 + 65 && y >= 470 && y <= 470 + 65 && !telefon) {
opPanelVisible = !opPanelVisible; 
klick.play();
}

if (x >= 100 && x <= 100 + 35 && y >= 10 && y <= 10 + 35) {
pause = true; stopGameTime();
klick.play();
}
if (x >= 135 && x <= 135 + 35 && y >= 25 && y <= 25 + 35) {
window.open("https://coastercontrols.com/spielweise/", "_blank");
klick.play();
}
if (x >= 170 && x <= 170 + 35 && y >= 10 && y <= 10 + 35) {
if(!saveBestaetigt){
addToLog2("Do you really want to save and exit? Then press again.");
saveBestaetigt = true;
setTimeout(() => {saveBestaetigt = false;}, 7000); 
} else {testAPI(); homescreen = true;}
klick.play();
}  
if (x >= 770 && x <= 770 + 45 && y >= 10 && y <= 10 + 40 && waitTime < 60) {
let nextWaitTime = (Math.floor(waitTime / 5) + 1) * 5;
if (nextWaitTime <= 60) waitTime = nextWaitTime;
klick.play();
  }

 if (x >= 670 && x <= 670 + 45 && y >= 10 && y <= 10 + 40 && waitTime > 1) {
waitTime -= 5;
if (waitTime < 1) waitTime = 1; 
 klick.play();
  }
if (x >= 680 && x <= 680 + 40 && y >= 626 && y <= 626 + 40) {
effectsaktive = !effectsaktive;
klick.play();
  }
  
  if (x >= 1000 && x <= 1000 + 50 && y >= 615 && y <= 615 + 40) {
 zoom = zoom + 0.25
 zoom = constrain(zoom, 0.5, 1);
klick.play();
  }  
 if (x >= 1050 && x <= 1050 + 50 && y >= 615 && y <= 615 + 40) {
 zoom = zoom - 0.25
 zoom = constrain(zoom, 0.5, 1);
klick.play();
 } 
  
if (transformedMouseX >= 1463 && transformedMouseX <= 1463 + 110 && transformedMouseY >= 1529 && transformedMouseY <= 1529 + 50 && !gatesopen && !OP1) {
zustiegok = !zustiegok
klick.play();
 } 
 
if(OP3 && !opPanelVisible){
let train = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T9"));
let train2 = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T7"));   
let countOnPathreihe1 = figures.filter(fig => fig.path === pathreihe1).length;
let countOnPathreihe2 = figures.filter(fig => fig.path === pathreihe2).length;
let countOnPathreihe3 = figures.filter(fig => fig.path === pathreihe3).length;
let countOnPathreihe4 = figures.filter(fig => fig.path === pathreihe4).length;
let countOnPathreihe5 = figures.filter(fig => fig.path === pathreihe5).length;
let countOnPathreihe6 = figures.filter(fig => fig.path === pathreihe6).length;
let countOnPathreihe7 = figures.filter(fig => fig.path === pathreihe7).length;
let countOnPathreihe8 = figures.filter(fig => fig.path === pathreihe8).length;
let countOnPathreihe9 = figures.filter(fig => fig.path === pathreihe9).length;
let countOnPathreihe10 = figures.filter(fig => fig.path === pathreihe10).length;   
 

  let alleBügelAuf = train && train.every(row => {
  for (let i = 1; i <= 20; i++) {if (!row["bügel" + i]) {return false;}}
  return true;
});
 
  let alleBügelZu = train && train.every(row => {
  for (let i = 1; i <= 20; i++) {if (row["bügel" + i]) {return false;}}
  return true; // alle sind geschlossen
});

if (x >= 705 && x <= 705 + 60 && y >= 490 && y <= 490 + 60) {

if (!gatesopen && alleBügelAuf) {gatesopen = true;  klick.play(); löschen = false; bügelöffnenok = false; return;
} else if (!gatesopen  && !alleBügelAuf){addToLog2("Open all restraints first!"); zufriedenheit -= 2; addToLog4("-2 Fehler");}
 
if (gatesopen && countOnPathreihe1 < 1 && countOnPathreihe2 < 1 && countOnPathreihe3 < 1 && countOnPathreihe4 < 1 && countOnPathreihe5 < 1 && countOnPathreihe6 < 1 && countOnPathreihe7 < 1 && countOnPathreihe8 < 1 && countOnPathreihe9 < 1 && countOnPathreihe10 < 1) {gatesopen = false; klick.play(); aktuelleReihe = 0;
  NNopen = true; //zustiegok = true;
  SSopen = true; FFopen = true;
} else if (gatesopen) {addToLog2("Wait until all the guests have boarded!"); zufriedenheit -= 2; addToLog4("-2 Fehler");}                   
}


   
   
if (x >= 792 && x <= 792 + 60 && y >= 490 && y <= 490 + 60) { //bügel auf

if(!dualstation) {
if(zugangekommen === undefined && train && !closing) {
if(!bügelöffnenok && !Offmodus) {addToLog4("-30"); zufriedenheit -= 30; hinweisauffehler = true;}
train.forEach(row => {for (let i = 1; i <= 20; i++) { row["bügel" + i] = true;}}); 
löschen = true; klick.play();
}
} else {
if(zugangekommen2 === undefined && train2){
train2.forEach(row => {for (let i = 1; i <= 20; i++) { row["bügel" + i] = true;}});  
löschen2 = true; klick.play();
}
}    
}
   
if (x >= 895 && x <= 895 + 60 && y >= 490 && y <= 490 + 60 && alleBügelAuf && !closing) { //bügel zu
if(!gatesopen){
closing = true; klick.play();
if(!Offmodus) auslöserhandy = true;
if (rideOPready === true)  {rideOPready = undefined;} //sicherheit zurücksetzen
klick.play();
} else {addToLog2("First, close the gates!"); zufriedenheit -= 3; addToLog4("-3 Fehler");}
}
if (x >= 990 && x <= 990 + 60 && y >= 490 && y <= 490 + 60 && dualstation) { //dispatch unload
if(ausstiegkomplett) {freigabe = true; setTimeout(() => {freigabe = false;}, 5000); klick.play();}
} 

if (x >= 990 && x <= 990 + 60 && y >= 490 && y <= 490 + 60 && zugangekommen !== false && !freigabe) { //dispatch
if(alleBügelZu && rideOPready && !Block1){
dispatch = true; klick.play(); gateopen = true; bügelöffnenok = true;
if(!p5jstest){
if(!flashdispatch1.isPlaying() && !flashdispatch2.isPlaying() && !flashschluss.isPlaying()){
if(random(100) < 35) {flashdispatch1.play();
} else {flashdispatch2.play();}}
}
rideOPready = undefined;
if (!dispatchTimer) dispatchTimer = millis();
for (let h of handyKoordinaten) {h.aktiv = false;} 
klick.play();
} else if (!alleBügelZu && !freigabe){addToLog2("First, close the restraints!"); zufriedenheit -= 3; addToLog4("-3 Fehler");
} else if (!rideOPready && !freigabe){addToLog2("The operator must first check all the bars!"); zufriedenheit -= 3; addToLog4("-3 Fehler");
} else if (Block1 && !freigabe){addToLog2("Block 1 occupied – dispatch not possible!");}
}

if (x >= 940 && x <= 940 + 30 && y >= 443 && y <= 443 + 30) { //mensch hoch
if(alleBügelZu){auslöserhin = true; klick.play();
} else {addToLog2("First, close all restraints!");}
} 
if (x >= 1000 && x <= 1000 + 30 && y >= 443 && y <= 443 + 30) { //mensch runter
auslöserhin = false;
klick.play();
} 
  
if (x >= 975 && x <= 975 + 90 && y >= 180 && y <= 180 + 90) { 
augeaktiv = !augeaktiv
klick.play();
}
 if(augeaktiv) {
 for (let h of handyKoordinaten) {
    if (h.aktiv && dist(transformedMouseX, transformedMouseY, h.x, h.y) < 50) {
      h.aktiv = false;
   katsching.play();
  zufriedenheit += 2;
  addToLog3("+2 mobile Phone");
  gesammeltesmarthphones++;
    }
  }
 }
  
if (x >= 975 && x <= 975 + 90 && y >= 310 && y <= 310 + 90) { 
if(schummler){
katsching.play();
schummler = false;
zufriedenheit += 5;
addToLog3("+5");
klick.play(); gemeldetepersonen++;
} else {
zufriedenheit -= 2;
addToLog4("-2");
addToLog2("No persons in the danger zone!")
}
}



}  
 
if(OP2 && !opPanelVisible){
if (transformedMouseX > 1035 && transformedMouseX < 2085 &&transformedMouseY > 1050 && transformedMouseY < 1115) {
  targetX = transformedMouseX;
  targetY = transformedMouseY;
}
}
  
if(OP1 && !opPanelVisible) {
let countOnPathreihe1 = figures.filter(fig => fig.path === pathreihe1).length;
let countOnPathreihe2 = figures.filter(fig => fig.path === pathreihe2).length;
let countOnPathreihe3 = figures.filter(fig => fig.path === pathreihe3).length;
let countOnPathreihe4 = figures.filter(fig => fig.path === pathreihe4).length;
let countOnPathreihe5 = figures.filter(fig => fig.path === pathreihe5).length;
let countOnPathreihe6 = figures.filter(fig => fig.path === pathreihe6).length;
let countOnPathreihe7 = figures.filter(fig => fig.path === pathreihe7).length;
let countOnPathreihe8 = figures.filter(fig => fig.path === pathreihe8).length;
let countOnPathreihe9 = figures.filter(fig => fig.path === pathreihe9).length;
let countOnPathreihe10 = figures.filter(fig => fig.path === pathreihe10).length;

  if (transformedMouseX >= 1160 && transformedMouseX <= 1160 + 50 && transformedMouseY >= 1300 && transformedMouseY <= 1300 + 50 && countOnPathreihe1 < 2 && (FFopen || SSopen) && peepsinrow1 < 2) {
if (gatesopen) {addToLog2("Wait until the gates are closed!");return;}
if (personenanz <= 0 && NNopen) {addToLog2("Group size unknown!");return;}
      reiheQueue.push(1); peepsinrow1++; klick.play(); 
    } 
  if (transformedMouseX >= 1234 && transformedMouseX <= 1234 + 50 && transformedMouseY >= 1300 && transformedMouseY <= 1300 + 50 && countOnPathreihe2 < 2 && (NNopen || SSopen || VVopen) && peepsinrow2 < 2) {
if (gatesopen) {addToLog2("Wait until the gates are closed!");return;}
if (personenanz <= 0 && NNopen) {addToLog2("Group size unknown!");return;}
      reiheQueue.push(2); peepsinrow2++; klick.play(); 
if (!genutzteReihen.includes(2) && NNopen) {genutzteReihen.push(2);} 
   } 
 if (transformedMouseX >= 1339 && transformedMouseX <= 1339 + 50 && transformedMouseY >= 1300 && transformedMouseY <= 1300 + 50 && countOnPathreihe3 < 2 && (NNopen || SSopen || VVopen) && peepsinrow3 < 2) {
if (gatesopen) {addToLog2("Wait until the gates are closed!");return;}
if (personenanz <= 0 && NNopen) {addToLog2("Group size unknown!");return;}
      reiheQueue.push(3); peepsinrow3++; klick.play(); 
if (!genutzteReihen.includes(3) && NNopen) {genutzteReihen.push(3);} 
    }
 if (transformedMouseX >= 1409 && transformedMouseX <= 1409 + 50 && transformedMouseY >= 1300 && transformedMouseY <= 1300 + 50 && countOnPathreihe4 < 2 && (NNopen || SSopen || VVopen) && peepsinrow4 < 2) {
if (gatesopen) {addToLog2("Wait until the gates are closed!");return;}
if (personenanz <= 0 && NNopen) {addToLog2("Group size unknown!");return;}
      reiheQueue.push(4); peepsinrow4++; klick.play(); 
if (!genutzteReihen.includes(4) && NNopen) {genutzteReihen.push(4);} 
    }
if (transformedMouseX >= 1511 && transformedMouseX <= 1511 + 50 && transformedMouseY >= 1300 && transformedMouseY <= 1300 + 50 && countOnPathreihe5 < 2 && (NNopen || SSopen || VVopen) && peepsinrow5 < 2) {
if (gatesopen) {addToLog2("Wait until the gates are closed!");return;}
if (personenanz <= 0 && NNopen) {addToLog2("Group size unknown!");return;}
      reiheQueue.push(5); peepsinrow5++; klick.play(); 
if (!genutzteReihen.includes(5) && NNopen) {genutzteReihen.push(5);} 
    } 
if (transformedMouseX >= 1589 && transformedMouseX <= 1589 + 50 && transformedMouseY >= 1300 && transformedMouseY <= 1300 + 50 && countOnPathreihe6 < 2 && (NNopen || SSopen || VVopen) && peepsinrow6 < 2) {
if (gatesopen) {addToLog2("Wait until the gates are closed!");return;}
if (personenanz <= 0 && NNopen) {addToLog2("Group size unknown!");return;}
      reiheQueue.push(6); peepsinrow6++; klick.play(); 
if (!genutzteReihen.includes(6) && NNopen) {genutzteReihen.push(6);} 
    } 
if (transformedMouseX >= 1693 && transformedMouseX <= 1693 + 50 && transformedMouseY >= 1300 && transformedMouseY <= 1300 + 50 && countOnPathreihe7 < 2 && (NNopen || SSopen || VVopen) && peepsinrow7 < 2) {
if (gatesopen) {addToLog2("Wait until the gates are closed!");return;}
if (personenanz <= 0 && NNopen) {addToLog2("Group size unknown!");return;}
      reiheQueue.push(7); peepsinrow7++; klick.play(); 
if (!genutzteReihen.includes(7) && NNopen) {genutzteReihen.push(7);} 
    } 
if (transformedMouseX >= 1771 && transformedMouseX <= 1771 + 50 && transformedMouseY >= 1300 && transformedMouseY <= 1300 + 50 && countOnPathreihe8 < 2 && (NNopen || SSopen || VVopen) && peepsinrow8 < 2) {
if (gatesopen) {addToLog2("Wait until the gates are closed!");return;}
if (personenanz <= 0 && NNopen) {addToLog2("Group size unknown!");return;}
      reiheQueue.push(8); peepsinrow8++; klick.play(); 
if (!genutzteReihen.includes(8) && NNopen) {genutzteReihen.push(8);} 
    } 
if (transformedMouseX >= 1872 && transformedMouseX <= 1872 + 50 && transformedMouseY >= 1300 && transformedMouseY <= 1300 + 50 && countOnPathreihe9 < 2 && (NNopen || SSopen || VVopen) && peepsinrow9 < 2) {
if (gatesopen) {addToLog2("Wait until the gates are closed!");return;}
if (personenanz <= 0 && NNopen) {addToLog2("Group size unknown!");return;}
      reiheQueue.push(9); peepsinrow9++; klick.play(); 
if (!genutzteReihen.includes(9) && NNopen) {genutzteReihen.push(9);} 
    } 
if (transformedMouseX >= 1948 && transformedMouseX <= 1948 + 50 && transformedMouseY >= 1300 && transformedMouseY <= 1300 + 50 && countOnPathreihe10 < 2 && (NNopen || SSopen || VVopen) && peepsinrow10 < 2) {
if (gatesopen) {addToLog2("Wait until the gates are closed!");return;}
if (personenanz <= 0 && NNopen) {addToLog2("Group size unknown!");return;}
      reiheQueue.push(10); peepsinrow10++; klick.play(); 
if (!genutzteReihen.includes(10) && NNopen) {genutzteReihen.push(10);} 
    } 

  
  if (x >= 115 && x <= 115 + 110 && y >= 465 && y <= 465 + 110 && personenanz === -1) {
let maxGruppe = min(6,figures.filter(fig =>fig.path === path &&fig.currentPos >= path.length - 4).length); //nachfragen

setTimeout(() => {
personenanz = floor(random(1, maxGruppe + 1));
if (letzteGruppengröße === 0) {
  letzteGruppengröße = personenanz;
  genutzteReihen = [];        // 🔥 WICHTIG
  gruppeGeprüft = false;
}
}, 1000); 
if(random(100) < 40) grummeln1.play();
}
//console.log(SSopen, NNopen, FFopen, VVopen)
if (transformedMouseX >= 1205 && transformedMouseX <= 1205 + 130 && transformedMouseY >= 1410 && transformedMouseY <= 1410 + 30 && reiheQueue.length === 0) {
if(!SSopen && !NNopen && !FFopen){VVopen = !VVopen; klick.play(); } 
}
if (transformedMouseX >= 1385 && transformedMouseX <= 1385 + 80 && transformedMouseY >= 1410 && transformedMouseY <= 1410 + 30 && reiheQueue.length === 0) {
if(!NNopen && !SSopen && !VVopen){FFopen = !FFopen; klick.play();   
} 
}  
if (transformedMouseX >= 1575 && transformedMouseX <= 1575 + 100 && transformedMouseY >= 1410 && transformedMouseY <= 1410 + 30 && reiheQueue.length === 0) {
if(!SSopen && !VVopen && !FFopen){NNopen = !NNopen; klick.play(); 
} 
}
if (transformedMouseX >= 1755 && transformedMouseX <= 1755 + 30 && transformedMouseY >= 1360 && transformedMouseY <= 1360 + 60 && reiheQueue.length === 0) {
if(!NNopen && !VVopen && !FFopen){SSopen = !SSopen; klick.play();   
} 
} 

 


}
  
if(OP4 && !opPanelVisible) {

if (x >= 155 && x <= 155 + 35 && y >= 415 && y <= 415 + 35 ) {
clickCounter++;
klick.play();
} 
if (check) {
    let d = dist(x, y, handyX, handyY);
    if (d < 100) { 
      draggingHandy = true;
      offsetHandyX = x - handyX;
      offsetHandyY = y - handyY;
    }
  } 
if (check2) {
    let d = dist(x, y, karteX, karteY);
    if (d < 100) { 
      draggingKarte = true;
      offsetKarteX = x - karteX;
      offsetKarteY = y - karteY;
    }
  }  
  
let countOnPathVLselect = figures.filter(fig => fig.path === pathVLselect).length; 
  
if (transformedMouseX >= 1234 && transformedMouseX <= 1234 + 55 && transformedMouseY >= 2425 && transformedMouseY <= 2425 + 50 && !check && !check2 && countOnPathVLselect > 0 && !bestätigt && !zurück) {
if (random(100) < 40) {check = true
} else {check2 = true}
bbsnummer = random([25564, 17953, 84275, 23586, 44812, 44567, 21548, 41094, 97465, 20195, 41069, 84647, 21203, 12980, 87436, 12360, 87194,
54378, 20197, 21509, 45812, 40587, 33817]); 
fehlerCounter = 0; gespickt = false;
eintritt = false
klick.play();
}   
if (x >= 970 && x <= 970 + 90 && y >= 415 && y <= 415 + 90) {
if(check && !processing.isPlaying()){ //weiter gehen
check = false;
handyX = random(200, 1000);
handyY = random(200, 600);
bestätigt = true; randomLimit = floor(random(1, 5)); 
realCount += countOnPathVLselect;
if(!eintritt) {
addToLog2("Access not authorized!"); addToLog4("-3"); zufriedenheit -= 3; hinweisauffehler = true;
  } else {zufriedenheit += 1; addToLog3("+1"); richtigeentscheidungen++;}
klick.play();
}
if(check2) {
if(bbsnummer === 54378 || bbsnummer === 20197 || bbsnummer === 21509 || bbsnummer === 45812 || bbsnummer === 40587 || bbsnummer === 33817){addToLog2("Passport number was incorrect!"); addToLog4("-3"); zufriedenheit -= 3; hinweisauffehler = true;} else {
zufriedenheit += 2; addToLog3("+2"); richtigeentscheidungen++;
if(!gespickt) {richtigebbseintritt++;}
}
check2 = false;
bestätigt = true; randomLimit = floor(random(1, 5)); 
drawbbsnummern = false;
let countOnPathVLselect = figures.filter(fig => fig.path === pathVLselect).length;
realCount += countOnPathVLselect; 
klick.play();
}
}

if (x >= 970 && x <= 970 + 90 && y >= 300 && y <= 300 + 90) {
if(check && !processing.isPlaying()){ //zurück
check = false;
zurück = true; randomLimit = floor(random(1, 5)); 
if(!istok) {
addToLog2("Wrongly rejected!"); addToLog4("-5"); zufriedenheit -= 5; hinweisauffehler = true;
} else {addToLog3("+1"); zufriedenheit += 1; richtigeentscheidungen++;}
grummeln2.play();
}  
if(check2){
check2 = false; 
zurück = true; randomLimit = floor(random(1, 5)); 
if(bbsnummer !== 54378 && bbsnummer !== 20197 && bbsnummer !== 21509 && bbsnummer !== 45812 && bbsnummer !== 40587 && bbsnummer !== 33817){addToLog2("Passport number was correct!"); addToLog4("-5"); zufriedenheit -= 5; hinweisauffehler = true;} else {
addToLog3("+2"); zufriedenheit += 2; richtigeentscheidungen++;
if(!gespickt) {richtigebbseintritt++;}
}
grummeln2.play();
drawbbsnummern = false;
}  
}

if (x >= 970 && x <= 970 + 90 && y >= 175 && y <= 175 + 90) {
drawbbsnummern = !drawbbsnummern
gespickt = true; klick.play();
}


}
  
  if (!opPanelVisible) return; 
   if (x >= 916 && x <= 916 + 48 && y >= 512 && y <= 512 + 48) {
    queue1Open = !queue1Open; 
  klick.play();
  }
   if (x >= 968 && x <= 968 + 48 && y >= 512 && y <= 512 + 48) {
    queue2Open = !queue2Open; 
  klick.play();
 }
if (x >= 1025 && x <= 1025 + 48 && y >= 512 && y <= 512 + 48) {
    queue3Open = !queue3Open;
  klick.play();
  }
 
  
 
  
  
if(!p5jstest) {
if (x >= 518 && x <= 518 + 45 && y >= 186 && y <= 186 + 45 && !kapatzität.isPlaying() && !testride.isPlaying() && !störung.isPlaying() && !zugfährtlos.isPlaying() && !rauchen.isPlaying() && !wettersound.isPlaying()) {
kapatzität.play(); anzdurchsagen++;
durchsagekapatzität = true;
setTimeout(() => {durchsagekapatzität = false;}, 40000);
}

if (x >= 518 && x <= 518 + 45 && y >= 133 && y <= 133 + 45 && !kapatzität.isPlaying() && !testride.isPlaying() && !störung.isPlaying() && !zugfährtlos.isPlaying() && !rauchen.isPlaying() && !wettersound.isPlaying()) {
testride.play(); anzdurchsagen++;
durchsagetestride = true;  
setTimeout(() => {durchsagetestride = false;}, 40000);
}

if (x >= 466 && x <= 466 + 45 && y >= 186 && y <= 186 + 45 && !kapatzität.isPlaying() && !testride.isPlaying() && !störung.isPlaying() && !zugfährtlos.isPlaying() && !rauchen.isPlaying() && !wettersound.isPlaying()) {
störung.play(); anzdurchsagen++;
durchsageStörung = true;
setTimeout(() => {durchsageStörung = false;}, 40000); 
}
  
if (x >= 410 && x <= 410 + 45 && y >= 133 && y <= 133 + 45 && !kapatzität.isPlaying() && !testride.isPlaying() && !störung.isPlaying() && !zugfährtlos.isPlaying() && !rauchen.isPlaying() && !wettersound.isPlaying()) {
zugfährtlos.play();  anzdurchsagen++;
durchsagezugfährtlos = true;
setTimeout(() => {durchsagezugfährtlos = false;}, 20000); 
}
  
if (x >= 466 && x <= 466 + 45 && y >= 133 && y <= 133 + 45 && !kapatzität.isPlaying() && !testride.isPlaying() && !störung.isPlaying() && !zugfährtlos.isPlaying() && !rauchen.isPlaying() && !wettersound.isPlaying()) {
rauchen.play();  anzdurchsagen++;
durchsagerauchverbot = true;
setTimeout(() => {durchsagerauchverbot = false;}, 120000); //2min
}
  
if (x >= 410 && x <= 410 + 45 && y >= 186 && y <= 186 + 45 && !kapatzität.isPlaying() && !testride.isPlaying() && !störung.isPlaying() && !zugfährtlos.isPlaying() && !rauchen.isPlaying() && !wettersound.isPlaying() && !durchsagewetter) {
wettersound.play();  anzdurchsagen++;
durchsagewetter = true; 
setTimeout(() => {durchsagewetter = false; wetterbelohnung = false;}, 20000); 
}  
}



if (x >= 636 && x <= 636 + 30 && y >= 160 && y <= 160 + 30) {
Block1manuell = !Block1manuell; 
klick.play();
}
if (x >= 638 && x <= 638 + 30 && y >= 233 && y <= 233 + 30) {
Block2manuell = !Block2manuell; 
klick.play();
}
if (x >= 680 && x <= 680 + 30 && y >= 230 && y <= 230 + 30) {
Block3manuell = !Block3manuell; 
klick.play();
}
if (x >= 725 && x <= 725 + 30 && y >= 283 && y <= 283 + 30) {
Block4manuell = !Block4manuell; 
klick.play();
}
if (x >= 766 && x <= 766 + 30 && y >= 150 && y <= 150 + 30) {
Block5manuell = !Block5manuell; 
klick.play();
}  
if (x >= 720 && x <= 720 + 30 && y >= 160 && y <= 160 + 30 && position0) {
Block6manuell = !Block6manuell; 
klick.play();
}
if (x >= 678 && x <= 678 + 30 && y >= 160 && y <= 160 + 30) {
Block7manuell = !Block7manuell; 
klick.play();
}


if (x >= 323 && x <= 323 + 40 && y >= 115 && y <= 115 + 40) {
Offmodus = !Offmodus
klick.play();
} 
if (x >= 240 && x <= 240 + 40 && y >= 115 && y <= 115 + 40) {
transferaktiv = !transferaktiv; klick.play();
klick.play();
} 
if (x >= 240 && x <= 240 + 40 && y >= 180 && y <= 180 + 40) {
if (launch === false){
addToLog("Launch is starting up. Please wait... 1"); anzlaunchaktiv++;
launch = undefined;
if(durchsagezugfährtlos) {addToLog3("+3 Announcement"); zufriedenheit += 3;}
setTimeout(() => {launch = true; addToLog("Launch has been activated! 1")  }, 10000);
klick.play();
} else if (launch === true) {
addToLog("Launch is shutting down. Please wait...1");
launch = undefined;
setTimeout(() => {launch = false; addToLog("Launch has been deactivated! 1")  }, 10000);
klick.play();
}

} 
if (x >= 323 && x <= 323 + 40 && y >= 180 && y <= 180 + 40) {
dualstation = !dualstation
klick.play();
} 

  
  if (x >= 123 && x <= 123 + 60 && y >= 150 && y <= 150 + 60) {
if(Notausmanuell){addToLog("Manual emergency stop released! 1"); Notausmanuell = false; klick.play(); return;}
if(!Notausmanuell) {addToLog("Emergency stop triggered manually! 1"); Notausmanuell = true; klick.play(); launch = false;}
  }
 
if(transferaktiv) {
if (x >= 845 && x <= 845 + 30 && y >= 549 && y <= 549 + 30 && bewegungok && (position0 || position1 || position2 || position3) && !bewegungssperre) { 
positionlock = !positionlock; klick.play();
}  

if (x >= 615 && x <= 615 + 30 && y >= 533 && y <= 533 + 30 && !positionlock && (position0 || position1 || position2 || position3)) {
if(!Block6manuell){addToLog2("Activate Block 6 first!"); return;}
if(position0){position1 = false; position0 = undefined; movemodus = 1; klick.play();
} else if(position1){position2 = false; position1 = undefined; movemodus = 1; klick.play();
} else if(position2){position3 = false; position2 = undefined; movemodus = 1; klick.play();
} else {addToLog2("Movement not possible!");}
}
if (x >= 645 && x <= 645 + 30 && y >= 533 && y <= 533 + 30 && !positionlock && (position0 || position1 || position2 || position3)) {
if(position3){position2 = false; position3 = undefined; movemodus = 2; klick.play();
} else if(position2){position1 = false; position2 = undefined; movemodus = 2; klick.play();
} else if(position1){position0 = false; position1 = undefined; movemodus = 2; klick.play();
} else {addToLog2("Movement not possible!");}  
}
if (x >= 705 && x <= 705 + 30 && y >= 533 && y <= 533 + 30 && positionlock) { //vorwärts
for (let train of trains) {
  for (let row of train) {
let waypoint = row.path[row.currentPos];
if (waypoint && (waypoint.name === "T5" || waypoint.name === "T6")) {
if(position1 && !Vorwärtsblock1) {row.inposition = 1;  klick.play(); bewegungssperre = true;
} else if(position2 && !Vorwärtsblock2) {row.inposition = 2;  klick.play(); bewegungssperre = true;
} else if(position3 && !Vorwärtsblock3) {row.inposition = 3;  klick.play(); bewegungssperre = true;
} else {addToLog2("Movement not possible!");}
    }
  }
}
} 
if (x >= 735 && x <= 735 + 30 && y >= 533 && y <= 533 + 30 && positionlock) { //rückwärts
if(!Rückwärtsblock){
for (let train of trains) {
  for (let row of train) {
let waypoint = row.path[row.currentPos];
if (waypoint && (waypoint.name === "T6.1" || waypoint.name === "T7.1")) {
if(position1 && row.inposition === 1) {row.backward = true; row.startForceSpeed(1000); klick.play(); bewegungssperre = true; if(durchsagekapatzität){addToLog3("+3 Announcement"); zufriedenheit += 3;}}      
if(position2 && row.inposition === 2) {row.backward = true; row.startForceSpeed(1000); klick.play(); bewegungssperre = true; if(durchsagekapatzität){addToLog3("+3 Announcement"); zufriedenheit += 3;}}
if(position3 && row.inposition === 3) {row.backward = true; row.startForceSpeed(1000); klick.play(); bewegungssperre = true; if(durchsagekapatzität){addToLog3("+3 Announcement"); zufriedenheit += 3;}}
    }
  }
} 
} else {addToLog2("Movement not possible!");}
}
}
if (x >= 945 && x <= 945 + 100 && y >= 233 && y <= 233 + 120 ) {
telefon = true; klick.play();
} 
if (x >= 827 && x <= 827 + 60 && y >= 149 && y <= 149 + 60 && telefon) {
telefon = false; klick.play();
} 
if (eingegebeneNummer.length < 5) {
if (x >= 705 && x <= 705 + 30 && y >= 350 && y <= 350 + 23) {
    eingegebeneNummer += "1"; klick.play();
}

if (x >= 737 && x <= 737 + 30 && y >= 350 && y <= 350 + 23) {
    eingegebeneNummer += "2"; klick.play();
}

if (x >= 769 && x <= 769 + 30 && y >= 350 && y <= 350 + 23) {
    eingegebeneNummer += "3"; klick.play();
}

if (x >= 705 && x <= 705 + 30 && y >= 377 && y <= 377 + 23) {
    eingegebeneNummer += "4"; klick.play();
}

if (x >= 737 && x <= 737 + 30 && y >= 377 && y <= 377 + 23) {
    eingegebeneNummer += "5"; klick.play();
}

if (x >= 769 && x <= 769 + 30 && y >= 377 && y <= 377 + 23) {
    eingegebeneNummer += "6"; klick.play();
}

if (x >= 705 && x <= 705 + 30 && y >= 402 && y <= 402 + 23) {
    eingegebeneNummer += "7"; klick.play();
}

if (x >= 737 && x <= 737 + 30 && y >= 402 && y <= 402 + 23) {
    eingegebeneNummer += "8"; klick.play();
}

if (x >= 769 && x <= 769 + 30 && y >= 402 && y <= 402 + 23) {
    eingegebeneNummer += "9"; klick.play();
}
if (x >= 737 && x <= 737 + 30 && y >= 428 && y <= 428 + 23) {
    eingegebeneNummer += "0"; klick.play();
}
}
if (x >= 705 && x <= 705 + 30 && y >= 428 && y <= 428 + 23) {
  eingegebeneNummer = eingegebeneNummer.slice(0, -1); klick.play();
} //*

if (x >= 769 && x <= 769 + 30 && y >= 428 && y <= 428 + 23 && eingabe === false) {
  eingabe = undefined; if(!flashtelefon.isPlaying()){flashtelefon.play();}
setTimeout(() => {eingabe = true;}, 4000);
klick.play();
} 
 


}
 
  
function keyPressed() {
if(!homescreen && !karriereplan && !telefon){
 if (keyCode === 32) {
opPanelVisible = !opPanelVisible;
 }


}   

 if (key === 'z' && karriereplan) {
icon1 = random([OP0icon, OP1icon, OP2icon, OP3icon, OP4icon]);
icon2 = random([OP0icon, OP1icon, OP2icon, OP3icon, OP4icon]);
icon3 = random([OP0icon, OP1icon, OP2icon, OP3icon, OP4icon]);
 }

 
//if (key === 'e') {
//testAPI();
// }
if (key === 'r') {
wetter -= 5; console.log(wetter)
 }
if (key === "u") {
devmode = !devmode; 
}

if(telefon && eingegebeneNummer.length < 5) {
if (key === "1") {eingegebeneNummer += "1"; klick.play();} 
if (key === "2") {eingegebeneNummer += "2"; klick.play();} 
if (key === "3") {eingegebeneNummer += "3"; klick.play();} 
if (key === "4") {eingegebeneNummer += "4"; klick.play();} 
if (key === "5") {eingegebeneNummer += "5"; klick.play();} 
if (key === "6") {eingegebeneNummer += "6"; klick.play();}  
if (key === "7") {eingegebeneNummer += "7"; klick.play();}  
if (key === "8") {eingegebeneNummer += "8"; klick.play();}   
if (key === "9") {eingegebeneNummer += "9"; klick.play();}   
if (key === "0") {eingegebeneNummer += "0"; klick.play();}   
}
if (keyCode === 13 && eingabe === false && telefon) {
eingabe = undefined; if(!flashtelefon.isPlaying()){flashtelefon.play();}
setTimeout(() => {eingabe = true;}, 4000);
klick.play();} 
 
  if(OP3 && !opPanelVisible){
let train = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T9"));
let train2 = trains.find(t =>t.some(row => row.path[row.currentPos]?.name === "T7"));   
let countOnPathreihe1 = figures.filter(fig => fig.path === pathreihe1).length;
let countOnPathreihe2 = figures.filter(fig => fig.path === pathreihe2).length;
let countOnPathreihe3 = figures.filter(fig => fig.path === pathreihe3).length;
let countOnPathreihe4 = figures.filter(fig => fig.path === pathreihe4).length;
let countOnPathreihe5 = figures.filter(fig => fig.path === pathreihe5).length;
let countOnPathreihe6 = figures.filter(fig => fig.path === pathreihe6).length;
let countOnPathreihe7 = figures.filter(fig => fig.path === pathreihe7).length;
let countOnPathreihe8 = figures.filter(fig => fig.path === pathreihe8).length;
let countOnPathreihe9 = figures.filter(fig => fig.path === pathreihe9).length;
let countOnPathreihe10 = figures.filter(fig => fig.path === pathreihe10).length;  
 

  let alleBügelAuf = train && train.every(row => {
  for (let i = 1; i <= 20; i++) {if (!row["bügel" + i]) {return false;}}
  return true;
});
 
  let alleBügelZu = train && train.every(row => {
  for (let i = 1; i <= 20; i++) {if (row["bügel" + i]) {return false;}}
  return true; // alle sind geschlossen
});

if (keyCode === RIGHT_ARROW) {
if (!gatesopen && alleBügelAuf) {gatesopen = true; klick.play(); löschen = false; bügelöffnenok = false;
} else if (!gatesopen && !alleBügelAuf){addToLog2("Open all restraints first!"); zufriedenheit -= 2; addToLog4("-2 Fehler");}
}  
if(keyCode === LEFT_ARROW){
if (gatesopen && countOnPathreihe1 < 1 && countOnPathreihe2 < 1 && countOnPathreihe3 < 1 && countOnPathreihe4 < 1 && countOnPathreihe5 < 1 && countOnPathreihe6 < 1 && countOnPathreihe7 < 1 && countOnPathreihe8 < 1 && countOnPathreihe9 < 1 && countOnPathreihe10 < 1) {gatesopen = false; klick.play(); aktuelleReihe = 0;
  NNopen = true; //zustiegok = true;
  SSopen = true; FFopen = true;
} else if (gatesopen) {addToLog2("Wait until all the guests have boarded!"); zufriedenheit -= 2; addToLog4("-2 Fehler");}                   
}


   
   
if (keyCode === UP_ARROW) { //bügel auf

if(!dualstation){
if(zugangekommen === undefined && train && !closing) {
if(!bügelöffnenok && !Offmodus) {addToLog4("-30"); zufriedenheit -= 30; hinweisauffehler = true;}
train.forEach(row => {for (let i = 1; i <= 20; i++) { row["bügel" + i] = true;}}); 
löschen = true; klick.play();
}
} else {
if(zugangekommen2 === undefined && train2){
train2.forEach(row => {for (let i = 1; i <= 20; i++) { row["bügel" + i] = true;}});  
löschen2 = true; klick.play();
}
}    
}
   
if (keyCode === DOWN_ARROW && alleBügelAuf && !closing) { //bügel zu
if(!gatesopen){
closing = true; klick.play();
if(!Offmodus) auslöserhandy = true;
if (rideOPready === true)  {rideOPready = undefined;} //sicherheit zurücksetzen
klick.play();
} else {addToLog2("Close the gates first"); zufriedenheit -= 3; addToLog4("-3 Mistake");}
}
if(keyCode === ENTER && dualstation){
if(ausstiegkomplett) {freigabe = true; setTimeout(() => {freigabe = false;}, 5000); klick.play();}
}

if (keyCode === ENTER && zugangekommen !== false) { //dispatch
if(alleBügelZu && rideOPready && !Block1){
dispatch = true; klick.play(); gateopen = true; bügelöffnenok = true;
if(!p5jstest){
if(!flashdispatch1.isPlaying() && !flashdispatch2.isPlaying() && !flashschluss.isPlaying()){
if(random(100) < 35) {flashdispatch1.play();
} else {flashdispatch2.play();}}
}
rideOPready = undefined;
if (!dispatchTimer) dispatchTimer = millis();
for (let h of handyKoordinaten) {h.aktiv = false;} 
klick.play();
} else if (!alleBügelZu && !freigabe){addToLog2("Close all restraints first!"); zufriedenheit -= 3; addToLog4("-3 Mistake");
} else if (!rideOPready && !freigabe){addToLog2("Operator has to check all restraints first"); zufriedenheit -= 3; addToLog4("-3 Fehler");
} else if (Block1 && !freigabe){addToLog2("Block 1 occupied – dispatch not possible!");}
}

if (key === 'w') { //mensch hoch
if(alleBügelZu){auslöserhin = true; klick.play();
} else {addToLog2("Close all restraints first!");}
} 
if (key === 's') { //mensch runter
auslöserhin = false;
klick.play();
} 
    
if (key === 'x') { 
if(schummler){
katsching.play();
schummler = false;
zufriedenheit += 5;
addToLog3("+5");
klick.play(); gemeldetepersonen++;
} else {
zufriedenheit -= 2;
addToLog4("-2");
addToLog2("No persons in the danger zone!")
}
}



}  

if(OP1 && !opPanelVisible){

  
if (key === 'f' && personenanz === -1) {
let maxGruppe = min(6,figures.filter(fig =>fig.path === path &&fig.currentPos >= path.length - 4).length);
setTimeout(() => {
personenanz = floor(random(1, maxGruppe + 1));
if (letzteGruppengröße === 0) {
  letzteGruppengröße = personenanz;
  genutzteReihen = [];        // 🔥 WICHTIG
  gruppeGeprüft = false;
}
}, 1000); 
if(random(100) < 40) grummeln1.play();
}
 }


}
  