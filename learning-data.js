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
      name: "NHG-Standaard Hoofdpijn",
      url: "https://richtlijnen.nhg.org/standaarden/hoofdpijn"
    },

    lastChecked: "december 2026",

    description:
      "Herkennen van migraine, het stappenplan bij een aanval, preventie en de aandachtspunten aan de balie.",

    intro:
      "Migraine is een aanvalsgewijze hoofdpijn die 4 tot 72 uur duurt en vaak samengaat met misselijkheid en overgevoeligheid voor licht en geluid. De diagnose wordt gesteld op basis van het klachtenpatroon. De behandeling bestaat uit een stappenplan voor de aanval en, bij frequente aanvallen, preventieve medicatie.",

    keyPoints: [
      {
        icon: "🔎",
        title: "Kenmerken",
        items: [
          "Vaak eenzijdige, kloppende of pulserende hoofdpijn.",
          "Matig tot ernstig; erger bij lichamelijke activiteit.",
          "Misselijkheid en/of braken.",
          "Overgevoelig voor licht en geluid.",
          "Een aanval duurt 4 tot 72 uur."
        ]
      },
      {
        icon: "✨",
        title: "Aura",
        items: [
          "Komt bij een deel van de patiënten voor, vóór of tijdens de hoofdpijn.",
          "Meestal visueel: flikkeringen, zigzaglijnen of uitval in het gezichtsveld.",
          "Soms tintelingen of spraakproblemen.",
          "Ontwikkelt zich geleidelijk, duurt 5 tot 60 minuten en verdwijnt volledig."
        ]
      },
      {
        icon: "🚨",
        title: "Alarmsignalen",
        items: [
          "Plotselinge, extreem hevige hoofdpijn (binnen een minuut maximaal).",
          "Nieuwe hoofdpijn op leeftijd boven de 50 jaar.",
          "Neurologische uitval die niet past bij een typische aura.",
          "Hoofdpijn met koorts en nekstijfheid.",
          "Hoofdpijn die steeds erger wordt."
        ]
      },
      {
        icon: "🌿",
        title: "Zonder medicijnen",
        items: [
          "Hoofdpijndagboek: aanvallen, medicatie en uitlokkende factoren bijhouden.",
          "Regelmatig leefpatroon: slaap, maaltijden en ontspanning.",
          "Tijdens een aanval: rust in een donkere, stille ruimte."
        ]
      }
    ],

    treatmentPlans: [
      {
        title: "Behandeling van een aanval",
        subtitle:
          "Begin bij stap 1. Werkt een stap na enkele aanvallen onvoldoende, ga dan naar de volgende stap. Bij misselijkheid kan bij elke stap een anti-emeticum worden toegevoegd.",
        steps: [
          {
            label: "Stap 1",
            title: "Paracetamol",
            drugs: [
              { name: "Paracetamol", dose: "1000 mg per keer, max. 4000 mg per dag" }
            ],
            notes: [
              "Zo vroeg mogelijk in de aanval innemen."
            ]
          },
          {
            label: "Stap 2",
            title: "NSAID of acetylsalicylzuur",
            drugs: [
              { name: "Ibuprofen", dose: "400 mg" },
              { name: "Naproxen", dose: "500 mg" },
              { name: "Diclofenac", dose: "50 mg" },
              { name: "Acetylsalicylzuur", dose: "1000 mg" }
            ],
            notes: [
              "Let op contra-indicaties: maagklachten, nierfunctie, hartfalen en gebruik van antistolling."
            ]
          },
          {
            label: "Stap 3",
            title: "Triptaan",
            drugs: [
              { name: "Sumatriptan (oraal)", dose: "50 tot 100 mg, eerste keus" },
              { name: "Sumatriptan (neusspray of injectie)", dose: "bij braken" }
            ],
            notes: [
              "Innemen aan het begin van de hoofdpijnfase, niet tijdens de aura.",
              "Werkt het ene triptaan niet, probeer dan een ander triptaan."
            ]
          },
          {
            label: "Stap 4",
            title: "Triptaan + NSAID",
            drugs: [],
            notes: [
              "Bij onvoldoende effect van een triptaan alleen kan een combinatie met een NSAID worden geprobeerd."
            ]
          },
          {
            label: "Extra",
            title: "Anti-emeticum bij misselijkheid",
            drugs: [
              { name: "Metoclopramide", dose: "10 mg" },
              { name: "Domperidon", dose: "10 mg" }
            ],
            notes: [
              "Vermindert misselijkheid en verbetert de opname van de pijnstiller."
            ]
          }
        ]
      },
      {
        title: "Preventieve behandeling",
        subtitle:
          "Overweeg bij 2 of meer aanvallen per maand, of veel last ondanks een goede aanvalsbehandeling. Het doel is minder en lichtere aanvallen.",
        steps: [
          {
            label: "1e keus",
            title: "Bètablokker",
            drugs: [
              { name: "Metoprolol", dose: "langzaam opbouwen" },
              { name: "Propranolol", dose: "langzaam opbouwen" }
            ],
            notes: [
              "Niet bij astma."
            ]
          },
          {
            label: "Alternatief",
            title: "Andere middelen",
            drugs: [],
            notes: [
              "Bij een contra-indicatie of onvoldoende effect noemt de standaard andere middelen, onder andere candesartan en valproïnezuur.",
              "Valproïnezuur niet bij vrouwen die zwanger kunnen worden (teratogeen)."
            ]
          },
          {
            label: "Evaluatie",
            title: "Effect beoordelen",
            drugs: [],
            notes: [
              "Beoordeel het effect na 2 tot 3 maanden met het hoofdpijndagboek.",
              "Bij een goed effect na enige tijd proberen af te bouwen."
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
          "Pijnstillers op 15 of meer dagen per maand, of triptanen op 10 of meer dagen per maand, langer dan 3 maanden, kunnen de hoofdpijn juist in stand houden. Vraag naar het gebruik en verwijs bij twijfel naar de huisarts."
      },
      {
        type: "warning",
        title: "Triptanen: contra-indicaties",
        text:
          "Niet bij hart- en vaatziekten (zoals een doorgemaakt hartinfarct, angina pectoris, CVA/TIA of perifeer vaatlijden) en niet bij onvoldoende behandelde hypertensie."
      },
      {
        type: "warning",
        title: "Migraine met aura en de pil",
        text:
          "Een combinatiepil (met oestrogeen) is gecontra-indiceerd bij migraine met aura vanwege een verhoogd risico op een herseninfarct."
      },
      {
        type: "advice",
        title: "Juist gebruik van een triptaan",
        text:
          "Een tweede dosis alleen als de hoofdpijn terugkomt nadat de eerste dosis eerst had geholpen. Hielp de eerste dosis niet, dan heeft een tweede dosis bij dezelfde aanval geen zin. Houd je aan de maximale dosering per 24 uur."
      },
      {
        type: "advice",
        title: "Geen opioïden",
        text:
          "Opioïden (zoals codeïne en tramadol) worden bij migraine afgeraden: ze werken matig en geven risico op afhankelijkheid en medicatieovergebruikshoofdpijn."
      },
      {
        type: "advice",
        title: "Zwangerschap",
        text:
          "Paracetamol is de eerste keus. NSAID's worden in de tweede helft van de zwangerschap ontraden."
      },
      {
        type: "refer",
        title: "Doorverwijzen naar de huisarts",
        text:
          "Bij alarmsignalen, een aura voor het eerst, nieuwe hoofdpijn boven de 50 jaar, steeds vaker aanvallen of bijna dagelijks gebruik van pijnstillers."
      }
    ],

    questions: [
      {
        question:
          "Een vrouw van 28 jaar heeft migraine met aura en vraagt aan de balie of ze kan starten met een combinatiepil. Wat is juist?",
        options: [
          "Een combinatiepil is gecontra-indiceerd vanwege een verhoogd risico op een herseninfarct.",
          "Dat kan zonder bezwaar, de pil heeft geen invloed op migraine.",
          "Dat kan, zolang ze geen triptanen gebruikt.",
          "Alleen bij migraine zónder aura is de combinatiepil een probleem."
        ],
        correct: 0,
        explanation:
          "Bij migraine met aura is een combinatiepil (oestrogeen) gecontra-indiceerd door het verhoogde risico op een herseninfarct. Bij migraine zonder aura is dat niet zo."
      },
      {
        question:
          "Een patiënt met migraine met aura vraagt wanneer hij zijn sumatriptan het beste kan innemen. Wat adviseer je?",
        options: [
          "Zodra de aura begint.",
          "Aan het begin van de hoofdpijnfase.",
          "Pas als de hoofdpijn op zijn hevigst is.",
          "Preventief elke ochtend."
        ],
        correct: 1,
        explanation:
          "Een triptaan wordt ingenomen aan het begin van de hoofdpijnfase. Tijdens de aura is het niet effectief."
      },
      {
        question:
          "Vanaf hoeveel dagen per maand gebruik van triptanen (langer dan 3 maanden) spreek je van een risico op medicatieovergebruikshoofdpijn?",
        options: [
          "5 of meer dagen per maand",
          "10 of meer dagen per maand",
          "15 of meer dagen per maand",
          "20 of meer dagen per maand"
        ],
        correct: 1,
        explanation:
          "Bij triptanen ligt de grens op 10 of meer dagen per maand. Bij gewone pijnstillers zoals paracetamol en NSAID's is dat 15 of meer dagen per maand."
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
          "Gewone pijnstillers op 15 of meer dagen per maand, langer dan 3 maanden, kunnen medicatieovergebruikshoofdpijn veroorzaken. Overstappen op een andere pijnstiller lost dat niet op."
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
          "Triptanen veroorzaken vaatvernauwing en zijn gecontra-indiceerd bij hart- en vaatziekten, zoals een doorgemaakt hartinfarct, angina pectoris of een CVA/TIA."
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
          "Bètablokkers zoals propranolol kunnen bronchospasme uitlokken en zijn daarom niet geschikt bij astma."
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
          "Stap 1 is paracetamol 1000 mg, eventueel met een anti-emeticum. Pas bij onvoldoende effect volgt een NSAID en daarna een triptaan."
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
          "Een tweede dosis is alleen zinvol als de hoofdpijn terugkomt nadat de eerste dosis eerst had geholpen. Hielp de eerste dosis niet, dan helpt een tweede bij dezelfde aanval ook niet."
      },
      {
        question:
          "Waarom kan metoclopramide of domperidon worden toegevoegd bij een migraineaanval?",
        options: [
          "Het vermindert misselijkheid en verbetert de opname van de pijnstiller.",
          "Het voorkomt dat er een aura optreedt.",
          "Het verlengt de werkingsduur van een triptaan tot 72 uur.",
          "Het beschermt de maag tegen NSAID's."
        ],
        correct: 0,
        explanation:
          "Een anti-emeticum werkt tegen misselijkheid en bevordert de maaglediging, waardoor de pijnstiller beter wordt opgenomen."
      },
      {
        question:
          "Wanneer wordt preventieve behandeling van migraine overwogen?",
        options: [
          "Bij elke patiënt met migraine, direct na de diagnose.",
          "Alleen als triptanen gecontra-indiceerd zijn.",
          "Bij 2 of meer aanvallen per maand of veel last ondanks een goede aanvalsbehandeling.",
          "Alleen bij migraine met aura."
        ],
        correct: 2,
        explanation:
          "Preventie wordt overwogen bij frequente aanvallen (2 of meer per maand) of als de aanvallen veel last geven ondanks een goede aanvalsbehandeling."
      },
      {
        question:
          "Een vrouw van 25 jaar met een kinderwens vraagt naar valproïnezuur als preventie voor migraine. Wat is juist?",
        options: [
          "Valproïnezuur is eerste keus bij jonge vrouwen.",
          "Valproïnezuur is teratogeen en niet geschikt voor vrouwen die zwanger kunnen worden.",
          "Valproïnezuur mag, mits het samen met een bètablokker wordt gebruikt.",
          "Valproïnezuur heeft alleen interacties met de pil."
        ],
        correct: 1,
        explanation:
          "Valproïnezuur geeft een groot risico op aangeboren afwijkingen en is daarom niet geschikt voor vrouwen die zwanger kunnen worden."
      },
      {
        question:
          "Welke klacht is een alarmsignaal waarbij je direct doorverwijst naar de huisarts?",
        options: [
          "Pulserende hoofdpijn aan één kant met misselijkheid.",
          "Visuele flikkeringen die na 20 minuten verdwijnen, bij een bekende migrainepatiënt.",
          "Plotselinge, extreem hevige hoofdpijn die binnen een minuut maximaal was.",
          "Overgevoeligheid voor licht tijdens een aanval."
        ],
        correct: 2,
        explanation:
          "Plotselinge, extreem hevige hoofdpijn (donderslaghoofdpijn) kan wijzen op een hersenbloeding en vraagt om directe beoordeling. De andere klachten passen bij migraine."
      },
      {
        question:
          "Een patiënt vraagt om een middel met codeïne tegen zijn migraine. Wat is het juiste advies?",
        options: [
          "Codeïne is een goede keuze bij migraine, het werkt sterker dan een triptaan.",
          "Opioïden zoals codeïne worden bij migraine afgeraden.",
          "Codeïne mag alleen in combinatie met een anti-emeticum.",
          "Codeïne is de eerste stap van het stappenplan."
        ],
        correct: 1,
        explanation:
          "Opioïden worden bij migraine afgeraden: ze werken matig en geven risico op afhankelijkheid en medicatieovergebruikshoofdpijn."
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
  }

];
