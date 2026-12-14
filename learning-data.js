/* =========================================
   LEERSTOF - RICHTLIJNEN

   Elk onderwerp is één object in LEARNING_TOPICS.
   De app bouwt de kaart, de samenvatting en de
   quiz automatisch op uit deze gegevens.

   Nieuwe richtlijn toevoegen:
   kopieer het migraine-object, geef het een
   unieke "id" en vul de velden in.

   Velden:
   - id               unieke naam zonder spaties (wordt opgeslagen bij de voortgang)
   - icon             emoji voor de kaart
   - title            naam van het onderwerp
   - source           { name, url } van de richtlijn
   - lastChecked      wanneer je de inhoud het laatst met de richtlijn hebt vergeleken
   - description      één of twee zinnen voor op de kaart
   - intro            "In het kort" bovenaan de samenvatting
   - keyPoints        kaartjes: { icon, title, items: [...] }
   - treatmentPlans   behandelplannen: { title, subtitle, steps: [...] }
                      stap: { label, title, drugs: [{ name, dose }], notes: [...] }
   - pharmacyPoints   aandachtspunten: { type, title, text }
                      type: "warning" (rood), "advice" (blauw) of "refer" (oranje)
   - questions        quizvragen: { question, options: [...], correct, explanation }
                      correct = nummer van het goede antwoord (0 = eerste optie).
                      De volgorde wordt in de app gehusseld.
========================================= */

const LEARNING_TOPICS = [

  {
    id: "migraine",
    icon: "🧠",
    title: "Migraine",

    source: {
      name: "NHG-Standaard Hoofdpijn (versie 5.1, april 2025)",
      url: "https://richtlijnen.nhg.org/standaarden/hoofdpijn"
    },

    lastChecked: "december 2026",

    description:
      "Herkennen van migraine, het stappenplan bij een aanval, preventie en de aandachtspunten aan de balie.",

    intro:
      "Migraine is een aanvalsgewijze hoofdpijn die bij volwassenen 4 tot 72 uur duurt en samengaat met misselijkheid en/of overgevoeligheid voor licht en geluid. De diagnose wordt gesteld op basis van de anamnese, eventueel met een hoofdpijndagboek. De behandeling bestaat uit een stappenplan voor de aanval en, bij 2 of meer aanvallen per maand, eventueel preventieve medicatie. Let daarbij altijd op het risico op medicatieovergebruikshoofdpijn.",

    keyPoints: [
      {
        icon: "🔎",
        title: "Kenmerken",
        items: [
          "Meestal eenzijdige, bonzende hoofdpijn van matige tot hevige intensiteit.",
          "Erger bij lichte inspanning; verhindert de dagelijkse activiteiten.",
          "Gaat samen met misselijkheid en/of braken, en/of overgevoeligheid voor licht én geluid.",
          "Een aanval duurt bij volwassenen 4 tot 72 uur, bij kinderen 2 tot 72 uur.",
          "Komt ongeveer 2 keer vaker voor bij vrouwen dan bij mannen."
        ]
      },
      {
        icon: "✨",
        title: "Aura",
        items: [
          "Bij ongeveer een derde van de mensen met migraine.",
          "Meestal visueel aan beide ogen (vaak flikkerscotomen), soms eenzijdige tintelingen of een doof gevoel in lippen, gezicht of hand.",
          "Ontwikkelt zich geleidelijk in 5 minuten of langer en duurt meestal maximaal 60 minuten.",
          "De hoofdpijn volgt binnen 1 uur na het begin van de aura."
        ]
      },
      {
        icon: "🚨",
        title: "Alarmsignalen",
        items: [
          "Plotseling ontstane, zeer hevige, onbekende hoofdpijn (binnen een minuut maximaal).",
          "Hevige hoofdpijn met nekstijfheid, koorts of puntbloedingen (petechiën).",
          "Nieuwe neurologische uitval, of een epileptische aanval zonder bekende epilepsie.",
          "Voorgeschiedenis van kanker, of een verminderde afweer.",
          "Progressief braken, of een recent hoofdtrauma met extra klachten, antistolling of leeftijd 60 jaar of ouder.",
          "Extra alert bij een onbekende, aanhoudende of toenemende hoofdpijn bij volwassenen van 50 jaar of ouder en bij kinderen onder de 6."
        ]
      },
      {
        icon: "❤️",
        title: "Hart- en vaatziekten",
        items: [
          "Migraine met aura verhoogt het risico op een herseninfarct (ongeveer 2 keer), een hersenbloeding en een hartinfarct.",
          "Het risico is het hoogst bij vrouwen met migraine met aura.",
          "Ontraad roken aan alle patiënten met migraine.",
          "Vanaf 40 jaar: overweeg een cardiovasculair risicoprofiel."
        ]
      },
      {
        icon: "🌿",
        title: "Zonder medicijnen",
        items: [
          "Hoofdpijndagboek om het patroon, het effect van medicatie en het aantal gebruiksdagen bij te houden.",
          "Gezonde leefstijl: voldoende bewegen, een gezond gewicht en voldoende slaap.",
          "Bij de eerste verschijnselen alle bezigheden staken en rust nemen.",
          "Actief zoeken naar voedingsmiddelen als trigger wordt niet aanbevolen."
        ]
      }
    ],

    treatmentPlans: [
      {
        title: "Behandeling van een aanval",
        subtitle:
          "Neem de aanvalsmedicatie in bij het begin van de hoofdpijn. Beoordeel het effect na 2 tot 3 aanvallen; werkt een stap onvoldoende, ga dan naar de volgende stap. Bij misselijkheid of braken kan een anti-emeticum worden toegevoegd.",
        steps: [
          {
            label: "Stap 1",
            title: "Paracetamol",
            drugs: [
              { name: "Paracetamol", dose: "1000 mg, max. 4000 mg per 24 uur" }
            ],
            notes: [
              "Innemen bij het begin van de hoofdpijn.",
              "Een zetpil alleen bij hevige misselijkheid: de opname is wisselend en vertraagd."
            ]
          },
          {
            label: "Stap 2",
            title: "NSAID",
            drugs: [
              { name: "Ibuprofen", dose: "400 mg, max. 1200 mg per 24 uur" },
              { name: "Naproxen", dose: "500 mg, max. 1000 mg per 24 uur (off-label)" },
              { name: "Diclofenac", dose: "25-75 mg, max. 150 mg per 24 uur (off-label)" },
              { name: "Acetylsalicylzuur", dose: "1000 mg, max. 4000 mg per 24 uur (off-label)" }
            ],
            notes: [
              "Voorkeur voor ibuprofen of naproxen.",
              "Zo nodig herhalen: ibuprofen na 6 uur, naproxen na 12 uur.",
              "Bij hevige misselijkheid of braken: een zetpil (naproxen of diclofenac).",
              "Controleer de contra-indicaties en of maagbescherming nodig is."
            ]
          },
          {
            label: "Stap 3",
            title: "Triptaan",
            drugs: [
              { name: "Sumatriptan tablet", dose: "50 mg, max. 300 mg per 24 uur" },
              { name: "Rizatriptan (smelt)tablet", dose: "10 mg, max. 20 mg per 24 uur" },
              { name: "Zolmitriptan smelttablet", dose: "2,5 mg, max. 10 mg per 24 uur" }
            ],
            notes: [
              "Deze drie hebben de voorkeur op basis van de kosten; alle triptanen zijn ongeveer even effectief.",
              "Innemen bij het begin van de hoofdpijn, niet tijdens de aura of de voorfase.",
              "Komt de hoofdpijn terug nadat het eerst hielp: na minimaal 2 uur nog een tablet.",
              "Werkt een triptaan na 2 tot 3 aanvallen onvoldoende, probeer dan een ander triptaan.",
              "Neusspray of injectie (sumatriptan) alleen bij hevige misselijkheid of braken ondanks een anti-emeticum."
            ]
          },
          {
            label: "Stap 4",
            title: "Combinatiebehandeling",
            drugs: [],
            notes: [
              "Pas als paracetamol, NSAID's en triptanen apart onvoldoende werken.",
              "Eerst paracetamol + NSAID; bij onvoldoende effect paracetamol of NSAID + triptaan.",
              "Komt de aanval na een triptaan binnen 24 uur terug: overweeg direct NSAID + triptaan."
            ]
          },
          {
            label: "Extra",
            title: "Anti-emeticum bij misselijkheid",
            drugs: [
              { name: "Metoclopramide", dose: "10 mg, max. 30 mg per 24 uur, max. 5 dagen" },
              { name: "Domperidon", dose: "10 mg, max. 30 mg per 24 uur, max. 7 dagen (off-label)" }
            ],
            notes: [
              "Naast de pijnstiller of het triptaan.",
              "Domperidon niet bij een verlengd QT-interval of hartritmestoornissen; metoclopramide niet bij de ziekte van Parkinson, levodopa of epilepsie.",
              "Beoordeel het effect na 2 tot 3 aanvallen en stop bij onvoldoende effect."
            ]
          }
        ]
      },
      {
        title: "Preventieve behandeling",
        subtitle:
          "Overweeg preventie bij 2 of meer aanvallen per maand. Verwacht effect: ongeveer 20 tot 50% minder aanvallen. Sluit eerst medicatieovergebruik uit. Start laag en bouw langzaam op; aanvalsmedicatie mag erbij worden gebruikt.",
        steps: [
          {
            label: "Stap 1",
            title: "Bètablokker of candesartan",
            drugs: [
              { name: "Metoprolol (MGA)", dose: "start 1 dd 50 mg, gebruikelijk 1 dd 100-200 mg" },
              { name: "Propranolol", dose: "start 2 dd 10 mg, gebruikelijk 1 dd 80-160 mg (MGA)" },
              { name: "Candesartan", dose: "start 1 dd 4 mg, gebruikelijk 8-16 mg, max. 32 mg (off-label)" }
            ],
            notes: [
              "Bètablokker en candesartan zijn waarschijnlijk even effectief: kies samen met de patiënt.",
              "Metoprolol (selectief) heeft de voorkeur boven propranolol (niet-selectief).",
              "Bètablokker niet bij een systolische bloeddruk onder 90 mmHg of een pols onder 50/min.",
              "Candesartan: bepaal de eGFR na 2 weken."
            ]
          },
          {
            label: "Stap 2",
            title: "Wisselen",
            drugs: [],
            notes: [
              "Bij onvoldoende effect wisselen tussen een bètablokker en candesartan."
            ]
          },
          {
            label: "Stap 3",
            title: "Amitriptyline",
            drugs: [
              { name: "Amitriptyline", dose: "start 1 dd 10 mg a.n., gebruikelijk 40 mg, max. 75 mg" }
            ],
            notes: [
              "Bij onvoldoende effect van, of contra-indicaties voor, een bètablokker en candesartan.",
              "De eerste week niet autorijden (bij een dosis tot en met 75 mg).",
              "Overweeg een ecg bij hart- en vaatziekten of boven de 65 jaar."
            ]
          },
          {
            label: "Evaluatie",
            title: "Effect beoordelen",
            drugs: [],
            notes: [
              "Beoordeel het effect na minimaal 3 maanden.",
              "Bij goed effect 6 tot 12 maanden doorgaan en daarna op proef afbouwen (bètablokker en candesartan in 14 dagen).",
              "Onvoldoende effect: verwijzen naar de neuroloog. Valproïnezuur en topiramaat worden alleen in de tweede lijn gebruikt.",
              "Stop de preventie bij een zwangerschapswens."
            ]
          }
        ]
      }
    ],

    pharmacyPoints: [
      {
        type: "warning",
        title: "Medicatieovergebruik",
        text:
          "Paracetamol of NSAID's op 15 of meer dagen per maand, of triptanen, opioïden of combinaties op 10 of meer dagen per maand, gedurende 3 maanden, kunnen medicatieovergebruikshoofdpijn geven. Het aantal gebruiksdagen telt, niet de dosis. Bespreek het gebruik en verwijs naar de huisarts."
      },
      {
        type: "advice",
        title: "Stoppen bij medicatieovergebruik",
        text:
          "Alle pijnstillers en triptanen in één keer stoppen, zonder vervanging: triptanen 2 maanden, pijnstillers 3 maanden. De hoofdpijn kan eerst erger worden. Daarna gelden strengere regels, zoals de 2x2-regel: maximaal 2 aanvallen per maand behandelen, maximaal 2 dagen achter elkaar."
      },
      {
        type: "warning",
        title: "Triptanen: contra-indicaties",
        text:
          "Niet bij coronair vaatlijden (zoals angina pectoris of een doorgemaakt hartinfarct), een doorgemaakt herseninfarct of TIA, ernstige of ongecontroleerde hypertensie en een ernstige leverfunctiestoornis. Rizatriptan bij gebruik van propranolol: 5 mg, max. 10 mg per 24 uur."
      },
      {
        type: "warning",
        title: "Migraine en de pil",
        text:
          "Migraine met aura is een relatieve contra-indicatie voor de combinatiepil, en bij vrouwen die roken een absolute. Adviseer alle vrouwen met migraine een andere methode te overwegen, zoals een koperspiraal of een methode met alleen progestageen."
      },
      {
        type: "advice",
        title: "Juist gebruik van een triptaan",
        text:
          "Een tweede dosis alleen als de hoofdpijn terugkomt nadat de eerste dosis eerst had geholpen, en na minimaal 2 uur. Hielp de eerste dosis niet, dan heeft een tweede dosis bij dezelfde aanval geen zin. Houd je aan de maximale dosering per 24 uur."
      },
      {
        type: "advice",
        title: "Geen opioïden",
        text:
          "De standaard zegt: schrijf geen opioïden (zoals codeïne of tramadol) voor bij migraine. Opioïden geven al bij gebruik op 10 of meer dagen per maand risico op medicatieovergebruikshoofdpijn."
      },
      {
        type: "advice",
        title: "Zwangerschap en borstvoeding",
        text:
          "Zwanger: paracetamol is veilig. NSAID's alleen incidenteel en zo laag mogelijk in het 1e en 2e trimester, niet in het 3e trimester. Bij onvoldoende effect incidenteel sumatriptan oraal; andere triptanen worden ontraden. Metoclopramide kan, domperidon wordt ontraden. Borstvoeding: paracetamol, ibuprofen, domperidon (voorkeur) en metoclopramide kunnen; zo nodig sumatriptan."
      },
      {
        type: "advice",
        title: "Kinderen",
        text:
          "Eerst paracetamol, bij onvoldoende effect ibuprofen, gedoseerd op gewicht. Geen acetylsalicylzuur of andere NSAID's, en paracetamol niet combineren met ibuprofen. Geen anti-emetica onder de 12 jaar of 35 kg. Triptanen vanaf 12 jaar: sumatriptan neusspray of rizatriptan (off-label); onder de 12 jaar verwijzen."
      },
      {
        type: "refer",
        title: "Doorverwijzen naar de huisarts",
        text:
          "Bij alarmsignalen, een plotselinge verandering van het migrainepatroon, een duidelijke toename van de aanvallen, of (bijna) dagelijks gebruik van pijnstillers of triptanen."
      }
    ],

    questions: [
      {
        question:
          "Een vrouw van 28 jaar die rookt heeft migraine met aura en vraagt aan de balie of ze kan starten met een combinatiepil. Wat is juist?",
        options: [
          "Migraine met aura is een relatieve contra-indicatie voor de combinatiepil; omdat ze rookt is het een absolute contra-indicatie.",
          "Dat kan zonder bezwaar, de pil heeft geen invloed op migraine.",
          "Dat kan, zolang ze geen triptanen gebruikt.",
          "Alleen bij migraine zónder aura is de combinatiepil een probleem."
        ],
        correct: 0,
        explanation:
          "Migraine met aura verhoogt het risico op hart- en vaatziekten. Daarom is het een relatieve contra-indicatie voor de combinatiepil, en bij roken een absolute. De standaard adviseert alle vrouwen met migraine een andere methode te overwegen, zoals een koperspiraal of alleen progestageen."
      },
      {
        question:
          "Een patiënt met migraine met aura vraagt wanneer hij zijn sumatriptan het beste kan innemen. Wat adviseer je?",
        options: [
          "Zodra de aura begint.",
          "Aan het begin van de hoofdpijn.",
          "Pas als de hoofdpijn op zijn hevigst is.",
          "Preventief elke ochtend."
        ],
        correct: 1,
        explanation:
          "Een triptaan wordt ingenomen bij het begin van de hoofdpijn, als de patiënt die herkent als migraine. Innemen tijdens de aura of de voorfase is niet zinvol."
      },
      {
        question:
          "Vanaf hoeveel dagen per maand gebruik van triptanen (gedurende 3 maanden) spreek je van een risico op medicatieovergebruikshoofdpijn?",
        options: [
          "5 of meer dagen per maand",
          "10 of meer dagen per maand",
          "15 of meer dagen per maand",
          "20 of meer dagen per maand"
        ],
        correct: 1,
        explanation:
          "Bij triptanen, opioïden en combinaties ligt de grens op 10 of meer dagen per maand. Bij paracetamol en NSAID's is dat 15 of meer dagen per maand."
      },
      {
        question:
          "Een patiënt gebruikt al 4 maanden op ongeveer 16 dagen per maand paracetamol tegen hoofdpijn. Wat is de beste actie?",
        options: [
          "Adviseren om over te stappen op ibuprofen.",
          "Adviseren de dosis paracetamol te verhogen.",
          "Het gebruik bespreken en verwijzen naar de huisarts, want er is risico op medicatieovergebruikshoofdpijn.",
          "Niets, paracetamol geeft geen medicatieovergebruikshoofdpijn."
        ],
        correct: 2,
        explanation:
          "Paracetamol of NSAID's op 15 of meer dagen per maand, gedurende 3 maanden, kunnen medicatieovergebruikshoofdpijn veroorzaken. Overstappen op een andere pijnstiller lost dat niet op: de behandeling is juist alles stoppen."
      },
      {
        question:
          "Bij welke patiënt is een triptaan gecontra-indiceerd?",
        options: [
          "Een patiënt met goed ingestelde diabetes.",
          "Een patiënt met astma.",
          "Een patiënt die 2 jaar geleden een hartinfarct heeft gehad.",
          "Een patiënt met hypothyreoïdie op levothyroxine."
        ],
        correct: 2,
        explanation:
          "Triptanen zijn gecontra-indiceerd bij coronair vaatlijden (zoals een doorgemaakt hartinfarct), een doorgemaakt herseninfarct of TIA, ernstige of ongecontroleerde hypertensie en een ernstige leverfunctiestoornis."
      },
      {
        question:
          "Een patiënt met astma krijgt preventieve behandeling voor migraine. Welk middel is níet geschikt?",
        options: [
          "Propranolol",
          "Candesartan",
          "Paracetamol bij een aanval",
          "Sumatriptan bij een aanval"
        ],
        correct: 0,
        explanation:
          "Propranolol is een niet-selectieve bètablokker en is bij astma gecontra-indiceerd. Candesartan is in stap 1 een gelijkwaardig alternatief."
      },
      {
        question:
          "Wat is volgens het stappenplan de eerste stap bij de behandeling van een migraineaanval?",
        options: [
          "Sumatriptan 50 mg",
          "Paracetamol 1000 mg",
          "Tramadol 50 mg",
          "Naproxen 500 mg samen met sumatriptan"
        ],
        correct: 1,
        explanation:
          "Stap 1 is paracetamol 1000 mg bij het begin van de hoofdpijn. Bij onvoldoende effect na 2 tot 3 aanvallen volgt een NSAID en daarna een triptaan."
      },
      {
        question:
          "Een patiënt nam sumatriptan in, maar de hoofdpijn werd helemaal niet minder. Hij vraagt of hij een tweede tablet mag nemen. Wat is juist?",
        options: [
          "Ja, na 2 uur mag hij een tweede tablet nemen.",
          "Ja, direct een tweede tablet nemen geeft het beste resultaat.",
          "Nee, een tweede dosis heeft geen zin als de eerste dosis niet hielp bij deze aanval.",
          "Nee, een triptaan mag maar één keer per week."
        ],
        correct: 2,
        explanation:
          "Een tweede dosis (na minimaal 2 uur) is alleen zinvol als de hoofdpijn terugkomt nadat de eerste dosis eerst had geholpen. Hielp de eerste dosis niet, dan helpt een tweede bij dezelfde aanval ook niet."
      },
      {
        question:
          "Waarom kan metoclopramide of domperidon worden toegevoegd bij een migraineaanval?",
        options: [
          "Het vermindert misselijkheid en verbetert mogelijk de opname van de pijnstiller.",
          "Het voorkomt dat er een aura optreedt.",
          "Het verlengt de werkingsduur van een triptaan tot 72 uur.",
          "Het beschermt de maag tegen NSAID's."
        ],
        correct: 0,
        explanation:
          "Tijdens een aanval is de maagontlediging vertraagd. Een anti-emeticum werkt tegen misselijkheid en braken en kan de opname van de pijnstiller verbeteren."
      },
      {
        question:
          "Wanneer wordt preventieve behandeling van migraine overwogen?",
        options: [
          "Bij elke patiënt met migraine, direct na de diagnose.",
          "Alleen als triptanen gecontra-indiceerd zijn.",
          "Bij 2 of meer aanvallen per maand.",
          "Alleen bij migraine met aura."
        ],
        correct: 2,
        explanation:
          "Preventie wordt overwogen bij 2 of meer aanvallen per maand. Laat frequente gebruikers van pijnstillers of triptanen eerst stoppen om medicatieovergebruik uit te sluiten; daarna is preventie soms niet meer nodig."
      },
      {
        question:
          "Een vrouw van 25 jaar met een kinderwens vraagt naar valproïnezuur als preventie voor migraine. Wat is juist?",
        options: [
          "Valproïnezuur is eerste keus bij jonge vrouwen.",
          "Valproïnezuur is teratogeen en gecontra-indiceerd als migrainepreventie bij vrouwen in de vruchtbare leeftijd.",
          "Valproïnezuur mag, mits het samen met een bètablokker wordt gebruikt.",
          "Valproïnezuur heeft alleen interacties met de pil."
        ],
        correct: 1,
        explanation:
          "Valproïnezuur is teratogeen en wordt alleen in de tweede lijn gebruikt. Bij een zwangerschapswens wordt preventieve behandeling bovendien gestaakt."
      },
      {
        question:
          "Welke klacht is een alarmsignaal waarbij je direct doorverwijst naar de huisarts?",
        options: [
          "Bonzende hoofdpijn aan één kant met misselijkheid.",
          "Visuele flikkeringen die na 20 minuten verdwijnen, bij een bekende migrainepatiënt.",
          "Plotselinge, zeer hevige hoofdpijn die binnen een minuut maximaal was.",
          "Overgevoeligheid voor licht tijdens een aanval."
        ],
        correct: 2,
        explanation:
          "Plotselinge, zeer hevige, onbekende hoofdpijn kan wijzen op een subarachnoïdale bloeding en vraagt om directe beoordeling. De andere klachten passen bij migraine."
      },
      {
        question:
          "Een patiënt vraagt om een middel met codeïne tegen zijn migraine. Wat is het juiste advies?",
        options: [
          "Codeïne is een goede keuze bij migraine, het werkt sterker dan een triptaan.",
          "Opioïden zoals codeïne worden bij migraine niet voorgeschreven.",
          "Codeïne mag alleen in combinatie met een anti-emeticum.",
          "Codeïne is de eerste stap van het stappenplan."
        ],
        correct: 1,
        explanation:
          "De standaard adviseert geen opioïden voor te schrijven. Ze geven bovendien al bij 10 of meer gebruiksdagen per maand risico op medicatieovergebruikshoofdpijn."
      },
      {
        question:
          "Een patiënt heeft 3 migraineaanvallen per maand en wil preventie. Er zijn geen contra-indicaties. Wat is volgens de standaard de eerste stap?",
        options: [
          "Valproïnezuur.",
          "Amitriptyline.",
          "Een bètablokker of candesartan, gekozen samen met de patiënt.",
          "Dagelijks een triptaan."
        ],
        correct: 2,
        explanation:
          "Stap 1 is een bètablokker (voorkeur metoprolol) of candesartan; ze zijn waarschijnlijk even effectief. Amitriptyline is stap 3, valproïnezuur wordt alleen in de tweede lijn gebruikt."
      },
      {
        question:
          "Een patiënt gebruikt propranolol en krijgt rizatriptan voorgeschreven. Waar let je op?",
        options: [
          "Er is geen interactie.",
          "Rizatriptan in een lagere dosis: 5 mg, max. 10 mg per 24 uur.",
          "De dosis rizatriptan moet worden verdubbeld.",
          "Propranolol moet tijdens een aanval worden overgeslagen."
        ],
        correct: 1,
        explanation:
          "Propranolol verhoogt de plasmaconcentratie van rizatriptan. Bij gelijktijdig gebruik is de dosis rizatriptan 5 mg, met een maximum van 10 mg per 24 uur."
      },
      {
        question:
          "Een vrouw die 32 weken zwanger is vraagt of ze ibuprofen mag tegen haar migraine. Wat is juist?",
        options: [
          "Ja, ibuprofen is de hele zwangerschap veilig.",
          "Nee, in het derde trimester geen NSAID's; paracetamol kan wel.",
          "Ja, mits ze er domperidon bij neemt.",
          "Nee, tijdens de zwangerschap mag ze helemaal geen pijnstillers."
        ],
        correct: 1,
        explanation:
          "Paracetamol is veilig in de zwangerschap. NSAID's alleen incidenteel in het 1e en 2e trimester en niet in het 3e trimester. Domperidon wordt in de zwangerschap ontraden."
      },
      {
        question:
          "Een patiënt met medicatieovergebruikshoofdpijn door triptanen wil stoppen. Wat adviseert de standaard?",
        options: [
          "Langzaam afbouwen over 6 maanden.",
          "Overstappen op een ander triptaan.",
          "Alle pijnstillers en triptanen in één keer stoppen, zonder ze te vervangen.",
          "Prednison gebruiken om het stoppen makkelijker te maken."
        ],
        correct: 2,
        explanation:
          "Stop in één keer met alle hoofdpijnmedicatie: triptanen 2 maanden, pijnstillers 3 maanden. Prednison en opname worden niet aanbevolen. Na het stoppen van triptanen treedt meestal na 7 tot 10 dagen verbetering op."
      },
      {
        question:
          "Een meisje van 9 jaar heeft migraine met veel misselijkheid. Haar moeder vraagt om domperidon. Wat is juist?",
        options: [
          "Domperidon is bij kinderen de eerste keus.",
          "Onder de 12 jaar of 35 kg worden geen anti-emetica gegeven, onder andere vanwege extrapiramidale bijwerkingen.",
          "Metoclopramide is bij kinderen een veilig alternatief.",
          "Domperidon mag, mits samen met een triptaan."
        ],
        correct: 1,
        explanation:
          "Bij kinderen onder de 12 jaar of 35 kg worden domperidon, metoclopramide en ondansetron niet voorgeschreven: er is kans op extrapiramidale bijwerkingen en er is geen bewijs voor effect bij migraine."
      }
    ]
  },

  {
    id: "copd",
    icon: "🫁",
    title: "COPD",

    source: {
      name: "NHG-Standaard COPD (versie 5.2, juli 2025)",
      url: "https://richtlijnen.nhg.org/standaarden/copd"
    },

    lastChecked: "december 2026",

    description:
      "Het stappenplan met luchtwegverwijders en ICS, de behandeling van een longaanval en inhalatie-instructie aan de balie.",

    intro:
      "COPD is een chronische, langzaam verergerende longziekte met blijvend verminderde longfunctie, meestal door roken. De diagnose wordt gesteld met spirometrie. De behandeling bestaat uit stoppen met roken, bewegen en een stappenplan met inhalatiemedicatie. Een acute verergering heet een longaanval (vroeger: exacerbatie).",

    keyPoints: [
      {
        icon: "🔎",
        title: "Kenmerken en diagnose",
        items: [
          "Meestal ouder dan 40 jaar en meer dan 10 jaar gerookt. Onder de 50 jaar is COPD zeldzaam: reden voor verwijzing.",
          "Klachten: benauwdheid, hoesten en slijm opgeven.",
          "Diagnose met spirometrie na luchtwegverwijding (4 x 100 µg salbutamol via voorzetkamer): FEV1/FVC onder de ondergrens van normaal (Z-score kleiner dan -1,64).",
          "Het vaste afkappunt FEV1/FVC kleiner dan 0,7 is vervallen.",
          "De longfunctie blijft verminderd, ook bij optimale behandeling."
        ]
      },
      {
        icon: "⚖️",
        title: "Verschil met astma",
        items: [
          "COPD: vaak boven de 40, door roken of irriterende stoffen, geleidelijk erger.",
          "Astma: alle leeftijden, door allergie of overgevoeligheid.",
          "Bij astma is de longfunctie met medicatie overwegend normaal, bij COPD blijvend verminderd."
        ]
      },
      {
        icon: "🚬",
        title: "Risicofactoren",
        items: [
          "Roken is verreweg de belangrijkste oorzaak.",
          "10 tot 15% van de rokers krijgt COPD, bij zware rokers bijna 50%.",
          "Ook: fijnstof, alfa-1-antitrypsinedeficiëntie, waterpijp of drugs roken en een laag geboortegewicht."
        ]
      },
      {
        icon: "📊",
        title: "Verhoogde ziektelast",
        items: [
          "Klachten: MRC 3 of hoger, of CCQ 2 of hoger.",
          "Longaanvallen: 2 of meer per jaar met prednisolon, of 1 ziekenhuisopname.",
          "Voeding: ongewenst gewichtsverlies (meer dan 5% per maand of 10% per half jaar) of BMI onder 21.",
          "Longfunctie: FEV1 onder 50% van voorspeld of onder 1,5 liter, of snelle achteruitgang."
        ]
      },
      {
        icon: "🌿",
        title: "Zonder medicijnen",
        items: [
          "Stoppen met roken is de belangrijkste behandeling.",
          "Voldoende bewegen en letten op voeding en gewicht.",
          "Zelfmanagement met een individueel zorgplan en een longaanval-actieplan: weten wat te doen als klachten erger worden.",
          "Jaarlijks griepvaccinatie, en pneumokokkenvaccinatie volgens het vaccinatieprogramma (60 jaar en ouder)."
        ]
      },
      {
        icon: "🚫",
        title: "Niet in de eerste lijn",
        items: [
          "Onderhoudsbehandeling met orale corticosteroïden of antibiotica.",
          "Azitromycine, roflumilast, theofylline en acetylcysteïne.",
          "Zuurstof thuis: alleen op indicatie van de longarts."
        ]
      }
    ],

    treatmentPlans: [
      {
        title: "Stappenplan onderhoudsbehandeling",
        subtitle:
          "Kies de stap op basis van de klachten. Controleer in de instelfase elke 6 weken. Werkt het onvoldoende, controleer dan eerst de inhalatietechniek, de therapietrouw en de tevredenheid met de inhalator.",
        steps: [
          {
            label: "Stap 1",
            title: "Kortwerkend, zo nodig",
            drugs: [
              { name: "Salbutamol (SABA)", dose: "1-4 dd 100-200 µg (aerosol) of 100-400 µg (poeder)" },
              { name: "Terbutaline (SABA)", dose: "1-4 dd 250-500 µg" },
              { name: "Ipratropium (SAMA)", dose: "1-4 dd 40 µg" }
            ],
            notes: [
              "Voor weinig klachten en geen longaanvallen.",
              "Geen voorkeur voor SABA of SAMA.",
              "Bij benauwdheid bij inspanning kan de kortwerkende luchtwegverwijder vooraf worden gebruikt.",
              "Kortwerkend als onderhoud (4x per dag) wordt niet aanbevolen: ga dan naar stap 2."
            ]
          },
          {
            label: "Stap 2",
            title: "Eén langwerkende luchtwegverwijder",
            drugs: [
              { name: "Tiotropium (LAMA)", dose: "1 dd 18 of 10 µg (poeder) of 5 µg (Respimat)" },
              { name: "Glycopyrronium (LAMA)", dose: "1 dd 44 µg" },
              { name: "Umeclidinium (LAMA)", dose: "1 dd 55 µg" },
              { name: "Aclidinium (LAMA)", dose: "2 dd 322 µg" },
              { name: "Formoterol (LABA)", dose: "1-2 dd 12 µg" },
              { name: "Salmeterol (LABA)", dose: "2 dd 50 µg" },
              { name: "Indacaterol (LABA)", dose: "1 dd 150-300 µg" },
              { name: "Olodaterol (LABA)", dose: "1 dd 5 µg" }
            ],
            notes: [
              "LAMA heeft een lichte voorkeur: beschermt mogelijk iets beter tegen longaanvallen.",
              "Kies een LABA bij (een voorgeschiedenis van) urineretentie, glaucoom of refluxziekte.",
              "Bij bijwerkingen overstappen naar de andere groep. Bij alleen onvoldoende effect heeft wisselen weinig zin: ga naar stap 3."
            ]
          },
          {
            label: "Stap 3",
            title: "LAMA + LABA",
            drugs: [
              { name: "Combinatiepreparaat LAMA/LABA", dose: "onderhoud" }
            ],
            notes: [
              "Bij aanhoudende klachten ondanks één langwerkende luchtwegverwijder.",
              "Het extra effect van een tweede langwerkende luchtwegverwijder is beperkt.",
              "Start eerst met losse middelen; ga pas daarna over op een combinatiepreparaat.",
              "Weinig verbetering? Overweeg verwijzing naar de longarts.",
              "Luchtwegverwijders verlichten klachten, maar remmen de achteruitgang van de longfunctie niet."
            ]
          },
          {
            label: "ICS",
            title: "Bij frequente longaanvallen",
            drugs: [
              { name: "Fluticasonpropionaat", dose: "2 dd 500 µg (geregistreerd voor COPD)" },
              { name: "Budesonide", dose: "2 dd 400 µg (off-label)" },
              { name: "Beclometason", dose: "2 dd 500 µg aerosol, 2 dd 200 µg extra fijn, 2 dd 400 µg poeder (off-label)" }
            ],
            notes: [
              "Overweeg ICS bij 2 of meer prednisolon- of antibioticakuren, of 1 ziekenhuisopname per jaar, ondanks langwerkende luchtwegverwijder(s).",
              "Heeft de patiënt verder weinig klachten, dan volstaat een LAMA als luchtwegverwijder.",
              "Probeer ICS één jaar. Staken als het aantal longaanvallen niet duidelijk afneemt, of als er twee jaar geen longaanvallen meer zijn.",
              "Wees terughoudend met triple-therapie (LAMA + LABA + ICS); bij voorkeur één luchtwegverwijder met ICS."
            ]
          }
        ]
      },
      {
        title: "Behandeling van een longaanval",
        subtitle:
          "Een longaanval is een verergering van benauwdheid en/of hoesten binnen 1 of enkele dagen, groter dan de normale wisselingen. Onnodig antibiotica voorschrijven komt vaak voor.",
        steps: [
          {
            label: "Altijd",
            title: "Luchtwegverwijder ophogen",
            drugs: [],
            notes: [
              "Verhoog de dosis van de luchtwegverwijder de eerste 24 uur (bijv. dubbele dosis) en/of pas de toedieningsvorm aan.",
              "Overweeg een dosisaerosol met voorzetkamer in plaats van een poederinhalator."
            ]
          },
          {
            label: "Ernstig",
            title: "Prednisolonkuur",
            drugs: [
              { name: "Prednisolon", dose: "1 dd 40 mg (8 tabletten van 5 mg), 5 dagen" }
            ],
            notes: [
              "Ernstig bij één of meer van: benauwd in rust of kan geen zin afmaken of niet plat liggen, verhoogde ademarbeid, pols boven 100/min, saturatie onder 92%.",
              "Bij een minder ernstige longaanval hangt prednisolon af van de mate van benauwdheid.",
              "Bij onvoldoende effect kan de kuur worden verlengd, tot maximaal 14 dagen."
            ]
          },
          {
            label: "Soms",
            title: "Antibiotica",
            drugs: [
              { name: "Keuze middel", dose: "volgens NHG-Standaard Acuut hoesten, kuur van 7-10 dagen" }
            ],
            notes: [
              "Alleen bij infectieverschijnselen: koorts boven 38 °C, algemeen ziek zijn, veranderd hoestpatroon of veranderd sputum.",
              "Of bij kwetsbare patiënten met een bekende ernstige obstructie, of eerdere ernstige longaanvallen waarbij steeds antibiotica nodig waren."
            ]
          },
          {
            label: "Verwijzen",
            title: "Naar de longarts of ambulance",
            drugs: [],
            notes: [
              "Instabiel (ABCDE): direct ambulance.",
              "Verwijs bij: geen verbetering na inhalaties, onvoldoende zorg thuis, ernstige comorbiditeit, leeftijd 65 jaar of ouder, sterk verhoogde ademfrequentie of een eerdere opname door een longaanval."
            ]
          }
        ]
      }
    ],

    pharmacyPoints: [
      {
        type: "advice",
        title: "Inhalatie-instructie",
        text:
          "De apotheek geeft inhalatie-instructie bij de eerste uitgifte en controleert periodiek of de patiënt goed inhaleert, bij voorkeur met een In-Check Dial. Streef naar één soort inhalator met dezelfde techniek."
      },
      {
        type: "advice",
        title: "Keuze van de inhalator",
        text:
          "Een dosisaerosol altijd met voorzetkamer gebruiken; daarvoor is minder inhalatiekracht nodig dan voor een poederinhalator. Bij poederinhalatoren verschilt de techniek: krachtig en diep (bijv. Turbuhaler, Easyhaler) of gelijkmatig en diep (bijv. Ellipta, Diskus). Instructiefilmpjes staan op inhalatorgebruik.nl."
      },
      {
        type: "warning",
        title: "Bijwerkingen luchtwegverwijders",
        text:
          "SABA/LABA: trillende handen, hoofdpijn, nachtelijke spierkrampen en snellere hartslag. SAMA/LAMA: droge mond, urineretentie, snelle hartslag en wazig zien (accommodatiestoornissen)."
      },
      {
        type: "warning",
        title: "Niet combineren",
        text:
          "Combineer geen SAMA met een LAMA (bijv. ipratropium met tiotropium) en geen SABA met een LABA als vaste combinatie: ze werken via hetzelfde mechanisme."
      },
      {
        type: "warning",
        title: "Fractuurpreventie bij prednisolon",
        text:
          "Bij 3 maanden of langer orale corticosteroïden, gemiddeld 15 mg of meer per dag: ongeacht de leeftijd een bisfosfonaat en vitamine D (eventueel calcium). Bij 7,5 mg of meer per dag: bij mannen boven de 70 en vrouwen na de overgang. ICS alleen is geen indicatie voor fractuurpreventie."
      },
      {
        type: "warning",
        title: "Maagbescherming",
        text:
          "Bij langdurig of vaak gebruik van orale corticosteroïden: ga na of maagbescherming nodig is. ICS verhoogt het risico op een maagbloeding niet."
      },
      {
        type: "advice",
        title: "Tips bij ICS",
        text:
          "Om heesheid en een schimmelinfectie in de mond te voorkomen: inhaleer de ICS vóór het eten en spoel daarna de mond."
      },
      {
        type: "advice",
        title: "Stoppen met ICS",
        text:
          "ICS kan in één keer worden gestopt; afbouwen is niet nodig. Leg uit dat de hoest tijdelijk kan toenemen. Controleer na 1 tot 2 maanden of het stoppen gelukt is."
      },
      {
        type: "advice",
        title: "Bètablokkers",
        text:
          "Bèta-1-selectieve bètablokkers (zoals metoprolol) zijn bij een juiste indicatie niet gecontra-indiceerd bij COPD, ook niet bij een ernstige obstructie."
      },
      {
        type: "refer",
        title: "Signaleren en terugkoppelen",
        text:
          "Let op overgebruik van kortwerkende luchtwegverwijders, ondergebruik van onderhoudsmedicatie en of de patiënt nog rookt. Bespreek dit met de patiënt en koppel terug naar de huisarts."
      }
    ],

    questions: [
      {
        question:
          "Een patiënt met COPD heeft af en toe last van benauwdheid en nog nooit een longaanval gehad. Welke behandeling past volgens het stappenplan?",
        options: [
          "Een SABA of SAMA zo nodig.",
          "Een LAMA als onderhoud.",
          "Een combinatie van LAMA en LABA.",
          "Een ICS als onderhoud."
        ],
        correct: 0,
        explanation:
          "Bij weinig klachten en geen longaanvallen is stap 1 een kortwerkende luchtwegverwijder (SABA of SAMA) zo nodig. Er is geen voorkeur tussen SABA en SAMA."
      },
      {
        question:
          "Een man van 72 met COPD en urineretentie door prostaatvergroting gaat naar stap 2. Welke luchtwegverwijder past het beste?",
        options: [
          "Tiotropium (LAMA)",
          "Formoterol (LABA)",
          "Ipratropium (SAMA) 4 keer per dag",
          "Glycopyrronium (LAMA)"
        ],
        correct: 1,
        explanation:
          "Een LAMA heeft een lichte voorkeur, maar kan urineretentie verergeren. Bij urineretentie, glaucoom of refluxziekte kies je een LABA."
      },
      {
        question:
          "Een patiënt gebruikt tiotropium en krijgt een recept voor ipratropium zo nodig. Wat signaleer je?",
        options: [
          "Niets, dit is de standaardcombinatie bij COPD.",
          "Een SAMA combineer je niet met een LAMA, want ze werken via hetzelfde mechanisme.",
          "Ipratropium mag alleen samen met een ICS.",
          "Tiotropium moet dan worden verdubbeld."
        ],
        correct: 1,
        explanation:
          "Combineer geen SAMA met een LAMA en geen SABA met een LABA. Bij een LAMA past een SABA (zoals salbutamol) als zo-nodigmedicatie."
      },
      {
        question:
          "Een patiënt op LAMA-monotherapie heeft geen bijwerkingen, maar nog steeds veel klachten. Wat is volgens de standaard de beste volgende stap?",
        options: [
          "Overstappen op een LABA.",
          "De LAMA-dosering verdubbelen.",
          "Een LABA toevoegen (stap 3), na controle van inhalatietechniek en therapietrouw.",
          "Direct starten met prednisolon."
        ],
        correct: 2,
        explanation:
          "Wisselen tussen LAMA en LABA bij onvoldoende effect geeft meestal weinig verbetering. Controleer eerst inhalatietechniek en therapietrouw en ga dan naar stap 3: LAMA + LABA."
      },
      {
        question:
          "Wanneer is er bij COPD een indicatie om een inhalatiecorticosteroïd (ICS) toe te voegen?",
        options: [
          "Bij elke patiënt in stap 2.",
          "Bij 2 of meer prednisolon- of antibioticakuren, of 1 ziekenhuisopname per jaar, ondanks langwerkende luchtwegverwijders.",
          "Bij een droge mond door een LAMA.",
          "Zodra de patiënt ouder is dan 65 jaar."
        ],
        correct: 1,
        explanation:
          "Overweeg een ICS bij 2 of meer prednisolon- of antibioticakuren, of 1 ziekenhuisopname per jaar, ondanks langwerkende luchtwegverwijder(s). Probeer het dan één jaar."
      },
      {
        question:
          "Een patiënt gebruikt al een jaar een ICS, maar het aantal longaanvallen is niet afgenomen. Wat adviseert de standaard?",
        options: [
          "De ICS-dosering verhogen.",
          "Een tweede ICS toevoegen.",
          "De ICS staken.",
          "De ICS altijd levenslang doorgebruiken."
        ],
        correct: 2,
        explanation:
          "Staak de ICS als het aantal longaanvallen na één jaar niet duidelijk afneemt, of als er twee jaar lang geen longaanvallen meer zijn geweest."
      },
      {
        question:
          "Wat is de standaard prednisolonkuur bij een ernstige longaanval?",
        options: [
          "1 dd 10 mg gedurende 3 dagen",
          "1 dd 40 mg gedurende 5 dagen",
          "1 dd 40 mg gedurende 30 dagen",
          "3 dd 30 mg gedurende 14 dagen"
        ],
        correct: 1,
        explanation:
          "Prednisolon 1 dd 40 mg gedurende 5 dagen. Bij onvoldoende effect kan de kuur worden verlengd, tot maximaal 14 dagen."
      },
      {
        question:
          "Een COPD-patiënt belt met een longaanval. Wat is het eerste advies over de luchtwegverwijder?",
        options: [
          "Stoppen met de luchtwegverwijder tot de longaanval over is.",
          "De dosis de eerste 24 uur verhogen (bijv. verdubbelen), eventueel met een dosisaerosol en voorzetkamer.",
          "Direct overstappen op een ICS.",
          "De luchtwegverwijder ongewijzigd laten en alleen prednisolon starten."
        ],
        correct: 1,
        explanation:
          "Bij een longaanval wordt de dosis van de luchtwegverwijder de eerste 24 uur verhoogd (bijv. dubbele dosis). Een dosisaerosol met voorzetkamer kan dan beter werken dan een poederinhalator."
      },
      {
        question:
          "Een COPD-patiënt heeft een longaanval. Welke bevinding maakt de longaanval ernstig?",
        options: [
          "Meer slijm dan normaal, maar geen benauwdheid in rust.",
          "Een pols boven 100/min en een saturatie onder 92%.",
          "Een droge mond door de inhalator.",
          "Hoesten dat al 2 dagen duurt."
        ],
        correct: 1,
        explanation:
          "Een longaanval is ernstig bij één of meer van: benauwd in rust of geen zin kunnen afmaken, verhoogde ademarbeid, pols boven 100/min of saturatie onder 92%. Dan is prednisolon geïndiceerd."
      },
      {
        question:
          "Een COPD-patiënt heeft een longaanval zonder koorts, voelt zich niet algemeen ziek en het sputum is niet veranderd. Is een antibioticum nodig?",
        options: [
          "Ja, bij elke longaanval hoort een antibioticum.",
          "Ja, maar alleen een kuur van 1 dag.",
          "Nee, antibiotica zijn alleen nodig bij infectieverschijnselen of bij kwetsbare patiënten.",
          "Nee, antibiotica zijn bij COPD nooit nodig."
        ],
        correct: 2,
        explanation:
          "Antibiotica zijn alleen geïndiceerd bij infectieverschijnselen (koorts boven 38 °C, algemeen ziek, veranderd hoestpatroon of sputum), bij kwetsbare patiënten met een ernstige obstructie of bij eerdere ernstige longaanvallen waarbij steeds antibiotica nodig waren."
      },
      {
        question:
          "Een patiënt die net met tiotropium is gestart, klaagt over een droge mond. Wat is waar?",
        options: [
          "Dit is een bekende bijwerking van een LAMA; overstappen op een LABA kan worden overwogen.",
          "Dit is een teken van een longaanval.",
          "Dit komt door de ICS en is op te lossen door de mond te spoelen.",
          "Dit is een bijwerking die alleen bij SABA's voorkomt."
        ],
        correct: 0,
        explanation:
          "Een droge mond is een bekende bijwerking van SAMA/LAMA. Bij bijwerkingen die specifiek zijn voor één groep kies je de andere groep, hier dus een LABA."
      },
      {
        question:
          "Een patiënt krijgt een dosisaerosol met salbutamol. Wat is het juiste advies?",
        options: [
          "Krachtig en diep inademen, zonder hulpmiddel.",
          "Altijd gebruiken met een voorzetkamer.",
          "Alleen gebruiken als er geen poederinhalator beschikbaar is.",
          "Een dosisaerosol vraagt meer inhalatiekracht dan een poederinhalator."
        ],
        correct: 1,
        explanation:
          "Een dosisaerosol hoort bij COPD altijd met een voorzetkamer te worden gebruikt. Daarvoor is minder inhalatiekracht nodig dan voor een poederinhalator."
      },
      {
        question:
          "Een vrouw van 50 gebruikt al 4 maanden prednisolon, gemiddeld 20 mg per dag. Wat is juist over fractuurpreventie?",
        options: [
          "Pas nodig als ze ouder is dan 70.",
          "Niet nodig, want ze is nog niet in de overgang.",
          "Ongeacht de leeftijd: een bisfosfonaat en vitamine D (eventueel calcium).",
          "Alleen calcium is voldoende."
        ],
        correct: 2,
        explanation:
          "Bij 3 maanden of langer gemiddeld 15 mg of meer per dag krijgt iedereen, ongeacht de leeftijd, een bisfosfonaat en vitamine D, eventueel aangevuld met calcium."
      },
      {
        question:
          "Een COPD-patiënt krijgt metoprolol voorgeschreven na een hartinfarct. Wat is juist?",
        options: [
          "Metoprolol is bij COPD altijd gecontra-indiceerd.",
          "Een bèta-1-selectieve bètablokker is bij een juiste indicatie niet gecontra-indiceerd bij COPD.",
          "Alleen toegestaan bij een lichte obstructie.",
          "Metoprolol moet altijd samen met een ICS worden gebruikt."
        ],
        correct: 1,
        explanation:
          "Bèta-1-selectieve bètablokkers zoals metoprolol zijn bij een juiste indicatie in de gebruikelijke dosering niet gecontra-indiceerd bij COPD, ook niet bij een (zeer) ernstige obstructie."
      },
      {
        question:
          "Hoe wordt de diagnose COPD bevestigd?",
        options: [
          "Met een röntgenfoto van de longen.",
          "Met spirometrie: FEV1/FVC onder de ondergrens van normaal (Z-score kleiner dan -1,64) na luchtwegverwijding.",
          "Met spirometrie: FEV1/FVC kleiner dan 0,7, ongeacht de leeftijd.",
          "Op basis van de klachten alleen."
        ],
        correct: 0,
        explanation:
          "De NHG gebruikt de ondergrens van normaal: een FEV1/FVC met een Z-score kleiner dan -1,64 na gestandaardiseerde luchtwegverwijding. Het vaste afkappunt van 0,7 is vervallen."
      }
    ]
  },

  {
    id: "astma",
    icon: "🌬️",
    title: "Astma",

    source: {
      name: "NHG-Standaard Astma bij volwassenen (versie 5.2, juli 2025)",
      url: "https://richtlijnen.nhg.org/standaarden/astma-bij-volwassenen"
    },

    lastChecked: "december 2026",

    description:
      "Astmacontrole, het stappenplan met ICS, LABA en ICS-formoterol, de longaanval en overmatig SABA-gebruik aan de balie.",

    intro:
      "Astma is een chronische ontstekingsziekte van de luchtwegen met aanvalsgewijze, reversibele benauwdheid. Inhalatiecorticosteroïden (ICS), al dan niet met een langwerkende luchtwegverwijder (LABA), vormen de basis van de behandeling. Bij goede astmacontrole is een kortwerkende luchtwegverwijder (SABA) vrijwel niet nodig: gebruik vaker dan 2 keer per week is een teken van onvoldoende astmacontrole. Deze samenvatting gaat over volwassenen.",

    keyPoints: [
      {
        icon: "🔎",
        title: "Diagnose",
        items: [
          "Aanvalsgewijze benauwdheid, piepen of hoesten.",
          "Plus spirometrie: de FEV1 stijgt na een luchtwegverwijder met 12% én 200 ml, of verschilt zoveel tussen 2 metingen.",
          "Een normale longfunctie sluit astma niet uit; bij twijfel volgt een histamine- of metacholineprovocatietest.",
          "Start geen onderhoudsmedicatie voordat de diagnose voldoende zeker is."
        ]
      },
      {
        icon: "📋",
        title: "Astmacontrole",
        items: [
          "Goed of onvoldoende, gemeten met een vragenlijst: ACQ6 (afwijkend vanaf 0,75) of ACT (afwijkend onder 20).",
          "Bij onvoldoende controle eerst de TIP nagaan: Therapietrouw, Inhalatietechniek en Prikkels vermijden.",
          "Daarna in overleg een stap omhoog in het stappenplan.",
          "Bij 3 maanden goede controle: afbouwen naar de laagste effectieve dosis ICS."
        ]
      },
      {
        icon: "⚡",
        title: "Uitlokkers",
        items: [
          "Allergisch: vooral huisstofmijt en huisdieren, ook pollen en schimmels.",
          "Niet-allergisch: virale infecties, (tabaks)rook en e-sigaretten, fijnstof, kou, inspanning en stress.",
          "Geneesmiddelen: acetylsalicylzuur, NSAID's en (niet-selectieve) orale bètablokkers.",
          "Roken vermindert ook de werking van ICS."
        ]
      },
      {
        icon: "🌿",
        title: "Zonder medicijnen",
        items: [
          "Niet roken en een rookvrije omgeving; ook meeroken en e-sigaretten krachtig afraden.",
          "Dagelijks minstens een half uur matig intensief bewegen; bij sport een goede warming-up.",
          "Afvallen bij overgewicht.",
          "Behandel een allergische rinitis: dat helpt de astmacontrole."
        ]
      }
    ],

    treatmentPlans: [
      {
        title: "Stappenplan onderhoudsbehandeling",
        subtitle:
          "Controleer in de instelfase elke 2 tot 6 weken. Ga bij onvoldoende astmacontrole eerst de TIP na en daarna in overleg naar een volgende stap. Doseringen in microgram.",
        steps: [
          {
            label: "Stap 1",
            title: "Alleen zo nodig (optioneel)",
            drugs: [
              { name: "Salbutamol aerosol", dose: "100-400 microg zo nodig, max. 800 microg per dag" },
              { name: "Of ICS-formoterol", dose: "lage dosis zo nodig" }
            ],
            notes: [
              "Een SABA alleen volstaat alleen bij zeer weinig klachten: minder dan 2 keer per week overdag.",
              "In andere gevallen stap 1 overslaan en meteen naar stap 2."
            ]
          },
          {
            label: "Stap 2",
            title: "Lage dosis ICS",
            drugs: [
              { name: "Beclometason aerosol", dose: "2 dd 200 (extrafijn 2 dd 100)" },
              { name: "Budesonide", dose: "2 dd 200" },
              { name: "Fluticasonpropionaat", dose: "aerosol 2 dd 125, poeder 2 dd 100" },
              { name: "Ciclesonide aerosol", dose: "1 dd 80" }
            ],
            notes: [
              "Gelijkwaardig alternatief: alleen zo nodig budesonide-formoterol of beclometason-formoterol in een lage dosis.",
              "ICS minstens 3 maanden gebruiken; bij een duidelijke diagnose niet stoppen, tenzij de klachten alleen seizoensgebonden zijn.",
              "Lokale bijwerkingen: heesheid en schimmelinfectie in de mond (spruw). Mond spoelen na gebruik."
            ]
          },
          {
            label: "Stap 3",
            title: "Lage dosis ICS + LABA",
            drugs: [
              { name: "Beclometason/formoterol", dose: "2 dd 100/6" },
              { name: "Budesonide/formoterol poeder", dose: "2 dd 200/6" },
              { name: "Fluticason/salmeterol", dose: "aerosol 2 dd 2 x 50/25, poeder 2 dd 100/50" }
            ],
            notes: [
              "Een LABA altijd combineren met een ICS: een LABA zonder ICS geeft meer ernstige longaanvallen, opnames en sterfte.",
              "Alternatief: een intermediaire dosis ICS zonder LABA.",
              "Bij bijwerkingen van een LABA (hartkloppingen, trillen) kan tiotropium een alternatief zijn.",
              "Bij onvoldoende controle kan montelukast 1 dd 10 mg worden toegevoegd; evalueer na 2 maanden."
            ]
          },
          {
            label: "Stap 4",
            title: "Intermediaire tot hogere dosis ICS + LABA",
            drugs: [
              { name: "Beclometason/formoterol", dose: "2 dd 2 x 100/6" },
              { name: "Budesonide/formoterol poeder", dose: "2 dd 2 x 200/6" },
              { name: "Fluticason/salmeterol", dose: "aerosol 2 dd 2 x 125/25, poeder 2 dd 250/50" }
            ],
            notes: [
              "Een hogere dosis is meestal tijdelijk; het risico op systemische bijwerkingen (zoals blauwe plekken) neemt toe.",
              "Alternatief: een hogere dosis ICS zonder LABA.",
              "Bij blijvend onvoldoende controle: tiotropium en/of montelukast toevoegen, of verwijzen."
            ]
          },
          {
            label: "Stap 5",
            title: "Longarts",
            drugs: [],
            notes: [
              "Verwijzen als na 3 tot 6 maanden geen goede astmacontrole is bereikt.",
              "In de tweede lijn zijn onder andere biologicals en immunotherapie mogelijk."
            ]
          },
          {
            label: "Zo nodig",
            title: "Bij klachten, bij elke stap",
            drugs: [
              { name: "SABA", dose: "zoals salbutamol aerosol 100 microg per puf" },
              { name: "Of ICS-formoterol", dose: "extra inhalatie, max. 8 inhalaties per dag" }
            ],
            notes: [
              "Extra ICS-formoterol alleen bij budesonide-formoterol of beclometason-formoterol als onderhoud.",
              "Bij een ICS met een andere LABA (zoals salmeterol) een SABA voor zo nodig.",
              "Bij inspanningsklachten 10 tot 15 minuten vóór de inspanning gebruiken.",
              "Zo nodig-medicatie vaker dan 2 keer per week wijst op onvoldoende astmacontrole."
            ]
          }
        ]
      },
      {
        title: "Longaanval",
        subtitle:
          "Een toename van benauwdheid, hoesten of piepen met een slechtere longfunctie, meestal door een virusinfectie of door het niet (goed) gebruiken van ICS.",
        steps: [
          {
            label: "Ernstig",
            title: "Herkennen",
            drugs: [],
            notes: [
              "Ernstig bij één of meer van: benauwd in rust, geen hele zin kunnen uitspreken, niet plat kunnen liggen.",
              "Snelle ademhaling of gebruik van hulpademhalingsspieren.",
              "Hartslag boven 100 per minuut, of een zuurstofsaturatie onder 94%.",
              "Cyanose, sufheid of uitputting: direct een ambulance (A0/A1)."
            ]
          },
          {
            label: "Ernstig",
            title: "Behandelen",
            drugs: [
              { name: "Salbutamol aerosol", dose: "1 puf van 100 microg in de voorzetkamer, 5x inademen; 4-10 keer herhalen" },
              { name: "Ipratropium aerosol", dose: "1 puf van 20 microg in de voorzetkamer, 5x inademen; 2-4 keer herhalen" },
              { name: "Prednisolon", dose: "1 dd 40 mg, 5 dagen (tot max. 14 dagen)" }
            ],
            notes: [
              "Ipratropium pas bij onvoldoende verbetering op salbutamol.",
              "Prednisolon bij verbetering; luchtwegverwijders de komende 24 uur ophogen.",
              "Verwijzen bij geen verbetering, onvoldoende zorg thuis, ernstige comorbiditeit of eerdere opnames bij longaanvallen."
            ]
          },
          {
            label: "Minder ernstig",
            title: "Behandelen",
            drugs: [
              { name: "SABA", dose: "starten of ophogen, zo nodig tot de maximale dagdosis" },
              { name: "ICS of ICS/LABA", dose: "starten of ophogen tot de maximale dosis, 5 tot max. 14 dagen" }
            ],
            notes: [
              "Een SABA kan tijdelijk naast een LABA/ICS worden gebruikt.",
              "Overweeg, afhankelijk van eerdere ervaringen, een kuur prednisolon 1 dd 40 mg gedurende 5 dagen.",
              "Altijd een controleafspraak maken."
            ]
          },
          {
            label: "Nazorg",
            title: "Na de longaanval",
            drugs: [],
            notes: [
              "Klachten evalueren; zo nodig alsnog prednison starten of verlengen tot max. 14 dagen.",
              "TIP bespreken: therapietrouw, inhalatietechniek en prikkels.",
              "Zo nodig het onderhoud bijstellen volgens het stappenplan."
            ]
          }
        ]
      }
    ],

    pharmacyPoints: [
      {
        type: "warning",
        title: "Overmatig SABA-gebruik",
        text:
          "SABA vaker dan 2 keer per week wijst op onvoldoende astmacontrole en geeft risico op ernstige longaanvallen, ziekenhuisopname en sterfte. Let op frequente herhaalrecepten en meld dit aan de huisarts. Bij (risico op) overmatig gebruik is een dosisaerosol met 200 inhalaties erg royaal."
      },
      {
        type: "warning",
        title: "LABA nooit zonder ICS",
        text:
          "Een LABA zonder ICS geeft meer ernstige longaanvallen, ziekenhuisopnames en sterfte. Wees terughoudend met een los ICS naast een los LABA: het ICS wordt dan makkelijk vergeten. Een combinatiepreparaat voorkomt dat."
      },
      {
        type: "advice",
        title: "Inhalatie-instructie",
        text:
          "Geef bij elke nieuwe inhalator instructie en verwijs naar inhalatorgebruik.nl. Een aerosol altijd met voorzetkamer gebruiken. Na een ICS de mond spoelen. Vraag de patiënt de inhalatoren mee te nemen naar controles, zodat de techniek kan worden gecontroleerd."
      },
      {
        type: "advice",
        title: "Heesheid door ICS",
        text:
          "Niet meteen een ander ICS kiezen. Eerst: inhaleren vóór het eten en daarna de mond spoelen, en overwegen een aerosol te gebruiken in plaats van een poederinhalator. Pas als dat niet helpt een ander soort ICS."
      },
      {
        type: "warning",
        title: "Geneesmiddelen die astma kunnen verergeren",
        text:
          "Acetylsalicylzuur, NSAID's en (niet-selectieve) orale bètablokkers kunnen astmaklachten uitlokken. Een bèta-1-selectieve bètablokker (zoals metoprolol) is géén contra-indicatie bij astma."
      },
      {
        type: "advice",
        title: "Zwangerschap en borstvoeding",
        text:
          "Goede astmacontrole is veiliger dan stoppen met medicatie. Salbutamol, terbutaline, salmeterol, formoterol, fluticason, beclometason en budesonide (ook als combinatie) kunnen gewoon worden gebruikt. Over montelukast en tiotropium is minder bekend: bij voorkeur omzetten. Een longaanval behandel je in de zwangerschap hetzelfde."
      },
      {
        type: "advice",
        title: "Sport en inspanning",
        text:
          "Zo nodig-medicatie 10 tot 15 minuten vóór de inspanning. Geen SABA 'op proef' bij sportklachten zonder diagnose, en geen (herhaal)recept voor sporters die er hun prestaties mee willen verbeteren."
      },
      {
        type: "advice",
        title: "Griepvaccinatie",
        text:
          "Jaarlijkse griepvaccinatie wordt aanbevolen voor mensen met astma die onderhoudsbehandeling met ICS gebruiken."
      },
      {
        type: "refer",
        title: "Doorverwijzen naar de huisarts",
        text:
          "Bij benauwdheid in rust, niet uit kunnen spreken, sufheid of blauwe lippen: direct (spoed). Daarnaast bij overmatig SABA-gebruik (vaker dan 2 keer per week) of andere tekenen van onvoldoende astmacontrole."
      }
    ],

    questions: [
      {
        question:
          "Een patiënt met astma haalt elke maand een nieuwe salbutamol-inhalator en gebruikt hem bijna dagelijks. Wat betekent dit?",
        options: [
          "Niets bijzonders, salbutamol mag zo vaak als nodig.",
          "Het wijst op onvoldoende astmacontrole: gebruik vaker dan 2 keer per week is een signaal.",
          "Het betekent dat het ICS gestopt kan worden.",
          "Het is alleen een probleem als hij ook een LABA gebruikt."
        ],
        correct: 1,
        explanation:
          "Bij goede astmacontrole is een SABA vrijwel niet nodig. Gebruik vaker dan 2 keer per week wijst op onvoldoende controle en geeft risico op ernstige longaanvallen. Bespreek dit en verwijs naar de huisarts."
      },
      {
        question:
          "Waarom mag een LABA bij astma nooit zonder ICS worden gebruikt?",
        options: [
          "Omdat een LABA dan niet wordt vergoed.",
          "Omdat een LABA zonder ICS meer ernstige longaanvallen, ziekenhuisopnames en sterfte geeft.",
          "Omdat een LABA anders te snel werkt.",
          "Omdat een LABA de bijwerkingen van een SABA versterkt."
        ],
        correct: 1,
        explanation:
          "Een LABA alleen maskeert de ontsteking. In combinatie met een ICS is het risico niet verhoogd. Daarom altijd combineren, bij voorkeur in één inhalator."
      },
      {
        question:
          "Welk middel mag volgens de standaard als 'zo nodig' extra worden gebruikt naast dezelfde onderhoudsinhalator?",
        options: [
          "Fluticason/salmeterol",
          "Budesonide/formoterol",
          "Fluticason/vilanterol",
          "Tiotropium"
        ],
        correct: 1,
        explanation:
          "Alleen formoterol-budesonide en formoterol-beclometason zijn geregistreerd voor 'zo nodig'-gebruik naast onderhoud. Formoterol werkt snel, en alleen deze combinaties zijn voor 'zo nodig'-gebruik onderzocht."
      },
      {
        question:
          "Een patiënt gebruikt fluticason/salmeterol als onderhoud en heeft af en toe toch klachten. Wat gebruikt hij zo nodig?",
        options: [
          "Een extra inhalatie fluticason/salmeterol.",
          "Een SABA, zoals salbutamol.",
          "Montelukast.",
          "Prednisolon."
        ],
        correct: 1,
        explanation:
          "Bij een ICS met een andere LABA dan formoterol adviseert de standaard een SABA voor 'zo nodig'. Extra inhalaties zijn alleen onderzocht met budesonide-formoterol en beclometason-formoterol."
      },
      {
        question:
          "Hoeveel inhalaties ICS-formoterol (lage dosering) mag iemand maximaal per dag gebruiken, onderhoud en 'zo nodig' samen?",
        options: ["4", "6", "8", "12"],
        correct: 2,
        explanation:
          "Bij gebruik van ICS-formoterol kan zo nodig een extra inhalatie van de lage dosering worden genomen, tot maximaal 8 inhalaties per dag."
      },
      {
        question:
          "Een patiënt wordt hees van zijn ICS. Wat is de eerste stap?",
        options: [
          "Meteen overstappen op een ander ICS.",
          "Stoppen met het ICS.",
          "Inhaleren vóór het eten, de mond spoelen en eventueel een aerosol in plaats van een poederinhalator.",
          "Een LABA toevoegen."
        ],
        correct: 2,
        explanation:
          "Stap niet meteen over op een ander ICS. Eerst inhaleren vóór het eten en de mond spoelen, en eventueel wisselen van toedieningsvorm. Pas daarna een ander ICS."
      },
      {
        question:
          "Wat is juist over montelukast bij astma?",
        options: [
          "Het is een volwaardig alternatief voor ICS.",
          "Het wordt alleen als toevoeging gegeven; evalueer na 2 maanden en stop bij geen verbetering.",
          "Het is de eerste stap van het stappenplan.",
          "Het vervangt een SABA bij acute klachten."
        ],
        correct: 1,
        explanation:
          "Montelukast 1 dd 10 mg is alleen een toevoeging, geen alternatief voor ICS. Evalueer na 2 maanden en stop bij geen verbetering of bijwerkingen."
      },
      {
        question:
          "Een patiënt met astma krijgt van de cardioloog metoprolol. Wat is juist?",
        options: [
          "Metoprolol is bij astma altijd gecontra-indiceerd.",
          "Een bèta-1-selectieve bètablokker zoals metoprolol is geen contra-indicatie bij astma.",
          "Metoprolol mag alleen samen met prednisolon.",
          "Het ICS moet dan worden gestopt."
        ],
        correct: 1,
        explanation:
          "Astma is geen contra-indicatie voor bèta-1-selectieve bètablokkers. Niet-selectieve bètablokkers (zoals propranolol) kunnen astma wel verergeren. Bij onvoldoende controle de indicatie heroverwegen."
      },
      {
        question:
          "Een zwangere vrouw met astma wil uit voorzorg stoppen met haar budesonide/formoterol. Wat adviseer je?",
        options: [
          "Stoppen is verstandig in het eerste trimester.",
          "Doorgebruiken: goede astmacontrole is veiliger dan stoppen, en deze middelen kunnen in de zwangerschap.",
          "Overstappen op montelukast.",
          "Alleen nog salbutamol gebruiken."
        ],
        correct: 1,
        explanation:
          "Goede astmacontrole geeft minder complicaties dan longaanvallen door stoppen. Budesonide, formoterol en hun combinaties kunnen gewoon worden gebruikt. Over montelukast is juist minder bekend."
      },
      {
        question:
          "Welke bevinding past bij een ernstige longaanval astma?",
        options: [
          "Hartslag 80 per minuut.",
          "Saturatie 97%.",
          "Moeite met het uitspreken van een hele zin.",
          "Snelle verbetering na salbutamol."
        ],
        correct: 2,
        explanation:
          "Een longaanval is ernstig bij benauwdheid in rust of moeite met een hele zin, een hoge ademfrequentie of hulpademhalingsspieren, een hartslag boven 100 of een saturatie onder 94%."
      },
      {
        question:
          "Welke prednisolonkuur hoort bij een longaanval astma bij een volwassene?",
        options: [
          "1 dd 10 mg gedurende 3 dagen",
          "1 dd 40 mg gedurende 5 dagen (zo nodig tot max. 14 dagen)",
          "1 dd 30 mg gedurende 6 weken",
          "1 dd 60 mg gedurende 1 dag"
        ],
        correct: 1,
        explanation:
          "Prednisolon 1 dd 40 mg (8 tabletten van 5 mg) gedurende 5 dagen, afhankelijk van de controle te verlengen tot maximaal 14 dagen."
      },
      {
        question:
          "Een patiënt met astma krijgt benauwdheid bij het hardlopen. Wanneer gebruikt hij zijn salbutamol het beste?",
        options: [
          "Na afloop van de training.",
          "10 tot 15 minuten vóór de inspanning.",
          "Pas als hij heel benauwd is.",
          "Elke ochtend, ook op rustdagen."
        ],
        correct: 1,
        explanation:
          "Bij verwachte inspanningsklachten de zo nodig-medicatie 10 tot 15 minuten vooraf gebruiken. Een SABA beschermt ongeveer 2 uur. Is dat vaker dan 2 keer per week nodig, dan is de astma onvoldoende onder controle."
      },
      {
        question:
          "Wanneer is een SABA alleen ('stap 1') voldoende?",
        options: [
          "Bij klachten minder dan 2 keer per week overdag.",
          "Bij dagelijkse klachten.",
          "Bij nachtelijke klachten.",
          "Bij iedereen met een nieuwe diagnose astma."
        ],
        correct: 0,
        explanation:
          "Alleen bij zeer weinig klachten (minder dan 2 keer per week overdag) volstaat een SABA. Anders sla je stap 1 over en start je met een ICS of met ICS-formoterol zo nodig."
      },
      {
        question:
          "Wat is juist over tiotropium bij astma?",
        options: [
          "Het is een alternatief voor ICS.",
          "Het kan een alternatief zijn voor een LABA bij bijwerkingen, maar is geen alternatief voor ICS.",
          "Het is de eerste keus bij een longaanval.",
          "Het wordt altijd in stap 2 gestart."
        ],
        correct: 1,
        explanation:
          "Tiotropium kan een LABA vervangen bij hartkloppingen of trillen, of in stap 4 worden toegevoegd. Het is nooit een alternatief voor ICS. Een veelvoorkomende bijwerking is een droge mond."
      },
      {
        question:
          "Een patiënt heeft al 3 maanden goede astmacontrole op een intermediaire dosis ICS/LABA. Wat is de volgende stap?",
        options: [
          "Alles in één keer stoppen.",
          "Overwegen af te bouwen naar de laagste effectieve dosis ICS.",
          "De dosis verhogen om longaanvallen te voorkomen.",
          "Overstappen op alleen een LABA."
        ],
        correct: 1,
        explanation:
          "Bij 3 maanden goede controle overweeg je af te bouwen naar de laagste effectieve dosis ICS, al dan niet met LABA. Bij verslechtering terug naar de vorige dosis."
      },
      {
        question:
          "Een astmapatiënt vraagt aan de balie om ibuprofen voor zijn rugpijn. Waar let je op?",
        options: [
          "Nergens op, ibuprofen en astma gaan goed samen.",
          "NSAID's (en acetylsalicylzuur) kunnen astmaklachten uitlokken; vraag naar eerdere reacties.",
          "Ibuprofen mag alleen samen met een SABA.",
          "Ibuprofen verbetert de werking van ICS."
        ],
        correct: 1,
        explanation:
          "Acetylsalicylzuur en NSAID's staan in de standaard als mogelijke uitlokkers van astmaklachten. Vraag na of de patiënt eerder klachten kreeg van een pijnstiller."
      },
      {
        question:
          "Wat moet een patiënt doen bij het gebruik van een dosisaerosol (puffer) met een ICS?",
        options: [
          "Direct uit de puffer inhaleren, zonder hulpmiddel.",
          "Een voorzetkamer gebruiken en na gebruik de mond spoelen.",
          "De puffer alleen gebruiken bij benauwdheid.",
          "Na gebruik 1 uur niet eten."
        ],
        correct: 1,
        explanation:
          "Een aerosol moet met een voorzetkamer worden gebruikt. Na een ICS de mond spoelen om heesheid en spruw te helpen voorkomen."
      }
    ]
  }

];
