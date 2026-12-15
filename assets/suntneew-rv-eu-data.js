/**
 * SuntNeew EU RV Series Unified Live PDP Runtime (G31 | G24 | 230Ah | 314Ah)
 * Mounts Canyon Minimalist PDP, single-line volume discount strip, live Hero WebGL 3D & 5-Layer 3D Teardown.
 */
(() => {
  'use strict';

  const MODELS = {
  "g31": {
    "key": "g31",
    "modelCode": "G31",
    "hubTag": "G31 IP65",
    "handle": "suntneew-12-8v-100ah-lifepo4-rv-battery-group-31",
    "sku": "SN-EU-BAT-G31-100AH",
    "ip65Certified": true,
    "eyebrowDe": "SUNTNEEW EU / G31 · IP65 ZERTIFIZIERT",
    "eyebrowEn": "SUNTNEEW EU / G31 · CERTIFIED IP65",
    "titleDe": "SuntNeew 12V 100Ah LiFePO4 Versorgungsbatterie IP65 (G31)",
    "titleEn": "SuntNeew 12V 100Ah LiFePO4 Deep Cycle Lithium Battery – IP65 (Group 31)",
    "specLineDe": "12,8 V · 1.280 Wh · 100 A JBD Smart BMS · IP65 Schutzart · 15.000+ Zyklen · 9,6 kg",
    "specLineEn": "12.8V · 1,280Wh · 100A JBD Smart BMS · IP65 Enclosure · 15,000+ Cycles · 9.6 kg",
    "priceEur": 329.99,
    "compareEur": 399.99,
    "discountTiers": [
      {
        "min": 2,
        "pct": 8
      },
      {
        "min": 4,
        "pct": 11
      },
      {
        "min": 5,
        "pct": 13
      },
      {
        "min": 10,
        "pct": 15
      },
      {
        "min": 20,
        "pct": 18
      }
    ],
    "packs": [
      {
        "id": "1pk",
        "qty": 1,
        "sku": "SN-EU-BAT-G31-100AH",
        "labelDe": "1× G31 Einzelblock",
        "labelEn": "1× Single Unit",
        "price": 329.99,
        "compare": 399.99,
        "saveDe": "",
        "saveEn": "",
        "metaDe": "12,8 V · 1,28 kWh · 1,28 kW Dauerlast",
        "metaEn": "12.8V · 1.28 kWh · 1.28 kW continuous",
        "img": "sn-rv-g31-gallery-01-main.webp"
      },
      {
        "id": "2pk",
        "qty": 2,
        "sku": "SN-EU-BAT-G31-100AH-2PK",
        "labelDe": "2× G31 Set",
        "labelEn": "2× Twin Pack",
        "price": 639.99,
        "compare": 799.98,
        "saveDe": "−€19,99",
        "saveEn": "Save €19.99",
        "metaDe": "12V 200Ah oder 24V 100Ah · 2,56 kWh",
        "metaEn": "12V 200Ah or 24V 100Ah · 2.56 kWh",
        "img": "sn-rv-g31-gallery-01-2pk.webp"
      },
      {
        "id": "4pk",
        "qty": 4,
        "sku": "SN-EU-BAT-G31-100AH-4PK",
        "labelDe": "4× G31 Paket",
        "labelEn": "4× Bank Pack",
        "price": 1249.99,
        "compare": 1599.96,
        "saveDe": "−€69,97",
        "saveEn": "Save €69.97",
        "metaDe": "Bis 51,2V 48V-Anlage · 5,12 kWh",
        "metaEn": "12V / 24V / 48V ready · 5.12 kWh",
        "img": "sn-rv-g31-gallery-01-4pk.webp"
      }
    ],
    "variantLabelDe": "Paketgröße wählen (ab Lager Pfungstadt)",
    "variantLabelEn": "Select Pack Configuration (Pfungstadt, DE)",
    "limits": {
      "contA": 100,
      "contW": 1280,
      "wh": 1280,
      "dimsMm": "339 × 185 × 218 mm",
      "weightKg": 9.6,
      "ip65": true
    },
    "studio3d": {
      "sku": "g31",
      "dims": {
        "h": "218 mm",
        "w": "339 mm",
        "d": "185 mm",
        "weightDe": "9,6 kg",
        "weightEn": "9.6 kg"
      }
    },
    "manualDe": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-g31-manual-en-fr-de.pdf?v=1796096247",
    "manualEn": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-g31-manual-en.pdf?v=1796096256",
    "extraDocs": [
      {
        "labelDe": "IP65 Schutzart-Zertifikat (PDF) ↗",
        "labelEn": "IP65 Ingress Certificate (PDF) ↗",
        "url": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-g31-ip65-certificate-public.pdf?v=1796096238"
      },
      {
        "labelDe": "CE-EMC Konformität (G24 / G31) ↗",
        "labelEn": "CE-EMC Certificate (G24 / G31) ↗",
        "url": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-g24-g31-emc-certificate-public.pdf?v=1796096185"
      }
    ],
    "chipsDe": [
      "12,8 V · 100 Ah · 1.280 Wh Nutzenergie",
      "Zertifiziertes IP65-Gehäuse (staub- & strahlwassergeschützt)",
      "100 A JBD Smart BMS · 0 °C Tieftemperatur-Ladeschutz",
      "Bluetooth 5.0 Echtzeit-Telemetrie (SOC / Spannung / Zellstatus)",
      "Bis zu 15.000+ Zyklen (@ 60 % DoD) · 6.000 Zyklen (@ 80 % DoD)",
      "Skalierbar bis 4P4S (max. 51,2 V · 20,48 kWh)"
    ],
    "chipsEn": [
      "12.8V · 100Ah · 1,280Wh usable LiFePO4 reserve",
      "Certified IP65 enclosure for wet RV compartments & boats",
      "100A JBD Smart BMS · 0 °C low-temp charge cutoff",
      "Bluetooth 5.0 telemetry app (SOC, current, cell balance)",
      "15,000+ cycles @ 60% DoD · 6,000 cycles @ 80% DoD",
      "Modular 4P4S expansion up to 51.2V (20.48 kWh)"
    ],
    "kpis": [
      {
        "val": "1.280 Wh",
        "de": "12,8 V · 100 Ah",
        "en": "12.8V · 100Ah"
      },
      {
        "val": "100 A",
        "de": "1.280 W JBD BMS",
        "en": "1,280W JBD BMS"
      },
      {
        "val": "IP65",
        "de": "Nur bei G31",
        "en": "G31 Exclusive"
      },
      {
        "val": "9,6 kg",
        "de": "339×185×218 mm",
        "en": "339×185×218 mm"
      }
    ],
    "fitCopy": {
      "camper": {
        "ok": true,
        "de": "✓ Ideal für Wohnmobile & Kastenwagen — 1.280 Wh decken Kompressorkühlschrank, Licht, Heizung & Router souverän ab.",
        "en": "✓ Ideal for campers & vans — 1,280Wh powers compressor fridges, heating blowers, lighting & routers cleanly."
      },
      "solar": {
        "ok": true,
        "de": "✓ Optimal für 12V-Solarsysteme — 14,4 V CC/CV-Ladekurve, MPPT-kompatibel und mit 4P4S auf bis zu 20,48 kWh erweiterbar.",
        "en": "✓ Solar-ready — accepts 14.4V CC/CV MPPT charging and expands up to 4P4S (20.48 kWh)."
      },
      "marine": {
        "ok": true,
        "de": "✓ Beste Wahl für Boot & Außenstaufächer — die einzige 12,8V-Batterie der Serie mit zertifiziertem IP65-Schutz gegen Spritzwasser.",
        "en": "✓ Best choice for boats & exposed bays — the only IP65-certified battery in our 12.8V lineup."
      },
      "inverter": {
        "ok": false,
        "de": "ⓘ Hinweis — 1× G31 liefert max. 1.280 W (100 A). Für 2.000W+ Induktion/Kaffeemaschine wählen Sie das 2× Set oder das 230Ah-Modell (200 A).",
        "en": "ⓘ Note — 1× G31 is capped at 1,280W (100A). For 2,000W+ inverters choose the 2× Pack or 230Ah (200A BMS)."
      },
      "bank": {
        "ok": true,
        "de": "✓ 4P4S-fähig — mit identischen G31-Blöcken flexibel als 12V (bis 400Ah), 24V (bis 200Ah) oder 48V (bis 400Ah) verschaltbar.",
        "en": "✓ 4P4S ready — wire identically balanced G31 units up to 12V 400Ah, 24V, or 51.2V (20.48 kWh)."
      }
    },
    "gallery": [
      {
        "src": "sn-rv-g31-gallery-01-main.webp",
        "thumb": "sn-rv-g31-gallery-01-main.webp",
        "badgeDe": "12,8 V · 100 AH · IP65 (G31)",
        "badgeEn": "12.8V · 100AH · CERTIFIED IP65",
        "altDe": "SuntNeew Group 31 12V 100Ah LiFePO4 Batterie Studioansicht",
        "altEn": "SuntNeew Group 31 12V 100Ah LiFePO4 battery studio view",
        "overlays": [
          {
            "type": "badge",
            "de": "12,8 V · 100 AH · IP65 ZERTIFIZIERT",
            "en": "12.8V · 100AH · CERTIFIED IP65"
          }
        ]
      },
      {
        "src": "sn-rv-g31-gallery-sp-ip65.webp",
        "thumb": "sn-rv-g31-gallery-sp-ip65.webp",
        "badgeDe": "IP65 WASSER- & STAUBSCHUTZ",
        "badgeEn": "IP65 WEATHER & WATERPROOF",
        "altDe": "SuntNeew G31 IP65 im Wohnmobil-Staufach und Spritzwasser-Einsatz auf dem Boot",
        "altEn": "SuntNeew G31 IP65 inside RV compartment and splash-exposed marine boat deck",
        "overlays": [
          {
            "type": "badge",
            "de": "IP65 ZERTIFIZIERT · REGEN & SPRITZWASSER",
            "en": "CERTIFIED IP65 · ALL-WEATHER SEAL"
          },
          {
            "type": "bl",
            "titleDe": "GEBAUT FÜR FEUCHTE STAUFÄCHER & BOOTE",
            "subDe": "Das einzige 12,8V-Modell unserer Serie mit offizieller IP65-Schutzart gegen Staub und Strahlwasser.",
            "titleEn": "THE ONLY IP65-CERTIFIED MODEL IN OUR 12V LINEUP",
            "subEn": "Lab-tested ingress protection against road spray, rain and damp marine compartments."
          }
        ]
      },
      {
        "src": "sn-rv-g31-gallery-sp-cutaway.webp",
        "thumb": "sn-rv-g31-gallery-sp-cutaway.webp",
        "badgeDe": "100 A JBD BMS · A-GRADE ZELLEN",
        "badgeEn": "100A JBD BMS · GRADE-A CELLS",
        "altDe": "SuntNeew G31 Schnittmodell mit prismatischen Zellen und JBD Smart BMS",
        "altEn": "Architectural cutaway of SuntNeew G31 showing Grade-A cells and Smart BMS",
        "overlays": [
          {
            "type": "badge",
            "de": "15.000+ ZYKLEN · 20+ BMS-SCHUTZFUNKTIONEN",
            "en": "15,000+ CYCLES · 20+ BMS PROTECTIONS"
          },
          {
            "type": "bl",
            "titleDe": "PRISMATISCHE A-ZELLEN + 0 °C LADESCHUTZ",
            "subDe": "15.000+ Zyklen (@ 60% DoD), Stahlkompressionsrahmen und automatischer Kälteschutz.",
            "titleEn": "GRADE-A PRISMATIC ARCHITECTURE",
            "subEn": "15,000+ deep cycles (@ 60% DoD) protected by 100A JBD Smart BMS & 0 °C cutoff."
          }
        ]
      },
      {
        "src": "sn-rv-g31-gallery-sp-weight.webp",
        "thumb": "sn-rv-g31-gallery-sp-weight.webp",
        "badgeDe": "WOHNMOBIL · BOOT · SOLAR · CAMPING",
        "badgeEn": "RV · MARINE · SOLAR · CAMPING",
        "altDe": "Vier Einsatzszenarien der SuntNeew G31: Wohnmobil, Trolling-Boot, Solarspeicher und Outdoor-Camping",
        "altEn": "Four real-world SuntNeew G31 applications: motorhome bay, trolling boat, solar wall and camping",
        "overlays": [
          {
            "type": "badge",
            "de": "9,6 KG LEICHTBAU · 4 EINSATZBEREICHE",
            "en": "9.6 KG LIGHTWEIGHT · 4 REAL SCENARIOS"
          },
          {
            "type": "bl",
            "titleDe": "EINE BATTERIE FÜR ALLE 12V-WELTEN",
            "subDe": "Ob Kastenwagen, Angelboot, Garten-Solar oder autarkes Campen — nur 9,6 kg bei voller 1.280 Wh Leistung.",
            "titleEn": "ONE 100AH BLOCK FOR EVERY 12V SETUP",
            "subEn": "Engineered for campervans, trolling motors, off-grid solar sheds and lakeside overland power."
          }
        ]
      },
      {
        "src": "sn-rv-g31-gallery-sp-charging.webp",
        "thumb": "sn-rv-g31-gallery-sp-charging.webp",
        "badgeDe": "SOLAR · LADEBOOSTER · LANDSTROM",
        "badgeEn": "SOLAR · ALTERNATOR · AC CHARGE",
        "altDe": "SuntNeew G31 am Solar-MPPT-Regler im Haus und als mobile Notstromversorgung im Outdoor-Einsatz",
        "altEn": "SuntNeew G31 connected to home solar MPPT charger and outdoor field backup setup",
        "overlays": [
          {
            "type": "badge",
            "de": "3 LADEWEGE + BIS 4P4S (20,48 KWH)",
            "en": "3-WAY CHARGING + 4P4S UP TO 20.48 KWH"
          },
          {
            "type": "bl",
            "titleDe": "FLEXIBEL LADEN & MODULAR ERWEITERN",
            "subDe": "Akzeptiert Solar-MPPT, DC-DC Booster und 14,4V AC-Lader — skalierbar bis 51,2V 48V-Systeme.",
            "titleEn": "CHARGE ANYWHERE & EXPAND TO 4P4S",
            "subEn": "Compatible with MPPT solar, DC-DC alternator & AC chargers; scale up to 4S4P."
          }
        ]
      },
      {
        "src": "sn-rv-g31-gallery-06-dimensions.webp",
        "thumb": "sn-rv-g31-gallery-06-dimensions.webp",
        "badgeDe": "CAD-MASSE · 339 × 185 × 218 MM",
        "badgeEn": "CAD DIMENSIONS · 339 × 185 × 218 MM",
        "altDe": "Frontansicht der SuntNeew G31 mit exakten Einbaumaßen 339 × 185 × 218 mm",
        "altEn": "Orthographic front view of SuntNeew G31 measuring 339 × 185 × 218 mm",
        "overlays": [
          {
            "type": "badge",
            "de": "GEHÄUSE GROUP 31 · 339 × 185 × 218 MM",
            "en": "GROUP 31 ENCLOSURE · 339 × 185 × 218 MM"
          }
        ],
        "cadPins": [
          {
            "cls": "eu-cad-pin",
            "style": "top:16%;left:50%;transform:translateX(-50%)",
            "de": "B: 339 mm · T: 185 mm",
            "en": "L: 339 mm · W: 185 mm"
          },
          {
            "cls": "eu-cad-pin",
            "style": "top:50%;right:4%",
            "de": "H: 218 mm",
            "en": "H: 218 mm"
          },
          {
            "cls": "eu-cad-pin",
            "style": "bottom:10%;left:8%",
            "de": "9,6 kg · M8 (12–14 N·m)",
            "en": "9.6 kg · M8 (12–14 N·m)"
          },
          {
            "cls": "eu-cad-pin",
            "style": "bottom:10%;right:8%",
            "de": "IP65 · 0 °C Cut-off",
            "en": "IP65 · 0 °C Cutoff"
          }
        ]
      },
      {
        "src": "sn-rv-g31-gallery-07-inbox.webp",
        "thumb": "sn-rv-g31-gallery-07-inbox.webp",
        "badgeDe": "LIEFERUMFANG KOMPLETTSET",
        "badgeEn": "COMPLETE IN-BOX SET",
        "altDe": "SuntNeew G31 Lieferumfang mit M8-Schrauben, Isolierkappen und Anleitung",
        "altEn": "SuntNeew G31 box contents with M8 bolts, terminal caps and manual",
        "overlays": [
          {
            "type": "badge",
            "de": "MONTAGEFERTIG AB LAGER PFUNGSTADT (DE)",
            "en": "READY TO INSTALL FROM PFUNGSTADT (DE)"
          },
          {
            "type": "bl",
            "titleDe": "ALLES FÜR DEN DIREKTEN EINBAU",
            "subDe": "G31 Batterie, 2× M8 Polschrauben mit integrierter Unterlegscheibe, Polschutzkappen und Handbuch DE/EN/FR.",
            "titleEn": "EVERYTHING INCLUDED OUT OF THE BOX",
            "subEn": "G31 unit, 2× M8 terminal screws with integrated washer, positive/negative terminal covers, and trilingual EU manual."
          }
        ]
      }
    ],
    "bento": {
      "heroImg": "sn-rv-g31-bento-hero-16x9.webp",
      "heroPillDe": "IP65 GEHÄUSE · 9,6 KG · 15.000+ ZYKLEN",
      "heroPillEn": "CERTIFIED IP65 · 9.6 KG · 15,000+ CYCLES",
      "heroEyebrowDe": "GROUP 31 ARCHITEKTUR",
      "heroEyebrowEn": "GROUP 31 ARCHITECTURE",
      "heroTitleDe": "Volle 100Ah-Reserve mit zertifiziertem IP65-Schutz.",
      "heroTitleEn": "Full 100Ah reserve wrapped in certified IP65 protection.",
      "heroBodyDe": "Die SuntNeew G31 ist das einzige 12,8V-Modell mit offiziell geprüftem IP65-Staub- und Strahlwasserschutz. Ideal für Bodenstaufächer, außenliegende Serviceklappen, Boote und staubige Pisten.",
      "heroBodyEn": "Tested to certified IP65 dust and water-jet protection while tipping the scales at just 9.6 kg — purpose-built for exposed RV bays, overlanding trailers, and marine lockers.",
      "heroStats": [
        {
          "val": "IP65",
          "de": "Geprüfte Schutzart",
          "en": "Certified Enclosure"
        },
        {
          "val": "100 A",
          "de": "1.280 W Dauerlast",
          "en": "1,280W Continuous"
        },
        {
          "val": "0 °C",
          "de": "Tieftemp-Schutz",
          "en": "Cold Charge Cutoff"
        }
      ],
      "cards": [
        {
          "img": "sn-rv-g31-bento-v3-marine-ip65.webp",
          "pillDe": "IP65 ZERTIFIZIERT",
          "pillEn": "CERTIFIED IP65",
          "kickDe": "ALLWETTER & BOOT",
          "kickEn": "OUTDOOR & MARINE",
          "titleDe": "Staub- & strahlwasserdicht nach Labor-IP65",
          "titleEn": "Certified IP65 Waterproof & Dustproof",
          "bodyDe": "Als einziges 12,8V-Modell geprüft nach IP65 — zuverlässig bei Kondenswasser, Spritzwasser und feuchten Bootsfächern.",
          "bodyEn": "Our only 12.8V battery carrying third-party IP65 ingress certification for damp marine compartments."
        },
        {
          "img": "sn-rv-g31-bento-v3-cells-0c.webp",
          "pillDe": "15.000+ ZYKLEN",
          "pillEn": "15,000+ CYCLES",
          "kickDe": "JBD SMART BMS + A-ZELLEN",
          "kickEn": "SMART BMS ARCHITECTURE",
          "titleDe": "Über 10 Jahre Lebensdauer & 0 °C Schutz",
          "titleEn": "15,000+ Deep Cycles & 0 °C Cutoff",
          "bodyDe": "Grade-A prismatische Zellen im Stahlrahmen, überwacht durch 100A JBD Smart BMS mit NTC-Fühler und Kälte-Cut-off.",
          "bodyEn": "Compressed Grade-A cells monitored by a 100A JBD Smart BMS with NTC thermal cutoff below 0 °C."
        },
        {
          "img": "sn-rv-g31-bento-02-lightweight.webp",
          "pillDe": "NUR 9,6 KG",
          "pillEn": "ONLY 9.6 KG",
          "kickDe": "GEWICHTSERSPARNIS",
          "kickEn": "PAYLOAD ADVANTAGE",
          "titleDe": "Einhändig einbaubar statt ~25 kg Blei-AGM",
          "titleEn": "Under Half the Weight of Lead-Acid AGM",
          "bodyDe": "Nur 9,6 kg sparen wertvolle Zuladung im 3,5-t-Wohnmobil und machen den Austausch in Sekunden erledigt.",
          "bodyEn": "9.6 kg chassis preserves valuable 3.5t camper payload and drops in effortlessly."
        },
        {
          "img": "sn-rv-g31-bento-v3-4p4s-solar.webp",
          "pillDe": "3 LADEWEGE · 4P4S",
          "pillEn": "3-WAY CHARGE · 4P4S",
          "kickDe": "LADESYSTEM & AUSBAU",
          "kickEn": "SOLAR & MODULARITY",
          "titleDe": "Solar, Booster & 230V · Bis 20,48 kWh",
          "titleEn": "Solar, Alternator, AC · Expand to 4P4S",
          "bodyDe": "Schnell per MPPT-Solar, Lichtmaschinen-Booster oder Ladegerät aufladen; 1×/2×/4× Sets bis 51,2V koppelbar.",
          "bodyEn": "Recharges via solar MPPT, DC-DC alternator or AC charger; link up to 16 units (4S4P)."
        },
        {
          "img": "sn-rv-g31-bento-01-bluetooth.webp",
          "pillDe": "BLUETOOTH 5.0",
          "pillEn": "BLUETOOTH 5.0",
          "kickDe": "ECHTZEIT-APP",
          "kickEn": "LIVE TELEMETRY",
          "titleDe": "SOC, Watt & Zellwerte direkt auf dem Handy",
          "titleEn": "Live SOC, Amps & Cell Health App",
          "bodyDe": "Kein externer Mess-Shunt nötig: Ladezustand, Momentanstrom und Temperaturen jederzeit kabellos abrufen.",
          "bodyEn": "Track live state-of-charge, current draw and BMS status directly without extra shunt wiring."
        },
        {
          "img": "sn-rv-g31-bento-03-install.webp",
          "pillDe": "8G VIBRATIONSTEST",
          "pillEn": "8G VIBRATION",
          "kickDe": "SCHÜTTELFEST",
          "kickEn": "8G RIGIDITY",
          "titleDe": "Geprüft auf 12h 3-Achsen-Vibration",
          "titleEn": "Validated 8G 12h 3-Axis Road Durability",
          "bodyDe": "Fester Halt für Schotterpisten und Alpenpässe — interne Busbars und Zellpakete mechanisch verspannt.",
          "bodyEn": "Internal compression frame prevents contact fatigue on corrugated gravel and passes."
        }
      ],
      "darkTitleDe": "JBD Smart BMS (100 A) + 0 °C Tieftemperatur-Cut-off",
      "darkTitleEn": "JBD Smart BMS (100 A) + 0 °C Low-Temperature Cut-Off",
      "darkBodyDe": "Mehr als 20 Schutzfunktionen überwachen jede Zelle gegen Überstrom, Kurzschluss, Überspannung und Laden unter dem Gefrierpunkt (0 °C Abschaltung).",
      "darkBodyEn": "More than 20 integrated protection circuits monitor every cell against over-current, short-circuit, over-voltage, and freezing-temperature charging (0 °C cut-off).",
      "darkSpecs": [
        {
          "val": "100 A",
          "de": "Dauer-Entlade-/Ladestrom",
          "en": "Cont. Charge / Discharge"
        },
        {
          "val": "IP65",
          "de": "Zertifizierte Schutzklasse",
          "en": "Certified Ingress Rating"
        },
        {
          "val": "4P4S",
          "de": "Bis 51,2 V · 20,48 kWh",
          "en": "Up to 51.2V · 20.48 kWh"
        },
        {
          "val": "CE · UN38.3",
          "de": "EU-konform & geprüft",
          "en": "EU Certified Safety"
        }
      ],
      "boxTitleDe": "Lieferumfang G31 (ab Lager Pfungstadt)",
      "boxTitleEn": "G31 Box Contents (Ships from Pfungstadt, DE)",
      "boxBodyDe": "1× SuntNeew G31 LiFePO4 Batterie, 2× M8 Polschrauben mit integrierter Unterlegscheibe, 2× Isolierkappen (Rot/Schwarz), Handbuch DE/EN/FR.",
      "boxBodyEn": "1× SuntNeew G31 LiFePO4 battery, 2× M8 terminal screws with integrated washer, 2× insulating terminal caps (red/black), DE/EN/FR user manual."
    },
    "prep": {
      "introDe": "Drei kurze Prüfungen vor dem Einbau sichern volle Lebensdauer und störungsfreien Betrieb.",
      "introEn": "Three quick installation checks protect your BMS and ensure full 10+ year service life.",
      "steps": [
        {
          "tDe": "Maße prüfen (339 × 185 × 218 mm)",
          "tEn": "Verify Bay Fit (339 × 185 × 218 mm)",
          "dDe": "Vor der Bestellung Länge, Breite und Höhe inkl. M8-Kabelbiegung im Batteriefach messen.",
          "dEn": "Check length, width and terminal clearance inside your compartment before installing."
        },
        {
          "tDe": "M8 mit 12–14 N·m anziehen",
          "tEn": "Torque M8 Bolts (12–14 N·m)",
          "dDe": "Kabelschuhe plan auflegen und Unterlegscheibe korrekt platzieren — niemals ohne Polschutz offen lassen.",
          "dEn": "Seat ring lugs flat against the terminal pad, tighten to 12–14 N·m, and snap on insulating caps."
        },
        {
          "tDe": "14,4 V LiFePO4-Lader & 4P4S Balance",
          "tEn": "Set 14.4V LiFePO4 Profile",
          "dDe": "Laderegler/Booster auf 14,2–14,6 V CC/CV stellen. Bei 2× oder 4× Sets vor Verschaltung einzeln auf 100 % angleichen.",
          "dEn": "Configure MPPT/DC-DC charger to 14.4V CC/CV. Top-balance blocks individually before 2×/4× parallel wiring."
        }
      ]
    },
    "specs": [
      {
        "kDe": "Modell / Artikelcode",
        "kEn": "Model / Product Code",
        "vDe": "Group 31 · ESS-LFP12100BG31",
        "vEn": "Group 31 · ESS-LFP12100BG31"
      },
      {
        "kDe": "Zellchemie & Nennspannung",
        "kEn": "Chemistry & Nominal Voltage",
        "vDe": "LiFePO4 (LFP) · 12,8 V",
        "vEn": "LiFePO4 (LFP) · 12.8V"
      },
      {
        "kDe": "Nennkapazität & Energie",
        "kEn": "Rated Capacity & Energy",
        "vDe": "100 Ah · 1.280 Wh",
        "vEn": "100Ah · 1,280Wh"
      },
      {
        "kDe": "Schutzart (IP-Zertifizierung)",
        "kEn": "Ingress Protection",
        "vDe": "IP65 zertifiziert (staub- & strahlwasserdicht)",
        "vEn": "Certified IP65 (dust & water-jet proof)"
      },
      {
        "kDe": "BMS & Dauerleistung",
        "kEn": "BMS & Continuous Output",
        "vDe": "100 A JBD Smart BMS · max. 1.280 W",
        "vEn": "100A JBD Smart BMS · 1,280W max"
      },
      {
        "kDe": "Empf. / Max. Ladestrom",
        "kEn": "Charge Current (Rec. / Max)",
        "vDe": "20–30 A empfohlen · 100 A max (14,4 V ± 0,2 V CC/CV)",
        "vEn": "20–30A rec. · 100A max (14.4V ± 0.2V CC/CV)"
      },
      {
        "kDe": "Zyklenlebensdauer",
        "kEn": "Cycle Life Reference",
        "vDe": "15.000+ @ 60 % DoD · 6.000 @ 80 % DoD · 4.000+ @ 100 % DoD",
        "vEn": "15,000+ @ 60% DoD · 6,000 @ 80% DoD · 4,000+ @ 100% DoD"
      },
      {
        "kDe": "Temperaturbereich",
        "kEn": "Temperature Limits",
        "vDe": "Entladung −20 °C bis +60 °C · Laden 0 °C bis +55 °C (Cut-off bei 0 °C)",
        "vEn": "Discharge −20 °C to +60 °C · Charge 0 °C to +55 °C (0 °C cutoff)"
      },
      {
        "kDe": "Verschaltung (Parallel/Reihe)",
        "kEn": "Expansion Topology",
        "vDe": "Bis 4P4S (max. 4 parallel / 4 in Reihe · bis 51,2 V / 20,48 kWh)",
        "vEn": "Up to 4P4S (51.2V max · 20.48 kWh bank)"
      },
      {
        "kDe": "Abmessungen & Gewicht",
        "kEn": "Dimensions & Weight",
        "vDe": "339 × 185 × 218 mm · 9,6 kg",
        "vEn": "339 × 185 × 218 mm · 9.6 kg"
      },
      {
        "kDe": "Pole & Drehmoment",
        "kEn": "Terminals & Torque",
        "vDe": "M8 Innengewinde · 12–14 N·m",
        "vEn": "M8 female studs · 12–14 N·m"
      },
      {
        "kDe": "Garantie & EU-Versand",
        "kEn": "Warranty & EU Dispatch",
        "vDe": "5 Jahre EU-Garantie · Versand ab Pfungstadt (DE) in 2 + 2–5 Werktagen",
        "vEn": "5-year EU warranty · Dispatched from Pfungstadt, Germany"
      }
    ],
    "boxItemsDe": [
      "1× SuntNeew 12V 100Ah LiFePO4 Batterie Group 31 (je nach gewähltem 1×/2×/4× Set)",
      "2× M8 Polschrauben mit integrierter Unterlegscheibe pro Batterie",
      "2× Farbige Pol-Isolierkappen (Plus/Minus) pro Batterie",
      "1× Gedrucktes Handbuch (DE / EN / FR) + CE & IP65 Dokumentenzugang"
    ],
    "boxItemsEn": [
      "1× SuntNeew 12V 100Ah LiFePO4 Battery Group 31 (per selected 1× / 2× / 4× pack)",
      "2× M8 terminal screws with integrated washer per unit",
      "2× Insulated terminal caps (red/black) per unit",
      "1× Printed Trilingual Manual (DE / EN / FR)"
    ],
    "faqs": [
      {
        "qDe": "Warum hat die G31 das IP65-Siegel und die anderen RV-Modelle nicht?",
        "aDe": "Nur das Group-31-Gehäuse wurde erfolgreich im akkreditierten Labor auf IP65 (vollständiger Schutz gegen Staub und Strahlwasser) geprüft. Bei G24, 230Ah und 314Ah weisen wir daher bewusst kein IP65 aus — für Außenfächer mit Spritzwassergefahr oder Boote empfehlen wir ausdrücklich die G31.",
        "qEn": "Why is G31 the only IP65-certified model in the 12V RV lineup?",
        "aEn": "Only our Group 31 enclosure carries a verified third-party IP65 ingress report. We strictly avoid applying IP65 claims to G24, 230Ah, or 314Ah — making G31 the right pick for wet marine or exposed undercarriage bays."
      },
      {
        "qDe": "Kann ich ein 2× oder 4× Set direkt auf 24 V oder 48 V verschalten?",
        "aDe": "Ja, das JBD BMS der G31 unterstützt bis zu 4 Batterien in Reihe (max. 51,2 V) und 4 parallel (bis 400 Ah / 20,48 kWh). Vor der Serien-/Parallelschaltung bitte jede Batterie einzeln auf exakt die gleiche Ruhespannung (≤ 0,05 V Differenz) voll laden.",
        "qEn": "Can I wire the 2× or 4× pack in 24V or 48V series?",
        "aEn": "Yes — identical G31 batteries support up to 4S4P (up to 51.2V / 20.48 kWh). Always charge each battery individually to 100% and match voltages within 0.05V before connecting."
      },
      {
        "qDe": "Funktioniert mein bisheriges Victron-, Schaudt- oder Votronic-Ladegerät?",
        "aDe": "Ja. Stellen Sie einfach die Ladekennlinie auf „LiFePO4 / Lithium“ (14,2–14,6 V Bulk/Absorption, ohne Entsulfatierungs-/Ausgleichsphase) ein.",
        "qEn": "Is G31 compatible with Victron, Schaudt, or Votronic chargers?",
        "aEn": "Yes — select the LiFePO4 profile (14.2V–14.6V absorption, no lead-acid desulfation pulse)."
      },
      {
        "qDe": "Wie lange dauert die Lieferung innerhalb Deutschlands und der EU?",
        "aDe": "Versand direkt aus unserem Lager in Pfungstadt (Hessen, Deutschland): Bearbeitung in 2 Werktagen + Paketlaufzeit von 2–5 Werktagen (Mo–Fr) ohne Zollgebühren und inkl. 19 % MwSt.",
        "qEn": "Where do EU orders ship from and how fast is delivery?",
        "aEn": "Orders ship VAT-paid with zero customs fees from our Pfungstadt, Germany warehouse (2 business days handling + 2–5 business days transit, Mon–Fri)."
      }
    ]
  },
  "g24": {
    "key": "g24",
    "modelCode": "G24",
    "hubTag": "G24 Kompakt",
    "handle": "suntneew-12-8v-100ah-lifepo4-rv-battery-group-24",
    "sku": "SN-EU-BAT-G24-100AH",
    "ip65Certified": false,
    "eyebrowDe": "SUNTNEEW EU / G24 · KOMPAKTGEHÄUSE 260 MM",
    "eyebrowEn": "SUNTNEEW EU / G24 · COMPACT 260 MM FOOTPRINT",
    "titleDe": "SuntNeew 12V 100Ah LiFePO4 Versorgungsbatterie Kompakt (G24)",
    "titleEn": "SuntNeew 12V 100Ah LiFePO4 Deep Cycle Lithium Battery – Compact (Group 24)",
    "specLineDe": "12,8 V · 1.280 Wh · 260 × 170 × 212 mm (79 mm kürzer als G31) · 9,4 kg · Bluetooth 5.0",
    "specLineEn": "12.8V · 1,280Wh · 260 × 170 × 212 mm (79 mm shorter than G31) · 9.4 kg · Bluetooth 5.0",
    "priceEur": 319.99,
    "compareEur": 389.99,
    "discountTiers": [
      {
        "min": 2,
        "pct": 8
      },
      {
        "min": 4,
        "pct": 11
      },
      {
        "min": 5,
        "pct": 13
      },
      {
        "min": 10,
        "pct": 15
      },
      {
        "min": 20,
        "pct": 18
      }
    ],
    "variantLabelDe": "EU-Standardausführung · 100Ah Group 24 Kompakt",
    "variantLabelEn": "EU Edition · 100Ah Compact Group 24",
    "limits": {
      "contA": 100,
      "contW": 1280,
      "wh": 1280,
      "dimsMm": "260 × 170 × 212 mm",
      "weightKg": 9.4,
      "ip65": false
    },
    "studio3d": {
      "sku": "g24",
      "dims": {
        "h": "212 mm",
        "w": "260 mm",
        "d": "170 mm",
        "weightDe": "9,4 kg",
        "weightEn": "9.4 kg"
      }
    },
    "manualDe": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-g24-manual-en-fr-de.pdf?v=1796096207",
    "manualEn": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-g24-manual-en.pdf?v=1796096217",
    "extraDocs": [
      {
        "labelDe": "CE-EMC Konformität (G24 / G31) ↗",
        "labelEn": "CE-EMC Certificate (G24 / G31) ↗",
        "url": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-g24-g31-emc-certificate-public.pdf?v=1796096185"
      }
    ],
    "chipsDe": [
      "79 mm kürzer & 15 mm schmaler als G31 (260 × 170 × 212 mm)",
      "12,8 V · 100 Ah · 1.280 Wh bei nur 9,4 kg Gewicht",
      "Passgenau für enge Kastenwagen- & Sitzkonsolen-Staufächer",
      "100 A JBD Smart BMS · 0 ± 3 °C Tieftemperatur-Ladeschutz",
      "Bluetooth 5.0 Live-Monitoring + 8G Vibrationstest",
      "6.000 Zyklen @ 80 % DoD · bis 4P4S erweiterbar"
    ],
    "chipsEn": [
      "79 mm shorter & 15 mm narrower than G31 (260 × 170 × 212 mm)",
      "12.8V · 100Ah · 1,280Wh packed into a 9.4 kg compact footprint",
      "Sized for European campervan benches & tight marine lockers",
      "100A JBD Smart BMS · 0 ± 3 °C cold charge protection",
      "Bluetooth 5.0 telemetry app + 8G vibration tested",
      "6,000 cycles @ 80% DoD · modular up to 4P4S"
    ],
    "kpis": [
      {
        "val": "260 mm",
        "de": "79 mm kürzer als G31",
        "en": "79 mm shorter vs G31"
      },
      {
        "val": "1.280 Wh",
        "de": "12,8 V · 100 Ah",
        "en": "12.8V · 100Ah"
      },
      {
        "val": "100 A",
        "de": "1.280 W Dauerlast",
        "en": "1,280W JBD BMS"
      },
      {
        "val": "9,4 kg",
        "de": "260×170×212 mm",
        "en": "260×170×212 mm"
      }
    ],
    "fitCopy": {
      "camper": {
        "ok": true,
        "de": "✓ Ideal für Ducato, Sprinter, VW T5/T6 & kompakte Alkoven — 260 mm Länge passt oft direkt in bestehende Batteriekästen.",
        "en": "✓ Tailored for tight European van benches & small battery bays — only 260 mm long and 9.4 kg."
      },
      "solar": {
        "ok": true,
        "de": "✓ Solar-ready — unterstützt 30 A empfohlenes / 100 A max. MPPT-Laden bei 14,4 V CC/CV.",
        "en": "✓ Solar-ready — supports 30A recommended / 100A max MPPT charging at 14.4V CC/CV."
      },
      "marine": {
        "ok": true,
        "de": "ⓘ Geschützte Kajüten & trockene Backskisten — sehr kompakt (9,4 kg); für direktes Spritzwasser empfehlen wir die IP65-zertifizierte G31.",
        "en": "ⓘ Dry cabin lockers only — compact 9.4 kg fit; choose Group 31 if you need certified IP65 water-jet protection."
      },
      "inverter": {
        "ok": false,
        "de": "ⓘ Hinweis — 100 A BMS begrenzt Dauerleistung auf 1.280 W. Für 2.000W+ Induktion bitte das 230Ah-Modell (200 A) wählen.",
        "en": "ⓘ Note — 100A BMS caps continuous output at 1,280W. Select 230Ah (200A BMS) for 2,000W+ inverters."
      },
      "bank": {
        "ok": true,
        "de": "✓ 4P4S-fähig — bis zu 16 identische G24 für maximal 20,48 kWh verschaltbar.",
        "en": "✓ 4P4S expandable — connect up to 4S or 4P balanced G24 banks."
      }
    },
    "gallery": [
      {
        "src": "sn-rv-g24-gallery-01-main.webp",
        "thumb": "sn-rv-g24-gallery-01-main.webp",
        "badgeDe": "GROUP 24 · KOMPAKT 260 MM",
        "badgeEn": "GROUP 24 · COMPACT 260 MM",
        "altDe": "SuntNeew Group 24 12V 100Ah kompakte LiFePO4 Batterie",
        "altEn": "SuntNeew Group 24 12V 100Ah compact LiFePO4 battery",
        "overlays": [
          {
            "type": "badge",
            "de": "12,8 V · 100 AH · EXTRA KOMPAKT (260 MM)",
            "en": "12.8V · 100AH · COMPACT 260 MM"
          }
        ]
      },
      {
        "src": "sn-rv-g24-gallery-sp-fit.webp",
        "thumb": "sn-rv-g24-gallery-sp-fit.webp",
        "badgeDe": "EINHAND-EINBAU · NUR 9,4 KG",
        "badgeEn": "ONE-PERSON INSTALL · 9.4 KG",
        "altDe": "Ein-Personen-Montage der kompakten SuntNeew G24 im Wohnmobil-Batteriefach",
        "altEn": "Single-person drop-in installation of compact SuntNeew G24 inside an RV bay",
        "overlays": [
          {
            "type": "badge",
            "de": "260 × 170 × 212 MM · 79 MM KÜRZER ALS G31",
            "en": "260 × 170 × 212 MM · 79 MM SHORTER"
          },
          {
            "type": "bl",
            "titleDe": "PASST AUCH IN SCHMALE BATTERIEFÄCHER",
            "subDe": "Nur 260 mm lang und 9,4 kg leicht — ideal für enge Kastenwagen-Staufächer und Sitzkonsolen.",
            "titleEn": "COMPACT 260 MM HOUSING FOR TIGHT BAYS",
            "subEn": "79 mm shorter than Group 31 for effortless single-person installation in compact bays."
          }
        ]
      },
      {
        "src": "sn-rv-g24-gallery-sp-weight.webp",
        "thumb": "sn-rv-g24-gallery-sp-weight.webp",
        "badgeDe": "9,4 KG VS. ~25 KG BLEI-AGM",
        "badgeEn": "9.4 KG VS. BULKY LEAD-ACID",
        "altDe": "Vergleich am Seeufer: kompakte SuntNeew G24 LiFePO4 (9,4 kg) neben schwerer grauer Blei-AGM-Batterie",
        "altEn": "Lakeside comparison of lightweight 9.4 kg SuntNeew G24 LiFePO4 beside bulky gray AGM battery",
        "overlays": [
          {
            "type": "badge",
            "de": "9,4 KG GEWICHT VS. MASSIVER BLEI-AGM",
            "en": "9.4 KG VS. HEAVY LEAD-ACID"
          },
          {
            "type": "bl",
            "titleDe": "EINHÄNDIG HEB- & MONTIERBAR",
            "subDe": "Reduziert die Hinterachslast spürbar und erleichtert den Wechsel in engen Sitzkonsolen.",
            "titleEn": "SINGLE-PERSON DROP-IN WEIGHT",
            "subEn": "Cuts lead-acid mass dramatically for effortless under-seat mounting."
          }
        ]
      },
      {
        "src": "sn-rv-g24-gallery-03-bay-install.webp",
        "thumb": "sn-rv-g24-gallery-03-bay-install.webp",
        "badgeDe": "WINTEREINSATZ · 0 °C KÄLTESCHUTZ",
        "badgeEn": "WINTER READY · 0 °C CUTOFF",
        "altDe": "Winterfestes Wohnmobil in verschneiten Alpen mit eingebauter SuntNeew G24 LiFePO4",
        "altEn": "Winter alpine motorhome fitted with SuntNeew G24 LiFePO4 battery",
        "overlays": [
          {
            "type": "badge",
            "de": "ENTLADUNG −20 °C BIS +60 °C · JBD BMS",
            "en": "DISCHARGE −20 °C TO +60 °C · JBD BMS"
          },
          {
            "type": "bl",
            "titleDe": "ZUVERLÄSSIGE LEISTUNG AUCH IM ALPENWINTER",
            "subDe": "Stabile Stromabgabe bis −20 °C im Wintercamp; unter 0 ± 3 °C schützt das BMS automatisch vor Fehl-Ladung.",
            "titleEn": "RELIABLE POWER IN ALPINE WINTER CAMPS",
            "subEn": "Discharges steadily down to −20 °C while automatic 0 ± 3 °C cutoff protects cells during frost."
          }
        ]
      },
      {
        "src": "sn-rv-g24-gallery-05-terminals.webp",
        "thumb": "sn-rv-g24-gallery-05-terminals.webp",
        "badgeDe": "MODULAR · SINGLE BIS 4P4S (20,48 KWH)",
        "badgeEn": "SCALABLE · SINGLE TO 4P4S (20.48 KWH)",
        "altDe": "Vier Konfigurationen der SuntNeew G24: Einzelblock im Boot, 4P im Camper, 4S am See und 4P4S Solarspeicher",
        "altEn": "Four configurations of SuntNeew G24: single marine, 4P RV bank, 4S outdoor inverter and 4P4S solar shed",
        "overlays": [
          {
            "type": "badge",
            "de": "12V EINZELBLOCK BIS 51,2V 4P4S-BANK",
            "en": "12V SINGLE UP TO 51.2V 4P4S BANK"
          },
          {
            "type": "bl",
            "titleDe": "VOM ANGELBOOT BIS ZUM AUTARKEN SOLARHAUS",
            "subDe": "Bis zu 4P4S verschaltbar (max. 20,48 kWh) für 12V-Kompressorkühlschrank, 230V-Wechselrichter und Inselanlagen.",
            "titleEn": "FLEXIBLE EXPANSION FROM 1,28 KWH TO 20,48 KWH",
            "subEn": "Wire in parallel or series up to 4S4P for trolling motors, campervans or off-grid solar."
          }
        ]
      },
      {
        "src": "sn-rv-g24-gallery-06-dimensions.webp",
        "thumb": "sn-rv-g24-gallery-06-dimensions.webp",
        "badgeDe": "CAD-MASSE · 260 × 170 × 212 MM",
        "badgeEn": "CAD DIMENSIONS · 260 × 170 × 212 MM",
        "altDe": "SuntNeew Group 24 Frontansicht mit exakten Einbaumaßen 260 × 170 × 212 mm",
        "altEn": "Front view of SuntNeew Group 24 showing 260 × 170 × 212 mm compact envelope",
        "overlays": [
          {
            "type": "badge",
            "de": "GROUP 24 · 260 × 170 × 212 MM · 9,4 KG",
            "en": "GROUP 24 · 260 × 170 × 212 MM · 9.4 KG"
          }
        ],
        "cadPins": [
          {
            "cls": "eu-cad-pin",
            "style": "top:14%;left:50%;transform:translateX(-50%)",
            "de": "B: 260 mm · T: 170 mm",
            "en": "L: 260 mm · W: 170 mm"
          },
          {
            "cls": "eu-cad-pin",
            "style": "top:48%;right:5%",
            "de": "H: 212 mm",
            "en": "H: 212 mm"
          },
          {
            "cls": "eu-cad-pin",
            "style": "bottom:10%;left:8%",
            "de": "9,4 kg · M8 (12–14 N·m)",
            "en": "9.4 kg · M8 (12–14 N·m)"
          },
          {
            "cls": "eu-cad-pin",
            "style": "bottom:10%;right:8%",
            "de": "0 ± 3 °C Cut-off · 100 A",
            "en": "0 ± 3 °C Cutoff · 100A"
          }
        ]
      },
      {
        "src": "sn-rv-g24-gallery-07-inbox.webp",
        "thumb": "sn-rv-g24-gallery-07-inbox.webp",
        "badgeDe": "LIEFERUMFANG G24",
        "badgeEn": "G24 BOX CONTENTS",
        "altDe": "SuntNeew Group 24 komplett mit M8 Schrauben, Polschutzkappen und Handbuch",
        "altEn": "SuntNeew Group 24 with M8 bolts, terminal caps and manual",
        "overlays": [
          {
            "type": "badge",
            "de": "KOMPLETTSET AB LAGER PFUNGSTADT",
            "en": "READY FROM PFUNGSTADT WAREHOUSE"
          },
          {
            "type": "bl",
            "titleDe": "SOFORT ANSCHLUSSFERTIG",
            "subDe": "Inkl. 2× M8 Polschrauben mit integrierter Unterlegscheibe, Isolierkappen und Handbuch DE/EN/FR.",
            "titleEn": "READY FOR DROP-IN INSTALLATION",
            "subEn": "Includes 2× M8 terminal screws with integrated washer, insulated covers, and DE/EN/FR manual."
          }
        ]
      }
    ],
    "bento": {
      "heroImg": "sn-rv-g24-bento-hero-16x9.webp",
      "heroPillDe": "79 MM KÜRZER · 260 × 170 × 212 MM · 9,4 KG",
      "heroPillEn": "79 MM SHORTER · 260 × 170 × 212 MM · 9.4 KG",
      "heroEyebrowDe": "KOMPAKTE GROUP 24 BAUGROESSE",
      "heroEyebrowEn": "COMPACT GROUP 24 FOOTPRINT",
      "heroTitleDe": "1.280 Wh für enge europäische Reisemobil-Fächer.",
      "heroTitleEn": "1,280Wh engineered for compact European battery bays.",
      "heroBodyDe": "Wo eine klassische 339 mm lange G31 um wenige Zentimeter scheitert, passt die Group 24 mit 260 × 170 × 212 mm problemlos hinein — bei identischer 100Ah-Kapazität und vollem 100A Smart BMS.",
      "heroBodyEn": "When a standard 339 mm battery is just too long for your campervan locker, G24 delivers the exact same 12.8V 100Ah reserve in a 260 × 170 × 212 mm case.",
      "heroStats": [
        {
          "val": "260 mm",
          "de": "Gesamtlänge (−23 %)",
          "en": "Length (−23% vs G31)"
        },
        {
          "val": "1.280 Wh",
          "de": "Identische Kapazität",
          "en": "Full 100Ah Reserve"
        },
        {
          "val": "9,4 kg",
          "de": "Leichtbau-Gehäuse",
          "en": "Compact Weight"
        }
      ],
      "cards": [
        {
          "img": "sn-rv-g24-bento-v3-size-topdown.webp",
          "pillDe": "79 MM KÜRZER VS G31",
          "pillEn": "79 MM SHORTER VS G31",
          "kickDe": "BAY-PASSGENAUIGKEIT",
          "kickEn": "SIZE ADVANTAGE",
          "titleDe": "Kompakt genug, wo G31 zu lang ist",
          "titleEn": "Fits Tight Bays Where G31 Won’t",
          "bodyDe": "260 × 170 × 212 mm bei identischer 1.280 Wh Energie — sichtbar kürzer als Group 31 im direkten Studiovergleich.",
          "bodyEn": "260 × 170 × 212 mm saves 79 mm in length while still delivering full 100Ah capacity."
        },
        {
          "img": "sn-rv-g24-bento-v3-lift-9kg.webp",
          "pillDe": "NUR 9,4 KG",
          "pillEn": "ONLY 9.4 KG",
          "kickDe": "LEICHTBAU",
          "kickEn": "WEIGHT COMPARISON",
          "titleDe": "Spürbar leichter heben über Seitengriffe",
          "titleEn": "Lightest 100Ah Drop-In in Class",
          "bodyDe": "Mit nur 9,4 kg lässt sich die G24 problemlos über die versenkten Seitenmulden in Sitzkonsolen einsetzen.",
          "bodyEn": "At 9.4 kg, lifts cleanly via recessed side pockets into under-seat camper trays."
        },
        {
          "img": "sn-rv-g24-bento-01-compact-bay.webp",
          "pillDe": "SITZBANK-EINBAU",
          "pillEn": "BENCH FIT",
          "kickDe": "MILLIMETERGENAU",
          "kickEn": "TIGHT BAY FIT",
          "titleDe": "Ideal unter Dinette & Fahrersitz",
          "titleEn": "Slides Under Dinette & Cab Benches",
          "bodyDe": "Durch 170 mm Bautiefe und 212 mm Höhe passt die G24 auch in niedrige Kastenwagen-Staukästen.",
          "bodyEn": "At 170 mm wide and 212 mm tall, G24 fits standard under-seat compartments cleanly."
        },
        {
          "img": "sn-rv-g24-bento-v3-bluetooth-app.webp",
          "pillDe": "BLUETOOTH 5.0",
          "pillEn": "BLUETOOTH 5.0",
          "kickDe": "SMART TELEMETRIE",
          "kickEn": "WIRELESS STATUS",
          "titleDe": "Jederzeit volle Kontrolle per App",
          "titleEn": "Check SOC Without Opening the Bay",
          "bodyDe": "Selbst bei verdecktem Einbau lesen Sie Ladezustand, Spannung und Stromstärke bequem auf dem Smartphone ab.",
          "bodyEn": "Check state-of-charge, current flow and BMS temperature directly from your phone."
        },
        {
          "img": "sn-rv-g24-bento-v3-bms-vibration.webp",
          "pillDe": "100 A JBD SMART BMS",
          "pillEn": "100A JBD SMART BMS",
          "kickDe": "SCHÜTTELFEST",
          "kickEn": "8G ROAD DURABILITY",
          "titleDe": "Stahlrahmen & 12h 3-Achsen-Vibration",
          "titleEn": "Steel Compression & 8G Vibration Tested",
          "bodyDe": "Stabile prismatische A-Zellen im Stahl-Kompressionskäfig mit Top-BMS und 0 ± 3 °C Ladeschutz.",
          "bodyEn": "Internal compression bracing and Smart BMS protect Grade-A cells on rough roads."
        },
        {
          "img": "sn-rv-g24-bento-v3-4p4s-bank.webp",
          "pillDe": "BIS 20,48 KWH",
          "pillEn": "UP TO 20.48 KWH",
          "kickDe": "4P4S AUSBAUFÄHIG",
          "kickEn": "4P4S READY",
          "titleDe": "Bis zu 4×/16× im Technikschrank skalierbar",
          "titleEn": "Modular Expansion up to 51.2V",
          "bodyDe": "Mit identischen G24-Modulen flexibel in Parallel- oder Reihenschaltung (bis 51,2 V) erweiterbar.",
          "bodyEn": "Connect balanced G24 banks up to 4S4P for higher 24V/48V off-grid banks."
        }
      ],
      "darkTitleDe": "JBD Smart BMS (100 A) + 0 ± 3 °C Ladeschutz",
      "darkTitleEn": "JBD Smart BMS (100 A) + 0 ± 3 °C Cold-Charge Protection",
      "darkBodyDe": "Über 20 integrierte BMS-Schutzschaltungen verhindern Tiefentladung, Überstrom und Frostladung (0 ± 3 °C Cut-off). CE-EMC & UN38.3 geprüft.",
      "darkBodyEn": "Over 20 built-in BMS safeguards prevent deep discharge, over-current, and sub-zero charging (0 ± 3 °C cut-off). CE-EMC & UN38.3 certified.",
      "darkSpecs": [
        {
          "val": "100 A",
          "de": "1.280 W Dauerlast",
          "en": "1,280W Continuous"
        },
        {
          "val": "6.000+",
          "de": "Zyklen @ 80 % DoD",
          "en": "Cycles @ 80% DoD"
        },
        {
          "val": "4P4S",
          "de": "Bis 51,2 V · 20,48 kWh",
          "en": "Up to 51.2V · 20.48 kWh"
        },
        {
          "val": "CE · UN38.3",
          "de": "Geprüfte EU-Compliance",
          "en": "Verified EU Docs"
        }
      ],
      "boxTitleDe": "Lieferumfang G24 (ab Lager Pfungstadt)",
      "boxTitleEn": "G24 Box Contents (Ships from Pfungstadt, DE)",
      "boxBodyDe": "1× SuntNeew G24 LiFePO4 Batterie, 2× M8 Polschrauben mit integrierter Unterlegscheibe, 2× Polschutzkappen, Handbuch DE/EN/FR.",
      "boxBodyEn": "1× SuntNeew G24 LiFePO4 battery, 2× M8 terminal screws with integrated washer, 2× terminal protective caps, DE/EN/FR user manual."
    },
    "prep": {
      "introDe": "Prüfen Sie Einbaumaße und Ladeprofil vor dem Anschluss.",
      "introEn": "Confirm tight locker dimensions and charger settings before wiring.",
      "steps": [
        {
          "tDe": "Bay-Abstand messen (260 × 170 × 212 mm)",
          "tEn": "Verify Bay (260 × 170 × 212 mm)",
          "dDe": "Prüfen Sie zusätzlich 25 mm Platz über den M8-Polen für abgewinkelte Kabelschuhe.",
          "dEn": "Leave ~25 mm clearance above the M8 studs for terminal lugs and caps."
        },
        {
          "tDe": "M8-Klemmen mit 12–14 N·m sichern",
          "tEn": "Torque M8 Studs (12–14 N·m)",
          "dDe": "Ringkabelschuhe direkt auf die Polfläche legen und mit Schutzkappen abdecken.",
          "dEn": "Seat lugs directly onto the brass terminal pad and snap on insulating caps."
        },
        {
          "tDe": "14,4 V CC/CV Ladekennlinie wählen",
          "tEn": "Set 14.4V CC/CV Profile",
          "dDe": "Für optimale Zyklenzahl 20–30 A Ladestrom (0,2–0,3C) wählen.",
          "dEn": "Recommended 30A charge current (0.3C); max 100A continuous."
        }
      ]
    },
    "specs": [
      {
        "kDe": "Modell / Artikelcode",
        "kEn": "Model / Product Code",
        "vDe": "Group 24 · ESS-LFP12100BG24",
        "vEn": "Group 24 · ESS-LFP12100BG24"
      },
      {
        "kDe": "Zellchemie & Nennspannung",
        "kEn": "Chemistry & Nominal Voltage",
        "vDe": "LiFePO4 · 12,8 V",
        "vEn": "LiFePO4 · 12.8V"
      },
      {
        "kDe": "Nennkapazität & Energie",
        "kEn": "Rated Capacity & Energy",
        "vDe": "100 Ah · 1.280 Wh",
        "vEn": "100Ah · 1,280Wh"
      },
      {
        "kDe": "BMS & Dauerleistung",
        "kEn": "BMS & Continuous Output",
        "vDe": "100 A JBD Smart BMS · max. 1.280 W",
        "vEn": "100A JBD Smart BMS · 1,280W max"
      },
      {
        "kDe": "Schutzfunktionen BMS",
        "kEn": "BMS Protections",
        "vDe": "20+ Schutzschaltungen (Überstromschutz 110 A Laden / 120 A Entladen)",
        "vEn": "20+ smart protections (110A charge / 120A discharge guard)"
      },
      {
        "kDe": "Zyklenlebensdauer",
        "kEn": "Cycle Life Reference",
        "vDe": "15.000+ @ 60 % DoD · 6.000 @ 80 % DoD · 4.000+ @ 100 % DoD",
        "vEn": "15,000+ @ 60% DoD · 6,000 @ 80% DoD · 4,000+ @ 100% DoD"
      },
      {
        "kDe": "Temperatur & Ladeschutz",
        "kEn": "Temperature & Low-Temp Cutoff",
        "vDe": "Entladen −20 °C bis +60 °C · Laden 0 ± 3 °C Tieftemp-Cut-off",
        "vEn": "Discharge −20 °C to +60 °C · Charge 0 ± 3 °C cutoff"
      },
      {
        "kDe": "Abmessungen & Gewicht",
        "kEn": "Dimensions & Weight",
        "vDe": "260 × 170 × 212 mm · 9,4 kg",
        "vEn": "260 × 170 × 212 mm · 9.4 kg"
      },
      {
        "kDe": "Pole & Drehmoment",
        "kEn": "Terminals & Torque",
        "vDe": "M8 Innengewinde · 12–14 N·m",
        "vEn": "M8 female studs · 12–14 N·m"
      },
      {
        "kDe": "Garantie & EU-Versand",
        "kEn": "Warranty & Dispatch",
        "vDe": "5 Jahre EU-Garantie · Versand ab Pfungstadt (DE)",
        "vEn": "5-year EU warranty · Dispatched from Pfungstadt, DE"
      }
    ],
    "boxItemsDe": [
      "1× SuntNeew 12V 100Ah LiFePO4 Batterie Group 24 (Kompakt)",
      "2× M8 Polschrauben mit integrierter Unterlegscheibe",
      "2× Isolier-Polschutzkappen",
      "1× Handbuch (DE / EN / FR)"
    ],
    "boxItemsEn": [
      "1× SuntNeew 12V 100Ah LiFePO4 Battery Group 24",
      "2× M8 terminal screws with integrated washer",
      "2× Terminal insulating caps",
      "1× Trilingual EU User Manual (DE / EN / FR)"
    ],
    "faqs": [
      {
        "qDe": "Worin liegt der Unterschied zwischen G24 und G31?",
        "aDe": "Beide liefern 12,8 V 100 Ah (1.280 Wh) und 100 A JBD Smart BMS. Die G24 ist 79 mm kürzer und 15 mm schmaler (260 × 170 × 212 mm, 9,4 kg) für enge Staufächer; die G31 bietet zusätzlich eine offiziell geprüfte IP65-Schutzart und 1× / 2× / 4× Paketoptionen.",
        "qEn": "How does G24 differ from G31?",
        "aEn": "Both deliver 12.8V 100Ah (1,280Wh) and a 100A BMS. G24 saves 79 mm in length and 15 mm in width (260 × 170 × 212 mm, 9.4 kg) for tight van bays, whereas G31 adds certified IP65 water-jet protection."
      },
      {
        "qDe": "Ist die G24 IP65 wasserdicht?",
        "aDe": "Nein — wir weisen bewusst nur bei der G31 ein IP65-Zertifikat aus. Bitte montieren Sie die G24 in geschützten, trockenen Innen- oder Stauräumen.",
        "qEn": "Is G24 IP65 rated?",
        "aEn": "No — only our Group 31 carries an IP65 rating. Mount G24 inside dry, protected interior compartments."
      }
    ]
  },
  "230ah": {
    "key": "230ah",
    "modelCode": "230Ah",
    "hubTag": "230Ah 200A",
    "handle": "suntneew-12-8v-230ah-lifepo4-rv-battery",
    "sku": "SN-EU-BAT-230AH",
    "ip65Certified": false,
    "eyebrowDe": "SUNTNEEW EU / 230AH · 200 A JBD BMS (2.560 W)",
    "eyebrowEn": "SUNTNEEW EU / 230AH · 200A JBD BMS (2,560W)",
    "titleDe": "SuntNeew 12V 230Ah LiFePO4 Versorgungsbatterie (200A BMS)",
    "titleEn": "SuntNeew 12V 230Ah LiFePO4 Deep Cycle Lithium Battery",
    "specLineDe": "12,8 V · 2.944 Wh · 200 A / 2.560 W Dauerlast · 115 A Schnellladung (~2 h) · 20,6 kg",
    "specLineEn": "12.8V · 2,944Wh · 200A / 2,560W Continuous · 115A Fast Charge (~2h) · 20.6 kg",
    "priceEur": 589.99,
    "compareEur": 699.99,
    "discountTiers": [
      {
        "min": 2,
        "pct": 8
      },
      {
        "min": 4,
        "pct": 11
      },
      {
        "min": 5,
        "pct": 16
      },
      {
        "min": 10,
        "pct": 21
      },
      {
        "min": 20,
        "pct": 25
      }
    ],
    "variantLabelDe": "EU-Flaggschiff · 230Ah · 200 A / 2.560 W JBD BMS",
    "variantLabelEn": "EU Flagship · 230Ah · 200A / 2,560W JBD BMS",
    "limits": {
      "contA": 200,
      "contW": 2560,
      "wh": 2944,
      "dimsMm": "522 × 268 × 222 mm",
      "weightKg": 20.6,
      "ip65": false
    },
    "studio3d": {
      "sku": "230ah",
      "dims": {
        "h": "222 mm",
        "w": "522 mm",
        "d": "268 mm",
        "weightDe": "20,6 kg",
        "weightEn": "20.6 kg"
      }
    },
    "manualDe": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-230ah-manual-en-fr-de.pdf?v=1796096144",
    "manualEn": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-230ah-manual-en.pdf?v=1796096152",
    "extraDocs": [
      {
        "labelDe": "CE-EMC Zertifikat (230Ah / 314Ah) ↗",
        "labelEn": "CE-EMC Certificate (230Ah / 314Ah) ↗",
        "url": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-230-314-emc-certificate-public.pdf?v=1796096124"
      },
      {
        "labelDe": "RoHS Testbericht (RV Serie) ↗",
        "labelEn": "RoHS Report Summary (RV Series) ↗",
        "url": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-series-rohs-test-report-public-excerpt.pdf?v=1796096267"
      }
    ],
    "chipsDe": [
      "Volle 200 A Dauerentladung / 2.560 W über JBD Smart BMS",
      "Ideal für 230V-Wechselrichter (2.000W+ Induktion, Föhn, Espresso)",
      "2.944 Wh (+384 Wh mehr als typische 200Ah-Akkus) in der 200Ah-Klasse",
      "5,4 kg leichter als 314Ah (20,6 kg) bei identischem 522 × 268 × 222 mm Maß",
      "115 A Schnellladung (~2 Stunden) · Bluetooth 5.0 · 0 °C Cut-off",
      "≥ 6.000 Zyklen @ 70 % SOH · 8G Vibrationstest · bis 4P4S"
    ],
    "chipsEn": [
      "Full 200A continuous discharge / 2,560W JBD Smart BMS",
      "Built for 2,000W+ 230V EU inverters (induction, espresso, AC)",
      "2,944Wh (+384Wh more reserve than standard 200Ah batteries)",
      "5.4 kg lighter than 314Ah (20.6 kg) in the exact same 522 × 268 × 222 mm footprint",
      "115A fast charge (~2 hours) · Bluetooth 5.0 · 0 °C cutoff",
      "≥ 6,000 cycles @ 70% SOH · 8G tested · 4P4S ready"
    ],
    "kpis": [
      {
        "val": "200 A",
        "de": "2.560 W JBD BMS",
        "en": "2,560W JBD BMS"
      },
      {
        "val": "2.944 Wh",
        "de": "12,8 V · 230 Ah",
        "en": "12.8V · 230Ah"
      },
      {
        "val": "115 A",
        "de": "Schnellladung ~2 h",
        "en": "Fast Charge ~2h"
      },
      {
        "val": "20,6 kg",
        "de": "5,4 kg leichter als 314Ah",
        "en": "5.4 kg lighter vs 314Ah"
      }
    ],
    "fitCopy": {
      "camper": {
        "ok": true,
        "de": "✓ Ideal für autarke Wohnmobile & Reisemobile — 2,94 kWh decken 2–3 Tage inkl. Wechselrichter-Betrieb mühelos ab.",
        "en": "✓ Ideal campervan flagship — 2.94 kWh powers multi-day trips including heavy 230V appliances."
      },
      "solar": {
        "ok": true,
        "de": "✓ Hohe Ladeaufnahme bis 115 A — perfekt kombinierbar mit starken Lichtmaschinen-Boostern (60–90 A) + Solar-MPPT.",
        "en": "✓ 115A charge acceptance pairs effortlessly with high-output alternators & solar MPPT."
      },
      "marine": {
        "ok": true,
        "de": "✓ Geeignet für trockene Innen-Technikräume an Bord (20,6 kg) — 200 A stützen starke Bordsysteme zuverlässig.",
        "en": "✓ Great for dry interior marine bilge/locker bays — delivers 200A continuous for heavy house loads."
      },
      "inverter": {
        "ok": true,
        "de": "✓ EINZIGES 12V-Einzelmodell für echte 2.000W+ Wechselrichter — liefert volle 200 A / 2.560 W Dauerleistung ohne BMS-Abschaltung!",
        "en": "✓ ONLY single battery delivering full 200A / 2,560W continuous for 2,000W+ 230V induction & coffee machines!"
      },
      "bank": {
        "ok": true,
        "de": "✓ 4P4S-fähig — mit identischen 230Ah-Blöcken auf bis zu 47,1 kWh skalierbar.",
        "en": "✓ 4P4S expandable up to 47.1 kWh with matched 230Ah units."
      }
    },
    "gallery": [
      {
        "src": "sn-rv-230ah-gallery-01-main.webp",
        "thumb": "sn-rv-230ah-gallery-01-main.webp",
        "badgeDe": "230 AH · 200 A BMS · 2.560 W",
        "badgeEn": "230AH · 200A BMS · 2,560W",
        "altDe": "SuntNeew 12V 230Ah LiFePO4 Hochleistungsbatterie Studioansicht",
        "altEn": "SuntNeew 12V 230Ah LiFePO4 heavy-duty battery studio view",
        "overlays": [
          {
            "type": "badge",
            "de": "2.944 WH · 200 A / 2.560 W JBD BMS",
            "en": "2,944WH · 200A / 2,560W JBD BMS"
          }
        ]
      },
      {
        "src": "sn-rv-230ah-gallery-sp-cutaway.webp",
        "thumb": "sn-rv-230ah-gallery-sp-cutaway.webp",
        "badgeDe": "200 A JBD BMS · 2.560 W DAUERLAST",
        "badgeEn": "200A JBD BMS · 2,560W CONTINUOUS",
        "altDe": "SuntNeew 230Ah Schnittmodell mit dicken Kupferschienen und 200A JBD Smart BMS",
        "altEn": "Architectural cutaway of SuntNeew 230Ah revealing 200A BMS and copper busbars",
        "overlays": [
          {
            "type": "badge",
            "de": "200 A DAUERSTROM · <0,9 MS KURZSCHLUSSSCHUTZ",
            "en": "200A CONTINUOUS · COPPER BUSBARS"
          },
          {
            "type": "bl",
            "titleDe": "GEBAUT FÜR 2.000W+ 230V-WECHSELRICHTER",
            "subDe": "Schwere Kupferschienen & 200A BMS tragen Induktionskochfelder, Föhn und Espressomaschinen.",
            "titleEn": "BUILT FOR 2,000W+ 230V INVERTERS",
            "subEn": "Heavy busbars and 200A Smart BMS handle coffee makers, induction and rooftop AC."
          }
        ]
      },
      {
        "src": "sn-rv-230ah-gallery-sp-charging.webp",
        "thumb": "sn-rv-230ah-gallery-sp-charging.webp",
        "badgeDe": "BLUETOOTH 5.0 + 115 A LADUNG",
        "badgeEn": "BLUETOOTH 5.0 + 115A CHARGE",
        "altDe": "SuntNeew 230Ah angeschlossen an Wechselrichter und Solar-MPPT mit Live-App-Überwachung",
        "altEn": "SuntNeew 230Ah connected to wall inverter & MPPT with live Bluetooth APP telemetry",
        "overlays": [
          {
            "type": "badge",
            "de": "SMART APP TELEMETRIE · 115 A SCHNELLLADUNG",
            "en": "LIVE APP TELEMETRY · 115A CHARGE"
          },
          {
            "type": "bl",
            "titleDe": "SOLAR, WECHSELRICHTER & ECHTZEIT-APP",
            "subDe": "Lädt mit bis zu 115 A (~2 h) nach — SOC, 200A-Laststrom und Zellspannungen jederzeit in der App.",
            "titleEn": "SOLAR, INVERTER & LIVE SMARTPHONE APP",
            "subEn": "Recharges up to 115A (~2h) while tracking real-time SOC, watts and cell voltages."
          }
        ]
      },
      {
        "src": "sn-rv-230ah-gallery-sp-weight.webp",
        "thumb": "sn-rv-230ah-gallery-sp-weight.webp",
        "badgeDe": "4 EINSATZBEREICHE · 20,6 KG",
        "badgeEn": "4 SCENARIOS · 20.6 KG",
        "altDe": "Vier Einsatzszenarien der SuntNeew 230Ah: Wohnmobil, Yacht, Solarhütte und Heim-Backup",
        "altEn": "Four EU scenarios for SuntNeew 230Ah: campervan, boat locker, solar cabin and backup power",
        "overlays": [
          {
            "type": "badge",
            "de": "REISEMOBIL · BOOT · SOLARHÜTTE · NOTSTROM",
            "en": "CAMPERVAN · BOAT · SOLAR CABIN · BACKUP"
          },
          {
            "type": "bl",
            "titleDe": "EIN KRAFTPAKET FÜR VIER EINSATZWELTEN",
            "subDe": "2.944 Wh und 200 A Dauerleistung bei nur 20,6 kg — flexibel in Freizeit, Marine und Solarhaus.",
            "titleEn": "2,944WH & 200A READY FOR EVERY OFF-GRID BAY",
            "subEn": "Replaces heavy twin AGM banks across campervans, boats, solar cabins and home backup."
          }
        ]
      },
      {
        "src": "sn-rv-230ah-gallery-04-winter-bay.webp",
        "thumb": "sn-rv-230ah-gallery-04-winter-bay.webp",
        "badgeDe": "−20 °C WINTER · SOMMER-SOLAR",
        "badgeEn": "−20 °C WINTER · ALL-SEASON",
        "altDe": "Ganzjahreseinsatz der SuntNeew 230Ah im Alpenwinter mit Schnee und im Sommertal mit Solarpanel",
        "altEn": "All-season SuntNeew 230Ah shown in snowy winter mountains and sunny alpine meadow",
        "overlays": [
          {
            "type": "badge",
            "de": "−20 °C BIS +60 °C ENTLASTUNG · 0 °C CUT-OFF",
            "en": "−20 °C TO +60 °C DISCHARGE · 0 °C CUTOFF"
          },
          {
            "type": "bl",
            "titleDe": "STABIL IM ALPENWINTER & SOMMERCAMPING",
            "subDe": "Entlädt verlässlich bis −20 °C (Heizung & Kompressor) und stoppt Frostladung automatisch unter 0 °C.",
            "titleEn": "BUILT FOR ALPINE WINTERS & SUNNY ESCAPES",
            "subEn": "Discharges reliably down to −20 °C while automatic 0 °C cutoff protects cell life."
          }
        ]
      },
      {
        "src": "sn-rv-230ah-gallery-06-dimensions.webp",
        "thumb": "sn-rv-230ah-gallery-06-dimensions.webp",
        "badgeDe": "CAD-MASSE · 522 × 268 × 222 MM",
        "badgeEn": "CAD DIMENSIONS · 522 × 268 × 222 MM",
        "altDe": "Frontansicht der SuntNeew 230Ah mit exakten Abmessungen 522 × 268 × 222 mm",
        "altEn": "Orthographic front view of SuntNeew 230Ah measuring 522 × 268 × 222 mm",
        "overlays": [
          {
            "type": "badge",
            "de": "200AH-KLASSE · +15 % KAPAZITÄT · 20,6 KG",
            "en": "200AH-CLASS BAY · +15% RESERVE · 20.6 KG"
          }
        ],
        "cadPins": [
          {
            "cls": "eu-cad-pin",
            "style": "top:16%;left:50%;transform:translateX(-50%)",
            "de": "B: 522 mm · T: 268 mm",
            "en": "L: 522 mm · W: 268 mm"
          },
          {
            "cls": "eu-cad-pin",
            "style": "top:50%;right:4%",
            "de": "H: 222 mm",
            "en": "H: 222 mm"
          },
          {
            "cls": "eu-cad-pin",
            "style": "bottom:10%;left:8%",
            "de": "20,6 kg (−5,4 kg vs 314Ah)",
            "en": "20.6 kg (−5.4 kg vs 314Ah)"
          },
          {
            "cls": "eu-cad-pin",
            "style": "bottom:10%;right:8%",
            "de": "200 A BMS · 115 A Charge",
            "en": "200A BMS · 115A Charge"
          }
        ]
      },
      {
        "src": "sn-rv-230ah-gallery-07-inbox.webp",
        "thumb": "sn-rv-230ah-gallery-07-inbox.webp",
        "badgeDe": "LIEFERUMFANG 230AH",
        "badgeEn": "230AH BOX CONTENTS",
        "altDe": "SuntNeew 230Ah Lieferumfang mit M8 Schrauben, Polschutzkappen und Handbuch",
        "altEn": "SuntNeew 230Ah box contents with M8 hardware and manual",
        "overlays": [
          {
            "type": "badge",
            "de": "KOMPLETTSET AB LAGER PFUNGSTADT (DE)",
            "en": "PFUNGSTADT WAREHOUSE (DE) · €0 DUTY"
          },
          {
            "type": "bl",
            "titleDe": "BEREIT FÜR DIE SCHNELLE UMRÜSTUNG",
            "subDe": "Inkl. 2× M8 Polschrauben mit integrierter Unterlegscheibe, Isolierkappen und Handbuch DE/EN/FR.",
            "titleEn": "COMPLETE HARDWARE OUT OF THE BOX",
            "subEn": "Ships with 2× M8 terminal screws with integrated washer, insulating caps, and trilingual DE/EN/FR manual."
          }
        ]
      }
    ],
    "bento": {
      "heroImg": "sn-rv-230ah-bento-hero-16x9.webp",
      "heroPillDe": "200 A BMS · 2.560 W · 20,6 KG",
      "heroPillEn": "200A BMS · 2,560W · 20.6 KG",
      "heroEyebrowDe": "230AH HOCHLEISTUNGS-ARCHITEKTUR",
      "heroEyebrowEn": "230AH HIGH-OUTPUT ARCHITECTURE",
      "heroTitleDe": "Maximale 200A-Leistung bei 5,4 kg weniger Gewicht.",
      "heroTitleEn": "Full 200A / 2,560W output while saving 5.4 kg.",
      "heroBodyDe": "Im kompakten Format gängiger 200Ah-Batterien (522 × 268 × 222 mm) liefert das 230Ah-Flaggschiff volle 2.944 Wh und volle 200 A Dauerentladung für 2.000W+ 230V-Wechselrichter — bei 5,4 kg weniger Gewicht als die 314Ah.",
      "heroBodyEn": "Shares the exact 522 × 268 × 222 mm footprint with our 314Ah battery, trading static overnight capacity for full 200A continuous power (2,560W) and 5.4 kg lighter handling.",
      "heroStats": [
        {
          "val": "200 A",
          "de": "2.560 W Dauerlast",
          "en": "2,560W Continuous"
        },
        {
          "val": "115 A",
          "de": "Schnellladung ~2 h",
          "en": "Fast Charge ~2h"
        },
        {
          "val": "20,6 kg",
          "de": "−5,4 kg vs 314Ah",
          "en": "−5.4 kg vs 314Ah"
        }
      ],
      "cards": [
        {
          "img": "sn-rv-230ah-bento-v3-induction-coffee.webp",
          "pillDe": "200 A / 2.560 W",
          "pillEn": "200A / 2,560W",
          "kickDe": "ECHTE 230V-POWER",
          "kickEn": "INVERTER FLAGSHIP",
          "titleDe": "Induktion, Espresso & Föhn ohne Drosselung",
          "titleEn": "Heavy Copper Busbars Rated Full 200A",
          "bodyDe": "Reale 2.560 W Dauerleistung ohne Abschalten bei starken 2.000W+ Wechselrichtern.",
          "bodyEn": "Built to sustain 2,560W continuous inverter loads reliably in European campers."
        },
        {
          "img": "sn-rv-230ah-bento-v3-solar-fastcharge.webp",
          "pillDe": "115 A SCHNELLLADUNG",
          "pillEn": "115A FAST CHARGE",
          "kickDe": "0,5C LADERATE",
          "kickEn": "RAPID RECHARGE",
          "titleDe": "In ca. 2 h per Solar, Booster oder AC voll",
          "titleEn": "Refill ~2h via Solar, Booster or AC",
          "bodyDe": "Hohe 115A-Ladeaufnahme lädt 2,94 kWh während kurzer Etappen oder per Faltsolar zuverlässig nach.",
          "bodyEn": "Accepts 115A continuous charging across solar MPPT, alternator & shore power."
        },
        {
          "img": "sn-rv-230ah-bento-v3-swap-lightweight.webp",
          "pillDe": "20,6 KG VS 2× AGM",
          "pillEn": "20.6 KG VS TWIN AGM",
          "kickDe": "PLATZ- & GEWICHTSSIEGER",
          "kickEn": "WEIGHT ADVANTAGE",
          "titleDe": "Ersetzt zwei schwere AGM & spart 5,4 kg vs 314Ah",
          "titleEn": "Saves 5.4 kg vs 314Ah & Replaces Twin AGM",
          "bodyDe": "Deutlich handlicher im Staufach als die 26 kg schwere 314Ah bei identischer 522 mm Baulänge.",
          "bodyEn": "Replaces massive dual AGM setups while remaining 5.4 kg lighter than 314Ah."
        },
        {
          "img": "sn-rv-230ah-gallery-03-bluetooth.webp",
          "pillDe": "BLUETOOTH 5.0 APP",
          "pillEn": "BLUETOOTH 5.0 APP",
          "kickDe": "ECHTZEIT-TELEMETRIE",
          "kickEn": "LIVE TELEMETRY",
          "titleDe": "Laststrom, Watt & Zellen live kontrollieren",
          "titleEn": "Track Live 200A Draw From Your Phone",
          "bodyDe": "JBD Smart BMS zeigt Restlaufzeit, Entladeleistung (bis 2.560 W) und Temperaturen kabellos in der App.",
          "bodyEn": "Monitor real-time amps, remaining runtime and cell balance wirelessly."
        },
        {
          "img": "sn-rv-230ah-bento-02-evening-load.webp",
          "pillDe": "2.944 WH",
          "pillEn": "2,944WH",
          "kickDe": "+384 WH EXTRA",
          "kickEn": "+15% VS 200AH",
          "titleDe": "15 % mehr Reserve als klassische 200Ah-Akkus",
          "titleEn": "+15% Reserve Over Standard 200Ah Units",
          "bodyDe": "Reicht mühelos durch lange Abende mit Beleuchtung, Kühlbox, Laptop und Wechselrichter.",
          "bodyEn": "Carries extra energy headroom into late camp evenings inside standard 200Ah trays."
        },
        {
          "img": "sn-rv-230ah-bento-03-parallel-bay.webp",
          "pillDe": "4P4S BIS 47,1 KWH",
          "pillEn": "4P4S UP TO 47 KWH",
          "kickDe": "MODULARES SYSTEM",
          "kickEn": "EXPANDABLE BANK",
          "titleDe": "Skalierbar für Expeditions- & Autarkmobile",
          "titleEn": "Parallel & Series Bank Expandable",
          "bodyDe": "Bis 4× parallel / 4× in Reihe koppelbar, inkl. 8G Vibrationsfestigkeit und Bluetooth 5.0.",
          "bodyEn": "Supports 4S4P expansion backed by 8G vibration framing and Bluetooth 5.0 telemetry."
        }
      ],
      "darkTitleDe": "JBD Smart BMS (200 A) · <0,9 ms Kurzschlussschutz",
      "darkTitleEn": "JBD Smart BMS (200 A) · <0.9 ms Short-Circuit Protection",
      "darkBodyDe": "Entwickelt für hohe Einschaltströme moderner Wechselrichter mit präziser Temperaturkontrolle (0 °C Lade-Cut-off) und 8G 3-Achsen-Vibrationsfestigkeit.",
      "darkBodyEn": "Engineered for high inverter inrush currents with precision thermal management (0 °C charge cut-off) and 8G 3-axis vibration durability.",
      "darkSpecs": [
        {
          "val": "200 A",
          "de": "Dauerlast (2.560 W)",
          "en": "Continuous (2,560W)"
        },
        {
          "val": "<0,9 ms",
          "de": "Kurzschluss-Reaktion",
          "en": "Short-Circuit Trip"
        },
        {
          "val": "≥6.000",
          "de": "Zyklen @ 70 % SOH",
          "en": "Cycles @ 70% SOH"
        },
        {
          "val": "CE · RoHS",
          "de": "EU-konform & geprüft",
          "en": "EU Certified Safety"
        }
      ],
      "boxTitleDe": "Lieferumfang 230Ah (ab Lager Pfungstadt)",
      "boxTitleEn": "230Ah Box Contents (Ships from Pfungstadt, DE)",
      "boxBodyDe": "1× SuntNeew 230Ah LiFePO4 Batterie, 2× M8 Polschrauben mit integrierter Unterlegscheibe, 2× Isolierkappen, Handbuch DE/EN/FR.",
      "boxBodyEn": "1× SuntNeew 230Ah LiFePO4 battery, 2× M8 terminal screws with integrated washer, 2× insulating caps, DE/EN/FR user manual."
    },
    "prep": {
      "introDe": "Bei 200 A Dauerleistung entscheiden Kabelquerschnitt und Absicherung über Sicherheit und Spannungsfall.",
      "introEn": "At 200A continuous draw, conductor sizing and proper fusing are essential.",
      "steps": [
        {
          "tDe": "Querschnitt & Sicherung passend wählen",
          "tEn": "Size Conductors & Fusing for 200A",
          "dDe": "Für 200A Wechselrichter mindestens 50 mm² bis 70 mm² Kabel und passende Hochstromsicherung einsetzen.",
          "dEn": "Size DC inverter runs cleanly for 200A continuous draw with proper main fusing."
        },
        {
          "tDe": "115 A Max-Ladung einhalten",
          "tEn": "Stay Within 115A Fast Charge",
          "dDe": "Empfohlen: 46 A (0,2C). Maximal: 115 A (~2 h 0,5C Schnellladung) bei 14,4 V ± 0,2 V.",
          "dEn": "Recommended 46A (0.2C); maximum 115A (~2h fast charge) at 14.4V ± 0.2V."
        },
        {
          "tDe": "Staufach für 20,6 kg auslegen",
          "tEn": "Secure 20.6 kg Mounting Tray",
          "dDe": "522 × 268 × 222 mm Gehäuse mechanisch mit Bodenhalterung oder Spanngurt sichern.",
          "dEn": "Anchor the 522 × 268 × 222 mm housing firmly in an interior dry compartment."
        }
      ]
    },
    "specs": [
      {
        "kDe": "Modell / Artikelcode",
        "kEn": "Model / Product Code",
        "vDe": "ESS-LFP12230B",
        "vEn": "ESS-LFP12230B"
      },
      {
        "kDe": "Nennspannung & Kapazität",
        "kEn": "Nominal Voltage & Capacity",
        "vDe": "12,8 V · 230 Ah · 2.944 Wh",
        "vEn": "12.8V · 230Ah · 2,944Wh"
      },
      {
        "kDe": "Dauer-Entladeleistung (BMS)",
        "kEn": "Continuous Discharge (BMS)",
        "vDe": "200 A (2.560 W Dauerlast · JBD Smart BMS)",
        "vEn": "200A (2,560W continuous · JBD Smart BMS)"
      },
      {
        "kDe": "Empf. / Max. Ladestrom",
        "kEn": "Charge Current (Rec. / Max)",
        "vDe": "46 A (0,2C) empfohlen · 115 A max (~2 h Schnellladung)",
        "vEn": "46A (0.2C) rec. · 115A max (~2h fast charge)"
      },
      {
        "kDe": "Zyklenlebensdauer",
        "kEn": "Cycle Life Reference",
        "vDe": "≥ 6.000 Zyklen bis 70 % Restkapazität (SOH)",
        "vEn": "≥ 6,000 cycles @ 70% SOH"
      },
      {
        "kDe": "Schutzfunktionen BMS",
        "kEn": "BMS Protection",
        "vDe": "20+ Schutzfunktionen · Kurzschlussabschaltung <0,9 ms · 0 °C Lade-Cut-off",
        "vEn": "20+ smart protections · <0.9 ms short cutoff · 0 °C cutoff"
      },
      {
        "kDe": "Abmessungen & Gewicht",
        "kEn": "Dimensions & Weight",
        "vDe": "522 × 268 × 222 mm · 20,6 kg",
        "vEn": "522 × 268 × 222 mm · 20.6 kg"
      },
      {
        "kDe": "Garantie & EU-Versand",
        "kEn": "Warranty & Dispatch",
        "vDe": "5 Jahre EU-Garantie · Versand ab Pfungstadt (DE)",
        "vEn": "5-year EU warranty · Dispatched from Pfungstadt, DE"
      }
    ],
    "boxItemsDe": [
      "1× SuntNeew 12V 230Ah LiFePO4 Batterie (200A Smart BMS)",
      "2× M8 Polschrauben mit integrierter Unterlegscheibe",
      "2× Pol-Isolierkappen",
      "1× Handbuch (DE / EN / FR)"
    ],
    "boxItemsEn": [
      "1× SuntNeew 12V 230Ah LiFePO4 Battery (200A Smart BMS)",
      "2× M8 terminal screws with integrated washer",
      "2× Terminal insulating caps",
      "1× Trilingual EU User Manual (DE / EN / FR)"
    ],
    "faqs": [
      {
        "qDe": "Warum 230Ah mit 200 A oder 314Ah mit 157 A wählen — beide sind gleich groß?",
        "aDe": "Genau! Beide teilen das 522 × 268 × 222 mm Gehäuse. Wenn Sie einen 2.000W+ Wechselrichter (Induktion, Föhn, Kaffeevollautomat) betreiben oder 5,4 kg Gewicht sparen möchten, ist die 230Ah (200 A / 2.560 W) die bessere Wahl. Stehen dagegen maximale Speicherkapazität über mehrere Regentage im Vordergrund und reichen 2.010 W Dauerlast, greifen Sie zur 314Ah (4.019 Wh).",
        "qEn": "Should I choose 230Ah (200A) or 314Ah (157A) in the same 522 mm bay?",
        "aEn": "Choose 230Ah if you run 2,000W+ 230V inverters (full 200A / 2,560W output) or want 5.4 kg lighter weight. Choose 314Ah if you prioritize 4,019Wh multi-day reserve under ≤2,010W loads."
      }
    ]
  },
  "314ah": {
    "key": "314ah",
    "modelCode": "314Ah",
    "hubTag": "314Ah 4,02 kWh",
    "handle": "suntneew-12-8v-314ah-lifepo4-rv-battery",
    "sku": "SN-EU-BAT-314AH",
    "ip65Certified": false,
    "eyebrowDe": "SUNTNEEW EU / 314AH · 4.019,2 WH LANGZEIT-AUTARKIE",
    "eyebrowEn": "SUNTNEEW EU / 314AH · 4,019.2WH OFF-GRID RESERVE",
    "titleDe": "SuntNeew 12V 314Ah LiFePO4 Versorgungsbatterie (4,02 kWh)",
    "titleEn": "SuntNeew 12V 314Ah LiFePO4 Deep Cycle Lithium Battery",
    "specLineDe": "12,8 V · 4.019,2 Wh (+36,5 % vs 230Ah) · 157 A / 2.010 W Dauerlast · ≥ 8.000 Zyklen · 26,0 kg",
    "specLineEn": "12.8V · 4,019.2Wh (+36.5% vs 230Ah) · 157A / 2,010W Continuous · ≥ 8,000 Cycles · 26.0 kg",
    "priceEur": 689.99,
    "compareEur": 829.99,
    "discountTiers": [
      {
        "min": 2,
        "pct": 8
      },
      {
        "min": 4,
        "pct": 11
      },
      {
        "min": 5,
        "pct": 13
      },
      {
        "min": 10,
        "pct": 15
      },
      {
        "min": 20,
        "pct": 18
      }
    ],
    "variantLabelDe": "EU-Langstrecken-Ausführung · 314Ah · 4,02 kWh",
    "variantLabelEn": "EU Extended Autonomy · 314Ah · 4.02 kWh",
    "limits": {
      "contA": 157,
      "contW": 2010,
      "wh": 4019.2,
      "dimsMm": "522 × 268 × 222 mm",
      "weightKg": 26,
      "ip65": false
    },
    "studio3d": {
      "sku": "314ah",
      "dims": {
        "h": "222 mm",
        "w": "522 mm",
        "d": "268 mm",
        "weightDe": "26,0 kg",
        "weightEn": "26.0 kg"
      }
    },
    "manualDe": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-314ah-manual-en-fr-de.pdf?v=1796096161",
    "manualEn": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-314ah-manual-en.pdf?v=1796096174",
    "extraDocs": [
      {
        "labelDe": "CE-EMC Zertifikat (230Ah / 314Ah) ↗",
        "labelEn": "CE-EMC Certificate (230Ah / 314Ah) ↗",
        "url": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-230-314-emc-certificate-public.pdf?v=1796096124"
      },
      {
        "labelDe": "RoHS Testbericht (RV Serie) ↗",
        "labelEn": "RoHS Report Summary (RV Series) ↗",
        "url": "https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-rv-series-rohs-test-report-public-excerpt.pdf?v=1796096267"
      }
    ],
    "chipsDe": [
      "4.019,2 Wh (+36,5 % Energie gegenüber 230Ah im exakt selben Gehäuse)",
      "3–5 Tage autark stehen bei Kühlschrank, Starlink, Laptops & Heizung",
      "157 A / 2.010 W Dauerentladung & 157 A max. Ladestrom (63 A empf.)",
      "≥ 8.000 Zyklen bis 70 % Restkapazität (SOH)",
      "Bluetooth 5.0 Live-Monitoring · 0 °C Tieftemperatur-Ladeschutz",
      "Kompakte Einzelpaket-Lieferung (26,0 kg · 522 × 268 × 222 mm)"
    ],
    "chipsEn": [
      "4,019.2Wh (+36.5% reserve vs. 230Ah in the exact same footprint)",
      "3–5 days off-grid autonomy across fridge, Starlink, laptops & heaters",
      "157A / 2,010W continuous rating (63A rec. / 157A max charge)",
      "≥ 8,000 cycles @ 70% SOH longevity",
      "Bluetooth 5.0 telemetry · 0 °C cold charge cutoff",
      "Parcel-deliverable 26.0 kg housing (522 × 268 × 222 mm)"
    ],
    "kpis": [
      {
        "val": "4.019 Wh",
        "de": "+36,5 % vs 230Ah",
        "en": "+36.5% vs 230Ah"
      },
      {
        "val": "157 A",
        "de": "2.010 W Dauerlast",
        "en": "2,010W Continuous"
      },
      {
        "val": "8.000+",
        "de": "Zyklen @ 70 % SOH",
        "en": "Cycles @ 70% SOH"
      },
      {
        "val": "26,0 kg",
        "de": "522×268×222 mm",
        "en": "522×268×222 mm"
      }
    ],
    "fitCopy": {
      "camper": {
        "ok": true,
        "de": "✓ Langzeit-Champion — über 4 kWh in nur einer Box ersetzen oft zwei 200Ah-Akkus ohne parallelen Kabelsalat.",
        "en": "✓ Long-stay champion — over 4 kWh in a single enclosure without parallel wiring."
      },
      "solar": {
        "ok": true,
        "de": "✓ Puffer für Regentage — 4.019 Wh überbrücken bewölkte Tage in Nordeuropa oder den Alpen ohne Nachladen.",
        "en": "✓ Built for low-solar stretches — holds 4,019Wh through overcast mountain weather."
      },
      "marine": {
        "ok": true,
        "de": "✓ Ideal für trockene Technikräume auf größeren Fahrtenyachten & Hausbooten mit hohem Tagesverbrauch.",
        "en": "✓ Well suited to dry cabin engine/house rooms requiring 4kWh single-block storage."
      },
      "inverter": {
        "ok": false,
        "de": "ⓘ Wichtiger Hinweis — 314Ah liefert max. 157 A / 2.010 W dauerhaft (200 A ist nur BMS-Schutzschwelle!). Für echte 2.000W+ Dauerlast wählen Sie 230Ah.",
        "en": "ⓘ Note — 314Ah is rated at 157A / 2,010W continuous (200A is BMS protection limit only). Pick 230Ah for heavy 2,560W peak inverters."
      },
      "bank": {
        "ok": true,
        "de": "✓ Bis 4P4S ausbaubar — theoretisch bis 64,3 kWh Speicherbank aus identischen 314Ah-Blöcken.",
        "en": "✓ Modular 4P4S support up to 64.3 kWh total bank storage."
      }
    },
    "gallery": [
      {
        "src": "sn-rv-314ah-gallery-01-main.webp",
        "thumb": "sn-rv-314ah-gallery-01-main.webp",
        "badgeDe": "314 AH · 4.019,2 WH · 8.000 ZYKLEN",
        "badgeEn": "314AH · 4,019.2WH · 8,000 CYCLES",
        "altDe": "SuntNeew 12V 314Ah LiFePO4 4kWh Versorgungsbatterie Studioansicht",
        "altEn": "SuntNeew 12V 314Ah LiFePO4 4kWh battery studio view",
        "overlays": [
          {
            "type": "badge",
            "de": "4.019,2 WH EINZELBOX · ≥8.000 ZYKLEN",
            "en": "4,019.2WH SINGLE BOX · ≥8,000 CYCLES"
          }
        ]
      },
      {
        "src": "sn-rv-314ah-gallery-sp-same-size.webp",
        "thumb": "sn-rv-314ah-gallery-sp-same-size.webp",
        "badgeDe": "+36,5 % ENERGIE · GLEICHES MASS",
        "badgeEn": "+36.5% ENERGY · SAME FOOTPRINT",
        "altDe": "Direktvergleich: SuntNeew 230Ah und 314Ah in exakt demselben 522 mm Gehäuse",
        "altEn": "Side-by-side studio comparison of 230Ah and 314Ah in the exact same 522 mm enclosure",
        "overlays": [
          {
            "type": "badge",
            "de": "GLEICHE 522 × 268 × 222 MM GRÖSSE · 4.019,2 WH",
            "en": "SAME 522 MM SHELL · 4,019.2WH RESERVE"
          },
          {
            "type": "bl",
            "titleDe": "MAXIMALE ENERGIEDICHTE PRO STAUFACH",
            "subDe": "Packt +1.075 Wh mehr Energie als die 230Ah in exakt denselben Einbaurahmen.",
            "titleEn": "+36.5% MORE STORAGE WITHOUT EXTRA FLOORPRINT",
            "subEn": "Fits the exact 200Ah-class bay while lifting total reserve above 4 kWh."
          }
        ]
      },
      {
        "src": "sn-rv-314ah-gallery-sp-winter.webp",
        "thumb": "sn-rv-314ah-gallery-sp-winter.webp",
        "badgeDe": "ALPIN-RESERVE BEI WENIG SONNE",
        "badgeEn": "ALPINE WINTER & LOW-SOLAR",
        "altDe": "Integriertes Reisemobil im Alpin-Schnee mit Solarpanel und eingebauter 314Ah-Batterie",
        "altEn": "Motorhome in sunny alpine snow with solar panel and 314Ah inside side service bay",
        "overlays": [
          {
            "type": "badge",
            "de": "4.019 WH · 0 °C LADE-CUT-OFF · −20 °C ENTLASTUNG",
            "en": "4,019WH · 0 °C CUTOFF · −20 °C DISCHARGE"
          },
          {
            "type": "bl",
            "titleDe": "SICHERE RESERVE AUCH IM WINTERCAMPING",
            "subDe": "Versorgt Diesel-/Gasheizung, Kühlschrank und Router tagelang bei minimaler Wintersonne.",
            "titleEn": "WINTER OFF-GRID ENDURANCE",
            "subEn": "Keeps cabin heating and refrigerators steady between scarce winter solar hours."
          }
        ]
      },
      {
        "src": "sn-rv-314ah-gallery-sp-4p4s.webp",
        "thumb": "sn-rv-314ah-gallery-sp-4p4s.webp",
        "badgeDe": "4P4S SYSTEM · BIS 64,3 KWH",
        "badgeEn": "4P4S EXPANDABLE TO 64.3 KWH",
        "altDe": "Modulares 4P4S Speicher-Rack mit SuntNeew 314Ah Batterien und Wechselrichter",
        "altEn": "Modular 4P4S rack wired with multiple SuntNeew 314Ah LiFePO4 batteries",
        "overlays": [
          {
            "type": "badge",
            "de": "≥8.000 ZYKLEN · BIS 16× 314AH ERWEITERBAR",
            "en": "≥8,000 CYCLES · UP TO 16× BANK"
          },
          {
            "type": "bl",
            "titleDe": "SKALIERBAR FÜR EXPEDITION & SOLARHAUS",
            "subDe": "Bis zu 4 in Reihe (51,2 V) und 4 parallel (bis 64,3 kWh) mit sauberer Busschienen-Führung.",
            "titleEn": "READY FOR EXPEDITION & OFF-GRID CABINS",
            "subEn": "Connect matched 314Ah units in 12V, 24V or 48V banks rated for ≥8,000 cycles."
          }
        ]
      },
      {
        "src": "sn-rv-314ah-gallery-04-remote-work.webp",
        "thumb": "sn-rv-314ah-gallery-04-remote-work.webp",
        "badgeDe": "4 EINSATZWELTEN · 4,02 KWH",
        "badgeEn": "4 SCENARIOS · 4.02 KWH",
        "altDe": "SuntNeew 314Ah in vier Szenarien: Expeditionsmobil, Fjord-Vanoffice, Solar-Hütte und Heim-Notstrom",
        "altEn": "SuntNeew 314Ah powering expedition RVs, fjord van-office desks, alpine solar huts and home backup",
        "overlays": [
          {
            "type": "badge",
            "de": "EXPEDITION · MOBILE OFFICE · SOLARHÜTTE · HAUS-BACKUP",
            "en": "RV · VAN OFFICE · SOLAR CABIN · HOME BACKUP"
          },
          {
            "type": "bl",
            "titleDe": "ÜBER 4 KWH FÜR JEDES AUTARKE PROJEKT",
            "subDe": "Versorgt Starlink, Monitore, Kühlung und Heizung tagelang — vom Fernreisemobil bis zum Gartenhaus.",
            "titleEn": "4,019WH RESERVE FOR EVERY OFF-GRID SYSTEM",
            "subEn": "Sustains remote workspaces, camper fridges and off-grid solar cabins without hookups."
          }
        ]
      },
      {
        "src": "sn-rv-314ah-gallery-06-dimensions.webp",
        "thumb": "sn-rv-314ah-gallery-06-dimensions.webp",
        "badgeDe": "CAD-MASSE · 522 × 268 × 222 MM",
        "badgeEn": "CAD DIMENSIONS · 522 × 268 × 222 MM",
        "altDe": "SuntNeew 314Ah Frontansicht mit exakten Maßen 522 × 268 × 222 mm",
        "altEn": "Orthographic front view of SuntNeew 314Ah showing 522 × 268 × 222 mm dimensions",
        "overlays": [
          {
            "type": "badge",
            "de": "IDENTISCHE GRUNDFLÄCHE WIE 230AH · 26,0 KG",
            "en": "SAME FOOTPRINT AS 230AH · 26.0 KG"
          }
        ],
        "cadPins": [
          {
            "cls": "eu-cad-pin",
            "style": "top:16%;left:50%;transform:translateX(-50%)",
            "de": "B: 522 mm · T: 268 mm",
            "en": "L: 522 mm · W: 268 mm"
          },
          {
            "cls": "eu-cad-pin",
            "style": "top:50%;right:4%",
            "de": "H: 222 mm",
            "en": "H: 222 mm"
          },
          {
            "cls": "eu-cad-pin",
            "style": "bottom:10%;left:8%",
            "de": "26,0 kg · M8 (12–14 N·m)",
            "en": "26.0 kg · M8 (12–14 N·m)"
          },
          {
            "cls": "eu-cad-pin",
            "style": "bottom:10%;right:8%",
            "de": "157 A BMS · 4.019,2 Wh",
            "en": "157A BMS · 4,019.2Wh"
          }
        ]
      },
      {
        "src": "sn-rv-314ah-gallery-07-inbox.webp",
        "thumb": "sn-rv-314ah-gallery-07-inbox.webp",
        "badgeDe": "LIEFERUMFANG 314AH",
        "badgeEn": "314AH BOX CONTENTS",
        "altDe": "SuntNeew 314Ah Lieferumfang mit M8 Schrauben, Polschutzkappen und Handbuch",
        "altEn": "SuntNeew 314Ah box contents with M8 hardware and manual",
        "overlays": [
          {
            "type": "badge",
            "de": "PAKETVERSAND AB PFUNGSTADT (DE)",
            "en": "PARCEL DISPATCH FROM PFUNGSTADT (DE)"
          },
          {
            "type": "bl",
            "titleDe": "4,02 KWH PAKETVERSANDFERTIG",
            "subDe": "Inkl. 2× M8 Polschrauben mit integrierter Unterlegscheibe, Isolierkappen und Handbuch DE/EN/FR.",
            "titleEn": "INCLUDES MOUNTING HARDWARE",
            "subEn": "Supplied with 2× M8 terminal screws with integrated washer, insulated covers, and trilingual manual."
          }
        ]
      }
    ],
    "bento": {
      "heroImg": "sn-rv-314ah-bento-hero-16x9.webp",
      "heroPillDe": "4.019,2 WH · ≥8.000 ZYKLEN · 157 A",
      "heroPillEn": "4,019.2WH · ≥8,000 CYCLES · 157A",
      "heroEyebrowDe": "MAXIMALE KAPAZITÄT PRO GEHÄUSE",
      "heroEyebrowEn": "MAXIMUM RESERVE PER CUBIC METER",
      "heroTitleDe": "4,02 kWh Energie — +36,5 % länger autark im selben 522-mm-Fach.",
      "heroTitleEn": "4.02 kWh reserve — +36.5% longer autonomy in the same 522 mm bay.",
      "heroBodyDe": "Die 314Ah packt 4.019,2 Wh und ≥ 8.000 Zyklen in exakt dieselben Außenmaße wie die 230Ah. Ideal für Dauercamper, Familienmobile und autarke Solar-Setups ohne ständigen Landstrom.",
      "heroBodyEn": "Doubles typical AGM banks cleanly in one parcel-shipped 26.0 kg housing rated for ≥ 8,000 cycles @ 70% SOH.",
      "heroStats": [
        {
          "val": "4.019 Wh",
          "de": "+36,5 % vs 230Ah",
          "en": "+36.5% vs 230Ah"
        },
        {
          "val": "≥8.000",
          "de": "Zyklen @ 70 % SOH",
          "en": "Cycles @ 70% SOH"
        },
        {
          "val": "157 A",
          "de": "2.010 W Dauerlast",
          "en": "2,010W Continuous"
        }
      ],
      "cards": [
        {
          "img": "sn-rv-314ah-bento-v3-cutaway-density.webp",
          "pillDe": "+36,5 % VS 230AH",
          "pillEn": "+36.5% VS 230AH",
          "kickDe": "GLEICHER EINBAURAUM",
          "kickEn": "ENERGY DENSITY",
          "titleDe": "4.019,2 Wh im identischen 522 mm Gehäuse",
          "titleEn": "4,019.2Wh Inside the Exact 230Ah Footprint",
          "bodyDe": "Hochdichte prismatische A-Zellen im Stahl-Kompressionsrahmen holen +1.075 Wh mehr aus dem 200Ah-Fach.",
          "bodyEn": "Ultra-dense compressed Grade-A cells fit over 4 kWh into the identical 522 mm housing."
        },
        {
          "img": "sn-rv-314ah-gallery-02-low-solar.webp",
          "pillDe": "MEHRTAGES-AUTARKIE",
          "pillEn": "MULTI-DAY RESERVE",
          "kickDe": "PUFFER AM SEE",
          "kickEn": "LOW-SOLAR ENDURANCE",
          "titleDe": "3–5 Tage autark ohne Landstromanschluss",
          "titleEn": "3–5 Days Off-Grid Without Hookup",
          "bodyDe": "Über 4 kWh Reserve überbrücken bewölkte Reisetage am See sicher bei −20 °C Entladung / 0 °C Cut-off.",
          "bodyEn": "Over 4 kWh carries appliances smoothly through low-sun coastal or mountain stays."
        },
        {
          "img": "sn-rv-314ah-gallery-03-bluetooth.webp",
          "pillDe": "BLUETOOTH 5.0",
          "pillEn": "BLUETOOTH 5.0",
          "kickDe": "LIVE-TELEMETRIE",
          "kickEn": "SMART APP",
          "titleDe": "4.019 Wh & 157A-Limit jederzeit im Blick",
          "titleEn": "Track Remaining kWh & Amps Live",
          "bodyDe": "Restlaufzeit in Tagen, Ladestrom (63 A empf.) und Zellbalance direkt per App überwachen.",
          "bodyEn": "Check multi-day autonomy and cell balance from your phone anytime."
        },
        {
          "img": "sn-rv-314ah-bento-v3-morning-autarky.webp",
          "pillDe": "ÜBERNACHT-RESERVE",
          "pillEn": "OVERNIGHT RESERVE",
          "kickDe": "FAMILIEN-REISEMOBILE",
          "kickEn": "LONG-STAY COMFORT",
          "titleDe": "Ruhige Nächte & Morgen-Kaffee am Fjord",
          "titleEn": "Sleep Without Checking Voltage",
          "bodyDe": "Selbst nach laufender Heizung, Kühlschrank und Router bleibt morgens üppig Reserve für Laptop & Kaffee.",
          "bodyEn": "Powers overnight climate, fridge and remote-work morning coffee with zero stress."
        },
        {
          "img": "sn-rv-314ah-bento-02-pro-install.webp",
          "pillDe": "SAUBERER EINBAU",
          "pillEn": "PRO INSTALLATION",
          "kickDe": "EINZELBLOCK-VORTEIL",
          "kickEn": "NO JUMPER CLUTTER",
          "titleDe": "Statt 2× 150Ah einfach ein 314Ah-Block",
          "titleEn": "Replace Dual Banks With One Clean Block",
          "bodyDe": "Weniger Klemmstellen, geringerer Spannungsfall und geordnete Verlegung in Seitenfächern.",
          "bodyEn": "One unified enclosure keeps busbars, breakers and cabling tidy."
        },
        {
          "img": "sn-rv-314ah-bento-03-docs-bench.webp",
          "pillDe": "CE · UN38.3 · ROHS",
          "pillEn": "CE · UN38.3 · ROHS",
          "kickDe": "GEPRÜFTE DOKUMENTE",
          "kickEn": "EU COMPLIANCE READY",
          "titleDe": "Alle Unterlagen öffentlich abrufbar",
          "titleEn": "Published EU Certificates & Manual",
          "bodyDe": "CE-EMC, RoHS-Bericht und dreisprachiges Handbuch (DE/EN/FR) direkt hier als PDF ladbar.",
          "bodyEn": "Download CE-EMC, RoHS test summaries and trilingual manuals directly below."
        }
      ],
      "darkTitleDe": "157 A Dauerleistung · 63 A Empf. Ladestrom · ≥ 8.000 Zyklen",
      "darkTitleEn": "157 A Continuous Output · 63 A Rec. Charge · ≥ 8,000 Cycles",
      "darkBodyDe": "Konservative 157 A / 2.010 W Dauerfreigabe schützen Zellen langfristig (200 A agiert rein als BMS-Kurzzeit-Schutzschwelle) — gebaut für über 10 Jahre Dauereinsatz.",
      "darkBodyEn": "Conservative 157 A / 2,010 W continuous rating protects cells long-term (200 A acts strictly as BMS peak protection threshold) — built for 10+ years of continuous service.",
      "darkSpecs": [
        {
          "val": "157 A",
          "de": "Dauerlast (2.010 W)",
          "en": "Continuous (2,010W)"
        },
        {
          "val": "≥8.000",
          "de": "Zyklen @ 70 % SOH",
          "en": "Cycles @ 70% SOH"
        },
        {
          "val": "4.019 Wh",
          "de": "Einzelbox-Kapazität",
          "en": "Single-Box Energy"
        },
        {
          "val": "CE · RoHS",
          "de": "EU-konform & geprüft",
          "en": "EU Certified Safety"
        }
      ],
      "boxTitleDe": "Lieferumfang 314Ah (ab Lager Pfungstadt)",
      "boxTitleEn": "314Ah Box Contents (Ships from Pfungstadt, DE)",
      "boxBodyDe": "1× SuntNeew 314Ah LiFePO4 Batterie, 2× M8 Polschrauben mit integrierter Unterlegscheibe, 2× Isolierkappen, Handbuch DE/EN/FR.",
      "boxBodyEn": "1× SuntNeew 314Ah LiFePO4 battery, 2× M8 terminal screws with integrated washer, 2× insulating caps, DE/EN/FR user manual."
    },
    "prep": {
      "introDe": "Bei 26,0 kg Gewicht und 4 kWh Energieinhalt zahlt sich sorgfältige Planung vor dem Einbau besonders aus.",
      "introEn": "With 26.0 kg mass and 4 kWh stored energy, verify support and protection before wiring.",
      "steps": [
        {
          "tDe": "Tragfähigkeit für 26,0 kg prüfen",
          "tEn": "Confirm 26.0 kg Bay Support",
          "dDe": "Haltebügel/Bodenplatte des 522 × 268 × 222 mm Fachs stabil verschrauben.",
          "dEn": "Verify tray framing and tie-down straps for the 26.0 kg housing."
        },
        {
          "tDe": "157 A Dauerlimit vs. 200 A Schutz beachten",
          "tEn": "Design Within 157A Continuous",
          "dDe": "Wechselrichter/Verbraucher bis max. 2.010 W (157 A) auslegen — 200 A ist reine BMS-Abschaltgrenze.",
          "dEn": "Keep continuous inverter draw ≤ 157A (2,010W); 200A is protection guard only."
        },
        {
          "tDe": "63 A Ladung (max. 157 A) & 4P4S",
          "tEn": "Charge at 63A Rec. (157A Max)",
          "dDe": "Optimal mit 40–63 A laden; Kabel biegefrei verlegen.",
          "dEn": "Recommended 63A (0.2C) CC/CV charging at 14.4V ± 0.2V."
        }
      ]
    },
    "specs": [
      {
        "kDe": "Modell / Artikelcode",
        "kEn": "Model / Product Code",
        "vDe": "ESS-LFP12314B",
        "vEn": "ESS-LFP12314B"
      },
      {
        "kDe": "Nennspannung & Kapazität",
        "kEn": "Nominal Voltage & Capacity",
        "vDe": "12,8 V · 314 Ah · 4.019,2 Wh",
        "vEn": "12.8V · 314Ah · 4,019.2Wh"
      },
      {
        "kDe": "Dauer-Entladeleistung (BMS)",
        "kEn": "Continuous Discharge (BMS)",
        "vDe": "157 A (2.010 W dauerhaft · 200 A Schutzschwelle)",
        "vEn": "157A (2,010W continuous · 200A protection threshold only)"
      },
      {
        "kDe": "Empf. / Max. Ladestrom",
        "kEn": "Charge Current (Rec. / Max)",
        "vDe": "63 A (0,2C) empfohlen · 157 A (0,5C) max",
        "vEn": "63A (0.2C) rec. · 157A (0.5C) max"
      },
      {
        "kDe": "Zyklenlebensdauer",
        "kEn": "Cycle Life Reference",
        "vDe": "≥ 8.000 Zyklen bis 70 % Restkapazität (SOH)",
        "vEn": "≥ 8,000 cycles @ 70% SOH"
      },
      {
        "kDe": "Abmessungen & Gewicht",
        "kEn": "Dimensions & Weight",
        "vDe": "522 × 268 × 222 mm · 26,0 kg",
        "vEn": "522 × 268 × 222 mm · 26.0 kg"
      },
      {
        "kDe": "Garantie & EU-Versand",
        "kEn": "Warranty & Dispatch",
        "vDe": "5 Jahre EU-Garantie · Versand ab Pfungstadt (DE)",
        "vEn": "5-year EU warranty · Dispatched from Pfungstadt, DE"
      }
    ],
    "boxItemsDe": [
      "1× SuntNeew 12V 314Ah LiFePO4 Batterie (4.019,2 Wh)",
      "2× M8 Polschrauben mit integrierter Unterlegscheibe",
      "2× Pol-Isolierkappen",
      "1× Handbuch (DE / EN / FR)"
    ],
    "boxItemsEn": [
      "1× SuntNeew 12V 314Ah LiFePO4 Battery (4,019.2Wh)",
      "2× M8 terminal screws with integrated washer",
      "2× Terminal insulating caps",
      "1× Trilingual EU User Manual (DE / EN / FR)"
    ],
    "faqs": [
      {
        "qDe": "Warum liegt die Dauerentladung der 314Ah bei 157 A, obwohl bei 230Ah 200 A steht?",
        "aDe": "Beide sind unterschiedlich ausgelegt: Die 230Ah nutzt ein 200A JBD Hochstrom-BMS (2.560 W) für große 230V-Wechselrichter. Die 314Ah maximiert die gespeicherte Energie auf 4.019,2 Wh mit konservativen 157 A (0,5C / 2.010 W) für maximale Lebensdauer von ≥ 8.000 Zyklen.",
        "qEn": "Why is 314Ah rated 157A continuous while 230Ah is rated 200A?",
        "aEn": "230Ah is engineered around a 200A JBD BMS (2,560W) for heavy 230V inverters, whereas 314Ah packs 4,019.2Wh in the exact same footprint with a 0.5C / 157A continuous limit to sustain ≥8,000 cycles."
      }
    ]
  }
};

  function bootRvPdp(root) {
    const cfgRaw = root.querySelector('[data-sn-rv-config]')?.textContent || '{}';
    let cfg;
    try {
      cfg = JSON.parse(cfgRaw);
    } catch {
      return;
    }

    const activeModelKey = MODELS[cfg.modelCode] ? cfg.modelCode : 'g31';
    const model = MODELS[activeModelKey];
    const activeLang = cfg.lang === 'en' ? 'en' : 'de';
    const isEn = activeLang === 'en';
    const assets = cfg.assets || {};
    const variants = Array.isArray(cfg.variants) ? cfg.variants : [];
    const currentVariant = variants.find((v) => String(v.id) === String(cfg.selectedVariantId)) || variants[0] || null;
    const basePriceEur = currentVariant && Number(currentVariant.price) > 0
      ? Number(currentVariant.price) / 100
      : Number(model.priceEur || 0);
    const baseCompareEur = currentVariant && Number(currentVariant.compareAtPrice) > Number(currentVariant.price || 0)
      ? Number(currentVariant.compareAtPrice) / 100
      : Number(model.compareEur || 0);

    const resolveAsset = (key) => (key && assets[key] ? assets[key] : key || '');
    const imgW = (url, w) => {
      if (!url || !url.includes('cdn.shopify.com/s/files/')) return url;
      return `${url}${url.includes('?') ? '&' : '?'}width=${w}`;
    };
    const imgSrcset = (url, widths) => {
      if (!url || !url.includes('cdn.shopify.com/s/files/')) return '';
      return ` srcset="${widths.map((w) => `${imgW(url, w)} ${w}w`).join(', ')}"`;
    };

    let orderQty = 1;
    let curSlide = 0;
    let adding = false;
    let heroOrbit3d = null;
    let activeTab3dToken = 0;
    let enginePromise = null;
    let orbitScriptPromise = null;
    let dracoPromise = null;
    let hero3dToken = 0;

    function formatEur(val) {
      const n = Number(val || 0);
      return isEn
        ? '\u20ac' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : '\u20ac' + n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function formatPct(pct) {
      const n = Number(pct || 0);
      const s = Number.isInteger(n) ? String(n) : (isEn ? String(n) : String(n).replace('.', ','));
      return isEn ? `${s}%` : `${s} %`;
    }

    function load3DEngine() {
      if (!enginePromise && cfg.engineUrl) {
        enginePromise = import(cfg.engineUrl);
      }
      return enginePromise || Promise.reject(new Error('Missing 3D engine URL'));
    }

    function loadOrbit3DScript(url) {
      if (window.initRv3DViewer || window.initJumpStarter3DViewer) return Promise.resolve();
      if (!url) return Promise.reject(new Error('Missing 3D orbit script URL'));
      if (!orbitScriptPromise) {
        orbitScriptPromise = import(url).catch((err) => {
          orbitScriptPromise = null;
          throw err;
        });
      }
      return orbitScriptPromise;
    }

    function resolveSelfHostedDraco(jsUrl, wasmTxtUrl, wasmUrl) {
      if (jsUrl && wasmUrl) {
        return Promise.resolve({ js: new URL(jsUrl, window.location.href).href, wasm: wasmUrl });
      }
      if (!jsUrl || !wasmTxtUrl) return Promise.resolve('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
      if (dracoPromise) return dracoPromise;
      dracoPromise = (async () => {
        try {
          const js = new URL(jsUrl, window.location.href).href;
          const res = await fetch(new URL(wasmTxtUrl, window.location.href).href);
          if (!res.ok) throw new Error('Draco WASM txt fetch failed');
          const b64 = (await res.text()).replace(/\s+/g, '');
          const bin = atob(b64);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          const wasm = URL.createObjectURL(new Blob([bytes], { type: 'application/wasm' }));
          return { js, wasm };
        } catch (err) {
          dracoPromise = null;
          console.warn('Self-hosted Draco fallback:', err);
          return 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/';
        }
      })();
      return dracoPromise;
    }

    function calcOrderPricing(qty) {
      const q = Math.max(1, Math.min(20, Math.round(Number(qty) || 1)));
      const tiers = Array.isArray(model.discountTiers) ? model.discountTiers : [];
      const baseCents = Math.round(basePriceEur * 100);
      let activeTier = null;
      for (let i = tiers.length - 1; i >= 0; i--) {
        if (q >= tiers[i].min) {
          activeTier = tiers[i];
          break;
        }
      }
      const nextTier = tiers.find((t) => t.min > q) || null;
      const pct = activeTier ? activeTier.pct : 0;
      const unitCents = Math.round(baseCents * (1 - pct / 100));
      const totalCents = unitCents * q;
      const origTotalCents = baseCents * q;
      const savingCents = Math.max(0, origTotalCents - totalCents);
      const compareCents = q === 1
        ? Math.round(baseCompareEur * 100)
        : origTotalCents;

      let slideImg = null;
      if (Array.isArray(model.packs)) {
        const key = q >= 4 ? model.packs[2].img : q >= 2 ? model.packs[1].img : model.packs[0].img;
        slideImg = resolveAsset(key);
      }

      return {
        qty: q,
        pct,
        total: totalCents / 100,
        compare: compareCents / 100,
        origTotal: origTotalCents / 100,
        unit: unitCents / 100,
        saving: savingCents / 100,
        activeTier,
        nextTier,
        tiers,
        slideImg,
      };
    }

    function syncHeroPackSlide(imgSrc) {
      if (!imgSrc) return;
      const s1 = root.querySelector('#feature-gallery-01 img');
      const s1Btn = root.querySelector('#feature-gallery-01 [data-zoom-src]');
      const th1 = root.querySelector('#gallery-thumbs button img');
      if (s1) {
        s1.src = imgW(imgSrc, 1200);
        if (imgSrc.includes('cdn.shopify.com/s/files/')) {
          s1.srcset = `${imgW(imgSrc, 480)} 480w, ${imgW(imgSrc, 800)} 800w, ${imgW(imgSrc, 1200)} 1200w`;
        } else {
          s1.removeAttribute('srcset');
        }
      }
      if (s1Btn) s1Btn.setAttribute('data-zoom-src', imgW(imgSrc, 1600));
      if (th1) th1.src = imgW(imgSrc, 160);
    }

    function renderPriceAndVariant() {
      const pricing = calcOrderPricing(orderQty);
      orderQty = pricing.qty;

      const priceEl = root.querySelector('#eu-price-display');
      const stickyPriceEl = root.querySelector('#sticky-price-display');
      const stickyTitleEl = root.querySelector('#sticky-title');
      const cmpEl = root.querySelector('#eu-compare-display');
      if (priceEl) priceEl.textContent = formatEur(pricing.total);
      if (stickyPriceEl) stickyPriceEl.textContent = formatEur(pricing.total);
      if (stickyTitleEl) stickyTitleEl.textContent = orderQty > 1 ? `SuntNeew ${model.modelCode} (${orderQty}\u00d7)` : `SuntNeew ${model.modelCode}`;
      if (cmpEl) {
        if (pricing.compare > pricing.total) {
          cmpEl.textContent = formatEur(pricing.compare);
          cmpEl.hidden = false;
        } else {
          cmpEl.hidden = true;
        }
      }

      const qtyInput = root.querySelector('#qty-input');
      const qtyMinus = root.querySelector('#qty-minus');
      const qtyPlus = root.querySelector('#qty-plus');
      if (qtyInput) qtyInput.value = String(orderQty);
      if (qtyMinus) qtyMinus.disabled = orderQty <= 1;
      if (qtyPlus) qtyPlus.disabled = orderQty >= 20;

      const perUnitSuffix = isEn ? '/ea' : '/ Stk.';
      const totalKwh = ((model.limits.wh * orderQty) / 1000).toFixed(2).replace('.', isEn ? '.' : ',');
      const slot = root.querySelector('#eu-dynamic-variant-slot');
      if (!slot) return;

      if (orderQty === 1) {
        const linksHtml = pricing.tiers.map((t, idx) => {
          const prefix = idx > 0 ? '<span class="sn-qty-sep" aria-hidden="true">\u00b7</span>' : '';
          return `${prefix}<button type="button" class="sn-qty-link" data-tier-qty="${t.min}">${t.min}+ (<span>\u2212${formatPct(t.pct)}</span>)</button>`;
        }).join('');
        slot.innerHTML = `
          <div class="sn-qty-strip" data-sn-qty-strip>
            <span class="sn-qty-strip__label">${isEn ? 'Volume savings:' : 'Mengenrabatt:'}</span>
            <span class="sn-qty-strip__links">${linksHtml}</span>
          </div>`;
      } else {
        const summaryHtml = isEn
          ? `<span class="sn-qty-summary">\u2713 <strong>\u2212${formatPct(pricing.pct)} active</strong> \u00b7 You save <strong>${formatEur(pricing.saving)}</strong> (${formatEur(pricing.unit)} ${perUnitSuffix} \u00b7 ${totalKwh} kWh)</span>`
          : `<span class="sn-qty-summary">\u2713 <strong>\u2212${formatPct(pricing.pct)} aktiv</strong> \u00b7 Sie sparen <strong>${formatEur(pricing.saving)}</strong> (${formatEur(pricing.unit)} ${perUnitSuffix} \u00b7 ${totalKwh} kWh)</span>`;

        let rightHtml = '';
        if (pricing.nextTier) {
          const diff = pricing.nextTier.min - orderQty;
          const nudgeText = diff === 1
            ? (isEn ? `+1 pc \u2192 \u2212${formatPct(pricing.nextTier.pct)}` : `+1 Stk. \u2192 \u2212${formatPct(pricing.nextTier.pct)}`)
            : (isEn ? `${pricing.nextTier.min}+ (\u2212${formatPct(pricing.nextTier.pct)}) \u2192` : `ab ${pricing.nextTier.min} Stk. \u2212${formatPct(pricing.nextTier.pct)} \u2192`);
          rightHtml = `<button type="button" class="sn-qty-next" data-tier-qty="${pricing.nextTier.min}">${nudgeText}</button>`;
        } else {
          rightHtml = `<span class="sn-qty-max">${isEn ? 'Top tier active' : 'H\u00f6chststufe aktiv'}</span>`;
        }

        slot.innerHTML = `
          <div class="sn-qty-strip is-active" data-sn-qty-strip>
            ${summaryHtml}
            ${rightHtml}
          </div>`;
      }

      slot.querySelectorAll('[data-tier-qty]').forEach((btn) => {
        btn.addEventListener('click', () => {
          orderQty = Number(btn.dataset.tierQty) || 1;
          renderPriceAndVariant();
          syncHeroPackSlide(calcOrderPricing(orderQty).slideImg);
        });
      });
    }

    function goSlide(n) {
      const total = model.gallery.length;
      curSlide = ((n % total) + total) % total;
      const track = root.querySelector('#pair-gallery');
      const cards = track?.querySelectorAll('.feature-card');
      if (track && cards?.[curSlide] && typeof track.scrollTo === 'function') {
        track.scrollTo({ left: cards[curSlide].offsetLeft, behavior: 'smooth' });
      }
      root.querySelectorAll('#gallery-thumbs button').forEach((b, i) => b.setAttribute('aria-pressed', i === curSlide ? 'true' : 'false'));
      root.querySelectorAll('#gallery-dots .dot').forEach((d, i) => d.classList.toggle('active', i === curSlide));
    }

    async function mountHeroExterior3D() {
      const host = root.querySelector('#eu-hero-360-host');
      const panel3d = root.querySelector('#eu-hero-3d-panel');
      if (!host || !cfg.glbUrl) return;
      const token = ++hero3dToken;
      if (heroOrbit3d) {
        heroOrbit3d.destroy();
        heroOrbit3d = null;
      }
      host.innerHTML = `<div style="display:grid;place-items:center;height:100%;min-height:320px;color:#52525b;font-size:13px;font-weight:500">${isEn ? 'Loading interactive 3D view\u2026' : 'Interaktive 3D-Ansicht wird geladen\u2026'}</div>`;
      try {
        const [, resolvedDraco] = await Promise.all([
          loadOrbit3DScript(cfg.orbit3dUrl),
          resolveSelfHostedDraco(cfg.dracoJsUrl, cfg.dracoWasmTxtUrl, cfg.dracoWasmUrl),
        ]);
        if (token !== hero3dToken || panel3d?.hidden) return;
        const viewerFn = window.initRv3DViewer || window.initJumpStarter3DViewer;
        if (typeof viewerFn !== 'function') throw new Error('3D orbit viewer missing');
        host.innerHTML = '';
        heroOrbit3d = viewerFn({
          mount: host,
          glbUrl: cfg.glbUrl,
          posterUrl: imgW(resolveAsset(model.gallery[0]?.src), 1200),
          dracoPath: resolvedDraco,
          lang: activeLang,
          dims: { ...model.studio3d.dims, order: 'lwd', axisPrefix: true },
        });
      } catch (err) {
        console.error('RV Hero 3D load error:', err);
        if (token === hero3dToken) {
          host.innerHTML = `<div style="display:grid;place-items:center;height:100%;min-height:320px;color:#71717a;font-size:13px">${isEn ? '3D view unavailable.' : '3D-Ansicht konnte nicht geladen werden.'}</div>`;
        }
      }
    }

    async function mount3DInstance(mountId, loaderId) {
      const token = ++activeTab3dToken;
      const oldEl = root.querySelector('#' + mountId);
      if (!oldEl) return;
      const mountEl = document.createElement('div');
      mountEl.id = mountId;
      mountEl.className = oldEl.className;
      oldEl.replaceWith(mountEl);

      const loaderEl = root.querySelector('#' + loaderId);
      if (loaderEl) loaderEl.hidden = false;

      try {
        const mod = await load3DEngine();
        if (token !== activeTab3dToken) return;
        const bootFn = mod?.mountSuntNeew3D || window.__SN_BOOT__;
        if (typeof bootFn !== 'function') throw new Error('3D module missing mountSuntNeew3D');
        await bootFn('explorer', mountEl, {
          sku: model.studio3d.sku,
          theme: 'eu-lab',
          locale: isEn ? 'en-US' : 'de-DE',
          ringMode: 'single',
          embedded: true,
          assetUrls: {
            chunks: cfg.chunks || [],
            labelUrl: cfg.labelUrl || '',
            dracoPath: (cfg.dracoJsUrl && cfg.dracoWasmUrl)
              ? { js: new URL(cfg.dracoJsUrl, window.location.href).href, wasm: cfg.dracoWasmUrl }
              : undefined,
            dracoJsUrl: cfg.dracoWasmUrl ? '' : (cfg.dracoJsUrl || ''),
            dracoWasmTxtUrl: cfg.dracoWasmUrl ? '' : (cfg.dracoWasmTxtUrl || ''),
          },
        });
        if (loaderEl) loaderEl.hidden = true;
        window.dispatchEvent(new Event('resize'));
      } catch (err) {
        console.error('RV 3D load error:', err);
        if (loaderEl) {
          const span = loaderEl.querySelector('span');
          if (span) span.textContent = isEn ? '3D load error.' : '3D-Modell konnte nicht geladen werden.';
        }
      }
    }

    function switchTab(tabId) {
      root.querySelectorAll('[data-pdp-tab]').forEach((a) => {
        const on = a.dataset.pdpTab === tabId;
        a.classList.toggle('active', on);
        a.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      root.querySelectorAll('[data-tab-panel]').forEach((p) => {
        p.hidden = p.dataset.tabPanel !== tabId;
      });
      if (tabId === '3d') {
        mount3DInstance('sn-rv-tab-3d-mount', 'sn-rv-tab-3d-loader');
      }
    }

    function setGalleryMode(mode) {
      const is3d = mode === '3d';
      root.querySelectorAll('[data-gallery-mode]').forEach((b) => {
        const on = b.dataset.galleryMode === mode;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      const pair = root.querySelector('.gallery-pair');
      const help = root.querySelector('#gallery-help-caption');
      const panel3d = root.querySelector('#eu-hero-3d-panel');
      if (pair) pair.hidden = is3d;
      if (help) help.hidden = is3d;
      if (panel3d) panel3d.hidden = !is3d;
      if (is3d) {
        if (heroOrbit3d) heroOrbit3d.resume?.();
        else mountHeroExterior3D();
      } else {
        heroOrbit3d?.pause?.();
      }
    }

    function evalFit(fitKey) {
      root.querySelectorAll('#eu-fit-check [data-fit]').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.fit === fitKey ? 'true' : 'false');
      });
      const entry = model.fitCopy[fitKey] || model.fitCopy.camper;
      const resEl = root.querySelector('#eu-fit-result');
      if (resEl) {
        resEl.className = 'eu-fit-result ' + (entry.ok ? 'is-ok' : 'is-warn');
        resEl.textContent = isEn ? entry.en : entry.de;
      }
    }

    // Initial Hydration
    const specLineEl = root.querySelector('#product-spec-line');
    if (specLineEl) specLineEl.textContent = isEn ? model.specLineEn : model.specLineDe;

    const dimsFootEl = root.querySelector('#hero-3d-dims-label');
    if (dimsFootEl) {
      dimsFootEl.textContent = `${model.studio3d.dims.w} \u00d7 ${model.studio3d.dims.d} \u00d7 ${model.studio3d.dims.h} \u00b7 ${isEn ? model.studio3d.dims.weightEn : model.studio3d.dims.weightDe}`;
    }

    const kpiStripEl = root.querySelector('#eu-spec-strip');
    if (kpiStripEl) {
      kpiStripEl.innerHTML = model.kpis.map((item) => `
        <div class="eu-spec-cell" role="listitem">
          <span class="eu-spec-cell__val">${item.val}</span>
          <span class="eu-spec-cell__lbl">${isEn ? item.en : item.de}</span>
        </div>`).join('');
    }

    const hlEl = root.querySelector('#product-highlights');
    if (hlEl) {
      hlEl.innerHTML = (isEn ? model.chipsEn : model.chipsDe).map((c) => `<li>${c}</li>`).join('');
    }

    evalFit('camper');
    renderPriceAndVariant();

    // Gallery 7 slides + thumbs + dots
    const packImg = calcOrderPricing(orderQty).slideImg;
    const track = root.querySelector('#pair-gallery');
    if (track) {
      track.innerHTML = model.gallery.map((g, idx) => {
        const src = idx === 0 && packImg ? packImg : resolveAsset(g.src);
        const badges = (g.overlays || []).filter((o) => o.type === 'badge').map((o) =>
          `<span class="eu-media-badge"><span class="js-360-pill-dot" aria-hidden="true"></span><span>${isEn ? o.en : o.de}</span></span>`
        ).join('');
        const cards = idx > 0 ? (g.overlays || []).filter((o) => o.type !== 'badge').map((o) =>
          `<span class="eu-ov-bl"><strong>${isEn ? o.titleEn : o.titleDe}</strong><small>${isEn ? o.subEn : o.subDe}</small></span>`
        ).join('') : '';
        const pins = (g.cadPins || []).map((p) =>
          `<span class="${p.cls}" style="${p.style}">${isEn ? p.en : p.de}</span>`
        ).join('');
        return `
          <article class="feature-card" id="feature-gallery-0${idx + 1}">
            <div class="image-module">
              <button class="image-button" type="button" data-zoom-trigger data-zoom-src="${imgW(src, 1600)}" data-zoom-title="SuntNeew ${model.modelCode} \u2014 ${isEn ? g.badgeEn : g.badgeDe}">
                <img src="${imgW(src, 800)}"${imgSrcset(src, [480, 800, 1200])} sizes="(max-width: 960px) 100vw, 55vw" width="1200" height="1200" alt="${isEn ? g.altEn : g.altDe}" ${idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">
                ${badges}${cards}${pins}
                <span class="zoom-label" aria-hidden="true">Zoom +</span>
              </button>
            </div>
          </article>`;
      }).join('');
    }

    const thumbsEl = root.querySelector('#gallery-thumbs');
    if (thumbsEl) {
      thumbsEl.innerHTML = model.gallery.map((g, idx) => {
        const src = idx === 0 && packImg ? packImg : resolveAsset(g.thumb || g.src);
        return `<button type="button" data-carousel-tab="${idx}" aria-pressed="${idx === 0 ? 'true' : 'false'}" aria-label="${isEn ? g.badgeEn : g.badgeDe}"><img src="${imgW(src, 160)}" alt="" width="88" height="88" loading="lazy" decoding="async"></button>`;
      }).join('');
      thumbsEl.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => goSlide(i)));
    }

    const dotsEl = root.querySelector('#gallery-dots');
    if (dotsEl) {
      dotsEl.innerHTML = model.gallery.map((_, idx) =>
        `<button type="button" class="dot${idx === 0 ? ' active' : ''}" data-dot="${idx}" aria-label="Slide ${idx + 1}"></button>`
      ).join('');
      dotsEl.querySelectorAll('.dot').forEach((d, i) => d.addEventListener('click', () => goSlide(i)));
    }

    // Bento Showcase
    const b = model.bento;
    const heroBentoImg = resolveAsset(b.heroImg);
    const inboxImg = resolveAsset(model.gallery[6].src);
    function renderBentoRow(arr) {
      if (!arr.length) return '';
      return `<div class="eu-bento-grid-3">${arr.map((c) => {
        const cImg = resolveAsset(c.img);
        return `
          <article class="eu-bento-card">
            <div class="eu-bento-card__top">
              <span class="eu-bento-card__kicker">${isEn ? c.kickEn : c.kickDe}</span>
              <h3>${isEn ? c.titleEn : c.titleDe}</h3>
              <p>${isEn ? c.bodyEn : c.bodyDe}</p>
            </div>
            <div class="eu-bento-card__media eu-bento-card__media--scene">
              <button type="button" data-zoom-trigger data-zoom-src="${imgW(cImg, 1600)}" data-zoom-title="SuntNeew ${model.modelCode} \u2014 ${isEn ? c.titleEn : c.titleDe}">
                <img src="${imgW(cImg, 800)}"${imgSrcset(cImg, [480, 800, 1200])} sizes="(max-width: 767px) 100vw, 50vw" width="1200" height="800" alt="${isEn ? c.titleEn : c.titleDe}" loading="lazy" decoding="async" draggable="false">
                <span class="eu-media-badge"><span class="js-360-pill-dot" aria-hidden="true"></span><span>${isEn ? c.pillEn : c.pillDe}</span></span>
              </button>
            </div>
          </article>`;
      }).join('')}</div>`;
    }

    const bentoEl = root.querySelector('#showcase-bento');
    if (bentoEl) {
      bentoEl.innerHTML = `
        <article class="eu-bento-hero">
          <div class="eu-bento-hero__media">
            <button type="button" data-zoom-trigger data-zoom-src="${imgW(heroBentoImg, 1600)}" data-zoom-title="SuntNeew ${model.modelCode}">
              <img src="${imgW(heroBentoImg, 1080)}"${imgSrcset(heroBentoImg, [640, 1080, 1600])} sizes="(max-width: 960px) 100vw, 1140px" width="1600" height="900" alt="SuntNeew ${model.modelCode}" loading="lazy" decoding="async" draggable="false">
              <span class="eu-media-badge"><span class="js-360-pill-dot" aria-hidden="true"></span><span>${isEn ? b.heroPillEn : b.heroPillDe}</span></span>
              <span class="eu-showcase-zoom-hint">Zoom +</span>
            </button>
          </div>
          <div class="eu-bento-hero__foot">
            <div class="eu-bento-hero__copy">
              <p class="eyebrow">${isEn ? b.heroEyebrowEn : b.heroEyebrowDe}</p>
              <h3>${isEn ? b.heroTitleEn : b.heroTitleDe}</h3>
              <p>${isEn ? b.heroBodyEn : b.heroBodyDe}</p>
            </div>
            <div class="eu-bento-stats">
              ${b.heroStats.map((s) => `<div class="eu-bento-stat-pill"><strong>${s.val}</strong><small>${isEn ? s.en : s.de}</small></div>`).join('')}
            </div>
          </div>
        </article>
        ${renderBentoRow(b.cards.slice(0, 3))}
        ${renderBentoRow(b.cards.slice(3, 6))}
        <div class="eu-bento-grid-2">
          <article class="eu-bento-dark">
            <div>
              <span class="eu-bento-card__kicker">${isEn ? 'BMS SAFETY & EU COMPLIANCE' : 'BMS-SCHUTZ & EU-KONFORMIT\u00c4T'}</span>
              <h3>${isEn ? (b.darkTitleEn || b.darkTitleDe || '') : (b.darkTitleDe || b.darkTitleEn || '')}</h3>
              <p>${isEn ? (b.darkBodyEn || b.darkBodyDe || '') : (b.darkBodyDe || b.darkBodyEn || '')}</p>
            </div>
            <div class="eu-bento-dark__visual">
              <img src="${imgW('https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-rv-bms-safety-macro.webp?v=1797305818', 800)}"${imgSrcset('https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-rv-bms-safety-macro.webp?v=1797305818', [480, 800, 1200])} sizes="(max-width: 960px) 100vw, 55vw" width="1200" height="675" alt="SuntNeew ${model.modelCode} Smart BMS & prismatic LiFePO4 architecture" loading="lazy" decoding="async" draggable="false">
              <div class="eu-bento-dark__chips">
                <span class="eu-bento-dark__chip">JBD Smart BMS</span>
                <span class="eu-bento-dark__chip">${isEn ? '0 °C Cold-Charge Cut-Off' : '0 °C Tieftemp.-Schutz'}</span>
                <span class="eu-bento-dark__chip">CE-EMC · UN38.3</span>
              </div>
            </div>
            <div class="eu-bento-dark-specs">
              ${b.darkSpecs.map((d) => `<div class="eu-bento-dark-cell"><strong>${d.val}</strong><span>${isEn ? d.en : d.de}</span></div>`).join('')}
            </div>
          </article>
          <article class="eu-bento-card">
            <div class="eu-bento-card__top">
              <span class="eu-bento-card__kicker">${isEn ? 'IN THE BOX' : 'IM LIEFERUMFANG'}</span>
              <h3>${isEn ? (b.boxTitleEn || b.boxTitleDe || '') : (b.boxTitleDe || b.boxTitleEn || '')}</h3>
              <p>${isEn ? (b.boxBodyEn || b.boxBodyDe || '') : (b.boxBodyDe || b.boxBodyEn || '')}</p>
            </div>
            <div class="eu-bento-card__media">
              <button type="button" data-zoom-trigger data-zoom-src="${imgW(inboxImg, 1600)}" data-zoom-title="SuntNeew ${model.modelCode} \u2014 ${isEn ? 'In the Box' : 'Lieferumfang'}">
                <img src="${imgW(inboxImg, 800)}"${imgSrcset(inboxImg, [480, 800, 1200])} sizes="(max-width: 767px) 100vw, 50vw" width="1200" height="1200" alt="SuntNeew ${model.modelCode} Lieferumfang" loading="lazy" decoding="async" draggable="false">
              </button>
            </div>
          </article>
        </div>`;
    }

    // Preparation section
    const prepIntroEl = root.querySelector('#prep-intro');
    const prepGridEl = root.querySelector('#prep-grid');
    if (prepIntroEl) prepIntroEl.textContent = isEn ? model.prep.introEn : model.prep.introDe;
    if (prepGridEl) {
      prepGridEl.innerHTML = model.prep.steps.map((st, idx) =>
        `<article><span class="step-number">0${idx + 1}</span><h3>${isEn ? st.tEn : st.tDe}</h3><p>${isEn ? st.dEn : st.dDe}</p></article>`
      ).join('');
    }

    // Compare Table active highlight & links
    const cmpOrder = ['g31', 'g24', '230ah', '314ah'];
    const colIdx = cmpOrder.indexOf(activeModelKey) + 1;
    root.querySelectorAll('#eu-compare-table tr').forEach((tr) => {
      Array.from(tr.children).forEach((cell, i) => {
        cell.classList.toggle('is-current-col', i === colIdx);
        const badge = cell.querySelector('.eu-compare-badge');
        if (badge) {
          badge.hidden = i !== colIdx;
          badge.textContent = isEn ? 'Current' : 'Aktuell';
        }
      });
    });

    // Specs, Box, Manuals, FAQ
    const specTableEl = root.querySelector('#spec-table');
    if (specTableEl) {
      specTableEl.innerHTML = model.specs.map((s) =>
        `<div><dt>${isEn ? s.kEn : s.kDe}</dt><dd>${isEn ? s.vEn : s.vDe}</dd></div>`
      ).join('');
    }
    const pkgListEl = root.querySelector('#package-list');
    if (pkgListEl) {
      pkgListEl.innerHTML = (isEn ? model.boxItemsEn : model.boxItemsDe)
        .map((it, i) => `<li><span class="item-number">0${i + 1}</span><span>${it}</span></li>`).join('');
    }
    const boxImgEl = root.querySelector('#box-tab-img');
    const boxZoomEl = root.querySelector('#box-zoom-btn');
    if (boxImgEl) {
      boxImgEl.src = imgW(inboxImg, 800);
      if (inboxImg.includes('cdn.shopify.com/s/files/')) {
        boxImgEl.srcset = `${imgW(inboxImg, 480)} 480w, ${imgW(inboxImg, 800)} 800w, ${imgW(inboxImg, 1200)} 1200w`;
      }
    }
    if (boxZoomEl) boxZoomEl.setAttribute('data-zoom-src', imgW(inboxImg, 1600));

    const manActions = root.querySelector('#manual-actions');
    if (manActions) {
      const mDeLabel = isEn ? 'DE / EN / FR Manual \u2197' : 'DE / EN / FR Handbuch \u2197';
      const mEnLabel = isEn ? 'English Manual (PDF) \u2197' : 'Englisches Handbuch (PDF) \u2197';
      manActions.innerHTML = `
        <a class="sn-btn sn-btn--primary" href="${model.manualDe}" target="_blank" rel="noopener">${mDeLabel}</a>
        <a class="sn-btn sn-btn--secondary" href="${model.manualEn}" target="_blank" rel="noopener">${mEnLabel}</a>
        ${(model.extraDocs || []).map((d) => `<a class="sn-btn sn-btn--secondary" href="${d.url}" target="_blank" rel="noopener">${isEn ? d.labelEn : d.labelDe}</a>`).join('')}
      `;
    }

    const faqListEl = root.querySelector('#faq-list');
    if (faqListEl) {
      faqListEl.innerHTML = model.faqs.map((f, i) => `
        <details${i === 0 ? ' open' : ''}>
          <summary>${isEn ? f.qEn : f.qDe}</summary>
          <div class="faq-answer"><p>${isEn ? f.aEn : f.aDe}</p></div>
        </details>`).join('');
    }

    // Event bindings
    const qtyInputEl = root.querySelector('#qty-input');
    function commitTypedQty() {
      const raw = parseInt(String(qtyInputEl?.value || '').replace(/[^\d]/g, ''), 10);
      orderQty = Number.isFinite(raw) ? Math.max(1, Math.min(20, raw)) : 1;
      renderPriceAndVariant();
      syncHeroPackSlide(calcOrderPricing(orderQty).slideImg);
    }
    qtyInputEl?.addEventListener('change', commitTypedQty);
    qtyInputEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commitTypedQty();
      }
    });
    root.querySelector('#qty-minus')?.addEventListener('click', () => {
      orderQty = Math.max(1, orderQty - 1);
      renderPriceAndVariant();
      syncHeroPackSlide(calcOrderPricing(orderQty).slideImg);
    });
    root.querySelector('#qty-plus')?.addEventListener('click', () => {
      orderQty = Math.min(20, orderQty + 1);
      renderPriceAndVariant();
      syncHeroPackSlide(calcOrderPricing(orderQty).slideImg);
    });

    root.querySelectorAll('#eu-fit-check [data-fit]').forEach((b) => {
      b.addEventListener('click', () => evalFit(b.dataset.fit));
    });

    root.querySelectorAll('[data-gallery-mode]').forEach((b) => {
      b.addEventListener('click', () => setGalleryMode(b.dataset.galleryMode));
    });

    root.querySelector('#gallery-prev')?.addEventListener('click', () => goSlide(curSlide - 1));
    root.querySelector('#gallery-next')?.addEventListener('click', () => goSlide(curSlide + 1));

    if (track) {
      let tmr = null;
      track.addEventListener('scroll', () => {
        clearTimeout(tmr);
        tmr = setTimeout(() => {
          const idx = Math.round(track.scrollLeft / (track.clientWidth || 1));
          if (idx !== curSlide) {
            curSlide = idx;
            root.querySelectorAll('#gallery-thumbs button').forEach((b, i) => b.setAttribute('aria-pressed', i === curSlide ? 'true' : 'false'));
            root.querySelectorAll('#gallery-dots .dot').forEach((d, i) => d.classList.toggle('active', i === curSlide));
          }
        }, 60);
      }, { passive: true });
    }

    root.querySelectorAll('[data-pdp-tab]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        switchTab(a.dataset.pdpTab);
      });
    });

    root.querySelectorAll('[data-jump-tab]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const targetTab = el.dataset.jumpTab;
        switchTab(targetTab);
        const scrollTarget = targetTab === '3d' ? root.querySelector('#architecture-3d') : root.querySelector('.product-nav');
        scrollTarget?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    function syncTabFromHash() {
      const h = (window.location.hash || '').toLowerCase();
      const map = {
        '#architecture-3d': '3d',
        '#pdp-3d-lab': '3d',
        '#specs': 'specs',
        '#box': 'box',
        '#manuals': 'manuals',
        '#faq': 'faq',
        '#features': 'features',
      };
      const targetTab = map[h];
      if (!targetTab) return;
      switchTab(targetTab);
      const scrollTarget = targetTab === '3d' ? root.querySelector('#architecture-3d') : root.querySelector('.product-nav');
      scrollTarget?.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(syncTabFromHash, 120);
    window.addEventListener('hashchange', syncTabFromHash);

    root.querySelectorAll('.assurance-close').forEach((b) => {
      b.addEventListener('click', () => b.closest('details')?.removeAttribute('open'));
    });

    // Lightbox dialog
    const dlg = document.getElementById('sn-rv-image-dialog');
    const dlgImg = document.getElementById('sn-rv-dialog-img');
    const dlgTitle = document.getElementById('sn-rv-dialog-title');
    root.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-zoom-trigger]');
      if (!trigger || !dlg || !dlgImg) return;
      dlgImg.src = trigger.getAttribute('data-zoom-src') || '';
      if (dlgTitle) dlgTitle.textContent = trigger.getAttribute('data-zoom-title') || `SuntNeew ${model.modelCode}`;
      if (typeof dlg.showModal === 'function') dlg.showModal();
    });
    document.getElementById('sn-rv-dialog-close')?.addEventListener('click', () => dlg?.close());

    // Live Shopify Ajax Cart
    const atcBtn = root.querySelector('#purchase-button');
    const stickyAtcBtn = root.querySelector('#sticky-purchase-button');
    const feedback = root.querySelector('#cart-feedback');
    const feedbackTxt = root.querySelector('#cart-feedback-text');
    root.querySelector('#cart-feedback-close')?.addEventListener('click', () => {
      if (feedback) feedback.hidden = true;
    });

    async function handleAdd() {
      const vid = currentVariant?.id;
      if (!vid || (currentVariant && !currentVariant.available) || adding) return;
      adding = true;
      if (atcBtn) atcBtn.disabled = true;
      if (stickyAtcBtn) stickyAtcBtn.disabled = true;
      let ok = false;
      try {
        if (window.SuntNeewCart && typeof window.SuntNeewCart.add === 'function') {
          ok = await window.SuntNeewCart.add(vid, orderQty);
        } else {
          const r = await fetch(cfg.cartAddUrl || '/cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ items: [{ id: vid, quantity: orderQty }] }),
          });
          ok = r.ok;
          if (ok) document.documentElement.dispatchEvent(new CustomEvent('cart:refresh', { bubbles: true }));
        }
      } catch (_) {
        ok = false;
      }
      if (feedback && feedbackTxt) {
        const pricing = calcOrderPricing(orderQty);
        feedbackTxt.textContent = ok
          ? (isEn
            ? `Added ${orderQty}\u00d7 SuntNeew ${model.modelCode} (${formatEur(pricing.total)}) to EU bag.`
            : `${orderQty}\u00d7 SuntNeew ${model.modelCode} (${formatEur(pricing.total)}) zum EU-Warenkorb hinzugef\u00fcgt.`)
          : (isEn ? 'Could not add to bag. Please retry.' : 'Konnte nicht hinzugef\u00fcgt werden. Bitte erneut versuchen.');
        feedback.hidden = false;
      }
      adding = false;
      if (atcBtn) atcBtn.disabled = !currentVariant?.available;
      if (stickyAtcBtn) stickyAtcBtn.disabled = !currentVariant?.available;
    }

    root.querySelector('#buy-form')?.addEventListener('submit', (e) => { e.preventDefault(); handleAdd(); });
    stickyAtcBtn?.addEventListener('click', handleAdd);

    const stickyBar = root.querySelector('#sticky-buy');
    const buyForm = root.querySelector('#buy-form');
    if (stickyBar && buyForm) {
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
          const entry = entries[0];
          if (!entry) return;
          const pastTop = !entry.isIntersecting && entry.boundingClientRect.top < 64;
          stickyBar.hidden = !pastTop;
        }, { rootMargin: '-64px 0px 0px 0px', threshold: 0 }).observe(buyForm);
      } else {
        const onScroll = () => { stickyBar.hidden = buyForm.getBoundingClientRect().bottom >= 64; };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
      }
    }

    // On-demand hover/focus warm-up for 3D engines (never downloaded eagerly on page load)
    const warmHero3D = () => {
      if (cfg.orbit3dUrl) loadOrbit3DScript(cfg.orbit3dUrl).catch(() => {});
      if (cfg.dracoJsUrl && (cfg.dracoWasmUrl || cfg.dracoWasmTxtUrl)) {
        resolveSelfHostedDraco(cfg.dracoJsUrl, cfg.dracoWasmTxtUrl, cfg.dracoWasmUrl).catch(() => {});
      }
    };
    root.querySelectorAll('[data-gallery-mode="3d"]').forEach((el) => {
      el.addEventListener('pointerenter', warmHero3D, { once: true });
      el.addEventListener('focus', warmHero3D, { once: true });
    });
    const warmInside3D = () => { load3DEngine().catch(() => {}); };
    root.querySelectorAll('[data-pdp-tab="3d"], [data-jump-tab="3d"]').forEach((el) => {
      el.addEventListener('pointerenter', warmInside3D, { once: true });
      el.addEventListener('focus', warmInside3D, { once: true });
    });
  }

  document.querySelectorAll('[data-sn-rv-eu-pdp]').forEach(bootRvPdp);
})();
