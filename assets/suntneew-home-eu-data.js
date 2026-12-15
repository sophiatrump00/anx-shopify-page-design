/**
 * SuntNeew EU Home Storage PDP Runtime (WL5A | WL10B | VH10A / VH15A)
 * Canyon + Sonos DE Minimalist Skin · Dual-Channel Buy Box · Lightweight 360° 3D · System Scaling Planner
 */
(() => {
  'use strict';

  const MODELS = {
    wl5a: {
      key: 'wl5a',
      code: 'WL5A',
      hubTag: 'WL5A · 5,12 kWh',
      handle: 'suntneew-wl5a-5-12-kwh-low-voltage-home-battery',
      supportSlug: '/pages/support-wl5a',
      sku: 'SN-EU-ESS-WL5A',
      isHv: false,
      defaultPrice: 1599.0,
      eyebrowDe: 'SUNTNEEW EU / WL5A · 51,2V NIEDERVOLT · IP54',
      eyebrowEn: 'SUNTNEEW EU / WL5A · 51.2V LOW-VOLTAGE · IP54',
      titleDe: 'SuntNeew WL5A 5,12 kWh Niedervolt-Heimspeicher (51,2 V · 100 Ah)',
      titleEn: 'SuntNeew WL5A 5.12 kWh Low-Voltage Home Battery (51.2V · 100Ah)',
      specLineDe: '51,2 V · 100 Ah · 5,12 kWh LFP · 100 A Dauerentladung · 645 × 525 × 170 mm · 52 kg · Bis 9× parallel',
      specLineEn: '51.2V · 100Ah · 5.12 kWh LFP · 100A Continuous · 645 × 525 × 170 mm · 52 kg · Up to 9× Parallel',
      kpis: [
        { val: '5,12 kWh', valEn: '5.12 kWh', de: '51,2 V · 100 Ah LFP', en: '51.2V · 100Ah LFP' },
        { val: '100 A', valEn: '100 A', de: '110 A Peak · ~5,1 kW', en: '110A Peak · ~5.1 kW' },
        { val: '170 mm', valEn: '170 mm', de: '52 kg · Wand / Boden', en: '52 kg · Wall / Floor' },
        { val: 'Bis 9×', valEn: 'Up to 9×', de: 'Max. 46,08 kWh', en: 'Max 46.08 kWh' }
      ],
      bulletsDe: [
        'Ultraschlanke 170 mm Bautiefe — Wandmontage oder Bodenaufstellung auf 52 kg Basis',
        'Lüfterlose Naturkonvektion (0 dB Lüftergeräusch) + IP54 Gehäuse für Technikraum & Garage',
        'LCD-Touchscreen + CAN / RS485 (Hybrid-WR) sowie Wi-Fi & Bluetooth Monitoring',
        '5.000 Ladezyklen · Skalierbar bis 9 Einheiten parallel (46,08 kWh Gesamtspeicher)'
      ],
      bulletsEn: [
        'Architectural 170 mm slim depth — flexible wall-mount rails or floor-standing at 52 kg',
        'Zero-fan natural convection cooling + IP54 enclosure for utility rooms and covered garages',
        'Front LCD touch screen + CAN / RS485 inverter bridge plus Wi-Fi & Bluetooth monitoring',
        '5,000 cycle LFP cells · Modular expansion up to 9 sets in parallel (46.08 kWh total)'
      ],
      fitTitleDe: 'Passt die WL5A zu Ihrer PV-Anlage?',
      fitTitleEn: 'Does WL5A fit your home solar setup?',
      fitOptions: [
        {
          id: 'lv48',
          de: '48V / 51,2V Hybrid-WR',
          en: '48V / 51.2V Hybrid Inverter',
          ok: true,
          msgDe: '✓ Optimal: WL5A arbeitet im 51,2V-Niedervoltbereich (44,8–57,6 V) und kommuniziert per CAN / RS485 mit Hybrid-Wechselrichtern (u. a. Deye, Victron, Growatt, SMA getestet).',
          msgEn: '✓ Ideal match: WL5A operates in the 51.2V low-voltage window (44.8–57.6V) over CAN / RS485 with hybrid inverters (tested with Deye, Victron, Growatt, SMA).'
        },
        {
          id: 'wall',
          de: 'Wandmontage (52 kg)',
          en: 'Wall Mount (52 kg)',
          ok: true,
          msgDe: '✓ Gut geeignet: Mit 52 kg deutlich leichter als 10-kWh-Einzelkabinette; massive Ziegel- oder Betonwand inkl. mitgelieferter Rückwand-Halterung erforderlich.',
          msgEn: '✓ Well suited: At 52 kg, significantly easier to wall-mount than 10 kWh cabinets on solid masonry/concrete walls using the rear steel rails.'
        },
        {
          id: 'expand',
          de: 'Später erweitern (2–9×)',
          en: 'Future Expansion (2–9×)',
          ok: true,
          msgDe: '✓ Modular bis 9 Gruppen: Starten Sie mit 5,12 kWh und skalieren Sie bis 46,08 kWh über die seitlichen DIP-Adressschalter (ADDR) und RS485A/B-Ports.',
          msgEn: '✓ Modular up to 9 sets: Start at 5.12 kWh and expand up to 46.08 kWh using side ADDR DIP switches and RS485A/B cascade ports.'
        },
        {
          id: 'outdoor',
          de: 'Ungeschützter Außenbereich',
          en: 'Exposed Outdoor Wall',
          ok: false,
          msgDe: '⚠ Hinweis zur Schutzart: WL5A ist IP54-geschützt (für trockene Innenräume, Hauswirtschaftsraum oder überdachte Garage). Für ungeschützte Außenmontage wählen Sie das IP65-System VH.',
          msgEn: '⚠ Enclosure boundary: WL5A is rated IP54 (indoor utility rooms or sheltered garages). For exposed outdoor placement, step up to the IP65-rated VH tower.'
        }
      ],
      gallery: [
        {
          src: 'sn-home-wl5a-gallery-01-main.webp',
          badgeDe: 'WL5A · 5,12 KWH · 51,2V LFP',
          badgeEn: 'WL5A · 5.12 KWH · 51.2V LFP',
          altDe: 'SuntNeew WL5A 5,12 kWh Niedervolt-Heimspeicher Studioansicht',
          altEn: 'SuntNeew WL5A 5.12 kWh low-voltage home battery studio view'
        },
        {
          src: 'sn-home-wl5a-sp-solar-house.webp',
          cover: true,
          badgeDe: 'PV-EIGENVERBRAUCH · TAG & NACHT',
          badgeEn: 'PV SELF-CONSUMPTION · DAY & NIGHT',
          altDe: 'SuntNeew WL5A im modernen europäischen Solarhaus mit Hybrid-Wechselrichter',
          altEn: 'SuntNeew WL5A installed in a modern European solar house with hybrid inverter',
          ov: {
            tDe: 'SOLARSTROM RUND UM DIE UHR NUTZEN',
            sDe: 'Speichert PV-Überschuss tagsüber für Haushalt, Wärmepumpe & Wallbox-Vorbereitung per CAN/RS485.',
            tEn: 'STORE SOLAR POWER FOR NIGHTTIME AUTONOMY',
            sEn: 'Captures daytime rooftop PV surplus over closed-loop CAN/RS485 hybrid inverter comms.'
          }
        },
        {
          src: 'sn-home-wl5a-sp-app-bms.webp',
          cover: true,
          badgeDe: 'SMART BMS · WI-FI / BT & TOUCH',
          badgeEn: 'SMART BMS · WI-FI / BT & TOUCH',
          altDe: 'SuntNeew WL5A mit Smartphone-App-Überwachung und Front-LCD',
          altEn: 'SuntNeew WL5A with live Wi-Fi/Bluetooth app telemetry and front LCD',
          ov: {
            tDe: 'ECHTZEIT-TELEMETRIE AM DISPLAY & PER APP',
            sDe: 'Ladezustand, 51,2V-Spannung und Status direkt am LCD-Touchscreen sowie via Wi-Fi & Bluetooth.',
            tEn: 'LIVE TELEMETRY ON TOUCHSCREEN & APP',
            sEn: 'Monitor SOC, 51.2V bus telemetry, and cell status via front LCD or Wi-Fi / Bluetooth.'
          }
        },
        {
          src: 'sn-home-wl5a-sp-parallel-wall.webp',
          cover: true,
          badgeDe: 'BIS 9× PARALLEL · MAX. 46,08 KWH',
          badgeEn: 'UP TO 9× PARALLEL · MAX 46.08 KWH',
          altDe: 'Drei SuntNeew WL5A Speicher parallel an einer deutschen Betonwand',
          altEn: 'Three WL5A batteries mounted in parallel on a German concrete wall',
          ov: {
            tDe: 'MODULAR ERWEITERBAR BIS 9 EINHEITEN',
            sDe: 'Starten Sie mit 5,12 kWh und skalieren Sie bei Bedarf per ADDR-DIP-Schalter auf bis zu 46,08 kWh.',
            tEn: 'SCALE MODULARLY UP TO 9 CABINETS',
            sEn: 'Start with 5.12 kWh and daisy-chain up to 46.08 kWh via RS485 and ADDR DIP switches.'
          }
        },
        {
          src: 'sn-home-lv-sp-cutaway.webp',
          cover: true,
          badgeDe: 'PRISMATISCHE LFP-ZELLEN · 5.000 ZYKLEN',
          badgeEn: 'PRISMATIC LFP CELLS · 5,000 CYCLES',
          altDe: 'SuntNeew WL5A Explosionsdarstellung mit prismatischen LFP-Zellen und Smart BMS',
          altEn: 'SuntNeew WL5A exploded cutaway showing prismatic LFP cells and Smart BMS',
          ov: {
            tDe: 'SICHERE LFP-ARCHITEKTUR OHNE LÜFTER',
            sDe: 'Verspannte prismatische LFP-Zellen, Kupfer-Stromschienen, Smart BMS & 0 dB Naturkonvektion.',
            tEn: 'THERMAL-SAFE LFP WITH PASSIVE COOLING',
            sEn: 'Compressed prismatic LFP cells, heavy busbars, Smart BMS & zero-fan natural convection.'
          }
        },
        {
          src: 'sn-home-wl5a-gallery-06-dims.webp',
          badgeDe: 'MASSE · 645 × 525 × 170 MM · 52 KG',
          badgeEn: 'DIMENSIONS · 645 × 525 × 170 MM · 52 KG',
          altDe: 'SuntNeew WL5A Abmessungen 645 × 525 × 170 mm Front- und Seitenansicht',
          altEn: 'SuntNeew WL5A dimensions 645 × 525 × 170 mm front and side profile',
          cadPins: [
            { style: 'top:12%;left:34%;transform:translateX(-50%)', de: 'B: 525 mm', en: 'W: 525 mm' },
            { style: 'top:12%;right:14%', de: 'T: 170 mm', en: 'D: 170 mm' },
            { style: 'top:50%;left:6%', de: 'H: 645 mm', en: 'H: 645 mm' },
            { style: 'bottom:9%;left:8%', de: '52 kg · IP54', en: '52 kg · IP54' },
            { style: 'bottom:9%;right:8%', de: '100A / CAN-RS485', en: '100A / CAN-RS485' }
          ]
        },
        {
          src: 'sn-home-bento-delivery-pallet.webp',
          cover: true,
          badgeDe: 'LAGER PFUNGSTADT (DE) · UN3480 SPEDITION',
          badgeEn: 'PFUNGSTADT (DE) · UN3480 PALLET FREIGHT',
          altDe: 'Planbare EU-Palettenlieferung per Hebebühne ab Lager Pfungstadt',
          altEn: 'Scheduled EU tail-lift pallet dispatch from Pfungstadt warehouse',
          ov: {
            tDe: 'SICHERE PALETTENLIEFERUNG MIT HEBEBÜHNE',
            sDe: 'Verpackte 52-kg-Einheit direkt ab Lager Pfungstadt (DE) inkl. telefonischer Termin-Avisierung.',
            tEn: 'CURBSIDE TAIL-LIFT DELIVERY FROM PFUNGSTADT',
            sEn: 'Dispatched upright on a strapped Euro pallet with prior delivery appointment.'
          }
        }
      ],
      bento: {
        heroImg: 'sn-home-wl5a-bento-hero-16x9.webp',
        heroPillDe: '51,2V · 100AH · 170 MM BAUTIEFE',
        heroPillEn: '51.2V · 100AH · 170 MM DEPTH',
        heroEyebrowDe: 'ARCHITEKTONISCHE WANDMONTAGE',
        heroEyebrowEn: 'ARCHITECTURAL WALL STORAGE',
        heroTitleDe: '5,12 kWh saubere Hausreserve auf 170 mm Wandtiefe.',
        heroTitleEn: '5.12 kWh residential reserve in a 170 mm wall profile.',
        heroBodyDe: 'Die WL5A integriert sich ohne laute Lüfter in Hauswirtschaftsraum, Keller oder Garage. Per CAN und RS485 arbeitet sie direkt mit europäischen 48V-Hybrid-Wechselrichtern zusammen.',
        heroBodyEn: 'Engineered to blend cleanly into modern European utility rooms and garages with zero cooling fans, natural convection, and direct CAN/RS485 hybrid inverter communication.',
        heroStats: [
          { val: '5,12 kWh', valEn: '5.12 kWh', de: 'Nennenergie (LFP)', en: 'Rated Energy (LFP)' },
          { val: '100 A', valEn: '100 A', de: 'Max. Entladestrom', en: 'Max Discharge' },
          { val: '5.000', valEn: '5,000', de: 'Ladezyklen', en: 'Rated Cycles' }
        ],
        cards: [
          {
            img: 'sn-home-bento-silent-wl5a.webp',
            pillDe: 'NATURKONVEKTION',
            pillEn: 'FANLESS CONVECTION',
            kickDe: 'WOHNNAHER EINBAU',
            kickEn: 'LIVING-ADJACENT QUIET',
            titleDe: 'Keine Lüftergeräusche im Flur oder Technikraum',
            titleEn: 'Silent passive cooling with zero fan hum',
            bodyDe: 'Vollständig passive Wärmeabfuhr über das Metallgehäuse — kein surrender Gerätelüfter bei hoher Solar-Ladeleistung.',
            bodyEn: 'Pure natural convection dissipates heat quietly through the metal chassis without mechanical fans.'
          },
          {
            img: 'sn-home-wl5a-sp-solar-house.webp',
            pillDe: 'EIGENVERBRAUCH',
            pillEn: 'WHOLE-HOME PV',
            kickDe: 'PV + HYBRID-WR',
            kickEn: 'SOLAR INTEGRATION',
            titleDe: 'Perfekt abgestimmt auf europäische 48V-Solaranlagen',
            titleEn: 'Engineered for European 48V solar & hybrid inverters',
            bodyDe: 'Getestete CAN/RS485-Kommunikation mit Deye, Victron, Growatt & SMA für reibungslose PV-Überschussladung.',
            bodyEn: 'Protocol-tested over CAN/RS485 with Deye, Victron, Growatt & SMA hybrid solar ecosystems.'
          },
          {
            img: 'sn-home-lv-sp-cutaway.webp',
            pillDe: '5.000 ZYKLEN LFP',
            pillEn: '5,000 CYCLES LFP',
            kickDe: 'INNENLEBEN & BMS',
            kickEn: 'CELL & BMS SAFETY',
            titleDe: 'Prismatische LFP-Zellen & integrierter DC-Trenner',
            titleEn: 'Compressed prismatic LFP cells & integrated DC breaker',
            bodyDe: 'Hochwertige Zellverspannung, kupferne Stromschienen, Smart BMS und zweipoliger DC-Schutzschalter an der Seite.',
            bodyEn: 'Rigidly strapped prismatic cells, heavy busbars, Smart BMS, and an enclosed side DC breaker.'
          },
          {
            img: 'sn-home-bento-delivery-pallet.webp',
            pillDe: 'LAGER PFUNGSTADT (DE)',
            pillEn: 'PFUNGSTADT (DE) HUB',
            kickDe: 'UN3480 PALETTENLOGISTIK',
            kickEn: 'TAIL-LIFT DELIVERY',
            titleDe: 'Verpackte 52-kg-Einheit per Avis-Spedition mit Hebebühne',
            titleEn: 'Scheduled Class 9 pallet freight with tail-lift unloading',
            bodyDe: 'Kein riskanter Paketwurf bei 52 kg: Lieferung auf Palette inkl. telefonischer Terminabsprache direkt ab Deutschland.',
            bodyEn: 'Ships safely on a strapped pallet with hydraulic tail-lift unloading and prior delivery scheduling.'
          }
        ]
      },
      scaler: {
        mode: 'parallel',
        maxUnits: 9,
        unitKwh: 5.12,
        unitKw: 5.12,
        unitKg: 52,
        unitWidthMm: 525,
        unitHeightMm: 645,
        unitDepthMm: 170
      },
      portsImg: 'sn-home-wl5a-gallery-03-ports.webp',
      hotspots: [
        { id: '1', x: 53, y: 39, titleDe: 'Integrierter DC-Schutzschalter', titleEn: 'Integrated DC Circuit Breaker', bodyDe: 'Zweipoliger DC-Trenner hinter klarer Schutzabdeckung zur sicheren Inbetriebnahme und Wartungstrennung durch den Elektriker.', bodyEn: 'Two-pole DC breaker behind a transparent cover for safe commissioning and service isolation.' },
        { id: '2', x: 43, y: 35, titleDe: 'CAN / RS485A / RS485B / RS232', titleEn: 'CAN / RS485A / RS485B / RS232', bodyDe: 'Getrennte RJ45-Schnittstellen für die geschlossene Kommunikation mit dem Hybrid-Wechselrichter (CAN/RS485) sowie Modul-Kaskadierung.', bodyEn: 'Dedicated RJ45 ports for closed-loop inverter BMS communication (CAN/RS485) and parallel battery daisy-chaining.' },
        { id: '3', x: 45, y: 48, titleDe: 'ADDR DIP-Schalter & Status-LEDs', titleEn: 'ADDR DIP Switch & SOC LEDs', bodyDe: '4-Bit-DIP-Adressierung für Parallelbetrieb bis 9 Einheiten plus sofort sichtbare LED-Ladezustands- und Alarm-Anzeige.', bodyEn: '4-bit DIP address bank for up to 9 parallel units alongside at-a-glance SOC and fault LED indicators.' },
        { id: '4', x: 49, y: 57, titleDe: 'Verpolungssichere +/- Leistungsbuchsen', titleEn: 'Keyed +/- Quick-Lock Terminals', bodyDe: 'Farblich codierte Hochstrom-Steckverbinder (Orange = Plus, Schwarz = Minus) für 100A Dauerlast (110A Peak) plus Erdungspunkt.', bodyEn: 'Color-coded high-current connectors (Orange +, Black −) rated for 100A continuous / 110A peak plus chassis ground.' }
      ],
      specs: [
        { gDe: 'Elektrische Leistung', gEn: 'Electrical Performance', rows: [
          ['Zellchemie / Cell Chemistry', 'LiFePO4 (LFP)'],
          ['Nennspannung / Rated Voltage', '51,2 V'],
          ['Nennkapazität / Capacity', '100 Ah / 5,12 kWh'],
          ['Lade-/Entladefenster / Voltage Window', '44,8 V – 57,6 V'],
          ['Max. / Peak Ladestrom', '90 A / 95 A'],
          ['Max. / Peak Entladestrom', '100 A / 110 A'],
          ['Lebensdauer / Cycle Life', '5.000 Zyklen / Cycles']
        ]},
        { gDe: 'Mechanik, Schnittstellen & Schutz', gEn: 'Mechanical, Comms & Protection', rows: [
          ['Abmessungen (H × B × T)', '645 × 525 × 170 mm'],
          ['Nettogewicht / Net Weight', '52 kg'],
          ['Schutzart / Ingress Rating', 'IP54 (Innen / überdachte Garage)'],
          ['Kühlung / Cooling', 'Naturkonvektion (lüfterlos)'],
          ['Montage / Installation', 'Wandmontage oder Bodenaufstellung'],
          ['Display & Kommunikation', 'LCD-Touchscreen · CAN / RS485 / Wi-Fi / BT'],
          ['Max. Parallelverbund', 'Bis zu 9 Einheiten (46,08 kWh)']
        ]},
        { gDe: 'EU-Logistik, Steuern & Garantie', gEn: 'EU Logistics, VAT & Warranty', rows: [
          ['Preisstellung / VAT', 'inkl. 19 % MwSt. (Checkout DE/EU)'],
          ['Versandklasse / Dispatch', 'UN3480 Gefahrgut-Palette mit Hebebühne ab Pfungstadt (DE)'],
          ['Garantie / Warranty', '10 Jahre EU-Herstellergarantie'],
          ['EU-Bevollmächtigter (GPSR)', 'VAT SPEED SL · Madrid, Spanien']
        ]}
      ],
      boxIncludedDe: [
        'SuntNeew WL5A 5,12 kWh LFP-Heimspeicher-Kabinett',
        'Vormontierte Stahl-Wandmontageschienen & Standfüße',
        'Kurzanleitung & Produktdaten-Referenz (vollständiges Handbuch-Paket in Vorbereitung)'
      ],
      boxIncludedEn: [
        'SuntNeew WL5A 5.12 kWh LFP residential battery cabinet',
        'Integrated rear steel wall-mount rail hardware & leveling feet',
        'Configuration reference (full model-matched PDF pack in preparation)'
      ],
      boxElectricianDe: [
        'Qualifizierter Elektroinstallateur (VDE-AR-N 4105 Abnahme)',
        'Kompatibler 48V/51,2V Hybrid-Wechselrichter & DC-Leitungssatz nach Anlagenlänge',
        'Tragfähige Wandbefestigungsanker passend zum jeweiligen Mauerwerk / Beton'
      ],
      boxElectricianEn: [
        'Qualified licensed electrician for grid-compliant commissioning',
        'Compatible 48V/51.2V hybrid inverter & site-length DC power/data cabling',
        'Wall anchors matched to your specific masonry or concrete substrate'
      ]
    },

    wl10b: {
      key: 'wl10b',
      code: 'WL10B',
      hubTag: 'WL10B · 10,24 kWh',
      handle: 'suntneew-wl10b-10-24-kwh-low-voltage-home-battery',
      supportSlug: '/pages/support-wl10b',
      sku: 'SN-EU-ESS-WL10B',
      isHv: false,
      defaultPrice: 2799.0,
      eyebrowDe: 'SUNTNEEW EU / WL10B · 10,24 KWH · 200A BMS',
      eyebrowEn: 'SUNTNEEW EU / WL10B · 10.24 KWH · 200A BMS',
      titleDe: 'SuntNeew WL10B 10,24 kWh Niedervolt-Heimspeicher (51,2 V · 200 Ah)',
      titleEn: 'SuntNeew WL10B 10.24 kWh Low-Voltage Home Battery (51.2V · 200Ah)',
      specLineDe: '51,2 V · 200 Ah · 10,24 kWh LFP · 200 A Dauerentladung · 1165 × 525 × 170 mm · 88 kg · Bis 9× parallel',
      specLineEn: '51.2V · 200Ah · 10.24 kWh LFP · 200A Continuous · 1165 × 525 × 170 mm · 88 kg · Up to 9× Parallel',
      kpis: [
        { val: '10,24 kWh', valEn: '10.24 kWh', de: '51,2 V · 200 Ah LFP', en: '51.2V · 200Ah LFP' },
        { val: '200 A', valEn: '200 A', de: '220 A Peak · ~10,2 kW', en: '220A Peak · ~10.2 kW' },
        { val: '170 mm', valEn: '170 mm', de: '88 kg · Schlankbau', en: '88 kg · Slim Cabinet' },
        { val: 'Bis 9×', valEn: 'Up to 9×', de: 'Max. 92,16 kWh', en: 'Max 92.16 kWh' }
      ],
      bulletsDe: [
        '10,24 kWh in einem einzigen 170 mm flachen Gehäuse — spart Wandfläche & Parallelverkabelung',
        'Volle 200 A Dauerentladung (220 A Peak) für Wärmepumpen-Spitzen, Wallbox & Haushalt',
        '88 kg Massivgehäuse: Bodenaufstellung oder Schwerlast-Wandmontage auf tragfestem Mauerwerk',
        'CAN / RS485 Hybrid-WR-Brücke + Wi-Fi & Bluetooth Monitoring · 5.000 Zyklen LFP'
      ],
      bulletsEn: [
        'Consolidates 10.24 kWh in one 170 mm slim cabinet — saves wall width and parallel jumpers',
        'Full 200A continuous discharge (220A peak) for heat pumps, induction hobs & home loads',
        '88 kg cabinet supports clean floor standing or heavy-duty solid-wall mounting',
        'CAN / RS485 inverter communications + Wi-Fi & Bluetooth monitoring · 5,000 cycles LFP'
      ],
      fitTitleDe: 'Passt die WL10B zu Ihrer PV-Anlage?',
      fitTitleEn: 'Does WL10B fit your home solar setup?',
      fitOptions: [
        {
          id: 'whole',
          de: 'Einfamilienhaus (10 kWh+)',
          en: 'Single-Family Home (10 kWh+)',
          ok: true,
          msgDe: '✓ Kernmodell für Einfamilienhäuser: Deckt typische Nachtverbräuche + Wärmepumpen-Grundlast mit einem einzigen Gerät statt zwei gekoppelten 5-kWh-Modulen.',
          msgEn: '✓ Flagship single-cabinet size: Covers overnight household demand in one streamlined enclosure instead of wiring two separate 5 kWh boxes.'
        },
        {
          id: 'highkw',
          de: 'Hohe Leistung (200 A)',
          en: 'High Power (200A)',
          ok: true,
          msgDe: '✓ 200 A Dauerentladung (bis 220 A Peak) und 150 A Ladestrom (190 A Peak) versorgen auch leistungsstarke 8–10 kW Hybrid-Wechselrichter ohne Engpass.',
          msgEn: '✓ 200A continuous discharge (220A peak) and 150A charge rate pair effortlessly with 8–10 kW 48V hybrid inverters.'
        },
        {
          id: 'mount',
          de: '88 kg Boden / Schwerlastwand',
          en: '88 kg Floor / Solid Wall',
          ok: true,
          msgDe: '⚠ Montage-Hinweis: Mit 88 kg empfiehlt sich die Bodenaufstellung direkt vor der Wand oder eine geprüfte Schwerlast-Befestigung in Beton / Vollziegel (keine Trockenbauwand).',
          msgEn: '⚠ Mounting guidance: At 88 kg, floor standing against the wall or certified heavy-duty masonry/concrete anchors are required (not drywall).'
        },
        {
          id: 'outdoor',
          de: 'Ungeschützter Außenbereich',
          en: 'Exposed Outdoor Wall',
          ok: false,
          msgDe: '⚠ Schutzart IP54: WL10B gehört in Keller, Hauswirtschaftsraum oder wettergeschützte Garage. Für Außenmontage wählen Sie das IP65-Hochvoltsystem VH.',
          msgEn: '⚠ IP54 rating: Place WL10B indoors or inside a sheltered garage. Choose the IP65 VH system for exposed outdoor locations.'
        }
      ],
      gallery: [
        {
          src: 'sn-home-wl10b-gallery-01-main.webp',
          badgeDe: 'WL10B · 10,24 KWH · 200A BMS',
          badgeEn: 'WL10B · 10.24 KWH · 200A BMS',
          altDe: 'SuntNeew WL10B 10,24 kWh Niedervolt-Heimspeicher Studioansicht',
          altEn: 'SuntNeew WL10B 10.24 kWh home battery studio view'
        },
        {
          src: 'sn-home-wl10b-sp-parallel-bank.webp',
          cover: true,
          badgeDe: 'GANZHAUS-SPEICHER · BIS 9× PARALLEL',
          badgeEn: 'WHOLE-HOME RESERVE · UP TO 9×',
          altDe: 'Zwei SuntNeew WL10B Speicher neben einem Hybrid-Wechselrichter im deutschen Technikraum',
          altEn: 'Two WL10B home batteries beside a hybrid solar inverter in a German concrete room',
          ov: {
            tDe: '10,24 KWH IM EINZELSCHRANK · 92,16 KWH MAX.',
            sDe: 'Spart Platz und Parallelverkabelung — 200 A Dauerleistung für Wärmepumpe & Haushalt.',
            tEn: '10.24 KWH SINGLE CABINET · 92.16 KWH MAX',
            sEn: 'Saves wall space and jumpers while unlocking 200A continuous hybrid inverter discharge.'
          }
        },
        {
          src: 'sn-home-wl5a-sp-app-bms.webp',
          cover: true,
          badgeDe: 'SMART BMS · WI-FI / BT & LCD',
          badgeEn: 'SMART BMS · WI-FI / BT & LCD',
          altDe: 'Smart BMS Echtzeit-Überwachung über Smartphone-App und Touchscreen',
          altEn: 'Smart BMS live telemetry via mobile app and front touch screen',
          ov: {
            tDe: 'VOLLER ÜBERBLICK PER DISPLAY & APP',
            sDe: 'Geschlossene CAN/RS485-Kommunikation zum Wechselrichter plus Wi-Fi & Bluetooth Monitoring.',
            tEn: 'CLOSED-LOOP BMS + APP MONITORING',
            sEn: 'Direct CAN/RS485 inverter sync alongside live Wi-Fi & Bluetooth diagnostics.'
          }
        },
        {
          src: 'sn-home-wl10b-gallery-03b-ports.webp',
          cover: true,
          badgeDe: '200A SCHNELLKLEMMEN & DC-TRENNER',
          badgeEn: '200A TERMINALS & DC BREAKER',
          altDe: 'SuntNeew WL10B Detailansicht des 200A Anschlussfelds und Touch-Displays',
          altEn: 'SuntNeew WL10B side port bay and LCD detail',
          ov: {
            tDe: 'FÜR DEN ELEKTROMEISTER GEBAUT',
            sDe: 'Versenktes Seitenfeld mit 200A-Leistungsbuchsen, DC-Schutzschalter & 4-Bit-ADDR-DIP.',
            tEn: 'BUILT FOR CLEAN COMMISSIONING',
            sEn: 'Recessed side bay houses 200A quick-lock terminals, DC breaker & ADDR DIP bank.'
          }
        },
        {
          src: 'sn-home-lv-sp-cutaway.webp',
          cover: true,
          badgeDe: '5.000 ZYKLEN LFP · NATURKONVEKTION',
          badgeEn: '5,000 CYCLES LFP · FANLESS',
          altDe: 'Interne prismatische LFP-Zellarchitektur mit Smart BMS',
          altEn: 'Internal prismatic LFP cell architecture and Smart BMS',
          ov: {
            tDe: 'LÜFTERLOSE LANGLEBIGKEIT IM KERN',
            sDe: '5.000 Ladezyklen LFP-Chemie mit passiver Kühlung und verpolungssicheren Schnittstellen.',
            tEn: 'PASSIVE COOLING · 5,000 CYCLES',
            sEn: 'Fanless thermal dissipation protecting high-density LFP cells over a 10+ year service life.'
          }
        },
        {
          src: 'sn-home-wl10b-gallery-06-dims.webp',
          badgeDe: 'MASSE · 1165 × 525 × 170 MM · 88 KG',
          badgeEn: 'DIMENSIONS · 1165 × 525 × 170 MM · 88 KG',
          altDe: 'SuntNeew WL10B Abmessungen 1165 × 525 × 170 mm Front- und Seitenprofil',
          altEn: 'SuntNeew WL10B dimensions 1165 × 525 × 170 mm front and side view',
          cadPins: [
            { style: 'top:11%;left:41%;transform:translateX(-50%)', de: 'B: 525 mm', en: 'W: 525 mm' },
            { style: 'top:11%;right:18%', de: 'T: 170 mm', en: 'D: 170 mm' },
            { style: 'top:50%;left:6%', de: 'H: 1.165 mm', en: 'H: 1,165 mm' },
            { style: 'bottom:9%;left:8%', de: '88 kg · IP54', en: '88 kg · IP54' },
            { style: 'bottom:9%;right:8%', de: '200 A Dauer', en: '200 A Cont.' }
          ]
        },
        {
          src: 'sn-home-bento-delivery-pallet.webp',
          cover: true,
          badgeDe: 'LAGER PFUNGSTADT (DE) · UN3480 SPEDITION',
          badgeEn: 'PFUNGSTADT (DE) · UN3480 PALLET FREIGHT',
          altDe: 'Lieferung auf Euro-Palette mit Hebebühne ab Pfungstadt (DE)',
          altEn: 'Euro pallet delivery with tail-lift from Pfungstadt warehouse',
          ov: {
            tDe: '88 KG SICHER PER HEBEBÜHNEN-SPEDITION',
            sDe: 'Verzurrt auf Euro-Palette ab Pfungstadt (DE) mit vorheriger telefonischer Terminabsprache.',
            tEn: '88 KG SHIPPED ON TAIL-LIFT EURO PALLET',
            sEn: 'Insured Class 9 freight from Pfungstadt, Germany with prior delivery appointment.'
          }
        }
      ],
      bento: {
        heroImg: 'sn-home-wl10b-bento-hero-16x9.webp',
        heroPillDe: '10,24 KWH EINZELSCHRANK · 200 A BMS',
        heroPillEn: '10.24 KWH SINGLE CABINET · 200A BMS',
        heroEyebrowDe: 'GANZHAUS-KAPAZITÄT OHNE KABELSALAT',
        heroEyebrowEn: 'WHOLE-HOME RESERVE WITHOUT CLUTTER',
        heroTitleDe: '10,24 kWh in einem 170 mm schlanken Monolith.',
        heroTitleEn: '10.24 kWh inside one 170 mm slim cabinet.',
        heroBodyDe: 'Statt zwei separate 5-kWh-Boxen nebeneinander zu verkabeln, bündelt die WL10B volle 200 Ah bei unverändert schmalen 525 mm Breite — mit satten 200 A Dauerstrom.',
        heroBodyEn: 'Consolidates 200Ah of usable LFP reserve inside one 525 mm wide cabinet, saving wall space while unlocking 200A continuous inverter output.',
        heroStats: [
          { val: '10,24 kWh', valEn: '10.24 kWh', de: '51,2 V · 200 Ah', en: '51.2V · 200Ah' },
          { val: '200 A', valEn: '200 A', de: '220 A Peak-Entladung', en: '220A Peak Output' },
          { val: '170 mm', valEn: '170 mm', de: 'Schmale Bautiefe', en: 'Ultra-Slim Depth' }
        ],
        cards: [
          {
            img: 'sn-home-wl10b-sp-parallel-bank.webp',
            pillDe: 'BIS 92,16 KWH',
            pillEn: 'UP TO 92.16 KWH',
            kickDe: '9× PARALLEL-AUSBAU',
            kickEn: '9-UNIT SCALABILITY',
            titleDe: 'Ausbaubar von 10,24 kWh bis 92,16 kWh Systemgröße',
            titleEn: 'Expandable from 10.24 kWh up to 92.16 kWh',
            bodyDe: 'Für größere Wohnhäuser, Wärmepumpen oder Gewerbeobjekte lassen sich bis zu 9 WL10B-Einheiten parallel betreiben.',
            bodyEn: 'Parallel up to 9 WL10B cabinets for high-demand residential heat pumps, EVs, or small commercial sites.'
          },
          {
            img: 'sn-home-bento-silent-wl5a.webp',
            pillDe: '0 DB LÜFTER',
            pillEn: 'FANLESS SILENT',
            kickDe: 'NATURKONVEKTION',
            kickEn: 'PASSIVE COOLING',
            titleDe: 'Flüsterleise Technik für Keller & Hauswirtschaftsraum',
            titleEn: 'Whisper-quiet passive thermal dissipation',
            bodyDe: 'Keine Verschleißlüfter, keine Staubansaugung im Technikraum — ausgelegt für 10+ Jahre ruhigen Dauerbetrieb.',
            bodyEn: 'No mechanical fans to gather dust or hum — built for over a decade of quiet residential operation.'
          },
          {
            img: 'sn-home-wl10b-gallery-03b-ports.webp',
            pillDe: 'SEITLICHES SCHUTZFELD',
            pillEn: 'ENGINEERED SIDE BAY',
            kickDe: 'ELEKTRIKER-FREUNDLICH',
            kickEn: 'CLEAN COMMISSIONING',
            titleDe: '200A Klemmen, DC-Schalter & CAN/RS485 übersichtlich gebündelt',
            titleEn: '200A terminals, DC breaker & CAN/RS485 in one bay',
            bodyDe: 'Klar ablesbare Status-LEDs, 4-Bit-Adress-DIP und gekapselter Leistungstrennschalter direkt an der rechten Gehäuseseite.',
            bodyEn: 'Clear LED bars, 4-bit DIP bank, and enclosed DC breaker tucked neatly inside the recessed side bay.'
          },
          {
            img: 'sn-home-bento-delivery-pallet.webp',
            pillDe: 'LAGER PFUNGSTADT (DE)',
            pillEn: 'PFUNGSTADT (DE) HUB',
            kickDe: 'SICHERE HEBEBÜHNE',
            kickEn: 'SCHEDULED PALLET',
            titleDe: '88-kg-Kabinett per Termin-Spedition bis Bordsteinkante',
            titleEn: '88 kg cabinet delivered on tail-lift Euro pallet',
            bodyDe: 'Versand als UN3480-Palettenfracht mit Hebebühne und Voranmeldung durch den Spediteur — sicher ab Lager Pfungstadt.',
            bodyEn: 'Dispatched as scheduled UN3480 Class 9 freight with hydraulic tail-lift unloading from Pfungstadt, Germany.'
          }
        ]
      },
      scaler: {
        mode: 'parallel',
        maxUnits: 9,
        unitKwh: 10.24,
        unitKw: 10.24,
        unitKg: 88,
        unitWidthMm: 525,
        unitHeightMm: 1165,
        unitDepthMm: 170
      },
      portsImg: 'sn-home-wl10b-gallery-03b-ports.webp',
      hotspots: [
        { id: '1', x: 37, y: 41, titleDe: 'Zweipoliger DC-Leistungsschalter', titleEn: 'Two-Pole DC Circuit Breaker', bodyDe: 'Ausgelegt für den 200A-Leistungspfad, geschützt hinter einer klappbaren Sichtabdeckung.', bodyEn: 'Rated for high-current isolation behind a hinged transparent protective cover.' },
        { id: '2', x: 44, y: 56, titleDe: 'CAN / RS485A1 / RS485A2 / RS485B / RS232', titleEn: 'CAN / RS485A1 / RS485A2 / RS485B / RS232', bodyDe: 'Doppelte RS485-Busports zur Kaskadierung bis 9 Einheiten sowie CAN-Port für geschlossene Hybrid-WR-Regelung.', bodyEn: 'Dual RS485 bus ports for up to 9-unit parallel linking plus CAN bus for closed-loop hybrid inverter sync.' },
        { id: '3', x: 44, y: 66, titleDe: 'ADDR DIP-Schalter & LED-Leiste', titleEn: 'ADDR DIP Switch & LED Array', bodyDe: 'Einfache Adresszuweisung bei Mehrgerätesystemen und direkte Hardware-SOC-Statusanzeige.', bodyEn: 'Hardware address DIP switches for multi-cabinet arrays and instant LED state-of-charge feedback.' },
        { id: '4', x: 35, y: 71, titleDe: '200A Schnellverschluss-Klemmen (+/-)', titleEn: '200A Keyed Quick-Lock Terminals (+/-)', bodyDe: 'Robuste orange (+) und schwarze (−) Steckbuchsen für bis zu 200 A Dauer- und 220 A Spitzenentladung.', bodyEn: 'Heavy-duty orange (+) and black (−) power sockets engineered for 200A continuous / 220A peak current.' }
      ],
      specs: [
        { gDe: 'Elektrische Leistung', gEn: 'Electrical Performance', rows: [
          ['Zellchemie / Cell Chemistry', 'LiFePO4 (LFP)'],
          ['Nennspannung / Rated Voltage', '51,2 V'],
          ['Nennkapazität / Capacity', '200 Ah / 10,24 kWh'],
          ['Lade-/Entladefenster / Voltage Window', '44,8 V – 57,6 V'],
          ['Max. / Peak Ladestrom', '150 A / 190 A'],
          ['Max. / Peak Entladestrom', '200 A / 220 A'],
          ['Lebensdauer / Cycle Life', '5.000 Zyklen / Cycles']
        ]},
        { gDe: 'Mechanik, Schnittstellen & Schutz', gEn: 'Mechanical, Comms & Protection', rows: [
          ['Abmessungen (H × B × T)', '1165 × 525 × 170 mm'],
          ['Nettogewicht / Net Weight', '88 kg'],
          ['Schutzart / Ingress Rating', 'IP54 (Innen / überdachte Garage)'],
          ['Kühlung / Cooling', 'Naturkonvektion (lüfterlos)'],
          ['Montage / Installation', 'Bodenaufstellung oder Schwerlast-Wandmontage'],
          ['Display & Kommunikation', 'LCD-Touchscreen · CAN / RS485 / Wi-Fi / BT'],
          ['Max. Parallelverbund', 'Bis zu 9 Einheiten (92,16 kWh)']
        ]},
        { gDe: 'EU-Logistik, Steuern & Garantie', gEn: 'EU Logistics, VAT & Warranty', rows: [
          ['Preisstellung / VAT', 'inkl. 19 % MwSt. (Checkout DE/EU)'],
          ['Versandklasse / Dispatch', 'UN3480 Gefahrgut-Palette mit Hebebühne ab Pfungstadt (DE)'],
          ['Garantie / Warranty', '10 Jahre EU-Herstellergarantie'],
          ['EU-Bevollmächtigter (GPSR)', 'VAT SPEED SL · Madrid, Spanien']
        ]}
      ],
      boxIncludedDe: [
        'SuntNeew WL10B 10,24 kWh LFP-Heimspeicher-Kabinett',
        'Integrierte Schwerlast-Wandmontageschienen & Standfüße',
        'Konfigurationsreferenz (vollständiges Handbuch-Paket in Vorbereitung)'
      ],
      boxIncludedEn: [
        'SuntNeew WL10B 10.24 kWh LFP residential battery cabinet',
        'Rear heavy-duty wall-mount rails & leveling feet',
        'Configuration reference (full model-matched PDF pack in preparation)'
      ],
      boxElectricianDe: [
        'Zugelassener Elektrofachbetrieb (VDE-AR-N 4105 Inbetriebnahme)',
        'Kompatibler 48V/51,2V Hybrid-Wechselrichter & DC-Kabelquerschnitt für 150–200 A',
        'Schwerlast-Wandanker bei Wandmontage (oder ebene Bodenaufstellung)'
      ],
      boxElectricianEn: [
        'Licensed electrician for grid-compliant commissioning',
        'Compatible 48V/51.2V hybrid inverter & DC cabling sized for 150–200A',
        'Heavy-duty masonry/concrete wall anchors if wall-mounted (or level floor placement)'
      ]
    },

    vh: {
      key: 'vh',
      code: 'VH',
      hubTag: 'VH HV · 10–15 kWh',
      handle: 'suntneew-vh-high-voltage-home-energy-storage-system',
      supportSlug: '/pages/support-vh',
      sku: 'SN-EU-ESS-VH',
      isHv: true,
      defaultPrice: 1799.0,
      variantsFallback: [
        { key: 'vh10a', labelDe: 'VH10A · 10,24 kWh (2 Module · 102,4V)', labelEn: 'VH10A · 10.24 kWh (2 Modules · 102.4V)', price: 1799.0, kwh: 10.24, modules: 2, voltage: '102,4 V', voltageEn: '102.4V', range: '86,4 – 115,2 V', dims: '1060 × 650 × 225 mm', weight: '115 ± 1 kg', kw: '5,12 kW (50A)', img: 'sn-home-vh10a-gallery-01-main.webp' },
        { key: 'vh15a', labelDe: 'VH15A · 15,36 kWh (3 Module · 153,6V)', labelEn: 'VH15A · 15.36 kWh (3 Modules · 153.6V)', price: 2599.0, kwh: 15.36, modules: 3, voltage: '153,6 V', voltageEn: '153.6V', range: '129,6 – 172,8 V', dims: '1470 × 650 × 225 mm', weight: '166 ± 1 kg', kw: '7,68 kW (50A)', img: 'sn-home-vh15a-gallery-01-main.webp' }
      ],
      eyebrowDe: 'SUNTNEEW EU / VH HOCHVOLT-TURM · IP65 INNEN/AUSSEN',
      eyebrowEn: 'SUNTNEEW EU / VH HIGH-VOLTAGE STACK · IP65 INDOOR/OUTDOOR',
      titleDe: 'SuntNeew VH Hochvolt-Heimspeichersystem (VH10A 10,24 kWh / VH15A 15,36 kWh)',
      titleEn: 'SuntNeew VH High-Voltage Home Energy Storage System (10.24 / 15.36 kWh)',
      specLineDe: '102,4V / 153,6V Stapelbauweise · 50 A / 70 A Peak (5s) · 90 % DoD · IP65 Innen/Außen · CAN / RS485',
      specLineEn: '102.4V / 153.6V Modular Stack · 50A / 70A Peak (5s) · 90% DoD · IP65 Indoor/Outdoor · CAN / RS485',
      kpis: [
        { val: '10,24 / 15,36', valEn: '10.24 / 15.36', de: 'kWh (2–3 Module)', en: 'kWh (2–3 Modules)' },
        { val: '102,4 / 153,6V', valEn: '102.4 / 153.6V', de: 'Nennspannung (HV)', en: 'Rated Voltage (HV)' },
        { val: 'IP65', valEn: 'IP65', de: 'Innen & Außen geeignet', en: 'Indoor & Outdoor' },
        { val: '50 A / 70 A', valEn: '50A / 70A', de: 'Peak 5s · 90% DoD', en: 'Peak 5s · 90% DoD' }
      ],
      bulletsDe: [
        'Vertikal stapelbarer Hochvolt-Turm aus 5,12 kWh LFP-Modulen ohne äußere Zwischenkabel',
        'Schutzart IP65 — freigegeben für Innenräume und geschützte Außenbereiche / Carports',
        'Smart BMS mit CAN / RS485 Wechselrichter-Anbindung + Front-LCD-Touchscreen & LED-Streifen',
        'Wichtig vor Kauf: Wechselrichter-Batteriespannungsfenster (86,4–115,2 V bzw. 129,6–172,8 V) prüfen'
      ],
      bulletsEn: [
        'Vertical modular stack using 5.12 kWh LFP blocks with zero external inter-module jumpers',
        'IP65 weather-sealed enclosure — rated for both indoor utility spaces and outdoor carports',
        'Smart BMS over CAN / RS485 plus portrait LCD touch screen and green module LED indicators',
        'Pre-order check: Confirm your inverter supports 86.4–115.2V (VH10A) or 129.6–172.8V (VH15A)'
      ],
      fitTitleDe: 'Passt das VH-System zu Ihrem Hochvolt-Wechselrichter?',
      fitTitleEn: 'Does the VH stack match your HV inverter?',
      fitOptions: [
        {
          id: 'hvwin',
          de: 'WR-Spannungsfenster prüfen',
          en: 'Check Inverter Voltage Window',
          ok: true,
          msgDe: '⚠ Kritischer Check: VH10A arbeitet mit 86,4–115,2 V (Nennspannung 102,4 V), VH15A mit 129,6–172,8 V (153,6 V). Viele 3-Phasen-HV-Wechselrichter starten erst ab 150–180 V — vor Bestellung bitte WR-Datenblatt prüfen oder unseren Tech-Check nutzen.',
          msgEn: '⚠ Critical check: VH10A runs at 86.4–115.2V (102.4V nominal) and VH15A at 129.6–172.8V (153.6V nominal). Verify your inverter battery DC input minimum before ordering or use our Tech Check.'
        },
        {
          id: 'outdoor',
          de: 'Garage / Außenbereich (IP65)',
          en: 'Garage / Outdoor (IP65)',
          ok: true,
          msgDe: '✓ IP65-Vorteil: Im Gegensatz zu WL5A/WL10B (IP54) besitzt die VH-Serie ein IP65-Gehäuse für Keller, unbeheizte Garagen oder überdachte Außenwände.',
          msgEn: '✓ IP65 advantage: Unlike WL5A/WL10B (IP54), VH carries an IP65 rating approved for indoor utility rooms, garages, and outdoor installations.'
        },
        {
          id: 'floor',
          de: 'Bodenstand + Wandfixierung',
          en: 'Floor Tower + Wall Anchor',
          ok: true,
          msgDe: '✓ Vertikale Stellfläche nur 650 × 225 mm: Steht auf 4 Nivellierfüßen am Boden und wird rückseitig über die horizontalen Stahlschienen gegen Kippen gesichert.',
          msgEn: '✓ Compact 650 × 225 mm footprint: Stands vertically on adjustable feet and secures safely to the wall via rear horizontal anchor rails.'
        },
        {
          id: 'lv_inv',
          de: '48V Niedervolt-Wechselrichter',
          en: '48V Low-Voltage Inverter',
          ok: false,
          msgDe: '✕ Nicht kompatibel mit 48V-WR: VH ist ein Hochvoltsystem (102,4V / 153,6V). Für 48V/51,2V Hybrid-Wechselrichter wählen Sie WL5A oder WL10B.',
          msgEn: '✕ Incompatible with 48V inverters: VH is a high-voltage stack (102.4V / 153.6V). Choose WL5A or WL10B for 48V/51.2V low-voltage inverters.'
        }
      ],
      gallery: [
        {
          src: 'sn-home-vh-gallery-01-lineup.webp',
          badgeDe: 'VH SERIE · VH10A (2 MOD.) & VH15A (3 MOD.)',
          badgeEn: 'VH SERIES · VH10A (2 MOD.) & VH15A (3 MOD.)',
          altDe: 'SuntNeew VH10A und VH15A Hochvolt-Speichertürme im Vergleich',
          altEn: 'SuntNeew VH10A and VH15A high-voltage storage towers side by side'
        },
        {
          src: 'sn-home-vh10a-gallery-01-main.webp',
          badgeDe: 'VH10A · 10,24 KWH · 102,4V',
          badgeEn: 'VH10A · 10.24 KWH · 102.4V',
          altDe: 'SuntNeew VH10A 2-Modul Hochvolt-Heimspeicher',
          altEn: 'SuntNeew VH10A 2-module high-voltage home battery'
        },
        {
          src: 'sn-home-vh15a-gallery-01-main.webp',
          badgeDe: 'VH15A · 15,36 KWH · 153,6V',
          badgeEn: 'VH15A · 15.36 KWH · 153.6V',
          altDe: 'SuntNeew VH15A 3-Modul Hochvolt-Heimspeicher',
          altEn: 'SuntNeew VH15A 3-module high-voltage home battery'
        },
        {
          src: 'sn-home-vh-sp-outdoor-villa.webp',
          cover: true,
          badgeDe: 'IP65 · INNEN- & AUSSENBEREICH',
          badgeEn: 'IP65 · INDOOR & OUTDOOR',
          altDe: 'SuntNeew VH15A Hochvolt-Turm im überdachten europäischen Carport',
          altEn: 'SuntNeew VH15A high-voltage tower installed in a sheltered European carport',
          ov: {
            tDe: 'IP65 SCHUTZART FÜR CARPORT & TECHNIKRAUM',
            sDe: 'Wetterfest gekapselt auf 0,15 m² Stellfläche — ideal neben Wallbox oder Außenwand.',
            tEn: 'IP65 WEATHER-SEALED FOR CARPORT & GARAGE',
            sEn: 'Compact 0.15 m² footprint rated for both indoor utility spaces and sheltered exterior walls.'
          }
        },
        {
          src: 'sn-home-vh-sp-cutaway.webp',
          cover: true,
          badgeDe: 'BLIND-MATE STAPELSYSTEM · OHNE AUSSENKABEL',
          badgeEn: 'BLIND-MATE STACK · ZERO EXTERNAL JUMPERS',
          altDe: 'Explosionsdarstellung des VH Hochvolt-Turms mit interner Steckverbindung',
          altEn: 'Exploded stack view of VH tower showing internal blind-mate busbars',
          ov: {
            tDe: 'KABELLOSE MODUL-STAPELUNG AB WERK',
            sDe: 'Steckbare 5,12-kWh-LFP-Module ohne seitliche Brückenkabel — sicher abgedichtet nach IP65.',
            tEn: 'MODULAR BLIND-MATE STACKING',
            sEn: 'Interlocking 5.12 kWh LFP modules eliminate messy external jumper wires.'
          }
        },
        {
          src: 'sn-home-vh-gallery-06-dims.webp',
          badgeDe: 'MASSE · VH10A (1060 MM) & VH15A (1470 MM)',
          badgeEn: 'DIMENSIONS · VH10A (1060 MM) & VH15A (1470 MM)',
          altDe: 'Abmessungen VH10A 1060×650×225 mm und VH15A 1470×650×225 mm',
          altEn: 'Dimensions VH10A 1060×650×225 mm and VH15A 1470×650×225 mm',
          cadPins: [
            { style: 'top:28%;left:26%;transform:translateX(-50%)', de: 'VH10A · 1060 mm · 115 kg', en: 'VH10A · 1060 mm · 115 kg' },
            { style: 'top:13%;right:12%', de: 'VH15A · 1470 mm · 166 kg', en: 'VH15A · 1470 mm · 166 kg' },
            { style: 'bottom:9%;left:10%', de: 'B: 650 mm · T: 225 mm', en: 'W: 650 mm · D: 225 mm' },
            { style: 'bottom:9%;right:10%', de: '102,4V / 153,6V · IP65', en: '102.4V / 153.6V · IP65' }
          ]
        },
        {
          src: 'sn-home-bento-delivery-pallet.webp',
          cover: true,
          badgeDe: 'LAGER PFUNGSTADT (DE) · UN3480 SPEDITION',
          badgeEn: 'PFUNGSTADT (DE) · UN3480 PALLET FREIGHT',
          altDe: 'UN3480 Palettenlieferung ab Lager Pfungstadt Deutschland',
          altEn: 'UN3480 pallet freight dispatch from Pfungstadt Germany',
          ov: {
            tDe: 'PLANBARE PALETTENLIEFERUNG AB PFUNGSTADT',
            sDe: '115–166 kg sicher auf Euro-Palette mit Hebebühne inkl. vorheriger WR-Spannungsprüfung.',
            tEn: 'TAIL-LIFT PALLET DISPATCH FROM PFUNGSTADT',
            sEn: '115–166 kg delivered via tail-lift carrier after verifying your inverter DC window.'
          }
        }
      ],
      bento: {
        heroImg: 'sn-home-vh-bento-hero-16x9.webp',
        heroPillDe: 'HOCHVOLT STAPELSYSTEM · IP65',
        heroPillEn: 'HIGH-VOLTAGE STACK · IP65',
        heroEyebrowDe: 'MODULARE HOCHVOLT-ARCHITEKTUR',
        heroEyebrowEn: 'MODULAR HIGH-VOLTAGE TOWER',
        heroTitleDe: '10,24 oder 15,36 kWh auf 0,15 m² Stellfläche — innen wie außen.',
        heroTitleEn: '10.24 or 15.36 kWh on a 0.15 m² footprint — indoor or outdoor.',
        heroBodyDe: 'Die VH-Plattform stapelt 5,12 kWh LFP-Blöcke vertikal zu einer sauberen Säule ohne lose Seitenkabel. Dank IP65 auch für Carports und unbeheizte Garagen geeignet.',
        heroBodyEn: 'Stacks 5.12 kWh LFP battery modules vertically with concealed inter-module bus connections inside an IP65 indoor/outdoor enclosure.',
        heroStats: [
          { val: '10,24 / 15,36', valEn: '10.24 / 15.36', de: 'kWh Nutzkapazität', en: 'kWh Usable Capacity' },
          { val: 'IP65', valEn: 'IP65', de: 'Innen & Außen', en: 'Indoor & Outdoor' },
          { val: '90 % DoD', valEn: '90% DoD', de: '5.000 Zyklen', en: '5,000 Cycles' }
        ],
        cards: [
          {
            img: 'sn-home-vh-sp-outdoor-villa.webp',
            pillDe: 'IP65 AUSSENTURMSYSTEM',
            pillEn: 'IP65 INDOOR / OUTDOOR',
            kickDe: 'CARPORT & GARAGE',
            kickEn: 'WEATHER-SEALED TOWER',
            titleDe: 'Voll gekapselt für überdachte Außenwände & Carports',
            titleEn: 'Sealed IP65 architecture for garages & carports',
            bodyDe: 'Während WL5A/WL10B IP54 für Innenräume bieten, erweitert VH den Einsatzbereich dank IP65 auf Außen- und Carportwände.',
            bodyEn: 'Expands beyond indoor utility rooms with IP65 sealing suitable for covered exterior carport walls.'
          },
          {
            img: 'sn-home-vh-sp-cutaway.webp',
            pillDe: 'STAPELBAR · 2–3 MOD.',
            pillEn: '2–3 MODULE STACK',
            kickDe: 'OHNE ZWISCHENKABEL',
            kickEn: 'BLIND-MATE INTERLOCK',
            titleDe: '102,4 V (VH10A) oder 153,6 V (VH15A) modular gestapelt',
            titleEn: '102.4V (VH10A) or 153.6V (VH15A) modular stack',
            bodyDe: 'Vertikale Steckkontakte verbinden die 5,12-kWh-Module sauber im Inneren — kompakte Bauhöhe 1.060 oder 1.470 mm.',
            bodyEn: 'Internal vertical connectors link each 5.12 kWh LFP block cleanly inside a 1060 mm or 1470 mm column.'
          },
          {
            img: 'sn-home-vh-gallery-03-ports.webp',
            pillDe: 'SMART BMS + LCD',
            pillEn: 'SMART BMS + LCD',
            kickDe: 'CAN / RS485 + LED',
            kickEn: 'CAN / RS485 + LED',
            titleDe: 'Hochkant-Touchscreen & modulare Grün-LEDs',
            titleEn: 'Portrait touch screen & per-module status LEDs',
            bodyDe: 'Direkte Kontrolle von Strangspannung, Strom und Zellwerten am Kopfmodul sowie CAN/RS485-Kopplung zum Wechselrichter.',
            bodyEn: 'Inspect string voltage, current, and diagnostics right on the top controller LCD while syncing over CAN/RS485.'
          },
          {
            img: 'sn-home-bento-delivery-pallet.webp',
            pillDe: 'LAGER PFUNGSTADT (DE)',
            pillEn: 'PFUNGSTADT (DE) HUB',
            kickDe: 'UN3480 SPEDITION',
            kickEn: 'TAIL-LIFT FREIGHT',
            titleDe: 'Palettenversand direkt aus Deutschland mit Termin-Avis',
            titleEn: 'Tail-lift Class 9 pallet dispatch from Pfungstadt, DE',
            bodyDe: 'Sicher auf Palette verzurrt und per Spedition mit Hebebühne geliefert — inklusive Vorab-Abstimmung der WR-Spannung.',
            bodyEn: 'Shipped securely on a pallet with hydraulic tail-lift unloading after confirming your inverter voltage compatibility.'
          }
        ]
      },
      scaler: {
        mode: 'hv_stack'
      },
      portsImg: 'sn-home-vh-gallery-03-ports.webp',
      hotspots: [
        { id: '1', x: 28, y: 49, titleDe: 'HV-Leistungsbuchsen (+/-) links', titleEn: 'HV Quick-Lock Terminals (+/-) Left', bodyDe: 'Berührungsgeschützte Hochvolt-Steckbuchsen (Orange +, Grau −) für 50 A Dauerstrom / 70 A Peak (5 s).', bodyEn: 'Touch-safe HV power connectors (Orange +, Gray −) rated for 50A continuous / 70A peak (5s).' },
        { id: '2', x: 30, y: 37, titleDe: 'Wetterfeste CAN / RS485 Durchführungen', titleEn: 'IP65 CAN / RS485 Comms Glands', bodyDe: 'Abgedichtete Kommunikationsports zur Verbindung mit dem Smart-BMS-Protokoll des Hochvolt-Wechselrichters.', bodyEn: 'Weather-sealed communication ports for closed-loop CAN and RS485 inverter BMS syncing.' },
        { id: '3', x: 92, y: 30, titleDe: 'Hochkant LCD-Touchscreen', titleEn: 'Portrait LCD Touch Screen', bodyDe: 'Zeigt Systemspannung (102,4 V / 153,6 V), Strangstrom, Min./Max.-Zellwerte und Alarmmeldungen direkt am Gerät.', bodyEn: 'Displays live string voltage (102.4V / 153.6V), current, cell min/max, and status directly on the top unit.' },
        { id: '4', x: 82, y: 46, titleDe: 'Grüne Modul-LED-Leisten & DC-Schalter rechts', titleEn: 'Module Status LEDs & Right DC Breaker', bodyDe: 'Jedes 5,12-kWh-Modul signalisiert seinen Status über eine eingelassene LED-Leiste; der DC-Trennschalter sitzt rechts.', bodyEn: 'Each 5.12 kWh module features a recessed emerald LED bar while the enclosed DC breaker sits on the right side.' }
      ],
      specs: [
        { gDe: 'Systemkonfigurationen (VH10A / VH15A)', gEn: 'System Configurations (VH10A / VH15A)', rows: [
          ['Batteriemodule / Modules', 'VH10A: 2 × 5,12 kWh · VH15A: 3 × 5,12 kWh'],
          ['Nutzkapazität / Usable Capacity', 'VH10A: 10,24 kWh · VH15A: 15,36 kWh'],
          ['Nennspannung / Rated Voltage', 'VH10A: 102,4 V · VH15A: 153,6 V'],
          ['Spannungsbereich / Voltage Range', 'VH10A: 86,4–115,2 V · VH15A: 129,6–172,8 V'],
          ['Abmessungen (H × B × T)', 'VH10A: 1060×650×225 mm · VH15A: 1470×650×225 mm'],
          ['Gewicht / Weight', 'VH10A: 115 ± 1 kg · VH15A: 166 ± 1 kg']
        ]},
        { gDe: 'Leistung, Kommunikation & Schutz', gEn: 'Performance, Comms & Protection', rows: [
          ['Zellchemie & Modulkapazität', 'LiFePO4 (LFP) · 100 Ah'],
          ['Max. / Peak Ausgangsstrom', '50 A / 70 A (5 s)'],
          ['Entladetiefe / DoD & Zyklen', '90 % DoD · 5.000 Zyklen / Cycles'],
          ['Schutzart & Einsatzort', 'IP65 (Innen- & Außenbereich)'],
          ['Kühlung & Einbau', 'Naturkonvektion · Vertikale Aufstellung'],
          ['Display & BMS-Protokoll', 'LCD-Touchscreen + LED · Smart BMS · CAN / RS485']
        ]},
        { gDe: 'EU-Logistik, Steuern & Garantie', gEn: 'EU Logistics, VAT & Warranty', rows: [
          ['Preisstellung / VAT', 'inkl. 19 % MwSt. (Checkout DE/EU)'],
          ['Versandklasse / Dispatch', 'UN3480 Gefahrgut-Palette mit Hebebühne ab Pfungstadt (DE)'],
          ['Garantie / Warranty', '10 Jahre EU-Herstellergarantie'],
          ['EU-Bevollmächtigter (GPSR)', 'VAT SPEED SL · Madrid, Spanien']
        ]}
      ],
      boxIncludedDe: [
        'VH Top-BMS-Controller + 2 (VH10A) oder 3 (VH15A) gestapelte 5,12-kWh-LFP-Module',
        'Verstellbare Boden-Nivellierfüße & rückseitige Wand-Kippsicherungsschienen',
        'Konfigurationsreferenz (vollständiges Handbuch-Paket in Vorbereitung)'
      ],
      boxIncludedEn: [
        'VH top BMS controller + 2 (VH10A) or 3 (VH15A) stacked 5.12 kWh LFP modules',
        'Adjustable floor leveling feet & rear wall anti-tip mounting rails',
        'Configuration reference (full model-matched PDF pack in preparation)'
      ],
      boxElectricianDe: [
        'Zugelassener Elektrofachbetrieb (Hochvolt-DC & VDE-AR-N 4105 Inbetriebnahme)',
        'Hochvolt-Hybrid-Wechselrichter mit passendem DC-Spannungsfenster (86,4–115,2 V bzw. 129,6–172,8 V)',
        'Tragfähiger Bodenuntergrund + passende Wanddübel für die Kippsicherung'
      ],
      boxElectricianEn: [
        'Qualified electrician for high-voltage DC wiring and grid commissioning',
        'HV hybrid inverter matching the 86.4–115.2V (VH10A) or 129.6–172.8V (VH15A) DC battery window',
        'Load-bearing level floor plus wall anchors for rear anti-tip brackets'
      ]
    }
  };

  const INVERTERS = [
    {
      brand: 'Deye',
      proto: 'CAN / RS485',
      lvNoteDe: '51,2V Hybrid-Serie (SUN-xxK-SG04LP3 / SG05LP1) via CAN-BMS getestet.',
      lvNoteEn: '51.2V hybrid series (SUN-LP1/LP3) protocol-tested via CAN BMS.',
      hvNoteDe: 'HV-Serie: Bitte vorab DC-Batterie-Minimalspannung Ihres WR-Modells gegen 102,4V/153,6V abgleichen.',
      hvNoteEn: 'HV series: Confirm your specific Deye HV model minimum DC battery voltage against 102.4V/153.6V.'
    },
    {
      brand: 'Victron Energy',
      proto: 'CAN-bus (VE.Can)',
      lvNoteDe: 'MultiPlus-II / Cerbo GX 48V-Systeme über BMS-CAN-Protokoll im Testbetrieb verifiziert.',
      lvNoteEn: 'MultiPlus-II / Cerbo GX 48V systems verified via BMS-CAN protocol testing.',
      hvNoteDe: 'Victron arbeitet überwiegend im 48V-LV-Bereich — für Victron empfehlen wir WL5A oder WL10B.',
      hvNoteEn: 'Victron ecosystems primarily run on 48V LV — for Victron setups we recommend WL5A or WL10B.'
    },
    {
      brand: 'Growatt',
      proto: 'CAN / RS485',
      lvNoteDe: 'SPH / SPF Niedervolt-Hybrid-Serie über CAN/RS485-Protokoll getestet.',
      lvNoteEn: 'SPH / SPF low-voltage hybrid series tested via CAN/RS485 protocol.',
      hvNoteDe: 'HV-Modelle: Bitte vorab Spannungsfenster (86,4–172,8 V) mit unserem Support abgleichen.',
      hvNoteEn: 'HV models: Confirm voltage window (86.4–172.8V) with SuntNeew support before commissioning.'
    },
    {
      brand: 'SMA',
      proto: 'CAN / RS485',
      lvNoteDe: 'Sunny Island 48V-Klasse über CAN-BMS-Protokoll getestet.',
      lvNoteEn: 'Sunny Island 48V architecture tested via CAN-BMS protocol.',
      hvNoteDe: 'Sunny Boy / Tripower Smart Energy: Spannungsfenster je nach Baujahr vorab prüfen.',
      hvNoteEn: 'Sunny Boy / Tripower Smart Energy: Verify DC battery window compatibility prior to ordering.'
    }
  ];

  const FAQS = {
    de: [
      ['Wie funktioniert der Versand per UN3480 Spedition ab Lager Pfungstadt?', 'Alle drei Heimspeicher-Serien überschreiten die 31,5-kg-Paketgrenze (WL5A: 52 kg, WL10B: 88 kg, VH: 115–166 kg). Daher versenden wir versichert auf einer Euro-Palette per UN3480-Gefahrgutspedition inklusive Hebebühne und telefonischer Termin-Avisierung direkt aus unserem Lager in Pfungstadt (DE).'],
      ['Warum wird im Checkout 19 % MwSt. angezeigt — was gilt für 0 % MwSt. (§ 12 Abs. 3 UStG)?', 'Unser EU-Checkout berechnet derzeit regulär inklusive 19 % deutscher MwSt. Falls Sie eine förderfähige private PV-Anlage in Deutschland betreiben oder als Fachbetrieb einkaufen, nutzen Sie vor Bestellung bitte den Button „Wechselrichter-Check & Speditionsanfrage“, damit wir Ihren Vorgang vorab prüfen können.'],
      ['Welche Wechselrichter sind kompatibel und gibt es offizielle Kompatibilitäts-Dokumente?', 'WL5A, WL10B und VH kommunizieren über CAN und RS485 und wurden erfolgreich im Labor-/Praxisbetrieb mit Geräten von Deye, Victron, Growatt und SMA getestet. Bitte beachten Sie transparent: Schriftliche Drittanbieter-Freigabebriefe liegen aktuell noch nicht als PDF vor. Senden Sie uns über „Wechselrichter-Check“ Ihr exaktes WR-Modell und Firmware-Stand zur kurzen Vorab-Freigabe.'],
      ['Worin unterscheiden sich WL5A/WL10B von der VH-Serie?', 'WL5A (5,12 kWh) und WL10B (10,24 kWh) sind 51,2V-Niedervolt-Systeme (IP54, bis 9× parallel, zusätzlich mit Wi-Fi & Bluetooth). Die VH-Serie (VH10A 10,24 kWh / VH15A 15,36 kWh) arbeitet als vertikaler Hochvolt-Turm (102,4V bzw. 153,6V), besitzt IP65 für Innen- und Außenbereiche und kommuniziert per CAN/RS485.'],
      ['Welche Bedingungen gelten für die 10 Jahre EU-Garantie?', 'SuntNeew gewährt auf alle drei Heimspeicher-Serien eine 10-jährige eingeschränkte EU-Herstellergarantie bei fachgerechter Installation durch einen Elektrofachbetrieb sowie Einhaltung der Betriebs- und Ladegrenzen laut Konfigurationsdatenblatt.'],
      ['Sind die vollständigen Handbücher und Zertifikats-PDFs bereits herunterladbar?', 'Die modellspezifischen PDF-Pakete (Installationshandbuch, CE-EMC, IEC 62619, UN38.3, SDS) befinden sich aktuell in der finalen EU-Freigabe („In preparation“). Alle geprüften Konfigurationsdaten sind bereits auf dieser Produktseite sowie unter /pages/support-* öffentlich einsehbar; Vorab-Dokumente können Sie jederzeit über den Technik-Check anfragen.']
    ],
    en: [
      ['How does UN3480 pallet freight from Pfungstadt, Germany work?', 'All three residential batteries exceed the 31.5 kg parcel threshold (WL5A: 52 kg, WL10B: 88 kg, VH: 115–166 kg). Dispatch is handled via insured UN3480 Class 9 pallet freight with hydraulic tail-lift unloading and prior phone delivery scheduling from Pfungstadt, Germany.'],
      ['Does checkout charge 19% VAT?', 'Yes — checkout prices are currently configured inclusive of 19% German VAT. Use the Inverter Check & Freight Inquiry button before ordering if you need commercial/installer pallet coordination or pre-order VAT clarification.'],
      ['Which inverters are supported and are formal certification letters included?', 'WL5A, WL10B, and VH communicate over CAN and RS485 and have been tested with Deye, Victron, Growatt, and SMA inverters. Transparent engineering note: formal third-party written compatibility letters are not yet published; please submit your exact inverter model & firmware via our Inverter Check for quick pre-order verification (especially VH 86.4–172.8V voltage limits).'],
      ['What is the key difference between WL5A/WL10B and the VH system?', 'WL5A (5.12 kWh) and WL10B (10.24 kWh) are 51.2V low-voltage IP54 cabinets expandable up to 9 sets in parallel with Wi-Fi & Bluetooth in addition to CAN/RS485. VH is a high-voltage (102.4V / 153.6V) IP65 indoor/outdoor vertical tower with CAN/RS485 BMS.'],
      ['What does the 10-Year EU Warranty cover?', 'SuntNeew provides a 10-year limited EU manufacturer warranty when installed by a qualified electrician within the published electrical, thermal, and enclosure operating ratings.'],
      ['Are downloadable manuals and test certificates already live?', 'The model-matched PDF support packs (manual, CE-EMC, IEC 62619, UN38.3, SDS) are currently marked In preparation while final EU document formatting completes. All verified configuration tables are published here and on /pages/support-*, and pre-commissioning review requests are handled directly via support.']
    ]
  };

  function fmtEur(val, lang) {
    const num = Number(val) || 0;
    const formatted = num.toFixed(2).replace('.', ',');
    const parts = formatted.split(',');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return lang === 'de' ? `€${parts.join(',')}` : `€${num.toLocaleString('en-IE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function resolveUrl(assets, name) {
    if (assets && assets[name]) return assets[name];
    return `./assets/${name}`;
  }
  function imgW(url, w) {
    if (!url || !url.includes('cdn.shopify.com/s/files/')) return url;
    return `${url}${url.includes('?') ? '&' : '?'}width=${w}`;
  }
  function imgSrcset(url, widths) {
    if (!url || !url.includes('cdn.shopify.com/s/files/')) return '';
    return ` srcset="${widths.map((w) => `${imgW(url, w)} ${w}w`).join(', ')}"`;
  }

  function initRoot(root) {
    const cfgEl = root.querySelector('[data-sn-home-config]');
    if (!cfgEl) return;
    let config = {};
    try { config = JSON.parse(cfgEl.textContent || '{}'); } catch (e) { return; }

    let mKey = MODELS[config.modelCode] ? config.modelCode : 'wl5a';
    let lang = config.lang === 'en' ? 'en' : 'de';
    let vhVariantIdx = 0;
    let lvParallelQty = 1;
    let activePortIdx = 0;
    let galleryIdx = 0;
    let viewer3d = null;
    let qty = 1;

    const $ = (sel) => root.querySelector(sel);
    const $$ = (sel) => Array.from(root.querySelectorAll(sel));

    function currentVariantInfo() {
      const m = MODELS[mKey];
      if (!m.isHv) {
        const shopVar = (config.variants && config.variants[0]) || null;
        const priceNum = shopVar ? Number(shopVar.price) / 100 : m.defaultPrice;
        return {
          id: shopVar ? shopVar.id : m.sku,
          sku: m.sku,
          title: m.code,
          price: priceNum,
          available: shopVar ? shopVar.available !== false : true,
          orbitModel: mKey
        };
      }
      const fb = m.variantsFallback[vhVariantIdx] || m.variantsFallback[0];
      const shopVar = (config.variants && config.variants[vhVariantIdx]) || null;
      const priceNum = shopVar ? Number(shopVar.price) / 100 : fb.price;
      return {
        id: shopVar ? shopVar.id : fb.key,
        sku: fb.key.toUpperCase(),
        title: fb.key.toUpperCase(),
        price: priceNum,
        available: shopVar ? shopVar.available !== false : true,
        orbitModel: fb.key,
        fb
      };
    }

    function renderAll() {
      const m = MODELS[mKey];
      const vInfo = currentVariantInfo();
      const isDe = lang === 'de';
      root.setAttribute('data-model', mKey);
      root.setAttribute('data-lang', lang);

      const crumbCur = $('#sn-home-crumb-cur');
      if (crumbCur) crumbCur.textContent = `SuntNeew ${vInfo.title}`;

      $('#sn-home-eyebrow').textContent = isDe ? m.eyebrowDe : m.eyebrowEn;
      $('#sn-home-title').textContent = isDe ? m.titleDe : m.titleEn;
      $('#sn-home-spec-line').textContent = isDe ? m.specLineDe : m.specLineEn;

      const priceStr = fmtEur(vInfo.price, lang);
      $('#sn-home-price-display').textContent = priceStr;
      $('#sticky-price-display').textContent = priceStr;
      $('#sticky-title').textContent = `SuntNeew ${vInfo.title}`;
      $('#sn-home-variant-input').value = vInfo.id;

      // KPI Strip
      const kpiStrip = $('#sn-home-spec-strip');
      kpiStrip.innerHTML = m.kpis.map((k) => (
        `<div class="eu-spec-cell" role="listitem"><strong class="eu-spec-cell__val">${isDe ? k.val : k.valEn}</strong><span class="eu-spec-cell__lbl">${isDe ? k.de : k.en}</span></div>`
      )).join('');

      // Highlights
      const hlList = $('#sn-home-highlights');
      hlList.innerHTML = (isDe ? m.bulletsDe : m.bulletsEn).map((b) => `<li>${b}</li>`).join('');

      // Series switcher active state
      $$('[data-series-link]').forEach((el) => {
        if (el.getAttribute('data-series-link') === mKey) {
          el.classList.add('is-active');
        } else {
          el.classList.remove('is-active');
        }
      });

      // VH Variant slot
      const vhSlot = $('#sn-home-vh-variant-slot');
      if (m.isHv) {
        vhSlot.hidden = false;
        const row = $('#sn-home-vh-variant-pills');
        row.innerHTML = m.variantsFallback.map((vf, idx) => (
          `<button type="button" class="sn-home-pill${idx === vhVariantIdx ? ' is-active' : ''}" data-vh-var="${idx}">${isDe ? vf.labelDe : vf.labelEn}</button>`
        )).join('');
        $$('[data-vh-var]').forEach((btn) => {
          btn.addEventListener('click', () => {
            vhVariantIdx = Number(btn.getAttribute('data-vh-var'));
            renderAll();
            if (viewer3d) viewer3d.setModel(currentVariantInfo().orbitModel);
            // Jump gallery to matching VH10A / VH15A photo if viewing photos
            if (mKey === 'vh') setGallerySlide(vhVariantIdx === 0 ? 1 : 2);
          });
        });
      } else {
        vhSlot.hidden = true;
      }

      // Fit check
      $('#sn-home-fit-title').textContent = isDe ? m.fitTitleDe : m.fitTitleEn;
      const fitPills = $('#sn-home-fit-pills');
      fitPills.innerHTML = m.fitOptions.map((opt, idx) => (
        `<button type="button" data-fit-idx="${idx}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${isDe ? opt.de : opt.en}</button>`
      )).join('');
      const fitRes = $('#sn-home-fit-result');
      const setFitIdx = (idx) => {
        const opt = m.fitOptions[idx] || m.fitOptions[0];
        $$('#sn-home-fit-pills button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
        fitRes.className = `eu-fit-result ${opt.ok ? 'is-ok' : 'is-warn'}`;
        fitRes.textContent = isDe ? opt.msgDe : opt.msgEn;
      };
      $$('#sn-home-fit-pills button').forEach((b, idx) => b.addEventListener('click', () => setFitIdx(idx)));
      setFitIdx(0);

      // Gallery
      renderGallery(m, isDe);
      // Bento + Prep + Compare
      renderFeaturesTab(m, isDe);
      // System & Scaling Tab
      renderPlannerTab(m, isDe);
      // Specs Tab
      renderSpecsTab(m, isDe);
      // Box & Freight Tab
      renderFreightTab(m, isDe);
      // Manuals / Support Tab
      renderDocsTab(m, isDe);
      // FAQ Tab
      renderFaqTab(isDe);
      // Static UI language labels
      syncStaticLang(m, isDe);

      if (viewer3d) {
        viewer3d.setModel(vInfo.orbitModel);
        viewer3d.setLang(lang);
      }
    }

    function renderGallery(m, isDe) {
      const track = $('#pair-gallery');
      const thumbs = $('#gallery-thumbs');
      const dots = $('#gallery-dots');
      const gBtn = root.querySelector('[data-gallery-mode="photos"]');
      if (gBtn) gBtn.textContent = isDe ? `Fotos (${m.gallery.length})` : `Photos (${m.gallery.length})`;

      track.innerHTML = m.gallery.map((g, idx) => {
        const url = resolveUrl(config.assets, g.src);
        const badge = isDe ? g.badgeDe : g.badgeEn;
        const alt = isDe ? g.altDe : g.altEn;
        const pins = (g.cadPins || []).map((p) => (
          `<span class="eu-cad-pin" style="${p.style}">${isDe ? p.de : p.en}</span>`
        )).join('');
        const ovHtml = g.ov
          ? `<div class="eu-ov-bl"><strong>${isDe ? g.ov.tDe : g.ov.tEn}</strong><small>${isDe ? g.ov.sDe : g.ov.sEn}</small></div>`
          : '';
        return `
          <article class="feature-card${g.cover ? ' is-cover-tile' : ''}" data-slide="${idx}">
            <button type="button" class="image-button" data-zoom-src="${imgW(url, 1600)}" data-zoom-title="${alt}">
              <span class="eu-media-badge">${badge}</span>
              ${pins}
              <img src="${imgW(url, 800)}"${imgSrcset(url, [480, 800, 1200])} sizes="(max-width: 960px) 100vw, 55vw" alt="${alt}" width="1200" height="1200" ${idx === 0 ? 'loading="eager" fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'} />
              ${ovHtml}
              <span class="zoom-label">${isDe ? 'Vergrößern' : 'Zoom'}</span>
            </button>
          </article>
        `;
      }).join('');

      thumbs.innerHTML = m.gallery.map((g, idx) => {
        const url = resolveUrl(config.assets, g.src);
        return `<button type="button" aria-pressed="${idx === 0 ? 'true' : 'false'}" data-thumb-idx="${idx}" aria-label="${idx + 1}"><img src="${imgW(url, 160)}" alt="" width="56" height="56" loading="lazy" decoding="async"></button>`;
      }).join('');

      dots.innerHTML = m.gallery.map((_, idx) => (
        `<button type="button" class="dot${idx === 0 ? ' active' : ''}" data-dot-idx="${idx}" aria-label="${idx + 1}"></button>`
      )).join('');

      $$('[data-thumb-idx]').forEach((b) => b.addEventListener('click', () => setGallerySlide(Number(b.getAttribute('data-thumb-idx')))));
      $$('[data-dot-idx]').forEach((b) => b.addEventListener('click', () => setGallerySlide(Number(b.getAttribute('data-dot-idx')))));
      $$('[data-zoom-src]').forEach((b) => b.addEventListener('click', () => {
        $('#sn-home-dialog-img').src = b.getAttribute('data-zoom-src');
        $('#sn-home-dialog-title').textContent = b.getAttribute('data-zoom-title') || `SuntNeew ${m.code}`;
        const dlg = $('#sn-home-image-dialog');
        if (dlg && dlg.showModal) dlg.showModal();
      }));
      galleryIdx = 0;
      if (track) track.scrollLeft = 0;
    }

    function setGallerySlide(idx) {
      const m = MODELS[mKey];
      const max = m.gallery.length - 1;
      galleryIdx = Math.max(0, Math.min(max, idx));
      const track = $('#pair-gallery');
      if (track && track.children[galleryIdx]) {
        track.scrollTo({ left: track.clientWidth * galleryIdx, behavior: 'smooth' });
      }
      $$('#gallery-thumbs button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === galleryIdx)));
      $$('#gallery-dots .dot').forEach((d, i) => d.classList.toggle('active', i === galleryIdx));
    }

    function renderFeaturesTab(m, isDe) {
      const b = m.bento;
      const heroUrl = resolveUrl(config.assets, b.heroImg);
      const showcase = $('#sn-home-bento');
      showcase.innerHTML = `
        <article class="eu-bento-hero">
          <div class="eu-bento-hero__media">
            <span class="eu-media-badge">${isDe ? b.heroPillDe : b.heroPillEn}</span>
            <img src="${imgW(heroUrl, 1080)}"${imgSrcset(heroUrl, [640, 1080, 1600])} sizes="(max-width: 960px) 100vw, 1140px" alt="${isDe ? b.heroTitleDe : b.heroTitleEn}" width="1600" height="900" loading="lazy" decoding="async" />
          </div>
          <div class="eu-bento-hero__body">
            <p class="eyebrow">${isDe ? b.heroEyebrowDe : b.heroEyebrowEn}</p>
            <h2>${isDe ? b.heroTitleDe : b.heroTitleEn}</h2>
            <p>${isDe ? b.heroBodyDe : b.heroBodyEn}</p>
            <div class="eu-bento-stats">
              ${b.heroStats.map((s) => `<div><strong>${isDe ? s.val : s.valEn}</strong><span>${isDe ? s.de : s.en}</span></div>`).join('')}
            </div>
          </div>
        </article>
        <div class="eu-bento-grid-2">
          ${b.cards.map((c) => {
            const cUrl = resolveUrl(config.assets, c.img);
            return `
            <article class="eu-bento-card">
              <div class="eu-bento-card__top">
                <span class="eu-bento-card__kicker">${isDe ? c.kickDe : c.kickEn}</span>
                <h3>${isDe ? c.titleDe : c.titleEn}</h3>
                <p>${isDe ? c.bodyDe : c.bodyEn}</p>
              </div>
              <div class="eu-bento-card__media eu-bento-card__media--scene">
                <span class="eu-media-badge">${isDe ? c.pillDe : c.pillEn}</span>
                <img src="${imgW(cUrl, 800)}"${imgSrcset(cUrl, [480, 800, 1200])} sizes="(max-width: 767px) 100vw, 50vw" alt="${isDe ? c.titleDe : c.titleEn}" width="1200" height="750" loading="lazy" decoding="async" />
              </div>
            </article>
          `;
          }).join('')}
        </div>
      `;

      // Highlight active column in compare table
      const colKey = mKey === 'vh' ? (vhVariantIdx === 0 ? 'vh10a' : 'vh15a') : mKey;
      $$('[data-cmp-badge]').forEach((el) => {
        el.hidden = el.getAttribute('data-cmp-badge') !== colKey;
      });
    }

    function renderPlannerTab(m, isDe) {
      const host = $('#sn-home-scaler-mount');
      if (m.scaler.mode === 'parallel') {
        const s = m.scaler;
        const totalKwh = (s.unitKwh * lvParallelQty).toFixed(2).replace('.', isDe ? ',' : '.');
        const totalKw = (s.unitKw * lvParallelQty).toFixed(1).replace('.', isDe ? ',' : '.');
        const totalKg = s.unitKg * lvParallelQty;
        const wallWidthMm = s.unitWidthMm * lvParallelQty + Math.max(0, lvParallelQty - 1) * 120;
        const nights = Math.max(1, Math.round((s.unitKwh * lvParallelQty) / 7.5));

        const blocksHtml = Array.from({ length: lvParallelQty }, (_, i) => (
          `<div class="sn-home-unit-block${mKey === 'wl10b' ? ' sn-home-unit-block--tall' : ''}"><span>#${i + 1}</span><span>${m.code}</span></div>`
        )).join('');

        host.innerHTML = `
          <div class="sn-home-scaler-card">
            <div class="sn-home-scaler-visual">
              <div class="sn-home-scaler-rack">${blocksHtml}</div>
              <div class="sn-home-scaler-caption">
                <span>${lvParallelQty}× ${m.code} (51,2V Parallel)</span>
                <span>${isDe ? 'Wandbreite ca.' : 'Est. wall width'} ${wallWidthMm} mm (inkl. 120 mm Abstand)</span>
              </div>
            </div>
            <div class="sn-home-scaler-controls">
              <div>
                <span class="sn-home-series-label">${isDe ? 'Parallel-Ausbaustufe wählen (1 bis 9 Einheiten)' : 'Select Parallel Expansion (1 to 9 Cabinets)'}</span>
                <div class="sn-home-qty-pills">
                  ${[1, 2, 3, 4, 6, 9].map((n) => `<button type="button" class="sn-home-qty-pill" data-scale-qty="${n}" aria-pressed="${n === lvParallelQty}">${n}×</button>`).join('')}
                </div>
              </div>
              <div class="sn-home-scaler-kpis">
                <div class="sn-home-kpi-box"><strong>${totalKwh} kWh</strong><span>${isDe ? 'Gesamt-Nennenergie' : 'Total Rated Energy'}</span></div>
                <div class="sn-home-kpi-box"><strong>${totalKw} kW</strong><span>${isDe ? 'Max. Dauerleistung' : 'Continuous Output'}</span></div>
                <div class="sn-home-kpi-box"><strong>${totalKg} kg</strong><span>${isDe ? 'Systemgewicht netto' : 'Total Net Weight'}</span></div>
                <div class="sn-home-kpi-box"><strong>~${nights} ${isDe ? 'Nächte' : 'Nights'}</strong><span>${isDe ? 'Haushaltsreserve (bei 7,5 kWh/Nacht)' : 'Home reserve (@ 7.5 kWh/night)'}</span></div>
              </div>
            </div>
          </div>
        `;
        $$('[data-scale-qty]').forEach((b) => {
          b.addEventListener('click', () => {
            lvParallelQty = Number(b.getAttribute('data-scale-qty'));
            renderPlannerTab(m, isDe);
          });
        });
      } else {
        const fb = m.variantsFallback[vhVariantIdx] || m.variantsFallback[0];
        const modBars = Array.from({ length: fb.modules }, (_, i) => (
          `<div class="sn-home-hv-mod"><span>MOD ${i + 1} · 5,12 kWh</span><span class="sn-home-hv-led"></span></div>`
        )).join('');
        host.innerHTML = `
          <div class="sn-home-scaler-card">
            <div class="sn-home-scaler-visual">
              <div class="sn-home-scaler-rack">
                <div class="sn-home-hv-stack">
                  <div class="sn-home-hv-mod sn-home-hv-mod--top"><span>SMART BMS</span><span>${isDe ? fb.voltage : fb.voltageEn}</span></div>
                  ${modBars}
                </div>
              </div>
              <div class="sn-home-scaler-caption">
                <span>${fb.key.toUpperCase()} · ${fb.dims}</span>
                <span>${isDe ? 'Spannungsfenster' : 'Voltage Window'}: ${fb.range}</span>
              </div>
            </div>
            <div class="sn-home-scaler-controls">
              <div>
                <span class="sn-home-series-label">${isDe ? 'VH-Ausbaustufe umschalten' : 'Switch VH Stack Size'}</span>
                <div class="sn-home-qty-pills">
                  ${m.variantsFallback.map((vf, idx) => `<button type="button" class="sn-home-qty-pill" data-scale-vh="${idx}" aria-pressed="${idx === vhVariantIdx}">${vf.key.toUpperCase()} (${vf.modules} Mod.)</button>`).join('')}
                </div>
              </div>
              <div class="sn-home-scaler-kpis">
                <div class="sn-home-kpi-box"><strong>${fb.kwh.toFixed(2).replace('.', isDe ? ',' : '.')} kWh</strong><span>${isDe ? 'Nutzkapazität (90% DoD)' : 'Usable Capacity (90% DoD)'}</span></div>
                <div class="sn-home-kpi-box"><strong>${isDe ? fb.voltage : fb.voltageEn}</strong><span>${isDe ? 'Bereich' : 'Range'}: ${fb.range}</span></div>
                <div class="sn-home-kpi-box"><strong>${fb.dims}</strong><span>${isDe ? 'Stellmaß (H×B×T)' : 'Dimensions (H×W×D)'}</span></div>
                <div class="sn-home-kpi-box"><strong>${fb.weight}</strong><span>${isDe ? 'IP65 Turmgewicht' : 'IP65 Tower Weight'}</span></div>
              </div>
            </div>
          </div>
        `;
        $$('[data-scale-vh]').forEach((b) => {
          b.addEventListener('click', () => {
            vhVariantIdx = Number(b.getAttribute('data-scale-vh'));
            renderAll();
          });
        });
      }

      // Port Blueprint Hotspots
      const portUrl = resolveUrl(config.assets, m.portsImg);
      const portsMount = $('#sn-home-ports-mount');
      portsMount.innerHTML = `
        <div class="sn-home-ports-grid">
          <div class="sn-home-ports-stage">
            <img src="${imgW(portUrl, 800)}"${imgSrcset(portUrl, [480, 800, 1200])} sizes="(max-width: 960px) 100vw, 55vw" alt="${m.code} ports blueprint" width="1200" height="1200" loading="lazy" decoding="async" />
            ${m.hotspots.map((h, i) => `
              <button type="button" class="sn-home-hotspot${i === activePortIdx ? ' is-active' : ''}" style="left:${h.x}%;top:${h.y}%;" data-port-idx="${i}" aria-label="${isDe ? h.titleDe : h.titleEn}">${h.id}</button>
            `).join('')}
          </div>
          <div class="sn-home-ports-list">
            ${m.hotspots.map((h, i) => `
              <button type="button" class="sn-home-port-item${i === activePortIdx ? ' is-active' : ''}" data-port-idx="${i}">
                <span class="sn-home-port-num">${h.id}</span>
                <div>
                  <strong>${isDe ? h.titleDe : h.titleEn}</strong>
                  <p>${isDe ? h.bodyDe : h.bodyEn}</p>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      `;
      $$('[data-port-idx]').forEach((el) => {
        el.addEventListener('click', () => {
          activePortIdx = Number(el.getAttribute('data-port-idx'));
          $$('[data-port-idx]').forEach((item) => {
            item.classList.toggle('is-active', Number(item.getAttribute('data-port-idx')) === activePortIdx);
          });
        });
      });

      // Tested Inverter Compatibility Cards
      const invMount = $('#sn-home-inverters-mount');
      invMount.innerHTML = `
        <div class="sn-home-inv-grid">
          ${INVERTERS.map((inv) => `
            <article class="sn-home-inv-card">
              <div>
                <span class="sn-home-inv-badge">${isDe ? 'Praxis-/Labortest' : 'Lab/Field Tested'} · ${inv.proto}</span>
                <h3 style="margin-top:10px;">${inv.brand}</h3>
                <p style="margin-top:6px;">${m.isHv ? (isDe ? inv.hvNoteDe : inv.hvNoteEn) : (isDe ? inv.lvNoteDe : inv.lvNoteEn)}</p>
              </div>
              <button type="button" class="sn-home-inv-check" data-open-inquiry="${inv.brand}">${isDe ? `${inv.brand}-Modell prüfen →` : `Verify ${inv.brand} model →`}</button>
            </article>
          `).join('')}
        </div>
        <div class="sn-home-inv-disclaimer">
          <strong>${isDe ? 'Transparenter Technik-Hinweis (keine schriftlichen Dritt-Freigaben):' : 'Transparent Engineering Note (No Formal Third-Party Letters):'}</strong>
          ${isDe
            ? 'Die genannten Wechselrichtermarken wurden über CAN/RS485 erfolgreich im SuntNeew Testbetrieb gekoppelt; formelle schriftliche Hersteller-Freigabebriefe liegen derzeit nicht vor. Über den Wechselrichter-Check bestätigen wir vor Versand kostenlos Ihr exaktes Modell und den Firmware-Stand.'
            : 'The inverter brands listed above have been protocol-tested over CAN/RS485 with SuntNeew batteries; formal third-party written certification letters are not currently on file. Use our Inverter Check before dispatch so we can confirm your exact model and firmware.'}
        </div>
      `;
      $$('[data-open-inquiry]').forEach((b) => {
        b.addEventListener('click', () => openInquiryDialog(b.getAttribute('data-open-inquiry')));
      });
    }

    function renderSpecsTab(m, isDe) {
      const dl = $('#sn-home-spec-table');
      dl.innerHTML = m.specs.map((grp) => (
        `<div class="sn-spec-group-head">${isDe ? grp.gDe : grp.gEn}</div>` +
        grp.rows.map(([k, v]) => `<div class="spec-row"><dt>${k}</dt><dd>${v}</dd></div>`).join('')
      )).join('');
    }

    function renderFreightTab(m, isDe) {
      const incList = $('#sn-home-box-included');
      const elecList = $('#sn-home-box-electrician');
      incList.innerHTML = (isDe ? m.boxIncludedDe : m.boxIncludedEn).map((x) => `<li>${x}</li>`).join('');
      elecList.innerHTML = (isDe ? m.boxElectricianDe : m.boxElectricianEn).map((x) => `<li>${x}</li>`).join('');
    }

    function renderDocsTab(m, isDe) {
      const locPrefix = isDe || window.location.pathname.startsWith('/de/') || window.location.pathname === '/de' ? '/de' : '';
      const link = $('#sn-home-support-link');
      if (link) {
        link.href = m.supportSlug.startsWith('/de/') ? m.supportSlug : (locPrefix + m.supportSlug);
        link.textContent = isDe ? `Offizielle ${m.code} Support-Seite öffnen ↗` : `Open official ${m.code} support page ↗`;
      }
      const reqBtn = $('#sn-home-docs-inquiry-btn');
      if (reqBtn) {
        reqBtn.onclick = () => openInquiryDialog('');
      }
    }

    function renderFaqTab(isDe) {
      const list = $('#sn-home-faq-list');
      list.innerHTML = (isDe ? FAQS.de : FAQS.en).map(([q, a]) => (
        `<details><summary>${q}</summary><p>${a}</p></details>`
      )).join('');
    }

    function syncStaticLang(m, isDe) {
      const vInfo = currentVariantInfo();
      $('#sn-home-price-meta').textContent = isDe
        ? 'inkl. 19 % MwSt. · zzgl. UN3480 Speditionsversand ab Lager Pfungstadt (DE)'
        : 'incl. 19% VAT · excl. UN3480 pallet freight from Pfungstadt, Germany';
      $('#sn-home-stock-text').textContent = isDe
        ? 'Lager Pfungstadt (DE) · Planbare UN3480-Palette mit Hebebühne & Termin-Avis'
        : 'Pfungstadt Warehouse (DE) · Scheduled UN3480 tail-lift pallet dispatch';
      $('#sn-home-freight-note').innerHTML = isDe
        ? `<strong>Dual-Channel Kaufweg:</strong> Direkt online bestellen oder vorab kostenlos Ihren Wechselrichter (CAN/RS485) &amp; Paletten-Tarif ab Pfungstadt bestätigen lassen.`
        : `<strong>Dual-Channel Checkout:</strong> Order online directly, or run a free pre-order CAN/RS485 inverter &amp; pallet freight check from Pfungstadt, DE.`;
      $('#purchase-label').textContent = vInfo.available ? (isDe ? 'In den Warenkorb' : 'Add to Bag') : (isDe ? 'Ausverkauft' : 'Out of Stock');
      $('#sticky-purchase-label').textContent = vInfo.available ? (isDe ? 'In den Warenkorb' : 'Add to Bag') : (isDe ? 'Ausverkauft' : 'Out of Stock');
      $('#sn-home-inquiry-btn').textContent = isDe
        ? 'Wechselrichter-Check & Speditionsanfrage →'
        : 'Inverter Check & Pallet Inquiry →';
      const locPrefix = isDe || window.location.pathname.startsWith('/de/') || window.location.pathname === '/de' ? '/de' : '';
      $('#sn-home-contact-fallback').href = `${locPrefix}/pages/contact-us?sku=${encodeURIComponent(m.handle)}`;
    }

    function openInquiryDialog(preBrand) {
      const dlg = $('#sn-home-inquiry-dialog');
      if (!dlg) return;
      const vInfo = currentVariantInfo();
      $('#sn-inq-model').value = `SuntNeew ${vInfo.title} (${vInfo.sku})`;
      if (preBrand) $('#sn-inq-inverter').value = preBrand;
      $('#sn-inq-status').hidden = true;
      if (dlg.showModal) dlg.showModal();
    }

    let orbitScriptPromise = null;
    let home3dToken = 0;

    function loadHomeOrbit3D(url) {
      if (window.SuntNeewHome3D) return Promise.resolve();
      if (!url) return Promise.reject(new Error('Missing Home 3D orbit script URL'));
      if (!orbitScriptPromise) {
        orbitScriptPromise = import(url).catch((err) => {
          orbitScriptPromise = null;
          throw err;
        });
      }
      return orbitScriptPromise;
    }

    const warmHome3D = () => {
      if (config.orbit3dUrl) loadHomeOrbit3D(config.orbit3dUrl).catch(() => {});
    };
    $$('[data-gallery-mode="3d"]').forEach((el) => {
      el.addEventListener('pointerenter', warmHome3D, { once: true });
      el.addEventListener('focus', warmHome3D, { once: true });
    });

    // Bind global UI events once
    $$('[data-gallery-mode]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const mode = btn.getAttribute('data-gallery-mode');
        $$('[data-gallery-mode]').forEach((b) => {
          const act = b.getAttribute('data-gallery-mode') === mode;
          b.classList.toggle('active', act);
          b.setAttribute('aria-selected', String(act));
        });
        const photosEl = root.querySelector('.gallery-pair');
        const panel3d = $('#eu-hero-3d-panel');
        const host3d = $('#eu-hero-360-host');
        if (mode === '3d') {
          photosEl.hidden = true;
          panel3d.hidden = false;
          if (viewer3d) {
            viewer3d.resume?.();
          } else if (host3d) {
            const token = ++home3dToken;
            host3d.innerHTML = `<div style="display:grid;place-items:center;height:100%;min-height:320px;color:#52525b;font-size:13px;font-weight:500">${lang === 'de' ? 'Interaktive 3D-Ansicht wird geladen\u2026' : 'Loading interactive 3D view\u2026'}</div>`;
            try {
              await loadHomeOrbit3D(config.orbit3dUrl);
              if (token !== home3dToken || panel3d.hidden || viewer3d) return;
              if (!window.SuntNeewHome3D) throw new Error('Home 3D viewer missing');
              host3d.innerHTML = '';
              viewer3d = window.SuntNeewHome3D.mount(host3d, {
                model: currentVariantInfo().orbitModel,
                lang,
                logoDarkUrl: config.logoDarkUrl,
                logoLightUrl: config.logoLightUrl
              });
            } catch (err) {
              console.error('Home 3D load error:', err);
              if (token === home3dToken) {
                host3d.innerHTML = `<div style="display:grid;place-items:center;height:100%;min-height:320px;color:#71717a;font-size:13px">${lang === 'de' ? '3D-Ansicht konnte nicht geladen werden.' : '3D view unavailable.'}</div>`;
              }
            }
          }
        } else {
          panel3d.hidden = true;
          photosEl.hidden = false;
          viewer3d?.pause?.();
        }
      });
    });

    $('#gallery-prev').addEventListener('click', () => setGallerySlide(galleryIdx - 1));
    $('#gallery-next').addEventListener('click', () => setGallerySlide(galleryIdx + 1));

    // Tabs
    function activateTab(tabKey) {
      $$('[data-pdp-tab]').forEach((t) => {
        const act = t.getAttribute('data-pdp-tab') === tabKey;
        t.classList.toggle('active', act);
        t.setAttribute('aria-selected', String(act));
      });
      $$('[data-tab-panel]').forEach((p) => {
        p.hidden = p.getAttribute('data-tab-panel') !== tabKey;
      });
    }
    $$('[data-pdp-tab]').forEach((t) => {
      t.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab(t.getAttribute('data-pdp-tab'));
      });
    });
    $$('[data-jump-tab]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.preventDefault();
        const tk = b.getAttribute('data-jump-tab');
        activateTab(tk);
        const nav = root.querySelector('.product-nav');
        if (nav) nav.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    function syncTabFromHash() {
      const h = (window.location.hash || '').toLowerCase();
      const map = {
        '#features': 'features',
        '#planner': 'planner',
        '#specs': 'specs',
        '#freight': 'freight',
        '#docs': 'docs',
        '#faq': 'faq',
      };
      const tk = map[h];
      if (!tk) return;
      activateTab(tk);
      const nav = root.querySelector('.product-nav');
      if (nav) nav.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(syncTabFromHash, 120);
    window.addEventListener('hashchange', syncTabFromHash);

    // Qty controls
    const qtyInput = $('#qty-input');
    const syncQty = (next) => {
      qty = Math.max(1, Math.min(9, next));
      qtyInput.value = String(qty);
    };
    $('#qty-minus').addEventListener('click', () => syncQty(qty - 1));
    $('#qty-plus').addEventListener('click', () => syncQty(qty + 1));

    // Add to Cart (live Shopify or Demo toast)
    function handleAddToCart(e) {
      if (e) e.preventDefault();
      const vInfo = currentVariantInfo();
      const isDe = lang === 'de';
      const fbEl = $('#cart-feedback');
      const fbText = $('#cart-feedback-text');
      const showFb = (txt) => {
        fbText.textContent = txt;
        fbEl.hidden = false;
      };

      if (config.demoMode) {
        showFb(isDe
          ? `Demo-Warenkorb: ${qty}× SuntNeew ${vInfo.title} (${fmtEur(vInfo.price * qty, lang)} inkl. 19 % MwSt.) vorgemerkt.`
          : `Demo Bag: ${qty}× SuntNeew ${vInfo.title} (${fmtEur(vInfo.price * qty, lang)} incl. 19% VAT) added.`);
        return;
      }

      fetch(`${config.cartAddUrl || '/cart/add'}.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [{ id: Number(vInfo.id), quantity: qty }] })
      })
        .then((r) => {
          if (!r.ok) throw new Error('Cart request failed');
          return r.json();
        })
        .then(() => {
          showFb(isDe
            ? `${qty}× SuntNeew ${vInfo.title} zum Warenkorb hinzugefügt.`
            : `Added ${qty}× SuntNeew ${vInfo.title} to bag.`);
          document.dispatchEvent(new CustomEvent('cart:refresh'));
        })
        .catch(() => {
          showFb(isDe
            ? 'Bitte prüfen Sie die Variantenverfügbarkeit oder nutzen Sie die Speditionsanfrage.'
            : 'Please verify variant availability or use the Pallet Inquiry button.');
        });
    }
    $('#buy-form').addEventListener('submit', handleAddToCart);
    $('#sticky-purchase-button').addEventListener('click', handleAddToCart);
    $('#cart-feedback-close').addEventListener('click', () => { $('#cart-feedback').hidden = true; });

    // Inquiry modal
    $('#sn-home-inquiry-btn').addEventListener('click', () => openInquiryDialog(''));
    $('#sn-home-inq-close').addEventListener('click', () => $('#sn-home-inquiry-dialog').close());
    $('#sn-home-inq-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const isDe = lang === 'de';
      const inv = ($('#sn-inq-inverter').value || 'CAN/RS485').trim();
      const plz = ($('#sn-inq-plz').value || 'DE').trim();
      const st = $('#sn-inq-status');
      st.hidden = false;
      st.textContent = isDe
        ? `✓ Anfrage erfasst (${$('#sn-inq-model').value} · WR: ${inv} · PLZ: ${plz}). Im Live-Shop wird diese Konfiguration direkt an das Pfungstadt-Technikteam übermittelt.`
        : `✓ Inquiry staged (${$('#sn-inq-model').value} · Inverter: ${inv} · ZIP: ${plz}). On the live EU store this routes directly to Pfungstadt technical dispatch.`;
    });

    // Dialog close
    $('#sn-home-dialog-close').addEventListener('click', () => $('#sn-home-image-dialog').close());

    // Sticky buy visibility observer
    const buyForm = $('#buy-form');
    const stickyBar = $('#sticky-buy');
    if (buyForm && stickyBar && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        stickyBar.hidden = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      io.observe(buyForm);
    }

    // Demo helper API to switch model / language live without page reload
    root.__snHomeApi = {
      setModel(nextKey) {
        if (MODELS[nextKey]) {
          mKey = nextKey;
          vhVariantIdx = 0;
          lvParallelQty = 1;
          activePortIdx = 0;
          const fbEl = $('#cart-feedback');
          if (fbEl) fbEl.hidden = true;
          renderAll();
        }
      },
      setLang(nextLang) {
        lang = nextLang === 'en' ? 'en' : 'de';
        renderAll();
      },
      setTab(tabKey) {
        activateTab(tabKey);
      },
      setGalleryMode(mode) {
        const btn = root.querySelector(`[data-gallery-mode="${mode}"]`);
        if (btn) btn.click();
      }
    };

    renderAll();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-sn-home-eu-pdp]').forEach(initRoot);
  });
})();
