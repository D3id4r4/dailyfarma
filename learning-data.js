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
  }

];
