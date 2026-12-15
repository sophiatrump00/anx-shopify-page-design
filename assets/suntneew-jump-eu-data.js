/**
 * SuntNeew EU Jump Starter Series — Config-Driven PDP Schema (C2 | A3 | A20 | U23)
 * Strict European compliance (Metric BAR/mm/kg/°C, verified EU datasheets & manuals).
 */
window.SN_EU_MODELS = {
  c2: {
    modelCode: 'C2',
    sku: 'SN-EU-JS-C2',
    handle: 'suntneew-c2-jump-starter-with-air-compressor-12000mah',
    modelTag: 'C2',
    eyebrow: 'SUNTNEEW EU / C2',
    titleDe: 'C2 4.000A 12V-Starthilfe & 10,3 BAR Kompressor',
    titleEn: 'C2 4,000A 12V Jump Starter & 10.3 BAR Air Compressor',
    specLineDe: 'Geprüft für −10 °C bis +50 °C · 22-mm-Zylinder · EVA-Koffer (0,84 kg)',
    specLineEn: 'Rated −10 °C to +50 °C · 22 mm cylinder · EVA hard case (0.84 kg)',
    kpis: [
      { val: '4.000 A', de: '12V Spitzenstrom', en: '12V Peak Current' },
      { valDe: '8,0L / 5,0L', valEn: '8.0L / 5.0L', de: 'Benzin / Diesel', en: 'Petrol / Diesel' },
      { val: '10,3 BAR', de: '150 PSI Auto-Stopp', en: '150 PSI Auto-Stop' },
      { val: '44,4 Wh', de: '12.000 mAh · 0,84 kg', en: '12,000 mAh · 0.84 kg' },
    ],
    subtitleDe: '4.000 A Spitzenstrom für Motoren bis 8,0 L Benzin & 5,0 L Diesel · Integrierter 10,3 BAR Auto-Stopp-Kompressor (22-mm-Zylinder, ca. 5 Min. 195/65R15) · 12.000 mAh / 44,4 Wh · Dual-Farbdisplay · nur 0,84 kg im EVA-Koffer.',
    subtitleEn: '4,000 A peak current for engines up to 8.0L petrol & 5.0L diesel · Built-in 10.3 BAR auto-stop compressor (22 mm cylinder, approx. 5 min 195/65R15) · 12,000 mAh / 44.4 Wh · Dual color display · only 0.84 kg in EVA hard case.',
    priceEur: 82.99,
    compareAtEur: 99.99,
    variantLabelDe: 'EU-Edition · 12.000 mAh (Schwarz/Silber + EVA)',
    variantLabelEn: 'EU Edition · 12,000 mAh (Black/Silver + EVA)',
    variants: null,
    ratingText: '5,0 / 5 (EU)',
    ctaDe: 'In den Warenkorb',
    ctaEn: 'Add to cart',
    limits: { gasL: 8.0, dieselL: 5.0 },
    hasCompressor: true,
    manualUrl: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-c2-user-manual-en-fr-de.pdf?v=1796095977',
    extraDocs: [],
    studio3d: {
      glbUrl: 'assets/3d/c2-exterior.glb',
      posterUrl: 'assets/3d/c2-3d-poster.webp',
      dracoPath: 'assets/3d/vendor/draco/',
      dims: { h: '205 mm', w: '120 mm', d: '53 mm', weightDe: '0,84 kg', weightEn: '0.84 kg' },
    },
    chipsDe: ['4.000 A Starthilfe', '10,3 BAR Kompressor', '8,0 L Benzin · 5,0 L Diesel', '12.000 mAh · 44,4 Wh', '300 lm LED (3 Modi)', 'EVA-Hartschalenkoffer'],
    chipsEn: ['4,000 A Jump Start', '10.3 BAR Compressor', '8.0L Petrol · 5.0L Diesel', '12,000 mAh · 44.4 Wh', '300 lm LED (3 Modes)', 'EVA Hard Case Included'],
    gallery: [
      {
        src: 'assets/c2-gallery-01-main.webp',
        thumb: 'assets/c2-gallery-01-main.webp',
        badgeDe: 'C2 · 4.000 A + 10,3 BAR',
        badgeEn: 'C2 · 4,000 A + 10.3 BAR',
        altDe: 'SuntNeew C2 4.000A Starthilfe mit 10,3 BAR Kompressor und 10AWG Smart-Klemmen',
        altEn: 'SuntNeew C2 4,000A Jump Starter with 10.3 BAR Compressor and 10AWG Smart Clamps',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '4.000 A · 8,0 L BENZIN / 5,0 L DIESEL', en: '4,000 A · 8.0L PETROL / 5.0L DIESEL' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '2-IN-1 KOMBI · NUR 0,84 KG', titleEn: '2-IN-1 COMBO · ONLY 0.84 KG', subDe: '12V-Starthilfe + 10,3 BAR Auto-Stopp · inkl. EVA-Koffer', subEn: '12V Jump Start + 10.3 BAR Auto-Stop · EVA Hard Case' },
        ],
      },
      {
        src: 'assets/c2-gallery-02-eu-2in1.webp',
        thumb: 'assets/c2-gallery-02-eu-2in1.webp',
        badgeDe: '22-MM ZYLINDER · 5 MODI',
        badgeEn: '22 MM CYLINDER · 5 MODES',
        altDe: 'C2 Farbdisplay mit BAR/PSI/KPA Anzeige',
        altEn: 'C2 dual color display showing BAR/PSI/KPA readout',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'DUAL-FARBDISPLAY · ECHTZEIT-DRUCK', en: 'DUAL COLOR DISPLAY · REALTIME BAR' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'SOLL- & IST-DRUCK IN BAR', titleEn: 'TARGET & LIVE PRESSURE IN BAR', subDe: 'Auto · Motorrad · Fahrrad · Ball · Frei-Modus (0,2–10,3 BAR)', subEn: 'Car · Motorcycle · Bike · Ball · Custom Mode (0.2–10.3 BAR)' },
        ],
      },
      {
        src: 'assets/c2-gallery-03-eu-jumpstart.webp',
        thumb: 'assets/c2-gallery-03-eu-jumpstart.webp',
        badgeDe: '12V-STARTHILFE · −10~+50 °C',
        badgeEn: '12V JUMP START · −10~+50 °C',
        altDe: 'SuntNeew C2 Starthilfe im Motorraum',
        altEn: 'SuntNeew C2 connected to 12V car battery',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'BIS 8,0 L BENZIN · BIS 5,0 L DIESEL', en: 'UP TO 8.0L PETROL · 5.0L DIESEL' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '4.000 A SPITZENSTROM (2.000 A START)', titleEn: '4,000 A PEAK (2,000 A CRANKING)', subDe: '10AWG EC5 Smart-Klemmen · 90 °C Abschaltung & Verpolungsschutz', subEn: '10AWG EC5 Smart Clamps · 90 °C Cutoff & Reverse Polarity Guard' },
        ],
      },
      {
        src: 'assets/c2-gallery-04-eu-compressor.webp',
        thumb: 'assets/c2-gallery-04-eu-compressor.webp',
        badgeDe: '10,3 BAR (150 PSI) KOMPRESSOR',
        badgeEn: '10.3 BAR (150 PSI) COMPRESSOR',
        altDe: 'SuntNeew C2 befüllt PKW-Reifen mit 22-mm-Zylinder',
        altEn: 'SuntNeew C2 inflating car tire on asphalt',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '96 W MOTOR · 22-MM-ZYLINDER', en: '96 W MOTOR · 22 MM CYLINDER' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'AUTO-STOPP BEI ZIELDRUCK', titleEn: 'AUTO-STOP AT TARGET PRESSURE', subDe: '195/65R15 (0→2,5 BAR) in ca. 5 Min. · < 80 dB (1 m)', subEn: '195/65R15 (0→2.5 BAR) in approx. 5 min · < 80 dB (1 m)' },
        ],
      },
      {
        src: 'assets/c2-gallery-05-eu-4scenes.webp',
        thumb: 'assets/c2-gallery-05-eu-4scenes.webp',
        badgeDe: '4 ANWENDUNGSSZENARIEN',
        badgeEn: '4 EU SCENARIOS',
        altDe: 'PKW, Motorrad, E-Bike und Sportbälle auf einen Blick',
        altEn: 'Car, motorcycle, bicycle and sports ball inflation',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '4 VENTILADAPTER INKLUSIVE', en: '4 NOZZLE ADAPTERS INCLUDED' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'PKW · MOTORRAD · FAHRRAD · BALL', titleEn: 'CAR · MOTO · BIKE · SPORTS BALL', subDe: 'Präzise Voreinstellung per Tastendruck · BAR / PSI / KPA / kg/cm²', subEn: 'One-tap preset modes · BAR / PSI / KPA / kg/cm²' },
        ],
      },
      {
        src: 'assets/c2-gallery-06-ports-dimensions.webp',
        thumb: 'assets/c2-gallery-06-ports-dimensions.webp',
        badgeDe: 'CAD-ANSICHT & MASSE',
        badgeEn: 'CAD DIMENSIONS & PORTS',
        altDe: 'Maßzeichnung SuntNeew C2',
        altEn: 'SuntNeew C2 orthographic dimensions',
        isCad: true,
        cadPins: [
          { style: 'left:15.5%;top:50%;transform:translate(-50%,-50%) rotate(-90deg);', cls: 'eu-cad-dim', de: '205 mm', en: '205 mm' },
          { style: 'left:33.5%;top:84%;transform:translateX(-50%);', cls: 'eu-cad-dim', de: '120 mm', en: '120 mm' },
          { style: 'left:76.5%;top:51.5%;transform:translateX(-50%);', cls: 'eu-cad-dim', de: '53 mm', en: '53 mm' },
          { style: 'left:57%;top:44.5%;transform:translateY(-50%);', cls: 'eu-cad-label', de: 'Dual-Farbdisplay · 5 Modi', en: 'Dual Color Display · 5 Modes' },
          { style: 'left:6%;top:21.5%;', cls: 'eu-cad-label', de: 'Seiten-Tragegriff', en: 'Integrated Carry Handle' },
          { style: 'left:76.5%;top:18%;transform:translate(-50%,-100%);', cls: 'eu-cad-label', de: '300 lm LED · EC5 · USB-C/A', en: '300 lm LED · EC5 · USB-C/A' },
        ],
        overlays: [{ type: 'badge', cls: 'eu-ov-tl', de: '205 × 120 × 53 MM · 0,84 KG', en: '205 × 120 × 53 MM · 0.84 KG' }],
      },
      {
        src: 'assets/c2-gallery-07-inbox-flatlay.webp',
        thumb: 'assets/c2-gallery-07-inbox-flatlay.webp',
        badgeDe: 'LIEFERUMFANG · EVA-KOFFER',
        badgeEn: 'IN THE BOX · EVA CASE',
        altDe: 'SuntNeew C2 Lieferumfang im EVA-Koffer',
        altEn: 'SuntNeew C2 EVA case flatlay',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'KOMPLETTSET AB LAGER MEERBUSCH (DE)', en: 'COMPLETE KIT · MEERBUSCH WAREHOUSE' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'SOFORT STARTKLAR GELIEFERT', titleEn: 'EVERYTHING IN ONE HARD CASE', subDe: 'C2 Gerät · 10AWG EC5-Klemmen · Geflechtschlauch · 4 Adapter · USB-C · EVA · Handbuch', subEn: 'C2 Unit · 10AWG EC5 Clamps · Hose · 4 Nozzles · USB-C · EVA Case · Manual' },
        ],
      },
    ],
    bento: {
      introEyebrowDe: 'C2 / 4-IN-1 PANNENHILFE', introEyebrowEn: 'C2 / 4-IN-1 ROADSIDE KIT',
      introTitleDe: 'Funktionen im Überblick', introTitleEn: 'Core Capabilities',
      introLeadDe: '4.000 A 12V-Starthilfe und digitaler 10,3 BAR Auto-Stopp-Kompressor mit Dual-Farbdisplay — nur 0,84 kg im EVA-Koffer.',
      introLeadEn: '4,000 A 12V jump starter and 10.3 BAR auto-stop air compressor with dual color display — only 0.84 kg in an EVA case.',
      heroImg: 'assets/c2-editorial-hero-16x9.webp',
      heroPillDe: '4.000 A STARTHILFE & 10,3 BAR AUTO-STOPP', heroPillEn: '4,000 A JUMP START & 10.3 BAR AUTO-STOP',
      heroEyebrowDe: '01 / PRÄZISION IN BAR STATT RATEN', heroEyebrowEn: '01 / PRECISION IN BAR, NOT GUESSWORK',
      heroTitleDe: '2,5 BAR auf dem Farbdisplay einstellen — Auto-Stopp erledigt den Rest.', heroTitleEn: 'Dial in 2.5 BAR on the color display — auto-stop finishes cleanly.',
      heroBodyDe: 'Der 22-mm-Zylinder (96 W) füllt einen 195/65R15-PKW-Reifen (0→2,5 BAR) in ca. 5 Minuten (< 80 dB) und bietet 5 Modi inkl. Frei-Modus sowie 4 Einheiten.',
      heroBodyEn: 'Its 22 mm cylinder (96 W) inflates a 195/65R15 tire (0→2.5 BAR) in approx. 5 minutes (< 80 dB) across 5 preset modes and 4 measurement units.',
      heroStats: [
        { val: '10,3 BAR', de: '22-mm · 96 W', en: '22 mm · 96 W' },
        { val: 'ca. 5 Min.', de: '195/65R15 Auto-Stopp', en: '195/65R15 Auto-Stop' },
        { val: '5 Modi', de: 'inkl. Frei-Modus', en: 'incl. Custom Mode' },
      ],
      cards: [
        { kickDe: '300 LM LED · 3 MODI', kickEn: '300 LM LED · 3 MODES', titleDe: '300 lm Notlicht für Lager & Panne', titleEn: '300 lm LED emergency worklight', bodyDe: 'Frontales 300-lm-Arbeitslicht (Dauerlicht, Blinken, SOS) mit über 5 Std. Laufzeit.', bodyEn: 'Front 300 lm LED light (Steady, Flash, SOS) for 5+ hours of runtime.', img: 'assets/c2-bento-01-display-handle.webp', pillDe: '300 LM LED · > 5 STD.', pillEn: '300 LM LED · 5+ HRS' },
        { kickDe: '44,4 WH · USB-C / USB-A', kickEn: '44.4 WH · USB-C / USB-A', titleDe: 'USB-C Laden & USB-A 5V/2A Ausgang', titleEn: 'USB-C charging & USB-A 5V/2A out', bodyDe: '44,4 Wh (12.000 mAh, 4S1P): lädt per USB-C (5V/3A max., < 3,5 h) und speist Geräte über USB-A (5V/2A).', bodyEn: '44.4 Wh (12,000 mAh, 4S1P): recharges via USB-C (< 3.5 h) and powers devices via USB-A (5V/2A).', img: 'assets/c2-bento-02-led-usb.webp', pillDe: 'USB-C < 3,5 H · USB-A 5V/2A', pillEn: 'USB-C < 3.5 H · USB-A 5V/2A' },
        { kickDe: '10AWG EC5 · MEHRFACHSCHUTZ', kickEn: '10AWG EC5 · MULTI-GUARD', titleDe: '10AWG Smart-Klemmen mit Schutzlogik', titleEn: '10AWG EC5 smart safety clamps', bodyDe: 'Verpolungs-, Kurzschluss-, Rücklade- (≤ 4 s) & 90 °C Temperaturschutz direkt im EC5-Stecker.', bodyEn: 'Reverse polarity, short-circuit, back-charge (≤ 4 s) & 90 °C cutoff protection built in.', img: 'assets/c2-bento-03-clamps-nozzles.webp', pillDe: '10AWG EC5 · 90 °C CUTOFF', pillEn: '10AWG EC5 · 90 °C CUTOFF' },
      ],
      darkTitleDe: 'Geprüfte Schutzschwellen statt Marketing-Mythen.', darkTitleEn: 'Verified Protection Thresholds.',
      darkBodyDe: 'Hardware-Schutz der 10AWG EC5-Klemmen: Verpolung ab ≤ 0,8 V, Rückladeschutz ≤ 4 s, Überspannung 18,0 ± 0,5 V, Unterspannung 14,0 ± 0,5 V, 90 °C Cutoff & 5-Start-Intervallschutz.',
      darkBodyEn: 'Verified 10AWG clamp safeguards: ≤ 0.8 V polarity lock, ≤ 4 s anti-backcharge, 18.0 ± 0.5 V / 14.0 ± 0.5 V voltage guard, 90 °C cutoff, and 5-start thermal interval.',
      darkSpecs: [
        { val: '−10 °C ~ +50 °C', de: 'Betrieb · 90 °C Cutoff', en: 'Operating · 90 °C Cutoff' },
        { val: 'VAT SPEED SL', de: 'EU-REP · Madrid, ES', en: 'EU-REP · Madrid, ES' },
        { val: '0,84 kg', de: '205 × 120 × 53 mm · EVA', en: '205 × 120 × 53 mm · EVA' },
        { val: 'Meerbusch (DE)', de: '2 + 2–5 Werktage · 0 € Zoll', en: '2 + 2–5 Bus. Days · 0 Customs' },
      ],
      boxTitleDe: 'Alles geordnet im EVA-Koffer', boxTitleEn: 'Organized in the EVA Hard Case',
      boxBodyDe: 'C2-Gerät, 10AWG EC5-Klemmen, Luftschlauch, 4 Adapter, USB-C Kabel & DE/EN/FR Handbuch.',
      boxBodyEn: 'C2 unit, 10AWG EC5 clamps, braided hose, 4 nozzles, USB-C cable & DE/EN/FR manual.',
      boxImg: 'assets/c2-gallery-07-inbox-flatlay.webp',
    },
    prep: {
      introDe: 'Laden Sie den C2 per USB-C einmal vollständig auf und prüfen Sie Adapter und Smart-Klemmen in Ruhe zu Hause.',
      introEn: 'Charge C2 fully via USB-C once at home and keep valves and clamps ready in the trunk.',
      steps: [
        { tDe: 'Per USB-C vollladen', tEn: 'Charge via USB-C', dDe: 'In unter 3,5 Std. (5V/3A max.) aufladen und alle 3 Monate nachladen.', dEn: 'Recharge in under 3.5 h (5V/3A max) and top up every 3 months.' },
        { tDe: '12V-System prüfen', tEn: 'Verify 12V battery', dDe: 'Bis 8,0 L Benzin & 5,0 L Diesel (12 V); niemals an 24V anschließen.', dEn: 'Up to 8.0L petrol & 5.0L diesel (12V only; never 24V).' },
        { tDe: 'EC5 sicher anklemmen', tEn: 'Connect EC5 clamps', dDe: 'Stecker fest einstecken, Rot an (+), Schwarz an (−) anlegen.', dEn: 'Seat EC5 plug firmly; attach red to (+) and black to (−).' },
        { tDe: 'Sollwert in BAR wählen', tEn: 'Set target in BAR', dDe: '5 Modi (3–150 PSI / 10,3 BAR) — Auto-Stopp bei Zieldruck.', dEn: '5 modes (0.2–10.3 BAR) — stops automatically at target pressure.' },
      ],
    },
    specs: [
      { kDe: 'Modell / SKU', kEn: 'Model / SKU', vDe: 'SuntNeew C2 (WK-C2 / SN-EU-JS-C2)', vEn: 'SuntNeew C2 (WK-C2 / SN-EU-JS-C2)' },
      { kDe: 'Spitzenstrom / Startstrom', kEn: 'Peak / Starting Current', vDe: '4.000 A / 2.000 A (12 V) · 400 A Dauerstrom ≥ 1 s', vEn: '4,000 A / 2,000 A (12V) · 400 A sustained ≥ 1 s' },
      { kDe: 'Freigegebene 12V-Motoren', kEn: 'Engine Limits (12V)', vDe: 'Bis 8,0 L Benzin · bis 5,0 L Diesel (nicht für 24V)', vEn: 'Up to 8.0L petrol · up to 5.0L diesel (12V only)' },
      { kDe: 'Kompressor & Leistung', kEn: 'Compressor Output', vDe: '0,2–10,3 BAR (3–150 PSI) · 22-mm-Zylinder (96 W) · < 80 dB', vEn: '0.2–10.3 BAR (3–150 PSI) · 22 mm cylinder (96 W) · < 80 dB' },
      { kDe: 'Akku & USB-Ports', kEn: 'Battery & USB', vDe: '12.000 mAh (44,4 Wh, 4S1P) · USB-C In (5V/3A max, < 3,5 h) · USB-A Out 5V/2A', vEn: '12,000 mAh (44.4 Wh, 4S1P) · USB-C In (< 3.5 h) · USB-A Out 5V/2A' },
      { kDe: 'Smart-Klemmen (EC5)', kEn: 'Smart Clamps (EC5)', vDe: '10AWG EC5 · Verpolung ≤ 0,8 V · Rückladung ≤ 4 s · 90 °C Cutoff', vEn: '10AWG EC5 · ≤ 0.8 V polarity · ≤ 4 s anti-backcharge · 90 °C cutoff' },
      { kDe: 'LED-Notbeleuchtung', kEn: 'LED Emergency Light', vDe: '300 lm · Dauerlicht / Blinken / SOS (> 5 Std.)', vEn: '300 lm · Steady / Flash / SOS (5+ hrs)' },
      { kDe: 'Temperaturbereich', kEn: 'Operating Temp', vDe: 'Betrieb −10 °C ~ +50 °C · Lagerung −30 °C ~ +70 °C', vEn: 'Operating −10 °C to +50 °C · Storage −30 °C to +70 °C' },
      { kDe: 'Gewicht & Maße', kEn: 'Weight & Dimensions', vDe: '0,84 kg · 205 × 120 × 53 mm · EVA-Koffer inklusive', vEn: '0.84 kg · 205 × 120 × 53 mm · EVA hard case included' },
      { kDe: 'EU-Bevollmächtigter', kEn: 'EU Compliance', vDe: 'VAT SPEED SL (Madrid, ES) · CE-EMC, RoHS, UL 2743, FCC', vEn: 'VAT SPEED SL (Madrid, ES) · CE-EMC, RoHS, UL 2743, FCC' },
    ],
    boxItemsDe: [
      'SuntNeew C2 12V Starthilfe & 10,3 BAR Kompressor (0,84 kg)',
      '10AWG EC5 Smart-Starthilfeklemmen mit Schutzschaltung',
      'Hitzebeständiger Geflecht-Luftschlauch mit Schnellspann-Kopf',
      '4 Ventiladapter (Presta/Fahrrad, Ballnadel, 2× Freizeit-Düsen)',
      'USB-C Ladekabel (USB-A auf USB-C)',
      'Robuster EVA-Hartschalenkoffer',
      'Mehrsprachige Bedienungsanleitung (DE / EN / FR)',
    ],
    boxItemsEn: [
      'SuntNeew C2 12V Jump Starter & 10.3 BAR Compressor (0.84 kg)',
      '10AWG EC5 Intelligent Jumper Clamps',
      'Braided high-pressure air hose with quick-lock chuck',
      '4 Nozzle Adapters (Presta, ball needle, 2× inflatables)',
      'USB-A to USB-C Charging Cable',
      'EVA Hard Carry Case',
      'Multilingual User Manual (DE / EN / FR)',
    ],
    faqs: [
      { qDe: 'Welche Fahrzeuge kann der C2 starten?', qEn: 'Which engines can the C2 jump-start?', aDe: 'Der C2 liefert 4.000 A Spitzenstrom (2.000 A Startstrom) für 12V-Fahrzeuge bis 8,0 L Benzin oder 5,0 L Diesel. Nicht für 24V geeignet.', aEn: 'C2 delivers 4,000 A peak (2,000 A starting) current for 12V engines up to 8.0L petrol or 5.0L diesel. Never connect to 24V vehicles.' },
      { qDe: 'Wie lange dauert das Aufpumpen eines Autoreifens?', qEn: 'How fast does the air compressor inflate a tire?', aDe: 'Mit 22-mm-Zylinder (96 W, max. 10,3 BAR / 150 PSI) benötigt ein 195/65R15-PKW-Reifen (0→2,5 BAR) ca. 5 Minuten bei Auto-Stopp.', aEn: 'With a 22 mm cylinder (96 W, up to 10.3 BAR / 150 PSI), inflating a 195/65R15 tire from 0 to 2.5 BAR takes approx. 5 minutes with auto-stop.' },
      { qDe: 'Woher wird der C2 nach Deutschland/EU versendet?', qEn: 'Where do EU orders ship from?', aDe: 'Versand direkt ab unserem Lager Meerbusch (DE): 2 Werktage Bearbeitung + 2–5 Werktage Lieferzeit ohne Zollgebühren.', aEn: 'All EU orders ship directly from our Meerbusch, Germany warehouse (2 business days handling + 2–5 business days transit, zero customs).' },
    ],
  },

  a3: {
    modelCode: 'A3',
    sku: 'SN-EU-JS-A3',
    handle: 'suntneew-a3-jump-starter-16000mah',
    modelTag: 'A3',
    eyebrow: 'SUNTNEEW EU / A3',
    titleDe: 'A3 4.000A 12V-Starthilfe · 16.000 mAh & PD 60W',
    titleEn: 'A3 4,000A 12V Jump Starter · 16,000 mAh & PD 60W',
    specLineDe: 'Entladung −20 °C bis +60 °C · USB-C PD 60 W · 8AWG EC5 · EVA-Koffer (0,77 kg)',
    specLineEn: 'Discharge −20 °C to +60 °C · USB-C PD 60W · 8AWG EC5 · EVA case (0.77 kg)',
    kpis: [
      { val: '4.000 A', de: '2.000 A Startstrom', en: '2,000 A Cranking' },
      { valDe: '8,0L / 5,5L', valEn: '8.0L / 5.5L', de: 'Benzin / Diesel', en: 'Petrol / Diesel' },
      { val: 'PD 60 W', de: 'USB-C Ein/Ausgang', en: 'USB-C In/Out' },
      { val: '59,2 Wh', de: '16.000 mAh · 0,77 kg', en: '16,000 mAh · 0.77 kg' },
    ],
    subtitleDe: '4.000 A Spitzenstrom (2.000 A Startstrom) für große 12V-Motoren bis 8,0 L Benzin & 5,5 L Diesel · 16.000 mAh / 59,2 Wh · USB-C PD 60 W Bidirektional · 8AWG Smart-Klemmen & EVA-Koffer.',
    subtitleEn: '4,000 A peak current (2,000 A starting) for heavy 12V engines up to 8.0L petrol & 5.5L diesel · 16,000 mAh / 59.2 Wh · USB-C PD 60W two-way fast charge · 8AWG Smart Clamps & EVA case.',
    priceEur: 109.99,
    compareAtEur: 129.99,
    variantLabelDe: 'EU-Edition · 16.000 mAh (Alu-Optik Gunmetal + EVA)',
    variantLabelEn: 'EU Edition · 16,000 mAh (Gunmetal Finish + EVA)',
    variants: null,
    ratingText: '5,0 / 5 (EU)',
    ctaDe: 'In den Warenkorb',
    ctaEn: 'Add to cart',
    limits: { gasL: 8.0, dieselL: 5.5 },
    hasCompressor: false,
    manualUrl: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-a3-user-manual-en-fr-de.pdf?v=1796095945',
    extraDocs: [
      { labelDe: 'CE-EMC Konformitätsnachweis (PDF) ↗', labelEn: 'CE-EMC Certificate (PDF) ↗', url: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-a3-ce-emc-v20.pdf?v=1796095850' },
    ],
    studio3d: {
      glbUrl: 'assets/3d/a3-exterior.glb',
      posterUrl: 'assets/3d/a3-3d-poster.webp',
      dracoPath: 'assets/3d/vendor/draco/',
      dims: { h: '210 mm', w: '90 mm', d: '35 mm', weightDe: '0,77 kg', weightEn: '0.77 kg' },
    },
    chipsDe: ['4.000 A · 8,0L B / 5,5L D', 'PD 60 W USB-C Ein/Ausgang', '16.000 mAh · 59,2 Wh', '8AWG EC5 Smart-Klemmen', 'Entladung −20 °C ~ +60 °C', 'Inkl. EVA-Koffer'],
    chipsEn: ['4,000 A · 8.0L P / 5.5L D', 'PD 60W USB-C In/Out', '16,000 mAh · 59.2 Wh', '8AWG EC5 Smart Clamps', 'Discharge −20 °C ~ +60 °C', 'EVA Case Included'],
    gallery: [
      {
        src: 'assets/a3-gallery-01-main.webp',
        thumb: 'assets/a3-gallery-01-main.webp',
        badgeDe: 'A3 · 4.000 A BOOSTER',
        badgeEn: 'A3 · 4,000 A BOOSTER',
        altDe: 'SuntNeew A3 4.000A Starthilfe in Alu-Optik mit 8AWG Smart-Klemmen',
        altEn: 'SuntNeew A3 4,000A Jump Starter with 8AWG Smart Clamps',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '4.000 A · 8,0 L BENZIN / 5,5 L DIESEL', en: '4,000 A · 8.0L PETROL / 5.5L DIESEL' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'PD 60 W · 16.000 MAH / 59,2 WH', titleEn: 'PD 60W · 16,000 MAH / 59.2 WH', subDe: '8AWG Klemmen (8 Schutzfunktionen) · nur 0,77 kg im EVA-Koffer', subEn: '8AWG Clamps (8 Safeguards) · 0.77 kg in EVA Hard Case' },
        ],
      },
      {
        src: 'assets/a3-gallery-02-power-engine.webp',
        thumb: 'assets/a3-gallery-02-power-engine.webp',
        badgeDe: '8,0 L BENZIN · 5,5 L DIESEL',
        badgeEn: '8.0L PETROL · 5.5L DIESEL',
        altDe: 'SuntNeew A3 im Motorraum angeschlossen',
        altEn: 'SuntNeew A3 connected to a 12V engine bay battery',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'BIS 8,0 L BENZIN · BIS 5,5 L DIESEL', en: 'UP TO 8.0L PETROL · 5.5L DIESEL' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'HOCHSTROM-BOOSTER (OHNE KOMPRESSOR)', titleEn: 'PURE HIGH-CURRENT BOOSTER', subDe: '4.000 A Spitzenstrom / 2.000 A Startstrom für SUVs, Vans & Winterstarts', subEn: '4,000 A peak / 2,000 A cranking for large SUVs, vans & winter starts' },
        ],
      },
      {
        src: 'assets/a3-gallery-03-clamps-safety.webp',
        thumb: 'assets/a3-gallery-03-clamps-safety.webp',
        badgeDe: '8AWG · 8 SCHUTZFUNKTIONEN',
        badgeEn: '8AWG · 8 SAFEGUARDS',
        altDe: 'A3 mit roten und schwarzen 8AWG Smart-Klemmen',
        altEn: 'A3 with heavy-duty 8AWG EC5 smart clamps',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '8AWG HOCHLEISTUNGSKLEMMEN', en: '8AWG HEAVY-DUTY CLAMPS' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '8-FACHE SCHUTZSCHALTUNG', titleEn: '8-POINT SAFETY ARCHITECTURE', subDe: '90 °C Temperaturabschaltung · Funken-, Verpolungs- & Kurzschlussschutz', subEn: '90 °C cutoff · Spark-proof, reverse polarity & short-circuit protection' },
        ],
      },
      {
        src: 'assets/a3-gallery-04-pd60w-charging.webp',
        thumb: 'assets/a3-gallery-04-pd60w-charging.webp',
        badgeDe: 'PD 60 W EINGANG & AUSGANG',
        badgeEn: 'PD 60W IN & OUT',
        altDe: 'A3 PD 60W USB-C Schnellladen und USB-A Ports',
        altEn: 'A3 USB-C PD 60W bidirectional charging',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'USB-C PD 60 W + USB-A 18 W + 5V/2,4A', en: 'USB-C PD 60W + USB-A 18W + 5V/2.4A' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '59,2 WH ENERGIE FÜR LAPTOP & SMARTPHONE', titleEn: '59.2 WH POWER FOR LAPTOPS & PHONES', subDe: 'Schnelle Wiederaufladung per USB-C PD 60 W + zwei USB-A Ausgänge', subEn: 'Fast PD 60W USB-C recharge + dual USB-A device outputs' },
        ],
      },
      {
        src: 'assets/a3-gallery-05-led-night.webp',
        thumb: 'assets/a3-gallery-05-led-night.webp',
        badgeDe: '150 LM LED · 3 MODI',
        badgeEn: '150 LM LED · 3 MODES',
        altDe: 'A3 150 lm Notlicht im dunklen Motorraum',
        altEn: 'A3 150 lm emergency LED illuminating engine bay',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '150 LM LED · DAUERLICHT / BLINKEN / SOS', en: '150 LM LED · STEADY / FLASH / SOS' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'KLARE SICHT BEI NACHTPANNEN', titleEn: 'CLEAR VISIBILITY IN DARK BREAKDOWNS', subDe: 'Stabiles Dauerlicht am Motorraum plus Blink- & SOS-Signal', subEn: 'Focused work beam plus warning strobe & SOS emergency signal' },
        ],
      },
      {
        src: 'assets/a3-gallery-06-ports-dimensions.webp',
        thumb: 'assets/a3-gallery-06-ports-dimensions.webp',
        badgeDe: 'CAD-ANSICHT & MASSE',
        badgeEn: 'CAD DIMENSIONS & PORTS',
        altDe: 'Maßzeichnung SuntNeew A3 (210 × 90 × 35 mm)',
        altEn: 'SuntNeew A3 orthographic CAD dimensions (210 × 90 × 35 mm)',
        isCad: true,
        cadPins: [
          { style: 'left:19%;top:50%;transform:translate(-50%,-50%) rotate(-90deg);', cls: 'eu-cad-dim', de: '210 mm', en: '210 mm' },
          { style: 'left:34.5%;top:83%;transform:translateX(-50%);', cls: 'eu-cad-dim', de: '90 mm', en: '90 mm' },
          { style: 'left:76.5%;top:49%;transform:translateX(-50%);', cls: 'eu-cad-dim', de: '35 mm', en: '35 mm' },
          { style: 'left:57%;top:44.5%;transform:translateY(-50%);', cls: 'eu-cad-label', de: 'Digital-Display (PD 60 W)', en: 'LED Status Display (PD 60W)' },
          { style: 'left:6%;top:21.5%;', cls: 'eu-cad-label', de: 'PD 60 W + 18 W + 5V/2,4A', en: 'PD 60W + 18W + 5V/2.4A' },
          { style: 'left:76.5%;top:18%;transform:translate(-50%,-100%);', cls: 'eu-cad-label', de: '150 lm LED · EC5 8AWG', en: '150 lm LED · EC5 8AWG' },
        ],
        overlays: [{ type: 'badge', cls: 'eu-ov-tl', de: '210 × 90 × 35 MM · 0,77 KG', en: '210 × 90 × 35 MM · 0.77 KG' }],
      },
      {
        src: 'assets/a3-gallery-07-inbox-flatlay.webp',
        thumb: 'assets/a3-gallery-07-inbox-flatlay.webp',
        badgeDe: 'LIEFERUMFANG · EVA-KOFFER',
        badgeEn: 'IN THE BOX · EVA CASE',
        altDe: 'SuntNeew A3 Komplettset mit EVA-Hartschalenkoffer',
        altEn: 'SuntNeew A3 kit with EVA hard case',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'INKL. EVA-HARTSCHALENKOFFER', en: 'INCLUDES EVA HARD CARRY CASE' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'SCHLANK VERSTAUBAR BEI 35 MM HÖHE', titleEn: 'SLIM 35 MM PROFILE IN EVA CASE', subDe: 'A3 Gerät · 8AWG Smart-Klemmen · USB-C Kabel · EVA-Koffer · DE/EN/FR Handbuch', subEn: 'A3 Unit · 8AWG Clamps · USB-C Cable · EVA Case · DE/EN/FR Manual' },
        ],
      },
    ],
    bento: {
      introEyebrowDe: 'A3 / HOCHSTROM & PD 60W', introEyebrowEn: 'A3 / HIGH CURRENT & PD 60W',
      introTitleDe: 'Funktionen im Überblick', introTitleEn: 'Core Capabilities',
      introLeadDe: '4.000 A Spitzenstrom für 8,0 L Benzin & 5,5 L Diesel, bidirektionaler USB-C PD 60 W Anschluss und 8AWG Klemmen — schlanke 35 mm Bauhöhe im EVA-Koffer.',
      introLeadEn: '4,000 A peak output for 8.0L petrol & 5.5L diesel engines, two-way USB-C PD 60W charging and 8AWG clamps — slim 35 mm housing in an EVA case.',
      heroImg: 'assets/a3-editorial-hero-16x9.webp',
      heroPillDe: '4.000 A · 16.000 MAH · PD 60 W USB-C', heroPillEn: '4,000 A · 16,000 MAH · PD 60W USB-C',
      heroEyebrowDe: '01 / STARKE LEISTUNG OHNE BALLAST', heroEyebrowEn: '01 / PURE HIGH-DISCHARGE POWER',
      heroTitleDe: 'Gebaut für große 12V-Motoren bis 8,0 L Benzin und 5,5 L Diesel.', heroTitleEn: 'Built for demanding 12V engines up to 8.0L petrol and 5.5L diesel.',
      heroBodyDe: 'Mit 16.000 mAh (59,2 Wh) Hochstrom-Zellen und schweren 8AWG EC5-Klemmen liefert der A3 verlässliche Reserven auch bei frostigen Temperaturen bis −20 °C.',
      heroBodyEn: 'Powered by 16,000 mAh (59.2 Wh) high-rate cells and 8AWG EC5 clamps, the A3 delivers confident winter starts down to −20 °C.',
      heroStats: [
        { val: '4.000 A', de: '2.000 A Startstrom', en: '2,000 A Cranking' },
        { val: 'PD 60 W', de: 'USB-C Ein- & Ausgang', en: 'USB-C Two-Way' },
        { val: '59,2 Wh', de: '8AWG EC5 · 0,77 kg', en: '8AWG EC5 · 0.77 kg' },
      ],
      cards: [
        { kickDe: '−20 °C ~ +60 °C ENTLADUNG', kickEn: '−20 °C ~ +60 °C DISCHARGE', titleDe: 'Zuverlässig bei Frost und Sommerhitze', titleEn: 'Reliable from Alpine frost to summer heat', bodyDe: 'Zugelassene Entladung von −20 °C bis +60 °C (Ladung 0 °C bis +45 °C) für europäische Winter.', bodyEn: 'Rated for −20 °C to +60 °C discharge (0 °C to +45 °C charging) across European seasons.', img: 'assets/a3-bento-01-temp-allseason.webp', pillDe: '−20 °C BIS +60 °C', pillEn: '−20 °C TO +60 °C' },
        { kickDe: 'USB-C PD 60 W + 2× USB-A', kickEn: 'USB-C PD 60W + 2× USB-A', titleDe: 'Laptops & Mobilgeräte unterwegs speisen', titleEn: 'Power laptops & phones on the road', bodyDe: 'USB-C PD 60 W Ein-/Ausgang plus USB-A 18 W und 5V/2,4A Ausgang für Navigation, Kamera oder Notebook.', bodyEn: 'USB-C PD 60W in/out alongside USB-A 18W and 5V/2.4A ports for laptops, tablets and phones.', img: 'assets/a3-bento-02-pd60w-devices.webp', pillDe: 'PD 60 W · 18 W · 5V/2,4A', pillEn: 'PD 60W · 18W · 5V/2.4A' },
        { kickDe: '16.000 MAH / 59,2 WH', kickEn: '16,000 MAH / 59.2 WH', titleDe: 'Hohe Energiedichte im flachen 35-mm-Body', titleEn: 'High capacity inside a slim 35 mm chassis', bodyDe: '59,2 Wh Reserve für wiederholte 12V-Startvorgänge bei nur 764 g (0,77 kg) Eigengewicht.', bodyEn: '59.2 Wh reserve power inside a slim 210 × 90 × 35 mm body weighing only 0.77 kg.', img: 'assets/a3-bento-03-capacity-cells.webp', pillDe: '59,2 WH · NUR 35 MM FLACH', pillEn: '59.2 WH · SLIM 35 MM' },
      ],
      darkTitleDe: '8-fache Hardware-Sicherheit für 8AWG Klemmen.', darkTitleEn: '8-Point Hardware Protection.',
      darkBodyDe: 'Starke 8AWG Silikonleitungen minimieren den Spannungsabfall am Starter. Integrierter Übertemperatur-Cutoff bei 90 °C, Verpolungs-, Kurzschluss-, Überstrom-, Rücklade- und Funkenschutz.',
      darkBodyEn: 'Thick 8AWG leads keep voltage drop low under heavy cranking loads while 90 °C thermal cutoff, spark-proof, reverse-polarity and short-circuit protection keep operation safe.',
      darkSpecs: [
        { val: '8AWG EC5', de: '90 °C Cutoff · 8 Schutzkreise', en: '90 °C Cutoff · 8 Safeguards' },
        { val: 'VAT SPEED SL', de: 'EU-REP · CE-EMC zertifiziert', en: 'EU-REP · CE-EMC Certified' },
        { val: '0,77 kg', de: '210 × 90 × 35 mm · EVA', en: '210 × 90 × 35 mm · EVA' },
        { val: 'Meerbusch (DE)', de: '2 + 2–5 Werktage · 0 € Zoll', en: '2 + 2–5 Bus. Days · 0 Customs' },
      ],
      boxTitleDe: 'Mit 8AWG Klemmen im EVA-Hartschalenkoffer', boxTitleEn: '8AWG Clamps & EVA Case Included',
      boxBodyDe: 'A3 Gerät, 8AWG Smart-Klemmen, USB-C Ladekabel, EVA-Hartschalenkoffer & DE/EN/FR Handbuch.',
      boxBodyEn: 'A3 Unit, 8AWG smart clamps, USB-C cable, EVA hard carry case & DE/EN/FR user manual.',
      boxImg: 'assets/a3-gallery-07-inbox-flatlay.webp',
    },
    prep: {
      introDe: 'Laden Sie den A3 über PD 60 W oder 5V USB-C einmal vollständig auf und verstauen Sie ihn im kompakten EVA-Koffer.',
      introEn: 'Charge A3 via USB-C PD 60W at home and store it cleanly inside its EVA case.',
      steps: [
        { tDe: 'Per USB-C PD 60 W laden', tEn: 'Recharge via PD 60W', dDe: 'Ladung ausschließlich bei 0 °C bis +45 °C Umgebungstemperatur durchführen.', dEn: 'Charge at 0 °C to +45 °C ambient; top up every 3 months in storage.' },
        { tDe: '12V-Fahrzeug prüfen', tEn: 'Confirm 12V vehicle', dDe: 'Für 12V-Systeme bis 8,0 L Benzin & 5,5 L Diesel (nicht für 24V).', dEn: 'For 12V vehicles up to 8.0L petrol & 5.5L diesel (never 24V).' },
        { tDe: '8AWG EC5 fest verbinden', tEn: 'Seat 8AWG EC5 plug', dDe: 'Klemmenstecker vollständig bis zum Anschlag einstecken; Rot (+), Schwarz (−).', dEn: 'Seat EC5 plug all the way in; red clamp on (+), black on (−).' },
        { tDe: 'Motor starten & abklemmen', tEn: 'Start & disconnect', dDe: 'Nach erfolgreichem Motorstart Klemmen innerhalb von 30 Sekunden entfernen.', dEn: 'Once engine starts, remove clamps promptly within 30 seconds.' },
      ],
    },
    specs: [
      { kDe: 'Modell / SKU', kEn: 'Model / SKU', vDe: 'SuntNeew A3 (CY-A3 / SN-EU-JS-A3)', vEn: 'SuntNeew A3 (CY-A3 / SN-EU-JS-A3)' },
      { kDe: 'Spitzenstrom / Startstrom', kEn: 'Peak / Cranking Current', vDe: '4.000 A / 2.000 A (12 V)', vEn: '4,000 A / 2,000 A (12V)' },
      { kDe: 'Freigegebene 12V-Motoren', kEn: 'Engine Limits (12V)', vDe: 'Bis 8,0 L Benzin · bis 5,5 L Diesel (nicht für 24V)', vEn: 'Up to 8.0L petrol · up to 5.5L diesel (12V only)' },
      { kDe: 'Kompressor', kEn: 'Air Compressor', vDe: '— (Reines Hochstrom-Starthilfegerät ohne Kompressor)', vEn: '— (Dedicated jump starter without compressor)' },
      { kDe: 'Akku-Kapazität & Energie', kEn: 'Battery Capacity', vDe: '16.000 mAh · 59,2 Wh', vEn: '16,000 mAh · 59.2 Wh' },
      { kDe: 'USB-Anschlüsse', kEn: 'USB Charging Ports', vDe: 'USB-C PD 60 W Ein-/Ausgang · USB-A 18 W · USB-A 5V/2,4A', vEn: 'USB-C PD 60W In/Out · USB-A 18W · USB-A 5V/2.4A' },
      { kDe: 'Smart-Klemmen (EC5)', kEn: 'Smart Clamps (EC5)', vDe: '8AWG Silikonkabel · 8 Schutzfunktionen · 90 °C Cutoff', vEn: '8AWG silicone cable · 8 safeguards · 90 °C cutoff' },
      { kDe: 'LED-Notbeleuchtung', kEn: 'LED Flashlight', vDe: '150 lm · Dauerlicht / Blinken / SOS', vEn: '150 lm · Steady / Flash / SOS' },
      { kDe: 'Temperaturbereich', kEn: 'Temperature Range', vDe: 'Entladung −20 °C ~ +60 °C · Ladung 0 °C ~ +45 °C', vEn: 'Discharge −20 °C to +60 °C · Charge 0 °C to +45 °C' },
      { kDe: 'Gewicht & Maße', kEn: 'Weight & Dimensions', vDe: '0,77 kg (764 g) · 210 × 90 × 35 mm · EVA-Koffer', vEn: '0.77 kg (764 g) · 210 × 90 × 35 mm · EVA Hard Case' },
    ],
    boxItemsDe: [
      'SuntNeew A3 4.000A Starthilfegerät (0,77 kg)',
      '8AWG EC5 Smart-Starthilfeklemmen (8 Schutzfunktionen)',
      'USB-C Ladekabel (für PD 60 W & Standard-Lader)',
      'Robuster EVA-Hartschalenkoffer',
      'Bedienungsanleitung (DE / EN / FR)',
    ],
    boxItemsEn: [
      'SuntNeew A3 4,000A Jump Starter (0.77 kg)',
      '8AWG EC5 Intelligent Jumper Clamps (8-point guard)',
      'USB-C Charging Cable',
      'EVA Hard Carry Case',
      'User Manual (DE / EN / FR)',
    ],
    faqs: [
      { qDe: 'Worin liegt der Unterschied zwischen A3 und C2?', qEn: 'How does the A3 differ from the C2?', aDe: 'Der A3 verzichtet bewusst auf den Luftkompressor zugunsten einer schlanken 35-mm-Bauform, höherer Kapazität (16.000 mAh / 59,2 Wh), 8AWG Klemmen (bis 5,5 L Diesel) und USB-C PD 60 W.', aEn: 'A3 omits the compressor to achieve a slim 35 mm profile, higher 16,000 mAh (59.2 Wh) capacity, heavier 8AWG clamps (up to 5.5L diesel), and bidirectional USB-C PD 60W.' },
      { qDe: 'Kann ich ein Notebook über USB-C laden?', qEn: 'Can I power a laptop via USB-C?', aDe: 'Ja, der bidirektionale USB-C-Anschluss unterstützt Power Delivery bis 60 W zum Laden von Notebooks, Tablets und zum zügigen Nachladen des A3 selbst.', aEn: 'Yes, the bidirectional USB-C port supports up to PD 60W output for laptops/tablets and fast self-recharging.' },
      { qDe: 'Gibt es für den A3 einen offiziellen CE-Nachweis?', qEn: 'Is official EU CE compliance documentation available?', aDe: 'Ja, sowohl die mehrsprachige Anleitung (DE/EN/FR) als auch der CE-EMC Nachweis sind im Tab „Handbuch“ direkt verlinkt.', aEn: 'Yes — both the DE/EN/FR user manual and CE-EMC certificate are linked directly under the Manual tab.' },
    ],
  },

  a20: {
    modelCode: 'A20',
    sku: 'SN-EU-JS-A20',
    handle: 'suntneew-a20-jump-starter-8000mah',
    modelTag: 'A20',
    eyebrow: 'SUNTNEEW EU / A20',
    titleDe: 'A20 1.500A Kompakte 12V-Starthilfe · 8.000 mAh',
    titleEn: 'A20 1,500A Compact 12V Jump Starter · 8,000 mAh',
    specLineDe: 'Kompaktes ABS+PC+TPU-Gehäuse · 18W USB-C (1,5–3 Std.) · Rot / Orange (0,42 kg)',
    specLineEn: 'Compact ABS+PC+TPU grip · 18W Type-C (1.5–3 h) · Red / Orange (0.42 kg)',
    kpis: [
      { val: '1.500 A', de: '750 A Startstrom', en: '750 A Cranking' },
      { valDe: '6,0L / 3,0L', valEn: '6.0L / 3.0L', de: 'Benzin / Diesel', en: 'Petrol / Diesel' },
      { val: '18 W In', de: '2× USB-A (max. 3A)', en: '2× USB-A (3A max)' },
      { val: '29,6 Wh', de: '8.000 mAh · 0,42 kg', en: '8,000 mAh · 0.42 kg' },
    ],
    subtitleDe: 'Handliche 12V-Starthilfe mit 1.500 A Spitzenstrom (750 A Startstrom) für Benzin bis 6,0 L & Diesel bis 3,0 L · 8.000 mAh / 29,6 Wh · USB-C 18 W Eingang (1,5–3 Std.) · nur 0,42 kg in Signalorange oder Karmesinrot.',
    subtitleEn: 'Pocket-sized 12V jump starter delivering 1,500 A peak (750 A cranking) current for petrol up to 6.0L & diesel up to 3.0L · 8,000 mAh / 29.6 Wh · Type-C 18W input (1.5–3 h) · 0.42 kg in Signal Orange or Crimson Red.',
    priceEur: 69.99,
    compareAtEur: 84.99,
    variantLabelDe: '8.000 mAh EU-Farbvariante',
    variantLabelEn: '8,000 mAh EU Color Variant',
    variants: [
      { id: 'orange', labelDe: '8000mAh Signalorange', labelEn: '8000mAh Signal Orange', swatch: '#e84905', accentHex: '#e84905', gallery01: 'assets/a20-gallery-01-orange.webp', gallery02: 'assets/a20-gallery-02-jumpstart.webp', poster3d: 'assets/3d/a20-3d-poster.webp' },
      { id: 'red', labelDe: '8000mAh Karmesinrot', labelEn: '8000mAh Crimson Red', swatch: '#c81b1b', accentHex: '#c81b1b', gallery01: 'assets/a20-gallery-01-red.webp', gallery02: 'assets/a20-gallery-02-jumpstart-red.webp', poster3d: 'assets/3d/a20-3d-poster-red.webp' },
    ],
    ratingText: '5,0 / 5 (EU)',
    ctaDe: 'In den Warenkorb',
    ctaEn: 'Add to cart',
    limits: { gasL: 6.0, dieselL: 3.0 },
    hasCompressor: false,
    manualUrl: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-a20-user-manual-en-fr-de.pdf?v=1796095833',
    extraDocs: [],
    studio3d: {
      glbUrl: 'assets/3d/a20-exterior.glb',
      posterUrl: 'assets/3d/a20-3d-poster.webp',
      dracoPath: 'assets/3d/vendor/draco/',
      dims: { h: '180 mm', w: '90 mm', d: '48 mm', weightDe: '0,42 kg', weightEn: '0.42 kg' },
    },
    chipsDe: ['1.500 A · 6,0L B / 3,0L D', '8.000 mAh · 29,6 Wh', 'USB-C 18W (1,5–3 Std.)', '2× USB-A (5V/2A, max. 3A)', '10AWG EC5 · 90 °C Cutoff', 'Nur 0,42 kg · Rot / Orange'],
    chipsEn: ['1,500 A · 6.0L P / 3.0L D', '8,000 mAh · 29.6 Wh', 'Type-C 18W (1.5–3 h)', '2× USB-A (5V/2A, 3A max)', '10AWG EC5 · 90 °C Cutoff', '0.42 kg · Red / Orange'],
    gallery: [
      {
        src: 'assets/a20-gallery-01-orange.webp',
        thumb: 'assets/a20-gallery-01-orange.webp',
        badgeDe: 'A20 · 8.000 MAH',
        badgeEn: 'A20 · 8,000 MAH',
        altDe: 'SuntNeew A20 1.500A Starthilfe mit 10AWG Smart-Klemmen und USB-Kabel',
        altEn: 'SuntNeew A20 1,500A Jump Starter with 10AWG clamps and cable',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '1.500 A · 6,0 L BENZIN / 3,0 L DIESEL', en: '1,500 A · 6.0L PETROL / 3.0L DIESEL' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'LEICHTE 0,42 KG · SIGNALORANGE / ROT', titleEn: 'COMPACT 0.42 KG · ORANGE / RED', subDe: 'Griffiges ABS+PC+TPU-Gehäuse mit 10AWG EC5 Smart-Klemmen', subEn: 'Textured ABS+PC+TPU grip chassis with 10AWG EC5 smart clamps' },
        ],
      },
      {
        src: 'assets/a20-gallery-02-jumpstart.webp',
        thumb: 'assets/a20-gallery-02-jumpstart.webp',
        badgeDe: '12V-STARTHILFE BIS 6,0 L',
        badgeEn: '12V START UP TO 6.0L',
        altDe: 'SuntNeew A20 im Motorraum an 12V Autobatterie',
        altEn: 'SuntNeew A20 jump-starting 12V car battery',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '6,0 L BENZIN · 3,0 L DIESEL (12 V)', en: '6.0L PETROL · 3.0L DIESEL (12V)' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '1.500 A SPITZENSTROM · 750 A START', titleEn: '1,500 A PEAK · 750 A CRANKING', subDe: 'Sicherheits-Timer (30s / 5s) & automatischer Kurzschlussschutz', subEn: '30s / 5s protection timeout with active short-circuit cutoff' },
        ],
      },
      {
        src: 'assets/a20-gallery-03-charging.webp',
        thumb: 'assets/a20-gallery-03-charging.webp',
        badgeDe: 'USB-C 18 W · DUAL USB-A',
        badgeEn: 'USB-C 18W · DUAL USB-A',
        altDe: 'A20 Dual USB-A Ausgang und 18W USB-C Schnellladung',
        altEn: 'A20 Dual USB-A outputs and 18W Type-C charging',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'TYPE-C IN (5V/2A · 9V/2A) · 2× USB-A', en: 'TYPE-C IN (5V/2A · 9V/2A) · 2× USB-A' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'IN 1,5–3 STD. VOLLGELADEN', titleEn: 'RECHARGES IN 1.5–3 HOURS', subDe: 'Zwei USB-A Ausgänge (5V/2A, max. 3A gesamt) für Smartphones & Navi', subEn: 'Dual USB-A 5V/2A (3A max combined) for phones, GPS & cameras' },
        ],
      },
      {
        src: 'assets/a20-gallery-04-led-night.webp',
        thumb: 'assets/a20-gallery-04-led-night.webp',
        badgeDe: '20 LM LED · 3 MODI',
        badgeEn: '20 LM LED · 3 MODES',
        altDe: 'A20 mit integrierter 20 lm LED-Orientierungsleuchte beim Camping',
        altEn: 'A20 compact LED light at night campsite',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '20 LM (9000K) · DAUERLICHT / BLINKEN / SOS', en: '20 LM (9000K) · STEADY / STROBE / SOS' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '3 BELEUCHTUNGSMODI FÜR NOTFÄLLE', titleEn: '3 LIGHTING MODES AT HAND', subDe: 'Klares 9000K Orientierungslicht am Sicherungskasten, Zelt oder Kofferraum', subEn: '9000K utility LED for fuses, trunk cargo or emergency signaling' },
        ],
      },
      {
        src: 'assets/a20-gallery-05-clamps-safety.webp',
        thumb: 'assets/a20-gallery-05-clamps-safety.webp',
        badgeDe: '10AWG EC5 · SCHUTZSYSTEM',
        badgeEn: '10AWG EC5 · MULTI-GUARD',
        altDe: 'SuntNeew A20 mit 10AWG Smart-Klemmen bei Nässe und Kälte',
        altEn: 'SuntNeew A20 with 10AWG EC5 smart safety clamps',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '10AWG EC5 · 90 °C ABSCHALTUNG', en: '10AWG EC5 · 90 °C CUTOFF' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'KEIN ERZWUNGENER KURZSCHLUSS-MODUS', titleEn: 'NO FORCED SHORT-CIRCUIT OVERRIDE', subDe: 'Verpolungs-, Funken- & Übertemperaturschutz schützen Fahrzeug-Elektronik', subEn: 'Reverse polarity, spark-proof & 90 °C cutoff guard vehicle electronics' },
        ],
      },
      {
        src: 'assets/a20-gallery-06-ports-dimensions.webp',
        thumb: 'assets/a20-gallery-06-ports-dimensions.webp',
        badgeDe: 'CAD-ANSICHT & MASSE',
        badgeEn: 'CAD DIMENSIONS & PORTS',
        altDe: 'Maßzeichnung SuntNeew A20 (180 × 90 × 48 mm)',
        altEn: 'SuntNeew A20 CAD dimensions (180 × 90 × 48 mm)',
        isCad: true,
        cadPins: [
          { style: 'left:15.5%;top:50%;transform:translate(-50%,-50%) rotate(-90deg);', cls: 'eu-cad-dim', de: '180 mm', en: '180 mm' },
          { style: 'left:34.5%;top:85.5%;transform:translateX(-50%);', cls: 'eu-cad-dim', de: '90 mm', en: '90 mm' },
          { style: 'left:76.5%;top:45%;transform:translateX(-50%);', cls: 'eu-cad-dim', de: '48 mm', en: '48 mm' },
          { style: 'left:57%;top:44.5%;transform:translateY(-50%);', cls: 'eu-cad-label', de: 'Grüne LCD-Statusanzeige (%)', en: 'Green LCD Status Readout (%)' },
          { style: 'left:57%;top:58%;transform:translateY(-50%);', cls: 'eu-cad-label', de: 'Rutschfester Seiten-Grip', en: 'Ribbed Textured Side Grip' },
          { style: 'left:76.5%;top:18%;transform:translate(-50%,-100%);', cls: 'eu-cad-label', de: '2× USB-A · LED · Type-C · EC5', en: '2× USB-A · LED · Type-C · EC5' },
        ],
        overlays: [{ type: 'badge', cls: 'eu-ov-tl', de: '180 × 90 × 48 MM · 0,42 KG', en: '180 × 90 × 48 MM · 0.42 KG' }],
      },
      {
        src: 'assets/a20-gallery-07-inbox-flatlay.webp',
        thumb: 'assets/a20-gallery-07-inbox-flatlay.webp',
        badgeDe: 'LIEFERUMFANG · FARBKARTON',
        badgeEn: 'IN THE BOX · COLOR BOX',
        altDe: 'SuntNeew A20 Lieferumfang mit Farbkarton, Smart-Klemmen, USB-C Kabel und Handbuch',
        altEn: 'SuntNeew A20 color box flatlay contents',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'KOMPLETTSET IM FARBKARTON', en: 'COMPLETE KIT IN COLOR BOX' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'PASST IN JEDES HANDSCHUHFACH', titleEn: 'GLOVEBOX-READY KIT (0,42 KG)', subDe: 'A20 Gerät · 10AWG EC5-Klemmen · USB-C Kabel · DE/EN/FR Handbuch', subEn: 'A20 Unit · 10AWG EC5 Clamps · USB-C Cable · DE/EN/FR Manual' },
        ],
      },
    ],
    bento: {
      introEyebrowDe: 'A20 / KOMPAKT & GRIFFIG', introEyebrowEn: 'A20 / COMPACT GRIP DESIGN',
      introTitleDe: 'Funktionen im Überblick', introTitleEn: 'Core Capabilities',
      introLeadDe: 'Nur 0,42 kg leicht in Signalorange oder Karmesinrot — mit 1.500 A Spitzenstrom (6,0 L Benzin / 3,0 L Diesel) und schneller 18W USB-C Aufladung.',
      introLeadEn: 'Just 0.42 kg in Signal Orange or Crimson Red — 1,500 A peak starting power (6.0L petrol / 3.0L diesel) and rapid 18W USB-C recharging.',
      heroImg: 'assets/a20-editorial-hero-16x9.webp',
      heroPillDe: '1.500 A · 8.000 MAH · 0,42 KG', heroPillEn: '1,500 A · 8,000 MAH · 0.42 KG',
      heroEyebrowDe: '01 / KOMPAKTES NOTFALL-BOOSTER-FORMAT', heroEyebrowEn: '01 / POCKET-SIZED ROADSIDE CONFIDENCE',
      heroTitleDe: 'Passt ins Handschuhfach, startet sicher bis 6,0 L Benzin.', heroTitleEn: 'Fits your glovebox, starts engines up to 6.0L petrol cleanly.',
      heroBodyDe: 'Die robuste ABS+PC+TPU-Hülle liegt auch mit nassen Händen rutschsicher in der Hand — mit 10AWG EC5 Smart-Klemmen und Dual-USB-A Ausgängen.',
      heroBodyEn: 'Its ABS+PC+TPU grip housing stays secure in all weather, paired with 10AWG EC5 smart safety clamps and dual USB-A device outputs.',
      heroStats: [
        { val: '1.500 A', de: '750 A Startstrom', en: '750 A Cranking' },
        { val: '1,5–3 h', de: '18W USB-C Ladung', en: '18W Type-C In' },
        { val: '0,42 kg', de: 'Orange & Rot', en: 'Orange & Red' },
      ],
      cards: [
        { kickDe: 'GANZJAHRES-EINSATZ', kickEn: 'ALL-SEASON RATED', titleDe: 'Verlässlicher Zellschutz im Winter & Sommer', titleEn: 'Built for European winter & summer roads', bodyDe: 'Robuste ABS+PC+TPU-Konstruktion mit integrierter 90 °C Temperaturabschaltung.', bodyEn: 'Durable ABS+PC+TPU housing paired with 90 °C thermal safety monitoring.', img: 'assets/a20-bento-01-temp-allseason.webp', pillDe: 'ABS+PC+TPU · 90 °C CUTOFF', pillEn: 'ABS+PC+TPU · 90 °C CUTOFF' },
        { kickDe: 'KOMPAKT FÜRS HANDSCHUHFACH', kickEn: 'GLOVEBOX-READY FIT', titleDe: 'Passt mühelos ins Handschuhfach (0,42 kg)', titleEn: 'Slides cleanly into any glovebox (0.42 kg)', bodyDe: 'Deckt gängige 12V-PKW, Kombis und Transporter bis 6,0 L Benzin / 3,0 L Diesel im Taschenformat ab.', bodyEn: 'Compact 180 × 90 × 48 mm format ready for 12V hatchbacks, wagons and vans up to 6.0L petrol / 3.0L diesel.', img: 'assets/a20-bento-02-scenarios.webp', pillDe: '180 × 90 × 48 MM · 0,42 KG', pillEn: '180 × 90 × 48 MM · 0.42 KG' },
        { kickDe: '10AWG EC5 SICHERHEIT', kickEn: '10AWG EC5 SAFEGUARDS', titleDe: 'Intelligente Klemmen mit 30s/5s Timeout', titleEn: 'Smart clamps with 30s/5s protection logic', bodyDe: 'Schützt vor Verpolung, Funkenbildung und Überhitzung — ohne riskante Zwangsüberbrückung.', bodyEn: 'Guards against reverse polarity, sparks and overheating — zero risky forced-short override.', img: 'assets/a20-bento-03-clamps-outdoor.webp', pillDe: 'VERPOLUNGS- & FUNKENSCHUTZ', pillEn: 'SPARK & POLARITY GUARD' },
      ],
      darkTitleDe: 'Kompakte Sicherheit ohne riskante BOOST-Kurzschluss-Taste.', darkTitleEn: 'Safe Protection Without Forced-Short Risk.',
      darkBodyDe: 'Die A20 Smart-Klemmen überwachen Polarität, Spannung, Kurzschluss und 90 °C Temperatur vollautomatisch (30s/5s Schutztimeout). Zwei USB-A Buchsen (5V/2A, max. 3A gesamt) laden Mobilgeräte unterwegs.',
      darkBodyEn: 'A20 smart clamps monitor polarity, voltage, short circuits and 90 °C thermal cutoff automatically with 30s/5s timeouts. Dual USB-A 5V/2A outputs keep essentials powered.',
      darkSpecs: [
        { val: '2× USB-A', de: '5V/2A (max. 3A ges.)', en: '5V/2A (3A max)' },
        { val: 'VAT SPEED SL', de: 'EU-REP · CE & RoHS', en: 'EU-REP · CE & RoHS' },
        { val: '0,42 kg', de: '180 × 90 × 48 mm', en: '180 × 90 × 48 mm' },
        { val: 'Meerbusch (DE)', de: '2 + 2–5 Werktage · 0 € Zoll', en: '2 + 2–5 Bus. Days · 0 Customs' },
      ],
      boxTitleDe: 'Geliefert im stabilen Farbkarton', boxTitleEn: 'Shipped in Retail Color Box',
      boxBodyDe: 'A20 Gerät (Signalorange oder Karmesinrot), 10AWG EC5 Smart-Klemmen, USB-C Ladekabel & Handbuch.',
      boxBodyEn: 'A20 unit (Signal Orange or Crimson Red), 10AWG EC5 smart clamps, USB-C cable & manual.',
      boxImg: 'assets/a20-gallery-07-inbox-flatlay.webp',
    },
    prep: {
      introDe: 'Wählen Sie Signalorange oder Karmesinrot, laden Sie den A20 einmal über USB-C (5V/2A oder 9V/2A) voll und legen Sie ihn ins Handschuhfach.',
      introEn: 'Choose Signal Orange or Crimson Red, top up via 5V/2A or 9V/2A USB-C, and stow cleanly in your glovebox.',
      steps: [
        { tDe: 'In 1,5–3 Std. vollladen', tEn: 'Recharge in 1.5–3 hours', dDe: 'Per USB-C (5V/2A oder 9V/2A) laden und alle 3 Monate kontrollieren.', dEn: 'Charge via USB-C (5V/2A or 9V/2A) and check state of charge every 3 months.' },
        { tDe: '12V-Motor prüfen', tEn: 'Verify 12V engine', dDe: 'Für 12V-Fahrzeuge bis 6,0 L Benzin & 3,0 L Diesel (nicht für 24V).', dEn: 'Rated for 12V petrol up to 6.0L & diesel up to 3.0L (never 24V).' },
        { tDe: 'Smart-Klemmen ansetzen', tEn: 'Connect smart clamps', dDe: 'EC5-Stecker fest einführen, Rot auf (+) und Schwarz auf (−) klemmen.', dEn: 'Insert EC5 plug firmly; attach red to (+) and black to (−).' },
        { tDe: 'Starten & abnehmen', tEn: 'Start & disconnect', dDe: 'Bei grünem Indikator starten und Klemmen binnen 30 Sek. lösen.', dEn: 'Crank when indicator confirms ready and remove clamps within 30s.' },
      ],
    },
    specs: [
      { kDe: 'Modell / SKU', kEn: 'Model / SKU', vDe: 'SuntNeew A20 (CY-A20 / SN-EU-JS-A20)', vEn: 'SuntNeew A20 (CY-A20 / SN-EU-JS-A20)' },
      { kDe: 'EU-Farbvarianten', kEn: 'EU Color Variants', vDe: '8.000 mAh Signalorange & Karmesinrot', vEn: '8,000 mAh Signal Orange & Crimson Red' },
      { kDe: 'Spitzenstrom / Startstrom', kEn: 'Peak / Cranking Current', vDe: '1.500 A / 750 A (12 V)', vEn: '1,500 A / 750 A (12V)' },
      { kDe: 'Freigegebene 12V-Motoren', kEn: 'Engine Limits (12V)', vDe: 'Bis 6,0 L Benzin · bis 3,0 L Diesel (nicht für 24V)', vEn: 'Up to 6.0L petrol · up to 3.0L diesel (12V only)' },
      { kDe: 'Akku-Kapazität & Energie', kEn: 'Battery Capacity', vDe: '8.000 mAh · 29,6 Wh', vEn: '8,000 mAh · 29.6 Wh' },
      { kDe: 'USB-Anschlüsse & Ladezeit', kEn: 'USB Ports & Recharge', vDe: 'USB-C Eingang 5V/2A · 9V/2A (1,5–3 Std.) · 2× USB-A Ausgang 5V/2A (max. 3A ges.)', vEn: 'USB-C Input 5V/2A · 9V/2A (1.5–3 h) · 2× USB-A Out 5V/2A (3A max combined)' },
      { kDe: 'Smart-Klemmen (EC5)', kEn: 'Smart Clamps (EC5)', vDe: '10AWG EC5 · 90 °C Cutoff · 30s/5s Timeout (kein erzwungener BOOST-Kurzschluss)', vEn: '10AWG EC5 · 90 °C cutoff · 30s/5s timeout (no forced-short override)' },
      { kDe: 'LED-Notbeleuchtung', kEn: 'LED Light', vDe: '20 lm (9000K) · Dauerlicht / Blinken / SOS', vEn: '20 lm (9000K) · Steady / Strobe / SOS' },
      { kDe: 'Gewicht & Maße', kEn: 'Weight & Dimensions', vDe: '0,42 kg · 180 × 90 × 48 mm · ABS+PC+TPU · Farbkarton', vEn: '0.42 kg · 180 × 90 × 48 mm · ABS+PC+TPU · Color Box' },
      { kDe: 'EU-Bevollmächtigter', kEn: 'EU Compliance', vDe: 'VAT SPEED SL (Madrid, ES) · CE-EMC, RoHS, UL 2743, FCC', vEn: 'VAT SPEED SL (Madrid, ES) · CE-EMC, RoHS, UL 2743, FCC' },
    ],
    boxItemsDe: [
      'SuntNeew A20 1.500A Starthilfe (0,42 kg, Signalorange oder Karmesinrot)',
      '10AWG EC5 Smart-Starthilfeklemmen',
      'USB-C Ladekabel',
      'Bedienungsanleitung (DE / EN / FR)',
      'Stabiler Farbkarton (Color Box)',
    ],
    boxItemsEn: [
      'SuntNeew A20 1,500A Jump Starter (0.42 kg, Signal Orange or Crimson Red)',
      '10AWG EC5 Smart Jumper Clamps',
      'USB-C Charging Cable',
      'User Manual (DE / EN / FR)',
      'Retail Color Box Packaging',
    ],
    faqs: [
      { qDe: 'Welche Varianten gibt es vom A20 im EU-Shop?', qEn: 'Which A20 variants are available on the EU store?', aDe: 'Im EU-Shop ist der A20 ausschließlich in der geprüften 8.000-mAh-Ausführung in den zwei Farben Signalorange und Karmesinrot erhältlich.', aEn: 'On the EU store, A20 is offered exclusively in 8,000 mAh across two finishes: Signal Orange and Crimson Red.' },
      { qDe: 'Wie unterscheidet sich der A20 vom kleineren U23?', qEn: 'How does A20 compare to the U23?', aDe: 'Beide liefern 1.500 A Spitzenstrom (6,0 L B / 3,0 L D). Der A20 bietet zwei USB-A Ausgänge, schnellere 18W USB-C Aufladung (1,5–3 Std.) und eine griffige Gummi-Schutzhülle; der U23 ist mit 0,35 kg noch kompakter und bietet 150 lm LED.', aEn: 'Both peak at 1,500 A (6.0L petrol / 3.0L diesel). A20 adds dual USB-A outputs, 18W faster recharging (1.5–3 h) and side grip panels; U23 is ultra-light at 0.35 kg with a 150 lm flashlight.' },
      { qDe: 'Wird der A20 im EVA-Koffer oder Farbkarton geliefert?', qEn: 'Does A20 ship in an EVA case or color box?', aDe: 'Der A20 wird komplett mit Smart-Klemmen, USB-C Kabel und DE/EN/FR Anleitung im kompakten Farbkarton geliefert.', aEn: 'A20 ships with smart clamps, USB-C cable and manual inside a compact retail color box.' },
    ],
    videos: [
      {
        category: 'official',
        portrait: false,
        tagDe: 'Produktfilm',
        tagEn: 'Official Film',
        kickerDe: '1.500 A · Klemmen · Dual-USB',
        kickerEn: '1,500 A · Clamps · Dual USB',
        coverTitleDe: 'Komplett-Überblick in 48 Sek.',
        coverTitleEn: 'Complete A20 Overview in 48s',
        duration: '0:48',
        titleDe: 'A20 Produktfilm: 1.500 A Starthilfe, Smart-Klemmen & Dual-USB',
        titleEn: 'A20 Official Film: 1,500 A Jump-Start, Smart Clamps & Dual USB',
        bodyDe: 'Kompakter Überblick über 12V-Startvorgang, 10AWG EC5 Sicherheitsschutz und 18W USB-C Aufladung.',
        bodyEn: 'Complete overview of 12V jump-starting, 10AWG EC5 clamp protection, and 18W USB-C recharging.',
        url: 'https://cdn.shopify.com/videos/c/vp/53579f1de6f94a3f8bb06f5942a8ea97/53579f1de6f94a3f8bb06f5942a8ea97.HD-1080p-2.5Mbps-92442395.mp4',
        poster: 'sn-eu-a20-vid-01.webp',
      },
      {
        category: 'official',
        portrait: false,
        tagDe: 'Praxis-Walkthrough',
        tagEn: 'Hands-On Demo',
        kickerDe: '3:19 Praxis-Walkthrough',
        kickerEn: '3:19 Engine-Bay Walkthrough',
        coverTitleDe: 'Motorraum-Check & Anschlüsse im Detail',
        coverTitleEn: 'Live Engine-Bay & Port Walkthrough',
        duration: '3:19',
        titleDe: 'Ausführlicher Praxis-Check im Motorraum (3:19)',
        titleEn: 'Full Engine-Bay Clamp Check & Feature Walkthrough (3:19)',
        bodyDe: 'Echter Hands-on-Rundgang zu Anschlüssen, LED-Modi, Klemmen-Handhabung und kompakten Maßen.',
        bodyEn: 'Real engine-bay walkthrough covering port layout, LED modes, clamp safety, and compact handling.',
        url: 'https://cdn.shopify.com/videos/c/vp/4d77dbb31d6744ceafaaae99b19b60e8/4d77dbb31d6744ceafaaae99b19b60e8.HD-720p-1.6Mbps-102565754.mp4',
        poster: 'sn-eu-a20-vid-02.webp',
      },
      {
        category: 'tests',
        portrait: true,
        tagDe: 'Traktor-Test',
        tagEn: 'Tractor Start',
        kickerDe: '⚡ Härtetest · Ungeschnitten',
        kickerEn: '⚡ Heavy-Duty · Unedited',
        coverTitleDe: 'Leerer Traktor: Kaltstart-Beweis',
        coverTitleEn: 'Dead Tractor Cold-Crank Test',
        duration: '1:16',
        titleDe: 'Ungeschnittener Kaltstart am leeren Traktor',
        titleEn: 'Dead Farm Tractor Cold-Crank Start',
        bodyDe: 'Direkter 12V-Startversuch an einem entladenen Traktor im Praxiseinsatz, komplett ungeschnitten.',
        bodyEn: 'Heavy-duty 12V cold crank on a dead farm tractor, completely unedited.',
        url: 'https://cdn.shopify.com/videos/c/vp/237aaa203faf4c91b82e2b4c24b17b57/237aaa203faf4c91b82e2b4c24b17b57.HD-1080p-2.5Mbps-102565746.mp4',
        poster: 'sn-eu-a20-vid-03.webp',
      },
      {
        category: 'tests',
        portrait: true,
        tagDe: '12V PKW-Start',
        tagEn: '12V Car Start',
        kickerDe: '⚡ 12V PKW-Sofortstart',
        kickerEn: '⚡ 12V Car Instant Start',
        coverTitleDe: 'Leere Autobatterie in Sek. starten',
        coverTitleEn: 'Start Dead 12V Car in Seconds',
        duration: '0:12',
        titleDe: 'Sofortstart bei leerer Autobatterie',
        titleEn: 'Instant Dead-Battery Car Start',
        bodyDe: 'Smart-Klemmen unter der Motorhaube anschließen und den PKW in Sekunden wieder starten.',
        bodyEn: 'Clamp on under the hood and crank a dead 12V car battery in seconds.',
        url: 'https://cdn.shopify.com/videos/c/vp/f6670ef3c7bc4e61b9f1469a3033fd8e/f6670ef3c7bc4e61b9f1469a3033fd8e.HD-1080p-2.5Mbps-102565745.mp4',
        poster: 'sn-eu-a20-vid-04.webp',
      },
      {
        category: 'tests',
        portrait: true,
        tagDe: 'Größenvergleich',
        tagEn: 'Size Check',
        kickerDe: '📏 Größenvergleich',
        kickerEn: '📏 Size Comparison',
        coverTitleDe: '0,42 kg statt schwerer Starterbox',
        coverTitleEn: '0.42 kg vs. Bulky Jump Box',
        duration: '0:43',
        titleDe: 'Schluss mit schweren Starterboxen',
        titleEn: 'Ditch the Bulky Jump Box',
        bodyDe: 'Direkter Vergleich: wie der 0,42 kg leichte A20 klobige Alt-Starterboxen ersetzt.',
        bodyEn: 'Side-by-side look at how the 0.42 kg A20 replaces bulky legacy jump boxes.',
        url: 'https://cdn.shopify.com/videos/c/vp/40eacf088ba74a24947285c06209310d/40eacf088ba74a24947285c06209310d.HD-1080p-2.5Mbps-102565752.mp4',
        poster: 'sn-eu-a20-vid-05.webp',
      },
      {
        category: 'tests',
        portrait: true,
        tagDe: 'Handschuhfach',
        tagEn: 'Glovebox Fit',
        kickerDe: '🎒 180 × 90 × 48 mm',
        kickerEn: '🎒 180 × 90 × 48 mm',
        coverTitleDe: 'So klein wie eine 0,5L-Flasche',
        coverTitleEn: 'Water-Bottle Glovebox Fit',
        duration: '0:45',
        titleDe: 'Format einer kleinen Trinkflasche',
        titleEn: 'Water-Bottle Footprint',
        bodyDe: 'Nur 0,42 kg (180 × 90 × 48 mm) — passt sauber ins Handschuhfach oder die Mittelkonsole.',
        bodyEn: 'Only 0.42 kg (180 × 90 × 48 mm) — fits beside a water bottle in your glovebox.',
        url: 'https://cdn.shopify.com/videos/c/vp/2ad330fe87b847378b9257b77d297794/2ad330fe87b847378b9257b77d297794.HD-1080p-3.3Mbps-102565751.mp4',
        poster: 'sn-eu-a20-vid-06.webp',
      },
      {
        category: 'reviews',
        portrait: true,
        tagDe: 'Offroad & UTV',
        tagEn: 'UTV & Off-Road',
        kickerDe: '🏔 Offroad & Trail',
        kickerEn: '🏔 Off-Road & Trail',
        coverTitleDe: 'Passt in jede UTV- & Werkzeugbox',
        coverTitleEn: 'Rides in Any UTV Cargo Box',
        duration: '0:27',
        titleDe: '„Fährt jedes Wochenende in meiner UTV-Box mit“',
        titleEn: '“Rides in my UTV cargo box every weekend”',
        bodyDe: 'Kompakte 12V-Reserve direkt neben dem Werkzeug auf Wochenend- und Trail-Touren.',
        bodyEn: 'Trail-ready compact backup that stashes cleanly alongside tools on weekend UTV rides.',
        url: 'https://cdn.shopify.com/videos/c/vp/ae5b860154ff4feb9e1a63a696c5d60c/ae5b860154ff4feb9e1a63a696c5d60c.HD-1080p-3.3Mbps-102565747.mp4',
        poster: 'sn-eu-a20-vid-07.webp',
      },
      {
        category: 'reviews',
        portrait: true,
        tagDe: 'Fahranfänger',
        tagEn: 'New Driver',
        kickerDe: '🛡 10AWG Verpolschutz',
        kickerEn: '🛡 10AWG Spark-Proof',
        coverTitleDe: 'Sicher & einfach für Fahranfänger',
        coverTitleEn: 'Spark-Proof for New Drivers',
        duration: '0:49',
        titleDe: '„Sicheres Gefühl für Fahranfänger“',
        titleEn: '“Peace of mind for a new driver”',
        bodyDe: 'Verpolungssichere Smart-Klemmen und klare Status-LEDs für einfache Bedienung im Notfall.',
        bodyEn: 'Simple smart clamps and clear status lights designed for stress-free roadside use.',
        url: 'https://cdn.shopify.com/videos/c/vp/fe096609e391400180995967bf61200f/fe096609e391400180995967bf61200f.HD-1080p-2.5Mbps-102565748.mp4',
        poster: 'sn-eu-a20-vid-08.webp',
      },
      {
        category: 'reviews',
        portrait: true,
        tagDe: 'Alltag & Geschenk',
        tagEn: 'Everyday Backup',
        kickerDe: '🚗 Alltag & Pendler',
        kickerEn: '🚗 Everyday Commute',
        coverTitleDe: 'Notfall-Backup fürs Handschuhfach',
        coverTitleEn: 'Everyday Glovebox Backup',
        duration: '0:13',
        titleDe: '„Praktisches Notfall-Backup für jedes Auto“',
        titleEn: '“Practical backup for every glovebox”',
        bodyDe: 'Kompakte 12V-Absicherung für Pendler, Familienfahrzeuge und als nützliches Geschenk.',
        bodyEn: 'Compact roadside backup for daily commuting, family cars, and practical gifting.',
        url: 'https://cdn.shopify.com/videos/c/vp/9311b1eca2dc4d4d8aa9fcf25a787603/9311b1eca2dc4d4d8aa9fcf25a787603.HD-1080p-2.5Mbps-102565750.mp4',
        poster: 'sn-eu-a20-vid-09.webp',
      },
      {
        category: 'reviews',
        portrait: true,
        tagDe: 'Kurz-Check',
        tagEn: 'Quick Look',
        kickerDe: '🔍 Detail-Check',
        kickerEn: '🔍 Hardware Close-Up',
        coverTitleDe: 'Display, Klemmen & Dual-USB nah',
        coverTitleEn: 'Display, Clamps & USB Close-Up',
        duration: '0:13',
        titleDe: '1.500 A Power im kompakten Gehäuse im Detail',
        titleEn: '1,500 A Compact Chassis, Clamps & Ports Up Close',
        bodyDe: 'Nahaufnahme von Ladestandsanzeige, 10AWG Smart-Klemmen und Dual-USB-A Ausgängen.',
        bodyEn: 'Close-up look at the charge display, 10AWG smart clamps, and dual USB-A ports.',
        url: 'https://cdn.shopify.com/videos/c/vp/2e0667b5ff974c9db2e027bf47922b39/2e0667b5ff974c9db2e027bf47922b39.HD-1080p-3.3Mbps-102565753.mp4',
        poster: 'sn-eu-a20-vid-10.webp',
      },
    ],
  },

  u23: {
    modelCode: 'U23',
    sku: 'SN-EU-JS-U23',
    handle: 'suntneew-u23-portable-car-jump-starter-8-000mah',
    modelTag: 'U23',
    eyebrow: 'SUNTNEEW EU / U23',
    titleDe: 'U23 1.500A Ultraleichte 12V-Starthilfe · 0,35 kg',
    titleEn: 'U23 1,500A Ultralight 12V Jump Starter · 0.35 kg',
    specLineDe: 'Ultraleicht (155 × 55 × 55 mm) · 150 lm (5W) LED · Textil-Beutel (0,35 kg)',
    specLineEn: 'Ultralight (155 × 55 × 55 mm) · 150 lm (5W) LED · Soft Pouch (0.35 kg)',
    kpis: [
      { val: '1.500 A', de: '700 A Startstrom', en: '700 A Cranking' },
      { valDe: '6,0L / 3,0L', valEn: '6.0L / 3.0L', de: 'Benzin / Diesel', en: 'Petrol / Diesel' },
      { val: '150 lm', de: '5W LED · 3 Modi', en: '5W LED · 3 Modes' },
      { val: '0,35 kg', de: '8.000 mAh · 29,6 Wh', en: '8,000 mAh · 29.6 Wh' },
    ],
    subtitleDe: 'Unser leichtestes 12V-Modell mit nur 0,35 kg (155 × 55 × 55 mm) · 1.500 A Spitzenstrom (700 A Start) bis 6,0 L Benzin & 3,0 L Diesel · 8.000 mAh / 29,6 Wh · 150 lm LED · Soft-Beutel + Farbkarton.',
    subtitleEn: 'Our lightest 12V starter at just 0.35 kg (155 × 55 × 55 mm) · 1,500 A peak (700 A cranking) up to 6.0L petrol & 3.0L diesel · 8,000 mAh / 29.6 Wh · 150 lm LED · soft pouch + color box.',
    priceEur: 62.99,
    compareAtEur: 74.99,
    variantLabelDe: 'EU-Edition · 8.000 mAh (Mattschwarz + Textil-Beutel)',
    variantLabelEn: 'EU Edition · 8,000 mAh (Matte Black + Soft Pouch)',
    variants: null,
    ratingText: '5,0 / 5 (EU)',
    ctaDe: 'In den Warenkorb',
    ctaEn: 'Add to cart',
    limits: { gasL: 6.0, dieselL: 3.0 },
    hasCompressor: false,
    manualUrl: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-u23-user-manual-en-fr-de.pdf?v=1796096287',
    extraDocs: [],
    studio3d: {
      glbUrl: 'assets/3d/u23-exterior.glb',
      posterUrl: 'assets/3d/u23-3d-poster.webp',
      dracoPath: 'assets/3d/vendor/draco/',
      dims: { h: '155 mm', w: '55 mm', d: '55 mm', weightDe: '0,35 kg', weightEn: '0.35 kg' },
    },
    chipsDe: ['Nur 0,35 kg · 155 × 55 mm', '1.500 A · 6,0L B / 3,0L D', '150 lm (5W) LED · 3 Modi', 'USB-C 5V/2A · 3–4 Std.', 'USB-A 5V/2,4A Ausgang', 'Textil-Beutel & Farbkarton'],
    chipsEn: ['Only 0.35 kg · 155 × 55 mm', '1,500 A · 6.0L P / 3.0L D', '150 lm (5W) LED · 3 Modes', 'USB-C 5V/2A · 3–4 h', 'USB-A 5V/2.4A Output', 'Soft Pouch & Color Box'],
    gallery: [
      {
        src: 'assets/u23-gallery-01-main.webp',
        thumb: 'assets/u23-gallery-01-main.webp',
        badgeDe: 'U23 · ULTRALEICHT 0,35 KG',
        badgeEn: 'U23 · ULTRALIGHT 0.35 KG',
        altDe: 'SuntNeew U23 1.500A Ultraleicht-Starthilfe mit Smart-Klemmen und USB-C Kabel',
        altEn: 'SuntNeew U23 1,500A Ultralight Jump Starter kit',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '1.500 A · NUR 0,35 KG (155 × 55 × 55 MM)', en: '1,500 A · ONLY 0.35 KG (155 × 55 × 55 MM)' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'SO HANDLICH WIE EINE TASCHENLAMPE', titleEn: 'FLASHLIGHT-SIZED 12V STARTER', subDe: '6,0 L Benzin · 3,0 L Diesel · inkl. 10AWG EC5-Klemmen & Textil-Beutel', subEn: '6.0L Petrol · 3.0L Diesel · 10AWG EC5 clamps & soft drawstring pouch' },
        ],
      },
      {
        src: 'assets/u23-gallery-02-jumpstart.webp',
        thumb: 'assets/u23-gallery-02-jumpstart.webp',
        badgeDe: '6,0 L BENZIN · 3,0 L DIESEL',
        badgeEn: '6.0L PETROL · 3.0L DIESEL',
        altDe: 'SuntNeew U23 im Motorraum angeschlossen',
        altEn: 'SuntNeew U23 connected to car battery',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '1.500 A SPITZEN- / 700 A STARTSTROM', en: '1,500 A PEAK / 700 A CRANKING' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'KLARER LED-STATUS IM MOTORRAUM', titleEn: 'CLEAR LED STATUS READOUT', subDe: 'Für alltägliche 12V-PKW bis 6,0 L Benzin & 3,0 L Diesel (ohne Kompressor)', subEn: 'For everyday 12V cars up to 6.0L petrol & 3.0L diesel (starter only)' },
        ],
      },
      {
        src: 'assets/u23-gallery-03-clamps-safety.webp',
        thumb: 'assets/u23-gallery-03-clamps-safety.webp',
        badgeDe: '10AWG EC5 · 85 °C CUTOFF',
        badgeEn: '10AWG EC5 · 85 °C CUTOFF',
        altDe: 'U23 Smart-Klemmen mit Summer-Alarm und 85 °C Temperaturschutz',
        altEn: 'U23 10AWG EC5 intelligent safety clamps',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '10AWG SMART-KLEMMEN · UL 2743', en: '10AWG SMART CLAMPS · UL 2743' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'AKUSTISCHER SUMMER & 85 °C SCHUTZ', titleEn: 'BUZZER ALARM & 85 °C CUTOFF', subDe: 'Abschaltung bei 85 °C (Freigabe bei 75 °C) plus Verpolungs- & Funkenschutz', subEn: 'Thermal cutoff at 85 °C (recovery 75 °C) plus spark & polarity guard' },
        ],
      },
      {
        src: 'assets/u23-gallery-04-camping-usb.webp',
        thumb: 'assets/u23-gallery-04-camping-usb.webp',
        badgeDe: 'USB-A 5V/2,4A · USB-C 5V/2A',
        badgeEn: 'USB-A 5V/2.4A · USB-C 5V/2A',
        altDe: 'U23 versorgt Smartphone unterwegs über USB-A 5V/2,4A',
        altEn: 'U23 charging smartphone at campsite via USB-A 5V/2.4A',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '29,6 WH · USB-A 5V/2,4A AUSGANG', en: '29.6 WH · USB-A 5V/2.4A OUTPUT' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'ZUVERLÄSSIGES LADEN IN 3–4 STD.', titleEn: 'RECHARGES IN 3–4 HOURS (5V/2A)', subDe: 'USB-C Eingang (5V/2A) & USB-A Ausgang (5V/2,4A) für Smartphones & Navi', subEn: 'Type-C 5V/2A input & USB-A 5V/2.4A output for mobile devices' },
        ],
      },
      {
        src: 'assets/u23-gallery-05-led-night.webp',
        thumb: 'assets/u23-gallery-05-led-night.webp',
        badgeDe: '150 LM (5W) LED · 3 MODI',
        badgeEn: '150 LM (5W) LED · 3 MODES',
        altDe: 'U23 leuchtet nächtlichen Motorraum mit 150 lm LED aus',
        altEn: 'U23 150 lm LED illuminating night roadside engine bay',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '150 LM · 5 W STIRN-TASCHENLAMPE', en: '150 LM · 5W HEAD TORCH' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'DAUERLICHT · BLINKEN · SOS-SIGNAL', titleEn: 'STEADY · STROBE · SOS MODES', subDe: 'Kraftvolles 150-lm-Lichtkegel direkt an der Stirnseite des kompakten Stabs', subEn: 'Focused 150 lm beam mounted directly at the top head of the slim unit' },
        ],
      },
      {
        src: 'assets/u23-gallery-06-ports-dimensions.webp',
        thumb: 'assets/u23-gallery-06-ports-dimensions.webp',
        badgeDe: 'CAD-ANSICHT & MASSE',
        badgeEn: 'CAD DIMENSIONS & PORTS',
        altDe: 'Maßzeichnung SuntNeew U23 (155 × 55 × 55 mm)',
        altEn: 'SuntNeew U23 CAD dimensions (155 × 55 × 55 mm)',
        isCad: true,
        cadPins: [
          { style: 'left:15.5%;top:50%;transform:translate(-50%,-50%) rotate(-90deg);', cls: 'eu-cad-dim', de: '155 mm', en: '155 mm' },
          { style: 'left:31.5%;top:85.5%;transform:translateX(-50%);', cls: 'eu-cad-dim', de: '55 mm', en: '55 mm' },
          { style: 'left:74.2%;top:42.5%;transform:translateX(-50%);', cls: 'eu-cad-dim', de: '55 mm', en: '55 mm' },
          { style: 'left:54.5%;top:43.3%;transform:translateY(-50%);', cls: 'eu-cad-label', de: '100 % Display · Taste', en: '100% Display · Button' },
          { style: 'left:45.5%;top:60.4%;transform:translateY(-50%);', cls: 'eu-cad-label', de: 'USB-C (5V/2A) · USB-A', en: 'USB-C (5V/2A) · USB-A' },
          { style: 'left:45.5%;top:71.7%;transform:translateY(-50%);', cls: 'eu-cad-label', de: 'EC5 10AWG Starthilfe', en: 'EC5 10AWG Jump Port' },
          { style: 'left:74.2%;top:14.5%;transform:translate(-50%,-100%);', cls: 'eu-cad-label', de: '150 lm (5 W) Parabol-LED', en: '150 lm (5W) Parabolic LED' },
        ],
        overlays: [{ type: 'badge', cls: 'eu-ov-tl', de: '155 × 55 × 55 MM · 0,35 KG', en: '155 × 55 × 55 MM · 0.35 KG' }],
      },
      {
        src: 'assets/u23-gallery-07-inbox-flatlay.webp',
        thumb: 'assets/u23-gallery-07-inbox-flatlay.webp',
        badgeDe: 'LIEFERUMFANG · TEXTIL-BEUTEL',
        badgeEn: 'IN THE BOX · SOFT POUCH',
        altDe: 'SuntNeew U23 Komplettset mit Textil-Beutel, Smart-Klemmen, Kabel und Farbkarton',
        altEn: 'SuntNeew U23 flatlay with soft pouch and color box',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'INKL. TEXTIL-BEUTEL & FARBKARTON', en: 'SOFT POUCH & COLOR BOX INCLUDED' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'MINIMALISTISCHES REISE-SET (0,35 KG)', titleEn: 'MINIMALIST GLOVEBOX KIT (0.35 KG)', subDe: 'U23 Gerät · 10AWG EC5-Klemmen · USB-C Kabel · Textil-Beutel · Handbuch', subEn: 'U23 Unit · 10AWG EC5 Clamps · USB-C Cable · Soft Pouch · Manual' },
        ],
      },
    ],
    bento: {
      introEyebrowDe: 'U23 / ULTRALEICHT 0,35 KG', introEyebrowEn: 'U23 / ULTRALIGHT 0.35 KG',
      introTitleDe: 'Funktionen im Überblick', introTitleEn: 'Core Capabilities',
      introLeadDe: 'Quadratischer Taschenformat-Zylinder (155 × 55 × 55 mm, 0,35 kg) mit 1.500 A Spitzenstrom, 150 lm Stirn-LED und Textil-Beutel.',
      introLeadEn: 'Pocket pillar form factor (155 × 55 × 55 mm, 0.35 kg) packing 1,500 A peak starting power, 150 lm head torch and soft carrying pouch.',
      heroImg: 'assets/u23-editorial-hero-16x9.webp',
      heroPillDe: '1.500 A · 8.000 MAH · NUR 0,35 KG', heroPillEn: '1,500 A · 8,000 MAH · ONLY 0.35 KG',
      heroEyebrowDe: '01 / TASCHENLAMPE TRIFFT STARTHILFE', heroEyebrowEn: '01 / POCKET PILLAR ARCHITECTURE',
      heroTitleDe: 'So klein wie eine Trinkflasche — startet 6,0 L Benzin & 3,0 L Diesel.', heroTitleEn: 'As compact as a pocket torch — cranks 6.0L petrol & 3.0L diesel.',
      heroBodyDe: '8.000 mAh (29,6 Wh) Hochstrom-Zellen im kompakten 55-mm-Querschnitt mit präziser 100%-Anzeige und 150 lm Stirnlinse.',
      heroBodyEn: '8,000 mAh (29.6 Wh) high-discharge cells packed into a 55 × 55 mm square profile with a 100% digital status display and 150 lm top LED.',
      heroStats: [
        { val: '0,35 kg', de: '155 × 55 × 55 mm', en: '155 × 55 × 55 mm' },
        { val: '1.500 A', de: '700 A Startstrom', en: '700 A Cranking' },
        { val: '150 lm', de: '5W LED · 3 Modi', en: '5W LED · 3 Modes' },
      ],
      cards: [
        { kickDe: '150 LM PARABOL-LED · −20~+60 °C', kickEn: '150 LM PARABOLIC LED · ALL-SEASON', titleDe: 'Integrierter 150-lm-Reflektor im Oktogon-Gehäuse', titleEn: 'Recessed 150 lm parabolic reflector & octagonal body', bodyDe: 'Präziser Parabol-Reflektor mit 3 Modi (Dauerlicht, Blinken, SOS) im robusten Oktogon-Gehäuse für −20 °C bis +60 °C.', bodyEn: 'Deep parabolic chrome reflector (Steady, Strobe, SOS) built into a chamfered octagonal shell rated −20 °C to +60 °C.', img: 'assets/u23-bento-01-temp-allseason.webp', pillDe: '150 LM · −20 °C BIS +60 °C', pillEn: '150 LM · −20 °C TO +60 °C' },
        { kickDe: 'USB-C 5V/2A & USB-A 5V/2,4A', kickEn: 'USB-C 5V/2A & USB-A 5V/2.4A', titleDe: 'Handy & Camping-Ausrüstung laden', titleEn: 'Power mobile gear at camp', bodyDe: 'Lädt über USB-C (5V/2A) in 3–4 Std. und versorgt Smartphones über USB-A (5V/2,4A).', bodyEn: 'Recharges via 5V/2A USB-C in 3–4 h and delivers 5V/2.4A USB-A power.', img: 'assets/u23-bento-02-outdoor-charging.webp', pillDe: '3–4 STD. · USB-A 5V/2,4A', pillEn: '3–4 H · USB-A 5V/2.4A' },
        { kickDe: '10AWG EC5 · UL 2743 GEPRÜFT', kickEn: '10AWG EC5 · UL 2743 LISTED', titleDe: '85 °C Cutoff & Verpolungsschutz', titleEn: '85 °C thermal cutoff & spark guard', bodyDe: 'Intelligente Klemmen mit Summer-Alarm schalten bei 85 °C ab (75 °C Freigabe) und schützen vor Kurzschluss.', bodyEn: 'Smart clamps cut off at 85 °C (75 °C recovery) and prevent sparks or reverse polarity.', img: 'assets/u23-bento-03-clamps-shield.webp', pillDe: 'UL 2743 · 85 °C CUTOFF', pillEn: 'UL 2743 · 85 °C CUTOFF' },
      ],
      darkTitleDe: 'UL 2743 & CE-EMC geprüft für maximale Alltagssicherheit.', darkTitleEn: 'UL 2743 & CE-EMC Certified Safeguards.',
      darkBodyDe: 'Trotz minimaler 0,35 kg Eigengewicht integriert der U23 vollwertigen 10AWG EC5 Verpolungs-, Kurzschluss-, Überlast- und 85 °C Temperaturschutz mit akustischem Summer.',
      darkBodyEn: 'Despite weighing only 0.35 kg, U23 includes 10AWG EC5 smart clamps with buzzer alert, reverse polarity, short-circuit and 85 °C thermal cutoff protection.',
      darkSpecs: [
        { val: '85 °C / 75 °C', de: 'Cutoff & Freigabe', en: 'Cutoff & Recovery' },
        { val: 'VAT SPEED SL', de: 'EU-REP · UL 2743 · CE', en: 'EU-REP · UL 2743 · CE' },
        { val: '0,35 kg', de: '155 × 55 × 55 mm · Beutel', en: '155 × 55 × 55 mm · Pouch' },
        { val: 'Meerbusch (DE)', de: '2 + 2–5 Werktage · 0 € Zoll', en: '2 + 2–5 Bus. Days · 0 Customs' },
      ],
      boxTitleDe: 'Mit praktischem Textil-Beutel im Farbkarton', boxTitleEn: 'Includes Soft Carry Pouch & Color Box',
      boxBodyDe: 'U23 Gerät, 10AWG EC5 Smart-Klemmen, USB-C Ladekabel, Textil-Beutel (Soft Pouch), Handbuch & Farbkarton.',
      boxBodyEn: 'U23 Unit, 10AWG EC5 Smart Clamps, USB-C cable, soft drawstring pouch, manual & color box.',
      boxImg: 'assets/u23-gallery-07-inbox-flatlay.webp',
    },
    prep: {
      introDe: 'Laden Sie den U23 per USB-C (5V/2A) vollständig auf und stecken Sie ihn samt Klemmen in den weichen Textil-Beutel.',
      introEn: 'Charge U23 via 5V/2A USB-C once and store unit and clamps together inside the soft drawstring pouch.',
      steps: [
        { tDe: 'In 3–4 Std. per USB-C laden', tEn: 'Charge via USB-C (3–4 h)', dDe: 'Mit 5V/2A Netzteil vollständig aufladen und vierteljährlich prüfen.', dEn: 'Recharge with a 5V/2A adapter and check every 3 months in storage.' },
        { tDe: '12V-Batterie prüfen', tEn: 'Check 12V battery', dDe: 'Geeignet für 12V-Fahrzeuge bis 6,0 L Benzin & 3,0 L Diesel (nicht 24V).', dEn: 'Suitable for 12V petrol up to 6.0L & diesel up to 3.0L (never 24V).' },
        { tDe: 'EC5 fest einstecken', tEn: 'Connect EC5 & clamps', dDe: 'Schutzkappe öffnen, EC5 einstecken, Rot (+) und Schwarz (−) anklemmen.', dEn: 'Open side flap, insert EC5 plug firmly, attach red (+) and black (−).' },
        { tDe: 'Starten oder beleuchten', tEn: 'Start or light the way', dDe: 'Bei grüner LED starten; 150 lm Stirn-LED per Tastendruck zuschalten.', dEn: 'Crank on solid green indicator; hold button to activate 150 lm LED.' },
      ],
    },
    specs: [
      { kDe: 'Modell / SKU', kEn: 'Model / SKU', vDe: 'SuntNeew U23 (PLS-U23 / SN-EU-JS-U23)', vEn: 'SuntNeew U23 (PLS-U23 / SN-EU-JS-U23)' },
      { kDe: 'Spitzenstrom / Startstrom', kEn: 'Peak / Cranking Current', vDe: '1.500 A / 700 A (12 V)', vEn: '1,500 A / 700 A (12V)' },
      { kDe: 'Freigegebene 12V-Motoren', kEn: 'Engine Limits (12V)', vDe: 'Bis 6,0 L Benzin · bis 3,0 L Diesel (nicht für 24V)', vEn: 'Up to 6.0L petrol · up to 3.0L diesel (12V only)' },
      { kDe: 'Kompressor', kEn: 'Air Compressor', vDe: '— (Ultraleichte Starthilfe ohne Kompressor)', vEn: '— (Ultralight jump starter without compressor)' },
      { kDe: 'Akku-Kapazität & Energie', kEn: 'Battery Capacity', vDe: '8.000 mAh · 29,6 Wh', vEn: '8,000 mAh · 29.6 Wh' },
      { kDe: 'USB-Anschlüsse & Ladezeit', kEn: 'USB Ports & Recharge', vDe: 'USB-C Eingang 5V/2A (3–4 Std. Ladezeit) · USB-A Ausgang 5V/2,4A', vEn: 'USB-C Input 5V/2A (3–4 h charge) · USB-A Output 5V/2.4A' },
      { kDe: 'Smart-Klemmen (EC5)', kEn: 'Smart Clamps (EC5)', vDe: '10AWG EC5 · Summer-Alarm · 85 °C Cutoff (75 °C Freigabe)', vEn: '10AWG EC5 · Buzzer alarm · 85 °C cutoff (75 °C recovery)' },
      { kDe: 'LED-Notbeleuchtung', kEn: 'LED Light', vDe: '150 lm (5 W) · Dauerlicht / Blinken / SOS', vEn: '150 lm (5W) · Steady / Strobe / SOS' },
      { kDe: 'Gewicht & Maße', kEn: 'Weight & Dimensions', vDe: '0,35 kg · 155 × 55 × 55 mm · Textil-Beutel + Farbkarton', vEn: '0.35 kg · 155 × 55 × 55 mm · Soft Pouch + Color Box' },
      { kDe: 'Zertifizierungen & EU-REP', kEn: 'Certifications & EU-REP', vDe: 'UL 2743, CE-EMC, RoHS, FCC · VAT SPEED SL (Madrid, ES)', vEn: 'UL 2743, CE-EMC, RoHS, FCC · VAT SPEED SL (Madrid, ES)' },
    ],
    boxItemsDe: [
      'SuntNeew U23 Ultraleichte 12V-Starthilfe (0,35 kg)',
      '10AWG EC5 Smart-Starthilfeklemmen (85 °C Schutz)',
      'USB-C Ladekabel (USB-A auf USB-C)',
      'Weicher Textil-Aufbewahrungsbeutel (Soft Pouch)',
      'Mehrsprachige Bedienungsanleitung (DE / EN / FR)',
      'Stabiler Farbkarton (Color Box)',
    ],
    boxItemsEn: [
      'SuntNeew U23 Ultralight 12V Jump Starter (0.35 kg)',
      '10AWG EC5 Smart Jumper Clamps (85 °C Thermal Cutoff)',
      'USB-A to USB-C Charging Cable',
      'Soft Drawstring Carrying Pouch',
      'Multilingual User Manual (DE / EN / FR)',
      'Retail Color Box Packaging',
    ],
    faqs: [
      { qDe: 'Passt der U23 wirklich in den Getränkehalter oder das Seitenfach?', qEn: 'Does the U23 fit in a cup holder or door pocket?', aDe: 'Ja! Mit nur 155 × 55 × 55 mm und 0,35 kg hat der U23 das Format einer kompakten Taschenlampe und passt problemlos ins Türfach, Handschuhfach oder den Rucksack.', aEn: 'Yes — at just 155 × 55 × 55 mm and 0.35 kg, U23 packs the footprint of a compact flashlight and slides right into a door pocket or glovebox.' },
      { qDe: 'Wird beim U23 ein Hartschalenkoffer mitgeliefert?', qEn: 'Does U23 include a hard EVA case?', aDe: 'Nein, passend zum ultraleichten Konzept wird der U23 mit einem weichen Textil-Beutel (Soft Pouch) im kompakten Farbkarton geliefert.', aEn: 'No — matching its ultralight 0.35 kg footprint, U23 includes a soft drawstring carrying pouch inside a retail color box (no bulky hard case).' },
      { qDe: 'Wie lange dauert das Aufladen des U23?', qEn: 'How long does the U23 take to recharge?', aDe: 'Über den USB-C Eingang (5V/2A) beträgt die volle Ladezeit ca. 3–4 Stunden.', aEn: 'Via its 5V/2A USB-C input, a full recharge takes approximately 3–4 hours.' },
    ],
  },
  m7: {
    modelCode: 'M7',
    sku: 'SN-EU-JS-M7',
    handle: 'suntneew-m7-4000a-jump-starter-air-compressor',
    modelTag: 'M7',
    eyebrow: 'SUNTNEEW EU / M7',
    titleDe: 'M7 4.000A 12V-Starthilfe & 10,3 BAR Kompressor',
    titleEn: 'M7 4,000A 12V Jump Starter & 10.3 BAR Air Compressor',
    specLineDe: '19-Zylinder 150 PSI Kompressor · 12.000 mAh / 44,4 Wh · UL94-V0 Gehäuse (0,76 kg)',
    specLineEn: '19-cylinder 150 PSI compressor · 12,000 mAh / 44.4 Wh · UL94-V0 shell (0.76 kg)',
    kpis: [
      { val: '4.000 A', de: '12V Spitzenstrom', en: '12V Peak Current' },
      { valDe: '8,0L / 5,0L', valEn: '8.0L / 5.0L', de: 'Benzin / Diesel', en: 'Petrol / Diesel' },
      { val: '10,3 BAR', de: '150 PSI · 19-Zyl.', en: '150 PSI · 19-Cyl.' },
      { val: '0,76 kg', de: '12.000 mAh · 44,4 Wh', en: '12,000 mAh · 44.4 Wh' },
    ],
    subtitleDe: '4.000 A Spitzenstrom für Motoren bis 8,0 L Benzin & 5,0 L Diesel · 19-Zylinder-Kompressor bis 10,3 BAR (150 PSI, 18 L/min) mit 4 Presets + Frei-Modus · 84 lm LED · nur 0,76 kg.',
    subtitleEn: '4,000 A peak current for engines up to 8.0L petrol & 5.0L diesel · 19-cylinder compressor up to 10.3 BAR (150 PSI, 18 L/min) with 4 presets + custom mode · 84 lm LED · only 0.76 kg.',
    priceEur: 95.99,
    compareAtEur: 139.99,
    variantLabelDe: 'EU-Edition · 12.000 mAh (4.000 A + 10,3 BAR)',
    variantLabelEn: 'EU Edition · 12,000 mAh (4,000 A + 10.3 BAR)',
    variants: null,
    ratingText: '5,0 / 5 (EU)',
    ctaDe: 'In den Warenkorb',
    ctaEn: 'Add to cart',
    limits: { gasL: 8.0, dieselL: 5.0 },
    hasCompressor: true,
    manualUrl: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-m7-user-manual-en-fr-de.pdf?v=1796096015',
    extraDocs: [
      { labelDe: 'Handbuch EN (PDF) ↗', labelEn: 'Manual EN (PDF) ↗', url: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-m7-user-manual-en.pdf?v=1796096029' },
    ],
    studio3d: {
      glbUrl: 'assets/3d/m7-exterior.glb',
      posterUrl: 'assets/3d/m7-3d-poster.webp',
      dracoPath: 'assets/3d/vendor/draco/',
      dims: { h: '220 mm', w: '95 mm', d: '45 mm', weightDe: '0,76 kg', weightEn: '0.76 kg' },
    },
    heroVideo: null,
    videos: [],
    chipsDe: ['4.000 A Starthilfe', '10,3 BAR (150 PSI) Pumpe', '8,0 L Benzin · 5,0 L Diesel', '12.000 mAh · 44,4 Wh', '84 lm LED (3 Modi)', 'Nur 0,76 kg · UL94-V0'],
    chipsEn: ['4,000 A Jump Start', '10.3 BAR (150 PSI) Pump', '8.0L Petrol · 5.0L Diesel', '12,000 mAh · 44.4 Wh', '84 lm LED (3 Modes)', 'Only 0.76 kg · UL94-V0'],
    gallery: [
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/m7-gal-01-hero.jpg?v=1796109263',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/m7-gal-01-hero.jpg?v=1796109263',
        badgeDe: 'M7 · 4.000 A + 10,3 BAR',
        badgeEn: 'M7 · 4,000 A + 10.3 BAR',
        altDe: 'SuntNeew M7 4.000A Starthilfe mit Smart-Klemmen, Geflecht-Luftschlauch und 4 Düsen',
        altEn: 'SuntNeew M7 4,000A jump starter with smart clamps, braided air hose, and 4 air nozzles',
        overlays: [{ type: 'badge', cls: 'eu-ov-tl', de: '4.000 A · 8,0 L BENZIN / 5,0 L DIESEL', en: '4,000 A · 8.0L PETROL / 5.0L DIESEL' }],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-jumpstart.webp?v=1797315719',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-jumpstart.webp?v=1797315719',
        badgeDe: '12V-STARTHILFE · 4.000 A',
        badgeEn: '12V JUMP START · 4,000 A',
        altDe: 'SuntNeew M7 im Motorraum mit DO-Port Smart-Klemmen an 12V-Batterie',
        altEn: 'SuntNeew M7 connected to a 12V car battery under frosty European morning light',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'BIS 8,0 L BENZIN · BIS 5,0 L DIESEL', en: 'UP TO 8.0L PETROL · 5.0L DIESEL' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '4.000 A SPITZENSTROM (2.000 A START)', titleEn: '4,000 A PEAK (2,000 A START)', subDe: 'DO-Port Smart-Klemmen · −20 °C bis +60 °C Einsatzbereich', subEn: 'DO-port smart clamps · rated −20 °C to +60 °C' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-compressor.webp?v=1797315719',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-compressor.webp?v=1797315719',
        badgeDe: '19-ZYLINDER · 10,3 BAR',
        badgeEn: '19-CYLINDER · 10.3 BAR',
        altDe: 'SuntNeew M7 Kompressor beim Reifenfüllen mit 2,5 BAR Anzeige',
        altEn: 'SuntNeew M7 10.3 BAR air compressor inflating a car tire showing 2.5 BAR',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '18 L/MIN · 82 W · AUTO-STOPP', en: '18 L/MIN · 82 W · AUTO-STOP' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '0,2–10,3 BAR MIT 4 PRESETS', titleEn: '0.2–10.3 BAR WITH 4 PRESETS', subDe: 'Sanfter 50-s-Ventilschutz · BAR / PSI / KPA / kg/cm²', subEn: 'Gentle 50 s valve start · BAR / PSI / KPA / kg/cm²' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-compact-usb.webp?v=1797315719',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-compact-usb.webp?v=1797315719',
        badgeDe: 'HANDSCHUHFACH · 0,76 KG',
        badgeEn: 'GLOVEBOX · 0.76 KG',
        altDe: 'SuntNeew M7 kompakt in der Mittelkonsole beim Laden eines Smartphones',
        altEn: 'Compact SuntNeew M7 inside a European car center console charging a phone via USB',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '220 × 95 × 45 MM · USB-A BIS 18 W', en: '220 × 95 × 45 MM · USB-A UP TO 18 W' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '12.000 MAH / 44,4 WH POWERBANK', titleEn: '12,000 MAH / 44.4 WH POWER BANK', subDe: 'Flammhemmendes UL94-V0 Gehäuse · nur 0,76 kg', subEn: 'Flame-retardant UL94-V0 shell · only 0.76 kg' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-led-night.webp?v=1797315719',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-led-night.webp?v=1797315719',
        badgeDe: '84 LM LED · 3 MODI',
        badgeEn: '84 LM LED · 3 MODES',
        altDe: 'SuntNeew M7 LED-Notlicht auf Campingtisch in der Abenddämmerung',
        altEn: 'SuntNeew M7 84 lm emergency LED illuminating a twilight pine campsite',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '12 LEDS (6000K) · DAUER / BLINK / SOS', en: '12 LEDS (6000K) · STEADY / STROBE / SOS' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-inbox-flatlay.webp?v=1797315719',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-inbox-flatlay.webp?v=1797315719',
        badgeDe: 'LIEFERUMFANG · NYLONTASCHE',
        badgeEn: 'IN THE BOX · CARRY BAG',
        altDe: 'SuntNeew M7 Lieferumfang: Hauptgerät, DO-Klemmen, Luftschlauch, 4 Düsen, USB-C Kabel und Nylontasche',
        altEn: 'SuntNeew M7 flatlay with DO-port clamps, braided hose, 4 nozzles, USB-C cable and drawstring bag',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'INKL. NYLONTASCHE & 4 DÜSEN', en: 'NYLON BAG & 4 NOZZLES INCLUDED' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'KOMPLETTES 4-IN-1 PANNEN-SET', titleEn: 'COMPLETE 4-IN-1 ROADSIDE KIT', subDe: 'M7 · DO-Smart-Klemmen · Geflecht-Schlauch · 4 Düsen · USB-C · Tasche', subEn: 'M7 · DO Smart Clamps · Braided Hose · 4 Nozzles · USB-C · Bag' },
        ],
      },
    ],
    bento: {
      introEyebrowDe: 'M7 / 4-IN-1 PANNENHELFER', introEyebrowEn: 'M7 / 4-IN-1 ROADSIDE SYSTEM',
      introTitleDe: 'Funktionen im Überblick', introTitleEn: 'Core Capabilities',
      introLeadDe: '4.000 A Spitzenstrom, 19-Zylinder 10,3 BAR Kompressor (18 L/min), USB-A Powerbank bis 18 W und 84 lm LED im flammhemmenden UL94-V0 Gehäuse (0,76 kg).',
      introLeadEn: '4,000 A peak output, 19-cylinder 10.3 BAR compressor (18 L/min), USB-A charging up to 18 W and 84 lm LED inside a flame-retardant UL94-V0 shell (0.76 kg).',
      heroImg: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-editorial-hero-16x9.webp?v=1797315719',
      heroPillDe: '4.000 A · 10,3 BAR · 0,76 KG', heroPillEn: '4,000 A · 10.3 BAR · 0.76 KG',
      heroEyebrowDe: '01 / KOMPAKTES KRAFTPAKET', heroEyebrowEn: '01 / COMPACT 4-IN-1 POWERHOUSE',
      heroTitleDe: 'Startet 8,0 L Benzin & 5,0 L Diesel — pumpt bis 10,3 BAR.', heroTitleEn: 'Starts 8.0L petrol & 5.0L diesel — inflates up to 10.3 BAR.',
      heroBodyDe: 'Der M7 kombiniert 4.000 A 12V-Startleistung mit einem 19-Zylinder-Kolbenkompressor (82 W) und zweistufigem Anlaufstrom zum Schutz empfindlicher Reifenventile.',
      heroBodyEn: 'M7 pairs 4,000 A 12V cranking output with an 82 W 19-cylinder piston compressor featuring gentle dual-stage initial airflow to protect tire valves.',
      heroStats: [
        { val: '4.000 A', de: '2.000 A Startklasse', en: '2,000 A Start Class' },
        { val: '10,3 BAR', de: '18 L/min · 4 Presets', en: '18 L/min · 4 Presets' },
        { val: '0,76 kg', de: '220 × 95 × 45 mm', en: '220 × 95 × 45 mm' },
      ],
      cards: [
        { kickDe: '19-ZYLINDER · 4 PRESETS + FREI', kickEn: '19-CYLINDER · 4 PRESETS + CUSTOM', titleDe: 'Zweistufiger 150 PSI Kompressor mit Auto-Stopp', titleEn: 'Dual-stage 10.3 BAR compressor with auto-stop', bodyDe: 'Sanfter 50-s-Anlauf bis 1,0 BAR, danach volle 18 L/min; schaltet bei Zieldruck automatisch ab (E-5 Thermoschutz nach 10 Min.).', bodyEn: 'Gentle 50 s ramp up to 1.0 BAR before full 18 L/min airflow; stops automatically at target pressure (10 min E-5 thermal safeguard).', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-compressor.webp?v=1797315719', pillDe: 'BAR / PSI / KPA · ±1 PSI', pillEn: 'BAR / PSI / KPA · ±1 PSI' },
        { kickDe: 'UL94-V0 · 44,4 WH AKKU', kickEn: 'UL94-V0 · 44.4 WH BATTERY', titleDe: '0,76 kg leicht im Handschuhfach verstaut', titleEn: '0.76 kg glovebox-ready footprint', bodyDe: 'Flammhemmendes ABS + PC + TPU Gehäuse (220 × 95 × 45 mm) mit USB-C Eingang und USB-A Schnelllade-Ausgang bis 18 W.', bodyEn: 'Flame-retardant ABS + PC + TPU shell (220 × 95 × 45 mm) with USB-C input and USB-A output up to 18 W.', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-compact-usb.webp?v=1797315719', pillDe: 'USB-A BIS 18 W · 0,76 KG', pillEn: 'USB-A UP TO 18 W · 0.76 KG' },
        { kickDe: '12 LEDS · 84 LUMEN (6000K)', kickEn: '12 LEDS · 84 LUMENS (6000K)', titleDe: '3-Modi Notlicht & Weitwinkel-LCD', titleEn: '3-mode emergency LED & wide LCD', bodyDe: 'Dauerlicht, Blinken und SOS für nächtliche Pannen bei −20 °C bis +60 °C; Einheiten per 3-s-Druck auf M wechseln.', bodyEn: 'Steady, Strobe and SOS lighting from −20 °C to +60 °C; long-press M for 3 seconds to switch BAR, PSI, KPA or kg/cm².', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-led-night.webp?v=1797315719', pillDe: '−20 °C ~ +60 °C BETRIEB', pillEn: '−20 °C TO +60 °C RATED' },
      ],
      darkTitleDe: '9-fach Smart-Klemmen & UL94-V0 Schutzarchitektur.', darkTitleEn: '9-Layer Smart Clamp & UL94-V0 Safeguards.',
      darkBodyDe: 'DO-Port Smart-Klemmen schützen gegen Verpolung, Kurzschluss, Über-/Unterspannung, Relais-Kleben, Überlast und Übertemperatur; klare Fehlercodes E-1 / E-2 / E-5 am Display.',
      darkBodyEn: 'DO-port smart clamps guard against reverse polarity, short circuit, over/under-voltage, relay sticking, overload and over-temperature with clear E-1 / E-2 / E-5 display codes.',
      darkSpecs: [
        { val: '−20 °C ~ +60 °C', de: 'Entladung · UL94-V0', en: 'Discharge · UL94-V0' },
        { val: 'VAT SPEED SL', de: 'EU-REP · CE · UL 2743', en: 'EU-REP · CE · UL 2743' },
        { val: '0,76 kg', de: '220 × 95 × 45 mm', en: '220 × 95 × 45 mm' },
        { val: 'Meerbusch (DE)', de: '2 + 2–5 Werktage · 0 € Zoll', en: '2 + 2–5 Bus. Days · 0 Customs' },
      ],
      boxTitleDe: 'Komplettes M7-Set mit Nylontasche & 4 Düsen', boxTitleEn: 'Complete M7 Kit with Storage Bag & 4 Nozzles',
      boxBodyDe: 'M7-Gerät, Smart-Klemmen (DO-Port), Geflecht-Luftschlauch, 4 Ventiladapter, USB-C Kabel, Aufbewahrungstasche & Handbuch.',
      boxBodyEn: 'M7 unit, DO-port smart clamps, braided air hose, 4 air nozzles, USB-C cable, nylon carry bag & manual.',
      boxImg: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-m7-eu-inbox-flatlay.webp?v=1797315719',
    },
    prep: {
      introDe: 'Laden Sie den M7 vor der ersten Fahrt per USB-C (5V/2A) vollständig auf und prüfen Sie Luftschlauch und Smart-Klemmen.',
      introEn: 'Charge M7 fully via 5V/2A USB-C before your trip and verify the braided hose and smart clamps.',
      steps: [
        { tDe: 'Per USB-C aufladen', tEn: 'Charge via USB-C', dDe: 'Mit 5V/2A Netzteil in ca. 5 Stunden vollständig laden.', dEn: 'Recharge fully in approx. 5 hours with a 5V/2A adapter.' },
        { tDe: '12V-System prüfen', tEn: 'Verify 12V battery', dDe: 'Für 12V-Fahrzeuge bis 8,0 L Benzin & 5,0 L Diesel (nicht 24V).', dEn: 'For 12V vehicles up to 8.0L petrol & 5.0L diesel (never 24V).' },
        { tDe: 'Klemmen sicher setzen', tEn: 'Connect smart clamps', dDe: 'DO-Stecker einstecken, Rot an (+) und Schwarz an (−) anlegen.', dEn: 'Insert DO plug firmly, attach red to (+) and black to (−).' },
        { tDe: 'Druckmodus wählen', tEn: 'Pick preset & BAR', dDe: '3 s auf M drücken für BAR/PSI; Auto-Stopp bei Zieldruck.', dEn: 'Hold M for 3 s to select BAR/PSI; stops at target pressure.' },
      ],
    },
    specs: [
      { kDe: 'Modell / SKU', kEn: 'Model / SKU', vDe: 'SuntNeew M7 (CY-M7-12000 / SN-EU-JS-M7)', vEn: 'SuntNeew M7 (CY-M7-12000 / SN-EU-JS-M7)' },
      { kDe: 'Spitzenstrom / Startstrom', kEn: 'Peak / Starting Current', vDe: '4.000 A / 2.000 A Startklasse (12 V)', vEn: '4,000 A / 2,000 A starting class (12V)' },
      { kDe: 'Freigegebene 12V-Motoren', kEn: 'Engine Limits (12V)', vDe: 'Bis 8,0 L Benzin · bis 5,0 L Diesel (nicht für 24V)', vEn: 'Up to 8.0L petrol · up to 5.0L diesel (12V only)' },
      { kDe: 'Kompressor & Luftstrom', kEn: 'Compressor & Airflow', vDe: '0,2–10,3 BAR (3–150 PSI) · 19-Zylinder (18 L/min · 82 W) · 4 Presets + Frei', vEn: '0.2–10.3 BAR (3–150 PSI) · 19-cylinder (18 L/min · 82 W) · 4 presets + custom' },
      { kDe: 'Genauigkeit & Thermoschutz', kEn: 'Gauge & Duty Protection', vDe: '±1 PSI (3–50 PSI) · Sanftanlauf 50 s · E-5 Pause nach 10 Min. (120 s Abkühlung)', vEn: '±1 PSI (3–50 PSI) · 50 s soft-start · E-5 auto-lockout after 10 min (120 s cooldown)' },
      { kDe: 'Akku & USB-Ports', kEn: 'Battery & USB', vDe: '12.000 mAh / 44,4 Wh (14,8 V) · USB-C In 5V/2A (~5 h) · USB-A Out bis 18 W', vEn: '12,000 mAh / 44.4 Wh (14.8V) · USB-C In 5V/2A (~5 h) · USB-A Out up to 18 W' },
      { kDe: 'Smart-Klemmen', kEn: 'Smart Clamps', vDe: 'DO-Port · Verpolung, Kurzschluss, Über-/Unterspannung, Überlast & Übertemperatur', vEn: 'DO-port · reverse polarity, short circuit, over/under-voltage, overload & temp cutoff' },
      { kDe: 'LED-Notbeleuchtung', kEn: 'LED Emergency Light', vDe: '12 LEDs · 84 lm (6000K) · Dauerlicht / Blinken / SOS', vEn: '12 LEDs · 84 lm (6000K) · Steady / Strobe / SOS' },
      { kDe: 'Gehäuse, Maße & Gewicht', kEn: 'Housing, Size & Weight', vDe: 'UL94-V0 ABS + PC + TPU · 220 × 95 × 45 mm · 0,76 kg', vEn: 'UL94-V0 ABS + PC + TPU · 220 × 95 × 45 mm · 0.76 kg' },
      { kDe: 'Temperatur & EU-REP', kEn: 'Temp & EU Compliance', vDe: 'Entladung −20 °C ~ +60 °C · Ladung 0 °C ~ +35 °C · VAT SPEED SL (Madrid, ES)', vEn: 'Discharge −20 °C to +60 °C · Charge 0 °C to +35 °C · VAT SPEED SL (Madrid, ES)' },
    ],
    boxItemsDe: [
      'SuntNeew M7 12V Starthilfe & 10,3 BAR Kompressor (0,76 kg)',
      'Smart-Starthilfeklemmen mit DO-Anschlusskabel',
      'Geflecht-Luftschlauch mit Schnellkupplung',
      '4 Ventiladapter (Ballnadel, Kegel- & Presta-Adapterset)',
      'USB-A auf USB-C Ladekabel',
      'Nylon-Aufbewahrungstasche mit Kordelzug',
      'Bedienungsanleitung (DE / EN / FR)',
    ],
    boxItemsEn: [
      'SuntNeew M7 12V Jump Starter & 10.3 BAR Compressor (0.76 kg)',
      'Smart Battery Clamps & DO-Port Jumper Cable',
      'Quick-Connect Braided Air Hose',
      '4 Air Nozzles (Ball needle, tapered & Presta/adapter set)',
      'USB-A to USB-C Charging Cable',
      'Nylon Drawstring Storage Bag',
      'Multilingual User Manual (DE / EN / FR)',
    ],
    faqs: [
      { qDe: 'Welche Fahrzeuge kann der M7 starten?', qEn: 'Which vehicles can the M7 jump-start?', aDe: 'Der M7 liefert 4.000 A Spitzenstrom für 12V-Fahrzeuge bis 8,0 L Benzin oder 5,0 L Diesel (PKW, SUV, Transporter, Motorrad). Für 24V-LKW ist er nicht geeignet; für schwerere 9,0 L / 6,0 L Motoren empfehlen wir den B21AP.', aEn: 'M7 delivers 4,000 A peak current for 12V vehicles up to 8.0L petrol or 5.0L diesel (cars, SUVs, vans, motorcycles). Not for 24V trucks; step up to B21AP for 9.0L petrol / 6.0L diesel rigs.' },
      { qDe: 'Was bedeuten die Display-Codes E-1, E-2 und E-5?', qEn: 'What do display codes E-1, E-2, and E-5 mean?', aDe: 'E-1 warnt vor Niedrigtemperatur beim Laden/Betrieb, E-2 vor hoher Akkutemperatur beim Pumpen und E-5 aktiviert sich nach 10 Minuten Dauerbetrieb des Kompressors für eine 120-Sekunden-Abkühlpause.', aEn: 'E-1 indicates low-temperature protection, E-2 indicates high battery temperature during inflation, and E-5 triggers automatically after 10 minutes of continuous pumping for a 120-second cool-down.' },
      { qDe: 'Worin unterscheidet sich der M7 vom B21AP?', qEn: 'How does the M7 compare to the B21AP?', aDe: 'Der M7 ist mit 0,76 kg besonders kompakt für das Handschuhfach (4.000 A, 12.000 mAh, 10,3 BAR). Der B21AP bietet 5.000 A, 20.000 mAh, 11,0 BAR (25-mm-Zylinder), PD 45W sowie einen EVA-Hartschalenkoffer.', aEn: 'M7 is lighter at 0.76 kg for glovebox storage (4,000 A, 12,000 mAh, 10.3 BAR). B21AP steps up to 5,000 A, 20,000 mAh, 11.0 BAR (25 mm cylinder), PD 45W and an EVA hard case.' },
      { qDe: 'Wie wechsele ich die Druckeinheit auf BAR?', qEn: 'How do I switch the pressure unit to BAR?', aDe: 'Halten Sie die Taste M ca. 3 Sekunden gedrückt, um zwischen PSI, BAR, KPA und kg/cm² umzuschalten.', aEn: 'Long-press the M button for 3 seconds to cycle between PSI, BAR, KPA, and kg/cm².' },
    ],
  },
  u32: {
    modelCode: 'U32',
    sku: 'SN-EU-JS-U32',
    handle: 'suntneew-u32-portable-car-jump-starter-10-000mah',
    modelTag: 'U32',
    eyebrow: 'SUNTNEEW EU / U32',
    titleDe: 'U32 2.000A 12V-Starthilfe mit 2,4"-Display (10.000 mAh)',
    titleEn: 'U32 2,000A 12V Jump Starter with 2.4" Display (10,000 mAh)',
    specLineDe: '2,4"-LCD-Klartextdisplay · PD 18W USB-C Eingang · 5W-LED · 0,48 kg',
    specLineEn: '2.4" LCD readout · PD 18W USB-C input · 5W LED · 0.48 kg',
    kpis: [
      { val: '2.000 A', de: '1.000 A Startstrom', en: '1,000 A Cranking' },
      { valDe: '6,5L / 3,5L', valEn: '6.5L / 3.5L', de: 'Benzin / Diesel', en: 'Petrol / Diesel' },
      { val: '2,4" LCD', de: '30+ Starts / Ladung', en: '30+ Starts / Charge' },
      { val: '0,48 kg', de: '10.000 mAh · PD 18W', en: '10,000 mAh · PD 18W' },
    ],
    subtitleDe: '2.000 A Spitzenstrom für Motoren bis 6,5 L Benzin & 3,5 L Diesel · Großes 2,4-Zoll-LCD-Display · 10.000 mAh (37 Wh) mit PD 18W USB-C Schnellladung & 2× USB-A Ausgang · 5W Notlicht · nur 0,48 kg.',
    subtitleEn: '2,000 A peak current for engines up to 6.5L petrol & 3.5L diesel · Large 2.4-inch LCD screen · 10,000 mAh (37 Wh) with PD 18W USB-C input & dual USB-A output · 5W LED · only 0.48 kg.',
    priceEur: 77.99,
    compareAtEur: 109.99,
    variantLabelDe: 'EU-Edition · 10.000 mAh (2,4"-Display + Tasche)',
    variantLabelEn: 'EU Edition · 10,000 mAh (2.4" Display + Pouch)',
    variants: null,
    ratingText: '5,0 / 5 (EU)',
    ctaDe: 'In den Warenkorb',
    ctaEn: 'Add to cart',
    limits: { gasL: 6.5, dieselL: 3.5 },
    hasCompressor: false,
    manualUrl: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-u32-user-manual-en-fr-de.pdf?v=1796096317',
    extraDocs: [
      { labelDe: 'Handbuch EN (PDF) ↗', labelEn: 'Manual EN (PDF) ↗', url: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-u32-user-manual-en.pdf?v=1796096328' },
      { labelDe: 'FCC SDoC (PDF) ↗', labelEn: 'FCC SDoC (PDF) ↗', url: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-u32-fcc-sdoc-public.pdf?v=1796096308' },
    ],
    studio3d: {
      glbUrl: 'assets/3d/u32-exterior.glb',
      posterUrl: 'assets/3d/u32-3d-poster.webp',
      dracoPath: 'assets/3d/vendor/draco/',
      dims: { h: '150 mm', w: '75 mm', d: '25 mm', weightDe: '0,48 kg', weightEn: '0.48 kg' },
    },
    heroVideo: null,
    videos: [
      {
        tagDe: 'Offizielle Demo',
        tagEn: 'Official Demo',
        duration: 'HD 1080p',
        titleDe: 'U32 im Überblick: 10.000 mAh, 2,4"-LCD & Klemmen-Setup',
        titleEn: 'U32 Overview: 10,000 mAh power, 2.4" LCD & clamp setup',
        bodyDe: 'Komplett-Überblick über Ladeanschlüsse, 2,4-Zoll-Display, 5W-LED und schrittweise 12V-Starthilfe.',
        bodyEn: 'Full walkthrough of charging ports, 2.4-inch screen readout, 5W emergency light, and 12V start sequence.',
        url: 'https://cdn.shopify.com/videos/c/vp/3314835de5a647f19f0bfaacd00e44e4/3314835de5a647f19f0bfaacd00e44e4.HD-1080p-3.3Mbps-95039375.mp4',
        poster: 'suntneew-u32-2026-pdp-demo-poster.webp',
        portrait: false,
      },
      {
        tagDe: 'Praxistest Parkplatz',
        tagEn: 'Parking Rescue',
        duration: '0:50',
        titleDe: 'Echter Kaltstart auf dem Parkplatz: Cockpit-Perspektive mit dem U32',
        titleEn: 'Parking-lot dead battery test: inside-car perspective with U32',
        bodyDe: 'Direkte Fahrer-Perspektive beim Starten einer entladenen 12V-Limousinenbatterie ohne fremde Starthilfe.',
        bodyEn: 'Watch a driver recover a drained 12V sedan battery on the spot without waiting for roadside assistance.',
        url: 'https://cdn.shopify.com/videos/c/vp/b791cf60756e460f8e7d24603c01ab98/b791cf60756e460f8e7d24603c01ab98.HD-1080p-2.5Mbps-102646528.mp4',
        poster: 'sn-pdp-u32-vid01-poster.webp',
        portrait: true,
      },
    ],
    chipsDe: ['2.000 A · 1.000 A Start', '6,5 L Benzin · 3,5 L Diesel', '2,4"-LCD-Display', 'PD 18W USB-C In · 2× USB-A', '5W LED (3 Modi)', '0,48 kg · 150 × 75 × 25 mm'],
    chipsEn: ['2,000 A · 1,000 A Crank', '6.5L Petrol · 3.5L Diesel', '2.4" LCD Display', 'PD 18W USB-C In · Dual USB-A', '5W LED (3 Modes)', '0.48 kg · 150 × 75 × 25 mm'],
    gallery: [
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-us-js-u32-2000-20261118.jpg?v=1796109260',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-us-js-u32-2000-20261118.jpg?v=1796109260',
        badgeDe: 'U32 · 2.000 A + 2,4" LCD',
        badgeEn: 'U32 · 2,000 A + 2.4" LCD',
        altDe: 'SuntNeew U32 10.000 mAh Starthilfe mit 10AWG Smart-Klemmen und Zubehör',
        altEn: 'SuntNeew U32 10000mAh portable car jump starter and accessories',
        overlays: [{ type: 'badge', cls: 'eu-ov-tl', de: '2.000 A · 6,5 L BENZIN / 3,5 L DIESEL', en: '2,000 A · 6.5L PETROL / 3.5L DIESEL' }],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-jumpstart.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-jumpstart.webp?v=1797315732',
        badgeDe: '30+ STARTS / LADUNG',
        badgeEn: '30+ STARTS / CHARGE',
        altDe: 'SuntNeew U32 im Motorraum mit EC5 Smart-Klemmen an 12V-Batterie',
        altEn: 'SuntNeew U32 connected to a 12V battery under winter morning light',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '1.000 A STARTSTROM · 30+ STARTS', en: '1,000 A CRANKING · 30+ STARTS' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '6,5 L BENZIN & 3,5 L DIESEL', titleEn: '6.5L PETROL & 3.5L DIESEL', subDe: 'Über 30 Starts pro Ladung · 10.000 mAh / 37 Wh', subEn: '30+ starts per charge · 10,000 mAh / 37 Wh' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-display-clamp.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-display-clamp.webp?v=1797315732',
        badgeDe: '2,4" LCD · 6 SCHUTZFUNKTIONEN',
        badgeEn: '2.4" LCD · 6 SAFEGUARDS',
        altDe: 'SuntNeew U32 2,4-Zoll-Display mit 10AWG EC5 Smart-Klemmenmodul',
        altEn: 'SuntNeew U32 glowing 2.4-inch display and 10AWG EC5 smart clamp module',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '10AWG EC5 · VERPOLUNGSSCHUTZ', en: '10AWG EC5 · VISIBLE 6-WAY PROTECTION' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'KLARE STATUS- & LADESTANDSANZEIGE', titleEn: 'CLEAR CHARGE & CLAMP STATUS', subDe: 'Sichtbare grüne Freigabe-LED direkt am EC5-Modul', subEn: 'Visible green ready indicator on the EC5 clamp block' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-allseason-usb.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-allseason-usb.webp?v=1797315732',
        badgeDe: 'PD 18W IN · 2× USB-A',
        badgeEn: 'PD 18W IN · DUAL USB-A',
        altDe: 'SuntNeew U32 lädt zwei Mobilgeräte über duale USB-Ports im Freien',
        altEn: 'SuntNeew U32 charging two mobile devices via USB outputs in alpine daylight',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '−20 °C ~ +60 °C · DUAL USB-A', en: '−20 °C TO +60 °C · DUAL USB-A' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'PD 18W EINGANG · 5V/2,4A AUSGANG', titleEn: 'PD 18W IN · 5V/2.4A OUT', subDe: 'Volle Ladung in 3–5 Std. · nur 0,48 kg (150 × 75 × 25 mm)', subEn: 'Recharges in 3–5 h · only 0.48 kg (150 × 75 × 25 mm)' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-led-night.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-led-night.webp?v=1797315732',
        badgeDe: '5W LED · 3 MODI',
        badgeEn: '5W LED · 3 MODES',
        altDe: 'SuntNeew U32 5W Notlicht auf Campingtisch in der Dämmerung',
        altEn: 'SuntNeew U32 projecting a 5W cool-white LED beam at twilight',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '5W LED · DAUERLICHT / BLINKEN / SOS', en: '5W LED · STEADY / FLASH / SOS' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-inbox-flatlay.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-inbox-flatlay.webp?v=1797315732',
        badgeDe: 'LIEFERUMFANG · TRAGETASCHE',
        badgeEn: 'IN THE BOX · CARRY POUCH',
        altDe: 'SuntNeew U32 Lieferumfang mit EC5-Klemmen, USB-C Kabel und Tragetasche',
        altEn: 'SuntNeew U32 flatlay with EC5 clamps, USB-C cable and soft carrying pouch',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'INKL. TASCHE & EC5-KLEMMEN', en: 'CARRY POUCH & EC5 CLAMPS' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'ALLTAGS-SET IM 0,48-KG-FORMAT', titleEn: 'SLIM 0.48 KG EVERYDAY KIT', subDe: 'U32 · 10AWG EC5-Klemmen · USB-C Kabel · Tragetasche', subEn: 'U32 · 10AWG EC5 Clamps · USB-C Cable · Soft Pouch' },
        ],
      },
    ],
    bento: {
      introEyebrowDe: 'U32 / ALLTAGSTAUGLICH & KLAR', introEyebrowEn: 'U32 / EVERYDAY LCD BOOSTER',
      introTitleDe: 'Funktionen im Überblick', introTitleEn: 'Core Capabilities',
      introLeadDe: 'Großes 2,4"-Display, 2.000 A Spitzenstrom für Motoren bis 6,5 L Benzin & 3,5 L Diesel, PD 18W USB-C Ladung und 5W LED im schlanken 0,48-kg-Format.',
      introLeadEn: 'Large 2.4" LCD readout, 2,000 A peak current up to 6.5L petrol & 3.5L diesel, PD 18W USB-C recharge and 5W LED in a slim 0.48 kg body.',
      heroImg: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-editorial-hero-16x9.webp?v=1797315732',
      heroPillDe: '2.000 A · 2,4"-LCD · NUR 0,48 KG', heroPillEn: '2,000 A · 2.4" LCD · ONLY 0.48 KG',
      heroEyebrowDe: '01 / ABLEGEN, ABLESEN, STARTEN', heroEyebrowEn: '01 / CLEAR READOUT IN ANY SITUATION',
      heroTitleDe: 'Großes 2,4-Zoll-Display für sichere Starts ohne Rätselraten.', heroTitleEn: 'A larger 2.4-inch display for moments your car won’t start.',
      heroBodyDe: '10.000 mAh (37 Wh) liefern 1.000 A Startstrom (2.000 A Spitze) für über 30 Starts pro Ladung — schnell nachgeladen per PD 18W USB-C.',
      heroBodyEn: '10,000 mAh (37 Wh) delivers 1,000 A cranking (2,000 A peak) for 30+ starts per charge and recharges quickly via PD 18W USB-C.',
      heroStats: [
        { val: '2.000 A', de: '1.000 A Startstrom', en: '1,000 A Cranking' },
        { val: '30+ Starts', de: '10.000 mAh / 37 Wh', en: '10,000 mAh / 37 Wh' },
        { val: '0,48 kg', de: '150 × 75 × 25 mm', en: '150 × 75 × 25 mm' },
      ],
      cards: [
        { kickDe: '6,5 L BENZIN · 3,5 L DIESEL', kickEn: '6.5L PETROL · 3.5L DIESEL', titleDe: 'Ausgelegt für Pkw, Kombi & SUV', titleEn: 'Built for everyday 12V cars & SUVs', bodyDe: 'Startet 12V-Benziner bis 6,5 L und Diesel bis 3,5 L — inkl. 10AWG EC5 Smart-Klemmen.', bodyEn: 'Starts 12V petrol engines up to 6.5L and diesel up to 3.5L using 10AWG EC5 smart clamps.', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-jumpstart.webp?v=1797315732', pillDe: '12V PKW & SUV · 30+ STARTS', pillEn: '12V CARS & SUVS · 30+ STARTS' },
        { kickDe: '−20 °C BIS +60 °C · 2× USB-A', kickEn: '−20 °C TO +60 °C · DUAL USB-A', titleDe: 'Zuverlässig bei Frost & unterwegs laden', titleEn: 'Ready in cold weather & dual USB power', bodyDe: 'Temperaturfestes ABS+PC-Gehäuse mit PD 18W USB-C Eingang und zwei USB-A Ausgängen (5V/2,4A gesamt).', bodyEn: 'Temperature-rated ABS+PC shell with PD 18W USB-C recharge and two USB-A outputs (5V/2.4A combined).', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-allseason-usb.webp?v=1797315732', pillDe: '−20 °C ~ +60 °C · PD 18W', pillEn: '−20 °C TO +60 °C · PD 18W' },
        { kickDe: '5W LED · 3 MODI', kickEn: '5W LED · 3 MODES', titleDe: '5W Notbeleuchtung am Straßenrand', titleEn: '5W emergency LED for night stops', bodyDe: 'Helle 5W-LED (Dauerlicht, Blinken, SOS) für Motorraum, Panne oder Camping bei 150 × 75 × 25 mm.', bodyEn: 'Bright 5W LED (Steady, Flashing, SOS) for engine bays, roadside stops or camp tables at 150 × 75 × 25 mm.', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-led-night.webp?v=1797315732', pillDe: '5W LED · NUR 0,48 KG', pillEn: '5W LED · ONLY 0.48 KG' },
      ],
      darkTitleDe: '6 sichtbare Klemmen-Schutzmechanismen im EC5-Modul.', darkTitleEn: 'Six Visible Safeguards Built into the 10AWG EC5 Clamp.',
      darkBodyDe: 'Klare optische Klemmenanzeige vor dem Starten: schützt vor Verpolung, Kurzschluss, Überstrom, Rückladung und Überlast bei einfacher Plug-and-Start-Handhabung.',
      darkBodyEn: 'Clear status indicators on the EC5 clamp block protect against reverse polarity, short circuit, overcurrent, backcharge and overload before you turn the key.',
      darkSpecs: [
        { val: '−20 °C ~ +60 °C', de: 'Betrieb · 30+ Starts', en: 'Operating · 30+ Starts' },
        { val: 'VAT SPEED SL', de: 'EU-REP · CE · FCC', en: 'EU-REP · CE · FCC' },
        { val: '0,48 kg', de: '150 × 75 × 25 mm', en: '150 × 75 × 25 mm' },
        { val: 'Meerbusch (DE)', de: '2 + 2–5 Werktage · 0 € Zoll', en: '2 + 2–5 Bus. Days · 0 Customs' },
      ],
      boxTitleDe: 'Kompaktes Komplettset mit Tragetasche', boxTitleEn: 'Complete Kit with Carrying Pouch',
      boxBodyDe: 'U32 Hauptgerät, EC5 Smart-Klemmen, USB-C Ladekabel, Werkzeug-/Tragetasche, Handbuch & Farbkarton.',
      boxBodyEn: 'U32 main unit, smart EC5 clamp, USB-C charging cable, carrying pouch, manual & color box.',
      boxImg: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-u32-eu-inbox-flatlay.webp?v=1797315732',
    },
    prep: {
      introDe: 'Laden Sie den U32 per PD 18W USB-C vollständig auf und prüfen Sie die Klemmenanzeige auf dem 2,4"-Display.',
      introEn: 'Charge U32 via PD 18W USB-C once and familiarize yourself with the 2.4" LCD and EC5 clamp indicators.',
      steps: [
        { tDe: 'In 3–5 Std. per PD 18W laden', tEn: 'Recharge via PD 18W (3–5 h)', dDe: 'Per USB-C (5V/2A oder 9V/2A) vollladen und alle 3 Monate prüfen.', dEn: 'Charge via USB-C (5V/2A or 9V/2A) and top up every 3 months.' },
        { tDe: '12V-Fahrzeug prüfen', tEn: 'Verify 12V vehicle', dDe: 'Bis 6,5 L Benzin & 3,5 L Diesel (ausschließlich 12V-Systeme).', dEn: 'Up to 6.5L petrol & 3.5L diesel (12V systems only).' },
        { tDe: 'EC5-Klemmen ansetzen', tEn: 'Attach EC5 clamps', dDe: 'Stecker fest einstecken, Rot an (+), Schwarz an (−) verbinden.', dEn: 'Seat EC5 plug firmly; clip red to (+) and black to (−).' },
        { tDe: 'Anzeige prüfen & starten', tEn: 'Check indicator & crank', dDe: 'Grüne Klemmen-LED abwarten, starten und innerhalb von 30 s trennen.', dEn: 'Wait for solid green clamp indicator, start engine, then disconnect.' },
      ],
    },
    specs: [
      { kDe: 'Modell / SKU', kEn: 'Model / SKU', vDe: 'SuntNeew U32 (SN-EU-JS-U32)', vEn: 'SuntNeew U32 (SN-EU-JS-U32)' },
      { kDe: 'Spitzenstrom / Startstrom', kEn: 'Peak / Starting Current', vDe: '2.000 A / 1.000 A (12 V)', vEn: '2,000 A / 1,000 A (12V)' },
      { kDe: 'Freigegebene 12V-Motoren', kEn: 'Engine Limits (12V)', vDe: 'Bis 6,5 L Benzin · bis 3,5 L Diesel · 30+ Starts (1,6 L bei 23 °C)', vEn: 'Up to 6.5L petrol · up to 3.5L diesel · 30+ starts (1.6L at 23 °C)' },
      { kDe: 'Akku & Energie', kEn: 'Battery Rating', vDe: '10.000 mAh · 37 Wh', vEn: '10,000 mAh · 37 Wh' },
      { kDe: 'USB-C Eingang & USB-A', kEn: 'USB-C Input & USB-A', vDe: 'Type-C In 5V/2A, 9V/2A (PD 18W, 3–5 h) · 2× USB-A Out (5V/2,4A gesamt)', vEn: 'Type-C In 5V/2A, 9V/2A (PD 18W, 3–5 h) · Dual USB-A Out (5V/2.4A total)' },
      { kDe: 'Display & Notlicht', kEn: 'Display & Light', vDe: '2,4"-LCD-Display · 5W LED (Dauerlicht / Blinken / SOS)', vEn: '2.4" LCD screen · 5W LED (Steady / Flashing / SOS)' },
      { kDe: 'Smart-Klemmen (EC5)', kEn: 'Smart Clamps (EC5)', vDe: 'EC5 · 10AWG-Kabel · 6 sichtbare Schutzfunktionen', vEn: 'EC5 · 10AWG cable · six visible safeguards' },
      { kDe: 'Gehäuse, Maße & Gewicht', kEn: 'Housing, Size & Weight', vDe: 'ABS + PC (nicht wasserdicht) · 150 × 75 × 25 mm · 0,48 kg', vEn: 'ABS + PC (not waterproof) · 150 × 75 × 25 mm · 0.48 kg' },
      { kDe: 'Temperatur & EU-REP', kEn: 'Temp & EU Compliance', vDe: '−20 °C ~ +60 °C · VAT SPEED SL (Madrid, ES) · CE / FCC', vEn: '−20 °C to +60 °C · VAT SPEED SL (Madrid, ES) · CE / FCC' },
    ],
    boxItemsDe: [
      'SuntNeew U32 12V-Starthilfe mit 2,4"-Display (0,48 kg)',
      '10AWG EC5 Smart-Starthilfeklemmen',
      'USB-C Ladekabel',
      'Praktische Tragetasche / Pouch',
      'Bedienungsanleitung (DE / EN / FR)',
      'Stabiler Farbkarton',
    ],
    boxItemsEn: [
      'SuntNeew U32 12V Jump Starter with 2.4" Display (0.48 kg)',
      '10AWG EC5 Smart Jumper Clamps',
      'USB-C Charging Cable',
      'Tool Bag / Carrying Pouch',
      'Multilingual User Manual (DE / EN / FR)',
      'Retail Color Box',
    ],
    faqs: [
      { qDe: 'Welche Fahrzeuge unterstützt der U32?', qEn: 'Which vehicles is U32 designed to support?', aDe: 'Der U32 startet 12V-Fahrzeuge bis 6,5 L Benzin oder 3,5 L Diesel (Pkw, SUV, Kombi, Motorrad) und schafft über 30 Starts pro Ladung (getestet am 1,6-L-Testfahrzeug bei 23 °C).', aEn: 'U32 supports 12V vehicles up to 6.5L petrol or 3.5L diesel and delivers 30+ starts per charge (tested on a 1.6L vehicle at 23 °C).' },
      { qDe: 'Was können der USB-C Eingang und die USB-A Ausgänge?', qEn: 'What can the Type-C and USB-A ports do?', aDe: 'Der USB-C Eingang unterstützt PD 18W (5V/2A, 9V/2A) für eine vollständige Aufladung in 3–5 Stunden. Zwei USB-A Ports liefern zusammen bis zu 5V/2,4A für Smartphones und Zubehör.', aEn: 'The USB-C input accepts PD 18W (5V/2A, 9V/2A) for a full 3–5 hour recharge, while two USB-A outputs supply up to 5V/2.4A combined.' },
      { qDe: 'Ist der U32 wasserdicht?', qEn: 'Can I use U32 in rain or rinse it clean?', aDe: 'Nein, das ABS+PC-Gehäuse ist nicht wasserdicht. Nutzen Sie ihn bei trockenem Motorraum und lagern Sie ihn geschützt vor Feuchtigkeit.', aEn: 'No — U32 is not waterproof. Keep ports dry during wet weather and never submerge or rinse the unit.' },
      { qDe: 'Wie schütze ich den Akku bei längerer Lagerung?', qEn: 'How should I store U32 between uses?', aDe: 'Lagern Sie den U32 im Bereich −20 °C bis +60 °C (optimal trocken bei Raumtemperatur) und laden Sie ihn etwa alle 3 Monate nach.', aEn: 'Keep U32 dry within −20 °C to +60 °C and top up via USB-C roughly every 3 months.' },
    ],
  },
  oj02: {
    modelCode: 'OJ02',
    sku: 'SN-EU-JS-OJ02',
    handle: 'suntneew-oj02-obd2-jump-starter',
    modelTag: 'OJ02',
    eyebrow: 'SUNTNEEW EU / OJ02',
    titleDe: 'OJ02 1.500A 12V-Starthilfe mit OBD2-Diagnosegerät',
    titleEn: 'OJ02 1,500A 12V Jump Starter with Integrated OBD2 Scanner',
    specLineDe: '9 OBD2-Diagnosefunktionen · 9 Protokolle · 12 Sprachen · 36W USB-A · 0,45 kg',
    specLineEn: '9 OBD2 diagnostic functions · 9 protocols · 12 languages · 36W USB-A · 0.45 kg',
    kpis: [
      { val: '1.500 A', de: '700 A Startstrom', en: '700 A Cranking' },
      { valDe: '6,0L / 3,0L', valEn: '6.0L / 3.0L', de: 'Benzin / Diesel', en: 'Petrol / Diesel' },
      { val: '9 OBD2', de: 'Fehlercodes & Live', en: 'Codes & Live Data' },
      { val: '0,45 kg', de: '8.000 mAh · 36W Out', en: '8,000 mAh · 36W Out' },
    ],
    subtitleDe: '1.500 A Spitzenstrom für Motoren bis 6,0 L Benzin & 3,0 L Diesel · Integrierter OBD2-Scanner (9 Diagnosefunktionen, 9 Protokolle, 12 Menüsprachen inkl. Deutsch) · 36W USB-A Schnellladen · 1%-Display · 0,45 kg.',
    subtitleEn: '1,500 A peak current for engines up to 6.0L petrol & 3.0L diesel · Built-in OBD2 scanner (9 diagnostic functions, 9 vehicle protocols, 12 languages) · 36W USB-A fast output · 1% battery display · 0.45 kg.',
    priceEur: 100.99,
    compareAtEur: 139.99,
    variantLabelDe: 'EU-Edition · 8.000 mAh + OBD2-Diagnosekabel',
    variantLabelEn: 'EU Edition · 8,000 mAh + OBD2 Diagnostic Cable',
    variants: null,
    ratingText: '5,0 / 5 (EU)',
    ctaDe: 'In den Warenkorb',
    ctaEn: 'Add to cart',
    limits: { gasL: 6.0, dieselL: 3.0 },
    hasCompressor: false,
    manualUrl: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-oj02-user-manual-en-fr-de.pdf?v=1796096104',
    extraDocs: [
      { labelDe: 'CE-EMC Zertifikat ↗', labelEn: 'CE-EMC Certificate ↗', url: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-oj02-ce-emc-certificate.pdf?v=1796096038' },
      { labelDe: 'RoHS Zertifikat ↗', labelEn: 'RoHS Certificate ↗', url: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-oj02-rohs-certificate.pdf?v=1796096057' },
      { labelDe: 'UN38.3 / UL 2743 ↗', labelEn: 'UN38.3 / UL 2743 ↗', url: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-oj02-un38-3-summary.pdf?v=1796096092' },
    ],
    studio3d: {
      glbUrl: 'assets/3d/oj02-exterior.glb',
      posterUrl: 'assets/3d/oj02-3d-poster.webp',
      dracoPath: 'assets/3d/vendor/draco/',
      dims: { h: '160 mm', w: '90 mm', d: '40 mm', weightDe: '0,45 kg', weightEn: '0.45 kg' },
    },
    heroVideo: null,
    videos: [],
    chipsDe: ['1.500 A · 700 A Start', '9 OBD2-Funktionen', '9 Protokolle · 12 Sprachen', '36 W USB-A Schnellladen', '1 %-Ladeanzeige', '0,45 kg · 50 cm EC5'],
    chipsEn: ['1,500 A · 700 A Crank', '9 OBD2 Functions', '9 Protocols · 12 Languages', '36W USB-A Fast Out', '1% Precision Display', '0.45 kg · 50 cm EC5'],
    gallery: [
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-gallery-01-main.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-gallery-01-main.webp?v=1797315732',
        badgeDe: 'OJ02 · 1.500 A + OBD2',
        badgeEn: 'OJ02 · 1,500 A + OBD2',
        altDe: 'SuntNeew OJ02 1.500A Starthilfe mit OBD2-Diagnose und Zubehör auf weißem Hintergrund',
        altEn: 'SuntNeew OJ02 1,500A jump starter with OBD2 cable and smart clamps',
        overlays: [{ type: 'badge', cls: 'eu-ov-tl', de: '2-IN-1 STARTHILFE & OBD2-SCANNER', en: '2-IN-1 BOOSTER & OBD2 SCANNER' }],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-jumpstart.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-jumpstart.webp?v=1797315732',
        badgeDe: '6,0 L BENZIN · 3,0 L DIESEL',
        badgeEn: '6.0L PETROL · 3.0L DIESEL',
        altDe: 'OJ02 mit 50 cm EC5-Klemmen an einer 12V-Autobatterie im Motorraum',
        altEn: 'OJ02 connected with 50 cm EC5 clamps to a European car 12V battery',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '1.500 A SPITZE · 50 CM KLEMMEN', en: '1,500 A PEAK · 50 CM CLAMPS' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '700 A START / 1.500 A SPITZE', titleEn: '700 A CRANK / 1,500 A PEAK', subDe: 'Verpolungssichere 10AWG EC5-Klemmen (50 cm)', subEn: 'Spark-proof 10AWG EC5 clamps (50 cm reach)' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-obd-scan.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-obd-scan.webp?v=1797315732',
        badgeDe: '9 OBD2-FUNKTIONEN',
        badgeEn: '9 OBD2 FUNCTIONS',
        altDe: 'SuntNeew OJ02 Fahrzeugdiagnose über OBD2-Anschluss im Fahrzeugcockpit',
        altEn: 'Driver scanning vehicle fault codes with SuntNeew OJ02 plugged into OBD2 port',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'FEHLERCODES LESEN & LÖSCHEN', en: 'READ & CLEAR FAULT CODES' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '9 PROTOKOLLE · 12 SPRACHEN', titleEn: '9 PROTOCOLS · 12 LANGUAGES', subDe: 'Live-Sensordaten, Freeze-Frame & I/M-Bereitschaft', subEn: 'Live sensor stream, freeze frame & I/M readiness' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-editorial-hero-16x9.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-editorial-hero-16x9.webp?v=1797315732',
        badgeDe: 'OBD2-ANSCHLUSS IM DETAIL',
        badgeEn: 'OBD2 PORT WORKFLOW',
        altDe: 'SuntNeew OJ02 OBD2-Menü mit Diagnose, I/M und Batterieprüfung',
        altEn: 'SuntNeew OJ02 OBD2 diagnostic menu inside European cockpit',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'DIAGNOSE · I/M · BATTERIEPRÜFUNG', en: 'DIAGNOSIS · I/M · BATTERY CHECK' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-display-led.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-display-led.webp?v=1797315732',
        badgeDe: '1 %-ANZEIGE · 36 W · 3 LED-MODI',
        badgeEn: '1% READOUT · 36W · 3 LED MODES',
        altDe: 'OJ02 mit 100%-Anzeige, LED-Arbeitslicht und USB-A Ladefunktion in der Dämmerung',
        altEn: 'OJ02 showing 100% display, cool-white LED beam and 36W USB-A charging at twilight',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '36 W USB-A OUT · DAUER / BLINK / SOS', en: '36W USB-A OUT · STEADY / FLASH / SOS' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-inbox-flatlay.webp?v=1797315732',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-inbox-flatlay.webp?v=1797315732',
        badgeDe: 'LIEFERUMFANG · OBD2-KABEL',
        badgeEn: 'IN THE BOX · OBD2 CABLE',
        altDe: 'OJ02 Lieferumfang mit 50-cm-Klemmen, OBD2-Kabel, USB-Kabel und Tasche',
        altEn: 'OJ02 flatlay with 50 cm EC5 clamps, OBD2 cable, USB cable and carrying pouch',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'INKL. OBD2-KABEL & TASCHE', en: 'OBD2 CABLE & POUCH INCLUDED' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'KOMPLETT-SET (0,45 KG)', titleEn: 'COMPLETE KIT (0.45 KG)', subDe: 'OJ02 · 50 cm EC5 · OBD2-Kabel · USB · Tasche', subEn: 'OJ02 · 50 cm EC5 · OBD2 Cable · USB · Pouch' },
        ],
      },
    ],
    bento: {
      introEyebrowDe: 'OJ02 / STARTHILFE + OBD2-DIAGNOSE', introEyebrowEn: 'OJ02 / JUMP START + OBD2 SCANNER',
      introTitleDe: 'Funktionen im Überblick', introTitleEn: 'Core Capabilities',
      introLeadDe: 'Verbindet eine 1.500 A 12V-Starthilfe (bis 6,0 L Benzin / 3,0 L Diesel) mit einem vollwertigen OBD2-Scanner für 9 Protokolle und 12 Sprachen — bei nur 0,45 kg.',
      introLeadEn: 'Combines a 1,500 A 12V jump starter (up to 6.0L petrol / 3.0L diesel) with a full OBD2 diagnostic reader across 9 protocols and 12 languages at just 0.45 kg.',
      heroImg: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-editorial-hero-16x9.webp?v=1797315732',
      heroPillDe: '1.500 A · 9 OBD2-FUNKTIONEN · 0,45 KG', heroPillEn: '1,500 A · 9 OBD2 FUNCTIONS · 0.45 KG',
      heroEyebrowDe: '01 / DIAGNOSE VOR DEM WERKSTATTBESUCH', heroEyebrowEn: '01 / DIAGNOSE BEFORE YOU DRIVE',
      heroTitleDe: 'Erst Fehlercode auslesen, direkt starten — in einem 0,45-kg-Gerät.', heroTitleEn: 'Read the vehicle before deciding what it needs.',
      heroBodyDe: 'Über das mitgelieferte OBD2-Kabel prüfen Sie Motorkontrollleuchten, Freeze-Frame-Daten und I/M-Bereitschaft über 9 Standardprotokolle in 12 Sprachen.',
      heroBodyEn: 'Plug in the included OBD2 cable to read and clear DTC fault codes, inspect freeze-frame data and verify I/M readiness across 9 vehicle protocols in 12 languages.',
      heroStats: [
        { val: '9 OBD2', de: '9 Protokolle · 12 Sprachen', en: '9 Protocols · 12 Languages' },
        { val: '1.500 A', de: '700 A Startstrom', en: '700 A Cranking' },
        { val: '36 W', de: 'USB-A Schnellladen', en: 'USB-A Fast Output' },
      ],
      cards: [
        { kickDe: '50 CM EC5 · 10AWG KABEL', kickEn: '50 CM EC5 · 10AWG CABLE', titleDe: 'Lange 50-cm-Klemmen für tiefe Motorräume', titleEn: '50 cm smart clamps for easy battery reach', bodyDe: 'Extra lange 50-cm-10AWG-Klemmen erreichen schwer zugängliche 12V-Pole zuverlässig bei −20 °C bis +60 °C.', bodyEn: 'Extended 50 cm 10AWG EC5 clamps reach recessed 12V battery posts cleanly from −20 °C to +60 °C.', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-jumpstart.webp?v=1797315732', pillDe: '50 CM · −20 °C ~ +60 °C', pillEn: '50 CM · −20 °C TO +60 °C' },
        { kickDe: '9 OBD2-FUNKTIONEN · 12 SPRACHEN', kickEn: '9 OBD2 FUNCTIONS · 12 LANGUAGES', titleDe: 'Fehlercodes direkt im Cockpit prüfen', titleEn: 'Scan vehicle codes right from the seat', bodyDe: 'Diagnose, Live-Daten, Freeze-Frame und I/M-Prüfung über 9 Protokolle — inkl. deutscher Menüführung.', bodyEn: 'Read and clear DTC codes, live sensor streams, freeze frame and I/M readiness across 9 vehicle protocols.', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-obd-scan.webp?v=1797315732', pillDe: '9 PROTOKOLLE · DE / EN / FR', pillEn: '9 PROTOCOLS · 12 LANGUAGES' },
        { kickDe: '36 W USB-A · 3 MODI NOTLICHT', kickEn: '36W USB-A · 3-MODE EMERGENCY LIGHT', titleDe: '1-%-Anzeige, 36 W Ladeport & LED-Licht', titleEn: '1% readout, 36W fast charge & work LED', bodyDe: '8.000 mAh (29,6 Wh) mit 36 W USB-A Schnellladen und drei LED-Notlichtmodi (Dauerlicht, Warnblinken, SOS).', bodyEn: '8,000 mAh (29.6 Wh) with 36W USB-A output and Steady, Warning Flash and SOS emergency LED modes.', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-display-led.webp?v=1797315732', pillDe: '36 W MAX · 1 %-ANZEIGE', pillEn: '36W MAX · 1% DISPLAY' },
      ],
      darkTitleDe: 'CE-EMC, RoHS, UL 2743, FCC & UN38.3 vollständig dokumentiert.', darkTitleEn: 'Full EU & Safety Compliance: CE-EMC, RoHS, UL 2743 & UN38.3.',
      darkBodyDe: 'Der OJ02 kombiniert verpolungssichere 50-cm-EC5-Schutzklemmen mit umfassenden EU-Prüfberichten (CE-EMC EN 55032, RoHS, UL 2743, UN38.3) direkt ab Lager Meerbusch.',
      darkBodyEn: 'OJ02 pairs spark-proof 50 cm EC5 smart clamps with complete EU compliance dossiers (CE-EMC, RoHS, UL 2743, UN38.3) ready for immediate EU dispatch.',
      darkSpecs: [
        { val: '9 Protokolle', de: '12 Sprachen inkl. DE', en: '12 Languages incl. DE/EN' },
        { val: 'VAT SPEED SL', de: 'EU-REP · CE-EMC · RoHS', en: 'EU-REP · CE-EMC · RoHS' },
        { val: '0,45 kg', de: '160 × 90 × 40 mm · 50 cm', en: '160 × 90 × 40 mm · 50 cm' },
        { val: 'Meerbusch (DE)', de: '2 + 2–5 Werktage · 0 € Zoll', en: '2 + 2–5 Bus. Days · 0 Customs' },
      ],
      boxTitleDe: 'Inklusive OBD2-Kabel, 50-cm-Klemmen & Tasche', boxTitleEn: 'Includes OBD2 Cable, 50 cm Clamps & Pouch',
      boxBodyDe: 'OJ02 Hauptgerät, 50 cm EC5 Smart-Klemmen, OBD2-Diagnosekabel, USB-Ladekabel, Aufbewahrungstasche & Handbuch.',
      boxBodyEn: 'OJ02 main unit, 50 cm EC5 smart clamps, OBD2 diagnostic cable, USB charging cable, carrying pouch & manual.',
      boxImg: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-oj02-eu-inbox-flatlay.webp?v=1797315732',
    },
    prep: {
      introDe: 'Laden Sie den OJ02 per USB-C (5V/2A) voll auf und legen Sie 50-cm-Klemmen sowie OBD2-Kabel griffbereit ins Handschuhfach.',
      introEn: 'Charge OJ02 via 5V/2A USB-C once and pack both the 50 cm clamps and OBD2 cable in its carry pouch.',
      steps: [
        { tDe: 'Per USB-C aufladen', tEn: 'Charge via USB-C', dDe: 'Auf 100 % in der 1-%-Anzeige laden und alle 3 Monate prüfen.', dEn: 'Top up to 100% on the 1% display and check quarterly.' },
        { tDe: '12V-Kompatibilität prüfen', tEn: 'Check 12V vehicle', dDe: 'Für 12V-Fahrzeuge bis 6,0 L Benzin & 3,0 L Diesel (nicht 24V).', dEn: 'For 12V vehicles up to 6.0L petrol & 3.0L diesel (never 24V).' },
        { tDe: 'OBD2-Buchse verbinden', tEn: 'Connect OBD2 port', dDe: 'Für Fehlercodes OBD2-Kabel bei eingeschalteter Zündung anstecken.', dEn: 'Plug OBD2 cable under the dash with ignition ON to scan codes.' },
        { tDe: '50 cm EC5 anklemmen', tEn: 'Attach 50 cm EC5', dDe: 'Rot (+) und Schwarz (−) sauber verbinden, starten und abnehmen.', dEn: 'Clip red (+) and black (−), start engine, then disconnect.' },
      ],
    },
    specs: [
      { kDe: 'Modell / SKU', kEn: 'Model / SKU', vDe: 'SuntNeew OJ02 (SN-EU-JS-OJ02)', vEn: 'SuntNeew OJ02 (SN-EU-JS-OJ02)' },
      { kDe: 'Spitzenstrom / Startstrom', kEn: 'Peak / Starting Current', vDe: '1.500 A / 700 A (12 V)', vEn: '1,500 A / 700 A (12V)' },
      { kDe: 'Freigegebene 12V-Motoren', kEn: 'Engine Limits (12V)', vDe: 'Bis 6,0 L Benzin · bis 3,0 L Diesel (nicht für 24V)', vEn: 'Up to 6.0L petrol · up to 3.0L diesel (12V only)' },
      { kDe: 'OBD2-Diagnose', kEn: 'OBD2 Diagnostics', vDe: '9 Diagnosefunktionen · 9 Fahrzeugprotokolle · 12 Sprachen', vEn: '9 diagnostic functions · 9 major protocols · 12 languages' },
      { kDe: 'Akku & Ladeanzeige', kEn: 'Battery & Display', vDe: '8.000 mAh · 29,6 Wh · Anzeige in 1-%-Schritten', vEn: '8,000 mAh · 29.6 Wh · 1% percentage steps' },
      { kDe: 'USB-Ports', kEn: 'USB Input & Output', vDe: 'USB-C In 5V/2A · USB-A Out 5V/3A, 9V/3A, 12V/3A (36 W max.)', vEn: 'USB-C In 5V/2A · USB-A Out 5V/3A, 9V/3A, 12V/3A (36W max)' },
      { kDe: 'Smart-Klemmen & LED', kEn: 'Smart Clamps & LED', vDe: 'EC5 10AWG · 50 cm Länge · LED Dauerlicht / Warnblinken / SOS', vEn: 'EC5 10AWG · 50 cm span · Steady / Warning Flash / SOS LED' },
      { kDe: 'Maße & Gewicht', kEn: 'Size & Weight', vDe: '160 × 90 × 40 mm · 0,45 kg (Karton 195 × 130 × 100 mm, 1,1 kg)', vEn: '160 × 90 × 40 mm · 0.45 kg (Retail box 195 × 130 × 100 mm, 1.1 kg)' },
      { kDe: 'Temperatur & Zertifikate', kEn: 'Temp & Compliance', vDe: 'Betrieb −20 °C ~ +60 °C · Lagerung −20 °C ~ +35 °C · CE-EMC, RoHS, UL 2743, UN38.3', vEn: 'Operating −20 °C to +60 °C · Storage −20 °C to +35 °C · CE-EMC, RoHS, UL 2743, UN38.3' },
    ],
    boxItemsDe: [
      'SuntNeew OJ02 12V-Starthilfe & OBD2-Scanner (0,45 kg)',
      '50 cm 10AWG EC5 Smart-Starthilfeklemmen',
      'OBD2-Diagnose-Anschlusskabel',
      'USB-Ladekabel',
      'Aufbewahrungstasche (Pouch)',
      'Bedienungsanleitung (DE / EN / FR)',
      'Verkaufskarton',
    ],
    boxItemsEn: [
      'SuntNeew OJ02 12V Jump Starter & OBD2 Scanner (0.45 kg)',
      '50 cm 10AWG EC5 Smart Jumper Clamps',
      'OBD2 Diagnostic Connection Cable',
      'USB Charging Cable',
      'Carrying Pouch',
      'Multilingual User Manual (DE / EN / FR)',
      'Retail Box',
    ],
    faqs: [
      { qDe: 'Welche Fahrzeuge unterstützt der OJ02?', qEn: 'Which vehicles is OJ02 designed to support?', aDe: 'Der OJ02 startet 12V-Fahrzeuge bis 6,0 L Benzin oder 3,0 L Diesel (700 A Start / 1.500 A Spitze) und ist über OBD2 mit 9 Standardprotokollen kompatibel.', aEn: 'OJ02 jump-starts 12V vehicles up to 6.0L petrol or 3.0L diesel (700 A cranking / 1,500 A peak) and reads OBD2 data across 9 standard protocols.' },
      { qDe: 'Was kann die integrierte OBD2-Funktion?', qEn: 'What can the OBD2 function do?', aDe: 'Sie deckt 9 Diagnosefunktionen (u. a. Fehlercodes lesen/löschen, Live-Sensordaten, Freeze-Frame, I/M-Bereitschaft, Fahrzeuginfos) über 9 Protokolle in 12 Sprachen ab.', aEn: 'It supports 9 diagnostic functions (reading/clearing trouble codes, live data, freeze frame, I/M readiness, vehicle info) across 9 protocols in 12 languages.' },
      { qDe: 'Kann der OJ02 Smartphones schnell laden?', qEn: 'Can OJ02 charge a phone or small device?', aDe: 'Ja, der USB-A Ausgang liefert 5V/3A, 9V/3A bzw. 12V/3A bis zu 36 W Maximalleistung.', aEn: 'Yes — its USB-A output supports 5V/3A, 9V/3A and 12V/3A up to 36W max.' },
      { qDe: 'Wie lang sind die Starthilfekabel?', qEn: 'How long are the jumper clamps?', aDe: 'Die 10AWG EC5 Smart-Klemmen besitzen ein 50 cm langes Kabel, sodass auch tiefer sitzende Batteriepole bequem erreicht werden.', aEn: 'The 10AWG EC5 smart clamp assembly has a 50 cm reach for comfortable connection to recessed 12V terminals.' },
    ],
  },
  kb700: {
    modelCode: 'KP700',
    sku: 'SN-EU-JS-KP700',
    handle: 'suntneew-kb700-fan-jump-starter-7-200mah',
    modelTag: 'KP700',
    eyebrow: 'SUNTNEEW EU / KP700',
    titleDe: 'KP700 1.000A 12V-Starthilfe & 105.000 RPM Akku-Gebläse',
    titleEn: 'KP700 1,000A 12V Jump Starter & 105,000 RPM Air Duster',
    specLineDe: '3-Stufen-Gebläse (360 W / 550 g Winddruck) · 7.200 mAh / 26,64 Wh · EVA-Koffer (0,465 kg)',
    specLineEn: '3-speed air duster (360 W / 550 g pressure) · 7,200 mAh / 26.64 Wh · EVA case (0.465 kg)',
    kpis: [
      { val: '1.000 A', de: '500 A Startstrom', en: '500 A Cranking' },
      { valDe: '6,0L / 3,0L', valEn: '6.0L / 3.0L', de: 'Benzin / Diesel', en: 'Petrol / Diesel' },
      { val: '105.000 RPM', de: '360 W · 3 Stufen', en: '360 W · 3 Speeds' },
      { val: '0,465 kg', de: '7.200 mAh · EVA-Koffer', en: '7,200 mAh · EVA Case' },
    ],
    subtitleDe: 'Ein Werkzeug für jede Woche & den Notfall: 3-stufiges kabelloses Turbogebläse bis 105.000 RPM (550 g Winddruck) für Auto, Laub, Schnee & Lüftungsdüsen — kombiniert mit 1.000 A 12V-Starthilfe (bis 6,0 L Benzin / 3,0 L Diesel) im EVA-Koffer.',
    subtitleEn: 'Weekly utility meets 12V backup: 3-speed cordless electric air duster up to 105,000 RPM (550 g wind pressure) for cabin vents, snow, leaves & tech — paired with a 1,000 A 12V jump starter (up to 6.0L petrol / 3.0L diesel) in an EVA hard case.',
    priceEur: 111.99,
    compareAtEur: 159.99,
    variantLabelDe: 'EU-Edition · 7.200 mAh (Gebläse + Starthilfe + EVA-Koffer)',
    variantLabelEn: 'EU Edition · 7,200 mAh (Blower + Jump Starter + EVA Case)',
    variants: null,
    ratingText: '5,0 / 5 (EU)',
    ctaDe: 'In den Warenkorb',
    ctaEn: 'Add to cart',
    limits: { gasL: 6.0, dieselL: 3.0 },
    hasCompressor: false,
    manualUrl: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-kb700-user-manual-en-fr-de.pdf?v=1796095994',
    extraDocs: [
      { labelDe: 'Handbuch EN (PDF) ↗', labelEn: 'Manual EN (PDF) ↗', url: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/suntneew-kb700-user-manual-en.pdf?v=1796096003' },
    ],
    studio3d: {
      glbUrl: 'assets/3d/kb700-exterior.glb',
      posterUrl: 'assets/3d/kb700-3d-poster.webp',
      dracoPath: 'assets/3d/vendor/draco/',
      dims: { h: '203 mm', w: '85 mm', d: '36 mm', weightDe: '0,465 kg', weightEn: '0.465 kg' },
    },
    heroVideo: null,
    videos: [
      {
        tagDe: 'Lieferumfang & Düse',
        tagEn: 'Kit & Blower Test',
        duration: '0:37',
        titleDe: 'Im KP700 Koffer: Smart-Klemmen, Gebläseaufsatz & Größenvergleich',
        titleEn: 'Inside the KP700 case: smart clamps, blower tip & real size check',
        bodyDe: 'Alle mitgelieferten Komponenten im direkten Überblick: EC5 Smart-Klemmen, USB-C Kabel, Düse und EVA-Koffer.',
        bodyEn: 'Every included part laid out cleanly—smart jumper clamps, USB charge cable, nozzle and EVA case.',
        url: 'https://cdn.shopify.com/videos/c/vp/f0c49e51b2654ce88a7e04b68d567eea/f0c49e51b2654ce88a7e04b68d567eea.HD-1080p-2.5Mbps-102646525.mp4',
        poster: 'sn-pdp-kp700-vid01-poster.webp',
        portrait: true,
      },
      {
        tagDe: 'Pickup-Praxistest',
        tagEn: 'Truck-Bed Demo',
        duration: '1:16',
        titleDe: 'Praxistest am Pickup: 3-Stufen-Gebläse & 12V-Startbereitschaft',
        titleEn: 'Full truck-bed walkthrough: 3-speed blower + jump power in the field',
        bodyDe: 'Ungekürzter Praxistest der drei Gebläsestufen, Luftdüse, Bedienelemente und Starthilfefunktion im Außeneinsatz.',
        bodyEn: 'Hands-on driveway test covering all 3 blower speeds, nozzle attachment, controls and emergency jump readiness.',
        url: 'https://cdn.shopify.com/videos/c/vp/044dc16a3bf746b4aa45ed3337d6bfac/044dc16a3bf746b4aa45ed3337d6bfac.HD-720p-1.6Mbps-102646527.mp4',
        poster: 'sn-pdp-kp700-vid02-poster.webp',
        portrait: true,
      },
    ],
    chipsDe: ['1.000 A · 500 A Start', '105.000 RPM (360 W)', '3 Stufen · 550 g Winddruck', '6,0 L Benzin · 3,0 L Diesel', '2W LED + USB-A 5V/2A', '0,465 kg · EVA-Koffer'],
    chipsEn: ['1,000 A · 500 A Crank', '105,000 RPM (360 W)', '3 Speeds · 550 g Force', '6.0L Petrol · 3.0L Diesel', '2W LED + USB-A 5V/2A', '0.465 kg · EVA Case'],
    gallery: [
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-us-js-kp700-2000-20261118.jpg?v=1796109267',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-us-js-kp700-2000-20261118.jpg?v=1796109267',
        badgeDe: 'KP700 · STARTHILFE + GEBLÄSE',
        badgeEn: 'KP700 · JUMP + AIR DUSTER',
        altDe: 'SuntNeew KP700 Akku-Gebläse und 12V-Starthilfe mit Zubehör',
        altEn: 'SuntNeew KP700 fan jump starter and accessories',
        overlays: [{ type: 'badge', cls: 'eu-ov-tl', de: '1.000 A + 105.000 RPM GEBLÄSE', en: '1,000 A + 105,000 RPM DUSTER' }],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-blower-wind.webp?v=1797315719',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-blower-wind.webp?v=1797315719',
        badgeDe: '3 STUFEN · 105.000 RPM',
        badgeEn: '3 SPEEDS · 105,000 RPM',
        altDe: 'SuntNeew KP700 Turbogebläse entfernt Laub und Staub von Kühlergrill und Felge',
        altEn: 'SuntNeew KP700 blowing dry leaves and dust off a European car wheel and grille',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '360 W MOTOR · 550 G WINDDRUCK', en: '360 W MOTOR · 550 G FORCE' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '30K / 70K / 100K RPM (MAX. 105K)', titleEn: '30K / 70K / 100K RPM (MAX 105K)', subDe: 'Laub, Pulverschnee & Bremsstaub in Sekunden beseitigen', subEn: 'Clear leaves, light snow & dust in seconds' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-cabin-clean.webp?v=1797315719',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-cabin-clean.webp?v=1797315719',
        badgeDe: 'COCKPIT · LÜFTUNGSDÜSEN',
        badgeEn: 'CABIN · AIR VENTS',
        altDe: 'SuntNeew KP700 mit Düsenaufsatz beim Ausblasen der Lüftungsdüsen im Cockpit',
        altEn: 'SuntNeew KP700 cleaning dashboard air vents inside a modern European car',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'INKL. DÜSENAUFSATZ · KABELLOS', en: 'TAPERED NOZZLE · CORDLESS' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: 'SAUBERES COCKPIT JEDE WOCHE', titleEn: 'WEEKLY CABIN & TECH CARE', subDe: 'Für Lüftungsschlitze, Sitzschienen, Tastaturen & Camping', subEn: 'Built for vents, seat rails, keyboards & camp gear' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-jumpstart.webp?v=1797315719',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-jumpstart.webp?v=1797315719',
        badgeDe: '12V-STARTHILFE · BIS 25×',
        badgeEn: '12V START · UP TO 25×',
        altDe: 'KP700 mit 50 cm EC5 Smart-Klemmen an 12V-Batterie im Motorraum',
        altEn: 'KP700 with 50 cm EC5 smart clamps attached to a 12V car battery',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '6,0 L BENZIN · 3,0 L DIESEL', en: '6.0L PETROL · 3.0L DIESEL' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '1.000 A SPITZE · 500 A START', titleEn: '1,000 A PEAK · 500 A CRANK', subDe: '50 cm 10AWG EC5 Smart-Klemmen · bis zu 25 Starts', subEn: '50 cm 10AWG EC5 smart clamps · up to 25 starts' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-usb-led.webp?v=1797315719',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-usb-led.webp?v=1797315719',
        badgeDe: '2W LED + USB-A 5V/2A',
        badgeEn: '2W LED + USB-A 5V/2A',
        altDe: 'SuntNeew KP700 LED-Arbeitslicht und Smartphone-Ladung am Campingtisch',
        altEn: 'SuntNeew KP700 lighting a twilight camp table while charging a phone via USB-A',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: '7.200 MAH · DAUER / BLINK / SOS', en: '7,200 MAH · STEADY / FLASH / SOS' },
        ],
      },
      {
        src: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-inbox-flatlay.webp?v=1797315719',
        thumb: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-inbox-flatlay.webp?v=1797315719',
        badgeDe: 'LIEFERUMFANG · EVA-KOFFER',
        badgeEn: 'IN THE BOX · EVA CASE',
        altDe: 'KP700 Komplettset mit EVA-Koffer, 50-cm-Klemmen, USB-C Kabel und Luftdüse',
        altEn: 'KP700 flatlay with EVA hard case, 50 cm EC5 clamps, USB-C cable and blower nozzle',
        overlays: [
          { type: 'badge', cls: 'eu-ov-tl', de: 'EVA-KOFFER & DÜSE INKLUSIVE', en: 'EVA CASE & NOZZLE INCLUDED' },
          { type: 'card', cls: 'eu-ov-bl', titleDe: '2-IN-1 KOMPLETTSET (0,465 KG)', titleEn: '2-IN-1 COMPLETE KIT (0.465 KG)', subDe: 'KP700 · Düse · 50 cm EC5 · USB-C · EVA-Koffer', subEn: 'KP700 · Nozzle · 50 cm EC5 · USB-C · EVA Case' },
        ],
      },
    ],
    bento: {
      introEyebrowDe: 'KP700 / GEBLÄSE + 12V-STARTHILFE', introEyebrowEn: 'KP700 / AIR DUSTER + JUMP STARTER',
      introTitleDe: 'Funktionen im Überblick', introTitleEn: 'Core Capabilities',
      introLeadDe: 'Das einzige 2-in-1-Gerät im Auto, das Sie jede Woche nutzen — 360 W / 105.000 RPM Turbogebläse plus 1.000 A 12V-Notfallstarthilfe im 0,465-kg-Format mit EVA-Koffer.',
      introLeadEn: 'A weekly utility tool you don’t leave forgotten in the boot — 360 W / 105,000 RPM electric air duster paired with a 1,000 A 12V jump starter in a 0.465 kg EVA kit.',
      heroImg: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-editorial-hero-16x9.webp?v=1797315719',
      heroPillDe: '105.000 RPM · 1.000 A · 0,465 KG', heroPillEn: '105,000 RPM · 1,000 A · 0.465 KG',
      heroEyebrowDe: '01 / ALLTAGSGEBLÄSE & NOTFALLRESERVE', heroEyebrowEn: '01 / WEEKLY BLOWER, EMERGENCY BACKUP',
      heroTitleDe: 'Innenraum, Schnee & Tastaturen freipusten — im Notfall sicher starten.', heroTitleEn: 'Blast cabin dust, light snow & tech — jump-start when needed.',
      heroBodyDe: '7.200 mAh (26,64 Wh) versorgen sowohl das dreistufige 360-W-Gebläse (550 g Winddruck) als auch bis zu 25 Fahrzeugstarts mit 500 A Start- / 1.000 A Spitzenstrom.',
      heroBodyEn: '7,200 mAh (26.64 Wh) powers both a 3-speed 360 W blower (550 g wind force) and up to 25 emergency starts at 500 A cranking / 1,000 A peak.',
      heroStats: [
        { val: '105.000 RPM', de: '360 W · 550 g Druck', en: '360 W · 550 g Force' },
        { val: '1.000 A', de: 'Bis 25 Starts / Ladung', en: 'Up to 25 Starts' },
        { val: '0,465 kg', de: '203 × 85 × 36 mm', en: '203 × 85 × 36 mm' },
      ],
      cards: [
        { kickDe: '30K / 70K / 100K RPM · MAX 105K', kickEn: '30K / 70K / 100K RPM · MAX 105K', titleDe: '3 Gebläsestufen für jede Aufgabe', titleEn: 'Three airflow speeds for every job', bodyDe: 'Sanfter Luftstrom für Elektronik & Lüftungsgitter bis 105.000 RPM (±10 %) für Laub, Kofferraum und leichten Pulverschnee.', bodyEn: 'Dial from gentle dusting on electronics and cabin vents up to 105,000 RPM (±10%) for leaves, trunk mats and fresh snow.', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-blower-wind.webp?v=1797315719', pillDe: '3 STUFEN · 550 G WINDDRUCK', pillEn: '3 SPEEDS · 550 G FORCE' },
        { kickDe: 'AUTO · CAMPING · HAUSHALT', kickEn: 'VEHICLE · CAMP · HOME', titleDe: 'Laub, Schnee & Staub in Sekunden weg', titleEn: 'Clear vents, leaves & light snow fast', bodyDe: 'Mit der passgenauen Luftdüse erreichen Sie schmale Spalten, Sitzschienen und Felgen vor der Abfahrt.', bodyEn: 'Snap on the included air nozzle to clear narrow seat tracks, mirrors, wheel spokes and grill ash in seconds.', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-cabin-clean.webp?v=1797315719', pillDe: 'INKL. DÜSENAUFSATZ', pillEn: 'NOZZLE INCLUDED' },
        { kickDe: 'USB-C 5V/2A · USB-A 5V/2A · 2W LED', kickEn: 'USB-C 5V/2A · USB-A 5V/2A · 2W LED', titleDe: 'Powerbank & 3-Modi-LED griffbereit', titleEn: 'Phone charging & 3-mode LED ready', bodyDe: 'Lädt in ca. 4 Std. per USB-C, versorgt Handys über USB-A (5V/2A) und leuchtet mit 2W LED (Dauer/Blink/SOS).', bodyEn: 'Recharges in ~4 h via USB-C, tops up phones via 5V/2A USB-A and lights work bays with a 3-mode 2W LED.', img: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-usb-led.webp?v=1797315719', pillDe: 'CA. 4 STD. LADEZEIT', pillEn: '~4 H RECHARGE' },
      ],
      darkTitleDe: '50 cm 10AWG EC5 Smart-Klemmen & ABS+PC Sicherheitsgehäuse.', darkTitleEn: '50 cm 10AWG EC5 Smart Clamps & UL-2743-Class Safeguards.',
      darkBodyDe: 'Die langen 50-cm-Klemmen schützen vor Verpolung und Kurzschluss; halten Sie die Lüftungsschlitze beim Gebläsebetrieb frei und lassen Sie das Gerät nach Dauerlast kurz abkühlen.',
      darkBodyEn: '50 cm 10AWG EC5 smart clamps guard against reverse polarity and shorts; keep blower intakes unobstructed and allow brief cooling after extended high-speed runs.',
      darkSpecs: [
        { val: '−20 °C ~ +60 °C', de: 'Betrieb · 0~45 °C Laden', en: 'Discharge · 0~45 °C Charge' },
        { val: 'VAT SPEED SL', de: 'EU-REP · UL 2743 · UN38.3', en: 'EU-REP · UL 2743 · UN38.3' },
        { val: '0,465 kg', de: '203 × 85 × 36 mm · EVA', en: '203 × 85 × 36 mm · EVA' },
        { val: 'Meerbusch (DE)', de: '2 + 2–5 Werktage · 0 € Zoll', en: '2 + 2–5 Bus. Days · 0 Customs' },
      ],
      boxTitleDe: 'Alles geordnet im EVA-Hartschalenkoffer', boxTitleEn: 'Organized in the EVA Hard Case',
      boxBodyDe: 'KP700 Gerät, 50 cm EC5 Smart-Klemmen, Luftdüse, USB-C Ladekabel, EVA-Koffer & Handbuch.',
      boxBodyEn: 'KP700 unit, 50 cm EC5 smart clamps, air nozzle, USB-C cable, EVA storage case & manual.',
      boxImg: 'https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-kp700-eu-inbox-flatlay.webp?v=1797315719',
    },
    prep: {
      introDe: 'Laden Sie den KP700 per USB-C (5V/2A) auf, verstauen Sie Düse und EC5-Klemmen im EVA-Koffer und prüfen Sie die Einlassöffnungen vor jedem Gebläseeinsatz.',
      introEn: 'Charge KP700 via 5V/2A USB-C, keep nozzle and EC5 clamps in the EVA case, and verify vents are clear before high-speed blowing.',
      steps: [
        { tDe: 'In ca. 4 Std. aufladen', tEn: 'Charge via USB-C (~4 h)', dDe: 'Mit 5V/2A Netzteil bei 0–45 °C Umgebungstemperatur laden.', dEn: 'Recharge with 5V/2A adapter between 0 °C and 45 °C.' },
        { tDe: '12V-Batterie prüfen', tEn: 'Check 12V vehicle', dDe: 'Für 12V-Fahrzeuge bis 6,0 L Benzin & 3,0 L Diesel (nicht 24V).', dEn: 'Suitable for 12V petrol up to 6.0L & diesel up to 3.0L (never 24V).' },
        { tDe: '50 cm EC5 anklemmen', tEn: 'Attach 50 cm EC5', dDe: 'Rot an (+), Schwarz an (−) anlegen, Schutzanzeige prüfen & starten.', dEn: 'Clip red to (+) and black to (−), verify green light, then crank.' },
        { tDe: 'Düse aufsetzen & ausblasen', tEn: 'Snap nozzle to blow', dDe: 'Düse aufstecken, 1 von 3 Stufen wählen und Lufteinlass frei halten.', dEn: 'Attach nozzle, pick 1 of 3 speeds, and keep intake vents clear.' },
      ],
    },
    specs: [
      { kDe: 'Modell / SKU', kEn: 'Model / SKU', vDe: 'SuntNeew KP700 (KB-700 / SN-EU-JS-KP700)', vEn: 'SuntNeew KP700 (KB-700 / SN-EU-JS-KP700)' },
      { kDe: 'Spitzenstrom / Startstrom', kEn: 'Peak / Starting Current', vDe: '1.000 A / 500 A (12 V · bis 25 Starts)', vEn: '1,000 A / 500 A (12V · up to 25 starts)' },
      { kDe: 'Freigegebene 12V-Motoren', kEn: 'Engine Limits (12V)', vDe: 'Bis 6,0 L Benzin · bis 3,0 L Diesel (nicht für 24V)', vEn: 'Up to 6.0L petrol · up to 3.0L diesel (12V only)' },
      { kDe: 'Turbogebläse & Winddruck', kEn: 'Air Duster & Wind Force', vDe: 'Max. 105.000 RPM (±10 %) · 360 W · 550 g Winddruck · 30k / 70k / 100k RPM', vEn: 'Max 105,000 RPM (±10%) · 360 W · 550 g wind pressure · 30k / 70k / 100k RPM' },
      { kDe: 'Akku & Energie', kEn: 'Battery Rating', vDe: '7.200 mAh · 26,64 Wh', vEn: '7,200 mAh · 26.64 Wh' },
      { kDe: 'USB-Ports & Ladezeit', kEn: 'USB & Recharge', vDe: 'USB-C In 5V/2A (~4 h) · USB-A Out 5V/2A', vEn: 'USB-C In 5V/2A (~4 h) · USB-A Out 5V/2A' },
      { kDe: 'Smart-Klemmen & LED', kEn: 'Smart Clamps & LED', vDe: 'EC5 10AWG (50 cm) · 2W LED (Dauerlicht / Blinken / SOS)', vEn: 'EC5 10AWG (50 cm) · 2W LED (Steady / Flashing / SOS)' },
      { kDe: 'Gehäuse, Maße & Gewicht', kEn: 'Housing, Size & Weight', vDe: 'ABS + PC · 203 × 85 × 36 mm · 0,465 kg · inkl. EVA-Koffer', vEn: 'ABS + PC · 203 × 85 × 36 mm · 0.465 kg · EVA case included' },
      { kDe: 'Temperatur & EU-REP', kEn: 'Temp & EU Compliance', vDe: 'Entladung −20 °C ~ +60 °C · Ladung 0 °C ~ +45 °C · VAT SPEED SL (Madrid, ES)', vEn: 'Discharge −20 °C to +60 °C · Charge 0 °C to +45 °C · VAT SPEED SL (Madrid, ES)' },
    ],
    boxItemsDe: [
      'SuntNeew KP700 12V-Starthilfe & Akku-Gebläse (0,465 kg)',
      '50 cm 10AWG EC5 Smart-Starthilfeklemmen',
      'USB-A auf USB-C Ladekabel',
      'Gebläse-Aufsatzdüse',
      'EVA-Hartschalenkoffer',
      'Bedienungsanleitung (DE / EN / FR)',
      'Farbkarton',
    ],
    boxItemsEn: [
      'SuntNeew KP700 Fan Portable Car Jump Starter (0.465 kg)',
      '50 cm 10AWG EC5 Smart Jumper Clamps',
      'USB-A to USB-C Charging Cable',
      'Air Blower Nozzle',
      'EVA Storage Case',
      'Multilingual User Manual (DE / EN / FR)',
      'Color Box',
    ],
    faqs: [
      { qDe: 'Welche Fahrzeuge kann der KP700 starten?', qEn: 'Which vehicles can KP700 support?', aDe: 'Der KP700 bietet 500 A Start- und 1.000 A Spitzenstrom für 12V-Fahrzeuge bis 6,0 L Benzin oder 3,0 L Diesel (bis zu 25 Starts pro voller Ladung).', aEn: 'KP700 delivers 500 A cranking and 1,000 A peak current for 12V vehicles up to 6.0L petrol or 3.0L diesel (up to 25 starts per full charge).' },
      { qDe: 'Welche drei Gebläsestufen gibt es?', qEn: 'What are the three air-duster speeds?', aDe: 'Drei Leistungsstufen mit 30.000, 70.000 und 100.000 RPM (Spitze bis 105.000 RPM ±10 %, 360 W Motor, bis zu 550 g Winddruck).', aEn: 'Three selectable speeds at 30,000, 70,000, and 100,000 RPM (up to 105,000 RPM ±10% peak, 360 W motor, 550 g wind pressure).' },
      { qDe: 'Kann ich ein Smartphone mit dem KP700 laden?', qEn: 'Can I charge a phone with KP700?', aDe: 'Ja, der integrierte USB-A Ausgang liefert 5V/2A für Smartphones, Kopfhörer oder Navigationsgeräte.', aEn: 'Yes — its USB-A output delivers 5V/2A to top up phones and small accessories.' },
      { qDe: 'Darf der KP700 im Regen oder unter Wasser gereinigt werden?', qEn: 'Can I use KP700 in rain or rinse it clean?', aDe: 'Nein, das Gebläse- und Akkugehäuse ist nicht wasserdicht. Schützen Sie Anschlüsse und Lufteinlass vor Feuchtigkeit und lassen Sie das Gerät nach langer Volllast kurz abkühlen.', aEn: 'No — keep KP700 dry, never rinse or submerge it, keep intake vents clear and allow brief cooling after extended high-speed blowing.' },
    ],
  },
};

/**
 * Shopify Live EU Jump Starter Runtime Controller (C2 | A3 | A20 | U23)
 */
(function () {
  function bootJumpPdp(root) {
    if (!root || root.dataset.snBooted) return;
    root.dataset.snBooted = '1';

    const cfgEl = root.querySelector('script[data-sn-jump-config]');
    if (!cfgEl) return;
    let cfg = {};
    try {
      cfg = JSON.parse(cfgEl.textContent || '{}');
    } catch (_) {
      return;
    }

    const MODELS = window.SN_EU_MODELS || {};
    const key = MODELS[cfg.modelCode] ? cfg.modelCode : 'c2';
    const model = MODELS[key];
    const lang = cfg.lang === 'en' ? 'en' : 'de';
    const isEn = lang === 'en';
    const assets = cfg.assets || {};

    function resolveAsset(relPath) {
      if (!relPath) return '';
      if (/^https?:\/\//.test(relPath)) return relPath;
      const base = relPath.split('/').pop();
      return assets[`sn-jump-${base}`] || assets[base] || relPath;
    }
    const imgW = (url, w) => {
      if (!url || !url.includes('cdn.shopify.com/s/files/')) return url;
      return `${url}${url.includes('?') ? '&' : '?'}width=${w}`;
    };
    const imgSrcset = (url, widths) => {
      if (!url || !url.includes('cdn.shopify.com/s/files/')) return '';
      return ` srcset="${widths.map((w) => `${imgW(url, w)} ${w}w`).join(', ')}"`;
    };

    // Resolve A20 EU 8000mAh Orange / Red variants cleanly from live Shopify variants
    const rawVariants = Array.isArray(cfg.variants) ? cfg.variants : [];
    let filteredVariants = rawVariants;
    if (key === 'a20' && rawVariants.length) {
      const eu8000 = rawVariants.filter((v) => {
        const t = `${v.title || ''} ${(v.options || []).join(' ')}`.toLowerCase();
        const is8k = !t.includes('12000') && !t.includes('16000');
        const hasColor = t.includes('orange') || t.includes('rot') || t.includes('red');
        return is8k && hasColor;
      });
      if (eu8000.length) filteredVariants = eu8000;
    }

    let currentVariant =
      filteredVariants.find((v) => v.id === cfg.selectedVariantId) ||
      filteredVariants.find((v) => v.available) ||
      filteredVariants[0] ||
      null;

    function activeA20Meta() {
      if (!Array.isArray(model.variants) || !model.variants.length) return null;
      const t = `${currentVariant?.title || ''} ${(currentVariant?.options || []).join(' ')}`.toLowerCase();
      if (t.includes('red') || t.includes('rot') || t.includes('karmesin')) {
        return model.variants.find((x) => x.id === 'red') || model.variants[1];
      }
      return model.variants.find((x) => x.id === 'orange') || model.variants[0];
    }

    function formatMoney(cents, formatted) {
      if (formatted) return formatted;
      if (typeof cents === 'number' && !Number.isNaN(cents)) {
        const str = (cents / 100).toFixed(2);
        return isEn ? `€${str}` : `€${str.replace('.', ',')}`;
      }
      return isEn ? `€${Number(model.priceEur).toFixed(2)}` : `€${Number(model.priceEur).toFixed(2).replace('.', ',')}`;
    }

    // 1. Hydrate Price, Swatches, KPIs & Highlights
    const priceEl = root.querySelector('#eu-price-display');
    const compareEl = root.querySelector('#eu-compare-display');
    const stickyPriceEl = root.querySelector('#sticky-price-display');
    const variantInput = root.querySelector('#sn-jump-variant-id');
    const atcBtn = root.querySelector('#purchase-button');
    const atcLbl = root.querySelector('#purchase-label');
    const stickyAtcBtn = root.querySelector('#sticky-purchase-button');
    const stickyAtcLbl = root.querySelector('#sticky-purchase-label');
    const variantSlot = root.querySelector('#eu-dynamic-variant-slot');

    function syncBuyState() {
      const avail = currentVariant ? Boolean(currentVariant.available) : true;
      const priceStr = formatMoney(currentVariant?.price, currentVariant?.priceFormatted);
      const cmpStr = currentVariant?.compareAtPriceFormatted || '';
      if (priceEl) priceEl.textContent = priceStr;
      if (stickyPriceEl) stickyPriceEl.textContent = priceStr;
      if (compareEl) {
        compareEl.textContent = cmpStr;
        compareEl.hidden = !cmpStr;
      }
      if (variantInput && currentVariant?.id) variantInput.value = String(currentVariant.id);
      if (atcBtn) atcBtn.disabled = !avail;
      if (stickyAtcBtn) stickyAtcBtn.disabled = !avail;
      const lblTxt = avail ? (isEn ? 'Add to Bag' : 'In den Warenkorb') : (isEn ? 'Out of Stock' : 'Ausverkauft');
      if (atcLbl) atcLbl.textContent = lblTxt;
      if (stickyAtcLbl) stickyAtcLbl.textContent = lblTxt;
    }

    // 2. Render Swatches (A20 8000mAh Orange / Red) or Single Edition Label
    let studio3d = null;
    function renderVariants() {
      if (!variantSlot) return;
      if (key === 'a20' && Array.isArray(model.variants)) {
        const meta = activeA20Meta();
        variantSlot.innerHTML = `
          <div style="font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#475569;margin-bottom:4px;">
            ${isEn ? model.variantLabelEn : model.variantLabelDe}: <strong style="color:#0f172a;">${isEn ? meta.labelEn : meta.labelDe}</strong>
          </div>
          <div class="eu-variant-swatches" role="group" aria-label="Farbvariante">
            ${model.variants.map((v) => `
              <button type="button" class="eu-swatch-btn" data-sn-a20-swatch="${v.id}" aria-pressed="${v.id === meta.id ? 'true' : 'false'}">
                <span class="eu-swatch-dot" style="background:${v.swatch};"></span>
                <span>${isEn ? v.labelEn : v.labelDe}</span>
              </button>
            `).join('')}
          </div>`;
        variantSlot.querySelectorAll('[data-sn-a20-swatch]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const vid = btn.getAttribute('data-sn-a20-swatch');
            const matchedVar = filteredVariants.find((fv) => {
              const t = `${fv.title || ''} ${(fv.options || []).join(' ')}`.toLowerCase();
              return vid === 'red' ? (t.includes('red') || t.includes('rot') || t.includes('karmesin')) : t.includes('orange');
            });
            if (matchedVar) currentVariant = matchedVar;
            const pickedMeta = model.variants.find((x) => x.id === vid) || model.variants[0];
            syncBuyState();
            renderVariants();
            // Swap Slide 01 & 02 & Thumbs + 3D Accent Color
            const g1Url = resolveAsset(pickedMeta.gallery01);
            const s1 = root.querySelector('#feature-gallery-01 img');
            if (s1 && g1Url) {
              s1.src = imgW(g1Url, 1200);
              if (g1Url.includes('cdn.shopify.com/s/files/')) s1.srcset = `${imgW(g1Url, 480)} 480w, ${imgW(g1Url, 800)} 800w, ${imgW(g1Url, 1200)} 1200w`;
              else s1.removeAttribute('srcset');
            }
            const s1Btn = root.querySelector('#feature-gallery-01 [data-zoom-src]');
            if (s1Btn && g1Url) s1Btn.setAttribute('data-zoom-src', imgW(g1Url, 1600));
            const th1 = root.querySelectorAll('.gallery-thumbnails button img')[0];
            if (th1 && g1Url) th1.src = imgW(g1Url, 160);
            const g2Url = pickedMeta.gallery02 ? resolveAsset(pickedMeta.gallery02) : '';
            if (g2Url) {
              const s2 = root.querySelector('#feature-gallery-02 img');
              if (s2) {
                s2.src = imgW(g2Url, 1200);
                if (g2Url.includes('cdn.shopify.com/s/files/')) s2.srcset = `${imgW(g2Url, 480)} 480w, ${imgW(g2Url, 800)} 800w, ${imgW(g2Url, 1200)} 1200w`;
                else s2.removeAttribute('srcset');
              }
              const s2Btn = root.querySelector('#feature-gallery-02 [data-zoom-src]');
              if (s2Btn) s2Btn.setAttribute('data-zoom-src', imgW(g2Url, 1600));
              const th2 = root.querySelectorAll('.gallery-thumbnails button img')[1];
              if (th2) th2.src = imgW(g2Url, 160);
            }
            const p3d = root.querySelector('#eu-hero-360-host .js-360-poster-preview');
            if (p3d && pickedMeta.poster3d) p3d.src = imgW(resolveAsset(pickedMeta.poster3d), 1200);
            if (studio3d?.setAccentColor && pickedMeta.accentHex) studio3d.setAccentColor(pickedMeta.accentHex);
          });
        });
      } else {
        variantSlot.innerHTML = `<div style="font-size:12px;color:#475569;margin:8px 0 4px;"><strong style="color:#0f172a;">${isEn ? 'Variant:' : 'Ausführung:'}</strong> ${isEn ? model.variantLabelEn : model.variantLabelDe}</div>`;
      }
    }

    // 3. Populate Hero Meta, KPIs, Gallery, Bento, Prep, Comparison, Specs, Box, Manuals, FAQ
    const meta = activeA20Meta();
    const specLine = root.querySelector('.product-spec-line');
    if (specLine && model.specLineDe) specLine.textContent = isEn ? model.specLineEn : model.specLineDe;

    const kpiStrip = root.querySelector('.eu-spec-strip');
    if (kpiStrip && Array.isArray(model.kpis)) {
      kpiStrip.innerHTML = model.kpis.map((item) => `
        <div class="eu-spec-cell" role="listitem">
          <span class="eu-spec-cell__val">${item.val || (isEn ? item.valEn : item.valDe)}</span>
          <span class="eu-spec-cell__lbl">${isEn ? item.en : item.de}</span>
        </div>`).join('');
    }

    const hlList = root.querySelector('#product-highlights');
    if (hlList) {
      const chips = isEn ? model.chipsEn : model.chipsDe;
      hlList.innerHTML = chips.map((c) => `<li>${c}</li>`).join('');
    }

    // Gallery Slides + Thumbs + Dots
    const photosModeBtn = root.querySelector('[data-gallery-mode="photos"]');
    if (photosModeBtn) {
      photosModeBtn.textContent = `${isEn ? 'Photos' : 'Fotos'} (${model.gallery.length})`;
    }
    const track = root.querySelector('#pair-gallery');
    const thumbBar = root.querySelector('.gallery-thumbnails');
    const dotsBar = root.querySelector('#gallery-dots');
    if (track) {
      track.innerHTML = model.gallery.map((g, idx) => {
        const src = resolveAsset(
          idx === 0 && meta?.gallery01 ? meta.gallery01 :
          (idx === 1 && meta?.gallery02 ? meta.gallery02 : g.src)
        );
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
              <button class="image-button" type="button" data-zoom-trigger data-zoom-src="${imgW(src, 1600)}" data-zoom-title="${model.modelCode} — ${isEn ? g.badgeEn : g.badgeDe}">
                <img src="${imgW(src, 800)}"${imgSrcset(src, [480, 800, 1200])} sizes="(max-width: 960px) 100vw, 55vw" width="1200" height="1200" alt="${isEn ? g.altEn : g.altDe}" ${idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">
                ${badges}${cards}${pins}
                <span class="zoom-label" aria-hidden="true">${isEn ? 'Zoom +' : 'Zoom +'}</span>
              </button>
            </div>
          </article>`;
      }).join('');
    }
    if (thumbBar) {
      thumbBar.innerHTML = model.gallery.map((g, idx) => {
        const src = resolveAsset(
          idx === 0 && meta?.gallery01 ? meta.gallery01 :
          (idx === 1 && meta?.gallery02 ? meta.gallery02 : g.thumb)
        );
        return `<button type="button" data-carousel-tab="${idx}" aria-pressed="${idx === 0 ? 'true' : 'false'}" aria-label="${isEn ? g.badgeEn : g.badgeDe}"><img src="${imgW(src, 160)}" alt="" width="88" height="88" loading="lazy" decoding="async"></button>`;
      }).join('');
    }
    if (dotsBar) {
      dotsBar.innerHTML = model.gallery.map((_, idx) => `<button type="button" class="dot${idx === 0 ? ' active' : ''}" data-dot="${idx}" aria-label="Slide ${idx + 1}"></button>`).join('');
    }

    // Bento + Prep + Specs + Box + Manuals + FAQ
    const b = model.bento;
    const bentoWrap = root.querySelector('#showcase-bento');
    if (bentoWrap && b) {
      const heroImgUrl = resolveAsset(b.heroImg);
      const boxImgUrl = resolveAsset(b.boxImg);
      bentoWrap.innerHTML = `
        <article class="eu-bento-hero">
          <div class="eu-bento-hero__media">
            <button type="button" data-zoom-trigger data-zoom-src="${imgW(heroImgUrl, 1600)}" data-zoom-title="${model.modelCode}">
              <img src="${imgW(heroImgUrl, 1080)}"${imgSrcset(heroImgUrl, [640, 1080, 1600])} sizes="(max-width: 960px) 100vw, 1140px" width="1600" height="900" alt="SuntNeew ${model.modelCode}" loading="lazy" decoding="async" draggable="false">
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
        <div class="eu-bento-grid-3">
          ${b.cards.map((c) => {
            const cUrl = resolveAsset(c.img);
            return `
              <article class="eu-bento-card">
                <div class="eu-bento-card__top">
                  <span class="eu-bento-card__kicker">${isEn ? c.kickEn : c.kickDe}</span>
                  <h3>${isEn ? c.titleEn : c.titleDe}</h3>
                  <p>${isEn ? c.bodyEn : c.bodyDe}</p>
                </div>
                <div class="eu-bento-card__media eu-bento-card__media--scene">
                  <button type="button" data-zoom-trigger data-zoom-src="${imgW(cUrl, 1600)}" data-zoom-title="${model.modelCode} — ${isEn ? c.titleEn : c.titleDe}">
                    <img src="${imgW(cUrl, 800)}"${imgSrcset(cUrl, [480, 800, 1200])} sizes="(max-width: 767px) 100vw, 50vw" width="1200" height="800" alt="${isEn ? c.titleEn : c.titleDe}" loading="lazy" decoding="async" draggable="false">
                    <span class="eu-media-badge"><span class="js-360-pill-dot" aria-hidden="true"></span><span>${isEn ? c.pillEn : c.pillDe}</span></span>
                  </button>
                </div>
              </article>`;
          }).join('')}
        </div>
        <div class="eu-bento-grid-2">
          <article class="eu-bento-dark">
            <div>
              <span class="eu-bento-card__kicker">${isEn ? 'SAFETY & EU COMPLIANCE' : 'SICHERHEIT & EU-KONFORMITÄT'}</span>
              <h3>${isEn ? b.darkTitleEn : b.darkTitleDe}</h3>
              <p>${isEn ? b.darkBodyEn : b.darkBodyDe}</p>
            </div>
            <div class="eu-bento-dark__visual">
              <img src="${imgW('https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-safety-macro.webp?v=1797305818', 800)}"${imgSrcset('https://cdn.shopify.com/s/files/1/0821/1428/1621/files/sn-jump-safety-macro.webp?v=1797305818', [480, 800, 1200])} sizes="(max-width: 960px) 100vw, 55vw" width="1200" height="675" alt="SuntNeew ${model.modelCode} smart clamp protection architecture" loading="lazy" decoding="async" draggable="false">
              <div class="eu-bento-dark__chips">
                <span class="eu-bento-dark__chip">${isEn ? 'Smart Clamp Protection' : 'Smart-Klemmen-Schutz'}</span>
                <span class="eu-bento-dark__chip">${isEn ? 'Reverse-Polarity & Short Lock' : 'Verpolungs- & Kurzschlusssperre'}</span>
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
              <h3>${isEn ? b.boxTitleEn : b.boxTitleDe}</h3>
              <p>${isEn ? b.boxBodyEn : b.boxBodyDe}</p>
            </div>
            <div class="eu-bento-card__media">
              <button type="button" data-zoom-trigger data-zoom-src="${imgW(boxImgUrl, 1600)}" data-zoom-title="${model.modelCode} — ${isEn ? 'In the Box' : 'Lieferumfang'}">
                <img src="${imgW(boxImgUrl, 800)}"${imgSrcset(boxImgUrl, [480, 800, 1200])} sizes="(max-width: 767px) 100vw, 50vw" width="1200" height="1200" alt="SuntNeew ${model.modelCode}" loading="lazy" decoding="async" draggable="false">
              </button>
            </div>
          </article>
        </div>`;
    }

    // Option C Video Hub (Dedicated Videos Tab: Landscape Hero + 9:16 Shorts Rail + Lightbox)
    const videos = Array.isArray(model.videos) ? model.videos : [];
    const videoTabLink = root.querySelector('[data-pdp-tab="videos"]');
    const videoCountEl = root.querySelector('[data-sn-video-count]');
    const videoWrap = root.querySelector('#showcase-videos');
    const videoDlg = document.getElementById('sn-jump-video-dialog');
    const videoDlgShell = videoDlg?.querySelector('.eu-video-dialog__shell');
    const videoDlgStage = document.getElementById('sn-jump-video-dialog-stage');
    const videoDlgTag = document.getElementById('sn-jump-video-dialog-tag');
    const videoDlgTitle = document.getElementById('sn-jump-video-dialog-title');
    const videoDlgDesc = document.getElementById('sn-jump-video-dialog-desc');
    const videoDlgCounter = document.getElementById('sn-jump-video-dialog-counter');
    const videoDlgPrev = document.getElementById('sn-jump-video-prev');
    const videoDlgNext = document.getElementById('sn-jump-video-next');

    let activeFilter = 'all';
    let currentFiltered = videos;
    let activeDialogIdx = 0;

    if (videoTabLink) videoTabLink.hidden = !videos.length;
    if (videoCountEl) videoCountEl.textContent = videos.length ? String(videos.length) : '';

    function closeVideoDialog() {
      if (videoDlg?.open && typeof videoDlg.close === 'function') videoDlg.close();
      if (videoDlgStage) {
        const playing = videoDlgStage.querySelector('video');
        if (playing && !playing.paused) playing.pause();
        videoDlgStage.innerHTML = '';
      }
    }

    function renderDialogVideo(idx) {
      if (!currentFiltered.length || !videoDlg || !videoDlgStage) return;
      activeDialogIdx = ((idx % currentFiltered.length) + currentFiltered.length) % currentFiltered.length;
      const item = currentFiltered[activeDialogIdx];
      const tag = isEn ? item.tagEn : item.tagDe;
      const title = isEn ? item.titleEn : item.titleDe;
      const body = isEn ? item.bodyEn : item.bodyDe;
      const posterUrl = resolveAsset(item.poster);

      if (videoDlgShell) videoDlgShell.classList.toggle('is-portrait', Boolean(item.portrait));
      if (videoDlgTag) videoDlgTag.textContent = item.duration ? `${tag} · ${item.duration}` : tag;
      if (videoDlgTitle) videoDlgTitle.textContent = title;
      if (videoDlgDesc) videoDlgDesc.textContent = body;
      if (videoDlgCounter) videoDlgCounter.textContent = `${activeDialogIdx + 1} / ${currentFiltered.length}`;
      const multi = currentFiltered.length > 1;
      if (videoDlgPrev) videoDlgPrev.hidden = !multi;
      if (videoDlgNext) videoDlgNext.hidden = !multi;

      root.querySelectorAll('video').forEach((other) => { if (!other.paused) other.pause(); });
      videoDlgStage.innerHTML = `<video class="eu-video-dialog__player" controls autoplay playsinline preload="auto" controlslist="nodownload noplaybackrate noremoteplayback" disablepictureinpicture${posterUrl ? ` poster="${posterUrl}"` : ''}><source src="${item.url}" type="video/mp4"></video>`;
    }

    function openVideoDialog(idx) {
      if (!videoDlg) return;
      renderDialogVideo(idx);
      if (!videoDlg.open && typeof videoDlg.showModal === 'function') videoDlg.showModal();
    }

    document.getElementById('sn-jump-video-dialog-close')?.addEventListener('click', closeVideoDialog);
    videoDlgPrev?.addEventListener('click', () => renderDialogVideo(activeDialogIdx - 1));
    videoDlgNext?.addEventListener('click', () => renderDialogVideo(activeDialogIdx + 1));
    videoDlg?.addEventListener('click', (e) => { if (e.target === videoDlg) closeVideoDialog(); });
    videoDlg?.addEventListener('close', () => {
      if (videoDlgStage) {
        const playing = videoDlgStage.querySelector('video');
        if (playing && !playing.paused) playing.pause();
        videoDlgStage.innerHTML = '';
      }
    });
    document.addEventListener('keydown', (e) => {
      if (!videoDlg?.open || currentFiltered.length <= 1) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); renderDialogVideo(activeDialogIdx - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); renderDialogVideo(activeDialogIdx + 1); }
    });

    function renderVideoCard(v, filteredIdx, layout) {
      const posterUrl = resolveAsset(v.poster);
      const tag = isEn ? v.tagEn : v.tagDe;
      const title = isEn ? v.titleEn : v.titleDe;
      const body = isEn ? v.bodyEn : v.bodyDe;
      const isSingleHero = layout === 'single';
      const isShort = layout === 'short';
      const sizes = isShort
        ? '(max-width: 639px) 66vw, (max-width: 959px) 33vw, 280px'
        : isSingleHero
          ? '(max-width: 959px) 100vw, 760px'
          : '(max-width: 767px) 100vw, 560px';

      if (isSingleHero) {
        return `
          <article class="eu-vh-card eu-vh-card--hero" data-video-idx="${filteredIdx}">
            <div class="eu-vh-card__media eu-vh-card__media--landscape">
              <button type="button" class="eu-vh-trigger" data-video-open="${filteredIdx}" aria-label="${title}">
                <img src="${imgW(posterUrl, 1080)}"${imgSrcset(posterUrl, [640, 1080])} sizes="${sizes}" alt="${title}" loading="lazy" decoding="async" draggable="false">
                <span class="eu-vh-tag">${tag}</span>
                ${v.duration ? `<span class="eu-vh-dur">${v.duration}</span>` : ''}
                <span class="eu-vh-play" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.86-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>
                </span>
              </button>
            </div>
            <div class="eu-vh-card__body eu-vh-card__body--hero">
              <span class="eu-vh-hero-kicker">${tag}${v.duration ? ` · ${v.duration}` : ''}</span>
              <h3>${title}</h3>
              <p>${body}</p>
              <button type="button" class="eu-vh-watch-btn" data-video-open="${filteredIdx}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.86-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>
                <span>${isEn ? 'Watch video' : 'Video abspielen'}</span>
              </button>
            </div>
          </article>`;
      }

      const kicker = (isEn ? v.kickerEn : v.kickerDe) || tag;
      const coverTitle = (isEn ? v.coverTitleEn : v.coverTitleDe) || title;

      return `
        <article class="eu-vh-card ${isShort ? 'eu-vh-card--short' : 'eu-vh-card--landscape'}" data-video-idx="${filteredIdx}">
          <div class="eu-vh-card__media ${isShort ? 'eu-vh-card__media--portrait' : 'eu-vh-card__media--landscape'}">
            <button type="button" class="eu-vh-trigger" data-video-open="${filteredIdx}" aria-label="${title}">
              <img src="${imgW(posterUrl, 800)}"${imgSrcset(posterUrl, [480, 800])} sizes="${sizes}" alt="${title}" loading="lazy" decoding="async" draggable="false">
              <span class="eu-vh-tag">${tag}</span>
              ${v.duration ? `<span class="eu-vh-dur">${v.duration}</span>` : ''}
              <span class="eu-vh-play" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.86-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>
              </span>
              <span class="eu-vh-cover-overlay">
                <span class="eu-vh-cover-kicker">${kicker}</span>
                <strong class="eu-vh-cover-title">${coverTitle}</strong>
              </span>
            </button>
          </div>
          <div class="eu-vh-card__body">
            <p>${body}</p>
          </div>
        </article>`;
    }

    function renderVideoHub() {
      if (!videoWrap) return;
      if (!videos.length) {
        videoWrap.hidden = true;
        videoWrap.innerHTML = '';
        return;
      }
      videoWrap.hidden = false;

      const catDefs = [
        { id: 'official', de: 'Produktfilm & Demo', en: 'Official & Demo' },
        { id: 'tests', de: 'Praxistests', en: 'Field Tests' },
        { id: 'reviews', de: 'Echte Einsätze', en: 'Owner Clips' },
      ];
      const availableCats = catDefs.filter((c) => videos.some((v) => v.category === c.id));
      const showFilters = videos.length >= 4 && availableCats.length >= 2;
      if (!showFilters || (activeFilter !== 'all' && !availableCats.some((c) => c.id === activeFilter))) {
        activeFilter = 'all';
      }

      currentFiltered = activeFilter === 'all'
        ? videos
        : videos.filter((v) => v.category === activeFilter);

      const indexed = currentFiltered.map((v, idx) => ({ v, idx }));
      const landscape = indexed.filter((entry) => !entry.v.portrait);
      const portrait = indexed.filter((entry) => entry.v.portrait);
      const bothTiers = landscape.length > 0 && portrait.length > 0;

      const filterHtml = showFilters ? `
        <div class="eu-vh-filters" role="group" aria-label="${isEn ? 'Filter videos by topic' : 'Videos nach Thema filtern'}">
          <button type="button" class="eu-vh-filter${activeFilter === 'all' ? ' is-active' : ''}" data-video-filter="all" aria-pressed="${activeFilter === 'all'}">${isEn ? 'All' : 'Alle'} (${videos.length})</button>
          ${availableCats.map((c) => {
            const cnt = videos.filter((v) => v.category === c.id).length;
            const on = activeFilter === c.id;
            return `<button type="button" class="eu-vh-filter${on ? ' is-active' : ''}" data-video-filter="${c.id}" aria-pressed="${on}">${isEn ? c.en : c.de} (${cnt})</button>`;
          }).join('')}
        </div>` : '';

      const landscapeHtml = landscape.length ? `
        <div class="eu-vh-group">
          ${bothTiers ? `
            <div class="eu-vh-group__head">
              <span class="eu-vh-group__label">${isEn ? 'OFFICIAL FILMS & WALKTHROUGHS' : 'OFFIZIELLE VIDEOS & DEMOS'}</span>
            </div>` : ''}
          <div class="eu-vh-landscape${landscape.length === 1 ? ' is-single' : ''}">
            ${landscape.map((entry) => renderVideoCard(entry.v, entry.idx, landscape.length === 1 ? 'single' : 'landscape')).join('')}
          </div>
        </div>` : '';

      const portraitHtml = portrait.length ? `
        <div class="eu-vh-group">
          <div class="eu-vh-group__head">
            <span class="eu-vh-group__label">${isEn ? 'REAL-WORLD CLIPS & SHORTS' : 'PRAXISTESTS & KURZVIDEOS'}</span>
            <span class="eu-vh-swipe-hint">${isEn ? 'Swipe →' : 'Wischen →'}</span>
          </div>
          <div class="eu-vh-shorts" data-count="${portrait.length}">
            ${portrait.map((entry) => renderVideoCard(entry.v, entry.idx, 'short')).join('')}
          </div>
        </div>` : '';

      videoWrap.innerHTML = `
        <div class="eu-vh-head">
          <div>
            <p class="eyebrow">${isEn ? 'VIDEO LIBRARY' : 'VIDEOTHEK'}</p>
            <h2>${isEn ? `See ${model.modelCode} in real-world action.` : `${model.modelCode} im echten Einsatz.`}</h2>
          </div>
          ${filterHtml}
        </div>
        ${landscapeHtml}
        ${portraitHtml}`;

      videoWrap.querySelectorAll('[data-video-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFilter = btn.getAttribute('data-video-filter') || 'all';
          renderVideoHub();
        });
      });
      videoWrap.querySelectorAll('[data-video-open]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-video-open'));
          openVideoDialog(idx);
        });
      });
    }

    renderVideoHub();

    const prepIntro = root.querySelector('#before-use .section-intro');
    if (prepIntro) prepIntro.textContent = isEn ? model.prep.introEn : model.prep.introDe;
    const prepGrid = root.querySelector('#before-use .preparation-grid');
    if (prepGrid) {
      prepGrid.innerHTML = model.prep.steps.map((st, idx) =>
        `<article><span class="step-number">0${idx + 1}</span><h3>${isEn ? st.tEn : st.tDe}</h3><p>${isEn ? st.dEn : st.dDe}</p></article>`
      ).join('');
    }

    const specTable = root.querySelector('#specs .spec-table');
    if (specTable) specTable.innerHTML = model.specs.map((s) => `<div><dt>${isEn ? s.kEn : s.kDe}</dt><dd>${isEn ? s.vEn : s.vDe}</dd></div>`).join('');

    const pkgList = root.querySelector('#box .package-list');
    if (pkgList) {
      pkgList.innerHTML = (isEn ? model.boxItemsEn : model.boxItemsDe).map((it, i) => `<li><span class="item-number">0${i + 1}</span><span>${it}</span></li>`).join('');
    }
    const boxBtn = root.querySelector('#box [data-zoom-trigger]');
    const boxImg = root.querySelector('#box img');
    const resolvedBoxImg = resolveAsset(model.bento.boxImg);
    if (boxBtn) boxBtn.setAttribute('data-zoom-src', resolvedBoxImg);
    if (boxImg) boxImg.src = resolvedBoxImg;

    const manPdf = root.querySelector('#manuals a[data-sn-manual-link]');
    if (manPdf) manPdf.href = model.manualUrl;
    const manActions = root.querySelector('#manuals .sn-manual-card__actions');
    if (manActions && Array.isArray(model.extraDocs)) {
      model.extraDocs.forEach((doc) => {
        const a = document.createElement('a');
        a.className = 'sn-btn sn-btn--secondary';
        a.href = doc.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = isEn ? doc.labelEn : doc.labelDe;
        manActions.appendChild(a);
      });
    }

    const faqList = root.querySelector('#faq .sn-faq-list');
    if (faqList) {
      faqList.innerHTML = model.faqs.map((f, i) => `
        <details${i === 0 ? ' open' : ''}>
          <summary>${isEn ? f.qEn : f.qDe}</summary>
          <div class="faq-answer"><p>${isEn ? f.aEn : f.aDe}</p></div>
        </details>`).join('');
    }

    // Highlight active comparison column
    const cmpOrder = ['b21ap', 'c2', 'm7', 'a3', 'u32', 'a20', 'u23', 'oj02', 'kb700'];
    const targetCol = cmpOrder.indexOf(key) + 1;
    const cmpTable = root.querySelector('#compare .eu-compare-table');
    if (cmpTable && targetCol > 0) {
      cmpTable.querySelectorAll('tr').forEach((tr) => {
        Array.from(tr.children).forEach((cell, cIdx) => {
          cell.classList.toggle('is-current-col', cIdx === targetCol);
          const badge = cell.querySelector('.eu-compare-badge');
          if (badge) badge.hidden = cIdx !== targetCol;
        });
      });
    }

    // Fit check
    const fitRes = root.querySelector('#eu-fit-result');
    function evalFit(vType) {
      root.querySelectorAll('#eu-fit-check [data-fit]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.fit === vType ? 'true' : 'false'));
      if (!fitRes) return;
      const gas = String(model.limits.gasL).replace('.', ',');
      const diesel = String(model.limits.dieselL).replace('.', ',');
      const ok = vType !== 'lkw' && (vType !== 'van' || model.limits.dieselL >= 5.0);
      fitRes.className = 'eu-fit-result ' + (vType === 'lkw' ? 'is-warn' : 'is-ok');
      if (vType === 'lkw') {
        fitRes.textContent = isEn ? `✕ Not for 24V — ${model.modelCode} supports 12V vehicles only.` : `✕ Nicht für 24V — ${model.modelCode} ist ausschließlich für 12V ausgelegt.`;
      } else if (vType === 'suv') {
        fitRes.textContent = isEn ? `✓ Fits — supports 12V diesel engines up to ${model.limits.dieselL}L.` : `✓ Passend — 12V-Diesel bis ${diesel} L Hubraum direkt unterstützt.`;
      } else if (vType === 'van' && !ok) {
        fitRes.textContent = isEn ? `ⓘ Note — covers compact vans up to ${model.limits.dieselL}L diesel (C2/A3 for 5.0L+).` : `ⓘ Hinweis — für kompakte 12V-Vans bis ${diesel} L Diesel (ab 5,0 L Diesel: C2 oder A3).`;
      } else {
        fitRes.textContent = isEn ? `✓ Fits — ${model.modelCode} supports 12V petrol up to ${model.limits.gasL}L & diesel up to ${model.limits.dieselL}L.` : `✓ Passend — ${model.modelCode} unterstützt 12V Benzin bis ${gas} L & Diesel bis ${diesel} L.`;
      }
    }
    root.querySelectorAll('#eu-fit-check [data-fit]').forEach((b) => b.addEventListener('click', () => evalFit(b.dataset.fit)));
    evalFit('pkw');

    // Carousel navigation + lightbox + tabs + sticky bar + 3D toggle
    let curSlide = 0;
    const totalSlides = model.gallery.length;
    function syncSlideIndicators() {
      root.querySelectorAll('.gallery-thumbnails button').forEach((b, i) => b.setAttribute('aria-pressed', i === curSlide ? 'true' : 'false'));
      root.querySelectorAll('#gallery-dots .dot').forEach((d, i) => d.classList.toggle('active', i === curSlide));
    }
    function goSlide(n) {
      curSlide = ((n % totalSlides) + totalSlides) % totalSlides;
      if (track) {
        const cards = track.querySelectorAll('.feature-card');
        const target = cards[curSlide];
        if (target && typeof track.scrollTo === 'function') {
          track.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
        }
      }
      syncSlideIndicators();
    }
    if (track) {
      let scrollTimer = null;
      track.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const w = track.clientWidth || 1;
          const idx = Math.max(0, Math.min(totalSlides - 1, Math.round(track.scrollLeft / w)));
          if (idx !== curSlide) {
            curSlide = idx;
            syncSlideIndicators();
          }
        }, 60);
      }, { passive: true });
    }
    root.querySelectorAll('.assurance-close').forEach((b) => {
      b.addEventListener('click', () => b.closest('details')?.removeAttribute('open'));
    });
    root.querySelector('#gallery-prev')?.addEventListener('click', () => goSlide(curSlide - 1));
    root.querySelector('#gallery-next')?.addEventListener('click', () => goSlide(curSlide + 1));
    root.querySelectorAll('.gallery-thumbnails button').forEach((b, i) => b.addEventListener('click', () => goSlide(i)));
    root.querySelectorAll('#gallery-dots .dot').forEach((d, i) => d.addEventListener('click', () => goSlide(i)));

    let orbitScriptPromise = null;
    let dracoPromise = null;
    let hero3dToken = 0;

    function loadOrbit3DScript(url) {
      if (typeof window.initJumpStarter3DViewer === 'function') return Promise.resolve();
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

    // 3D & Video Mode Toggle
    const gPair = root.querySelector('.gallery-pair');
    const panel3d = root.querySelector('#eu-hero-3d-panel');
    const host3d = root.querySelector('#eu-hero-360-host');
    const panelVideo = root.querySelector('#eu-hero-video-panel');
    const hostVideo = root.querySelector('#eu-hero-video-host');
    const capVideo = root.querySelector('#eu-hero-video-caption');
    const gHelp = root.querySelector('#gallery-help-caption');
    const modeBtns = root.querySelectorAll('[data-gallery-mode]');
    const warmJump3D = () => {
      if (!model.studio3d) return;
      if (cfg.orbit3dUrl) loadOrbit3DScript(cfg.orbit3dUrl).catch(() => {});
      if (cfg.dracoJsUrl && (cfg.dracoWasmUrl || cfg.dracoWasmTxtUrl)) {
        resolveSelfHostedDraco(cfg.dracoJsUrl, cfg.dracoWasmTxtUrl, cfg.dracoWasmUrl).catch(() => {});
      }
    };
    root.querySelectorAll('[data-gallery-mode="3d"]').forEach((el) => {
      el.addEventListener('pointerenter', warmJump3D, { once: true });
      el.addEventListener('focus', warmJump3D, { once: true });
    });
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', async () => {
        const mode = btn.dataset.galleryMode || 'photos';
        const is3d = mode === '3d';
        const isVideo = mode === 'video';
        modeBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        if (gPair) gPair.hidden = is3d || isVideo;
        if (gHelp) gHelp.hidden = is3d || isVideo;
        if (panel3d) panel3d.hidden = !is3d;
        if (panelVideo) panelVideo.hidden = !isVideo;
        if (is3d && studio3d) {
          studio3d.resume?.();
        } else if (!is3d) {
          studio3d?.pause?.();
        }
        if (!isVideo && hostVideo) {
          const existingVid = hostVideo.querySelector('video');
          if (existingVid && !existingVid.paused) existingVid.pause();
        }
        if (isVideo && model.heroVideo && hostVideo) {
          root.querySelectorAll('video').forEach((other) => {
            if (!hostVideo.contains(other) && !other.paused) other.pause();
          });
          let vidEl = hostVideo.querySelector('video');
          if (!vidEl) {
            const hv = model.heroVideo;
            const posterUrl = resolveAsset(hv.poster);
            hostVideo.innerHTML = `<video class="eu-hero-video-el" controls playsinline preload="metadata"${posterUrl ? ` poster="${posterUrl}"` : ''}><source src="${hv.url}" type="video/mp4"></video>`;
            vidEl = hostVideo.querySelector('video');
            if (capVideo) capVideo.textContent = isEn ? hv.captionEn : hv.captionDe;
            if (vidEl && 'IntersectionObserver' in window) {
              new IntersectionObserver((entries) => {
                if (entries[0] && !entries[0].isIntersecting && !vidEl.paused) vidEl.pause();
              }, { threshold: 0.15 }).observe(panelVideo || hostVideo);
            }
          }
          const playPromise = vidEl?.play?.();
          if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => {});
        }
        if (is3d && model.studio3d && !studio3d && host3d) {
          const token = ++hero3dToken;
          host3d.innerHTML = `<div style="display:grid;place-items:center;height:100%;min-height:320px;color:#52525b;font-size:13px;font-weight:500">${isEn ? 'Loading interactive 3D view\u2026' : 'Interaktive 3D-Ansicht wird geladen\u2026'}</div>`;
          try {
            const [, resolvedDraco] = await Promise.all([
              loadOrbit3DScript(cfg.orbit3dUrl),
              resolveSelfHostedDraco(cfg.dracoJsUrl, cfg.dracoWasmTxtUrl, cfg.dracoWasmUrl),
            ]);
            if (token !== hero3dToken || panel3d?.hidden || studio3d) return;
            if (typeof window.initJumpStarter3DViewer !== 'function') throw new Error('Jump 3D viewer missing');
            const glbUrl = cfg.glbUrl || resolveAsset(model.studio3d.glbUrl);
            const posterUrl = imgW(resolveAsset(meta?.poster3d || model.studio3d.posterUrl), 1200);
            host3d.innerHTML = '';
            studio3d = window.initJumpStarter3DViewer({
              mount: host3d,
              glbUrl,
              posterUrl,
              dracoPath: resolvedDraco,
              lang,
              accentColor: meta?.accentHex || null,
              dims: model.studio3d.dims,
            });
          } catch (err) {
            console.error('Jump 3D load error:', err);
            if (token === hero3dToken) {
              host3d.innerHTML = `<div style="display:grid;place-items:center;height:100%;min-height:320px;color:#71717a;font-size:13px">${isEn ? '3D view unavailable.' : '3D-Ansicht konnte nicht geladen werden.'}</div>`;
            }
          }
        }
      });
    });

    // Lightbox dialog
    const dlg = document.getElementById('sn-jump-image-dialog');
    const dlgImg = document.getElementById('sn-jump-dialog-img');
    const dlgTitle = document.getElementById('sn-jump-dialog-title');
    root.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-zoom-trigger]');
      if (!trigger || !dlg || !dlgImg) return;
      dlgImg.src = trigger.getAttribute('data-zoom-src') || '';
      if (dlgTitle) dlgTitle.textContent = trigger.getAttribute('data-zoom-title') || `SuntNeew ${model.modelCode}`;
      if (typeof dlg.showModal === 'function') dlg.showModal();
    });
    document.getElementById('sn-jump-dialog-close')?.addEventListener('click', () => dlg?.close());

    // Tab switching
    const tabLinks = root.querySelectorAll('[data-pdp-tab]');
    const tabPanels = root.querySelectorAll('[data-tab-panel]');
    function switchTab(id) {
      if (id === 'videos' && !videos.length) return;
      if (id !== 'videos') {
        closeVideoDialog();
        videoWrap?.querySelectorAll('video').forEach((v) => { if (!v.paused) v.pause(); });
      }
      tabLinks.forEach((a) => {
        const on = a.dataset.pdpTab === id;
        a.classList.toggle('active', on);
        a.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      tabPanels.forEach((p) => { p.hidden = p.dataset.tabPanel !== id; });
    }
    tabLinks.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); switchTab(a.dataset.pdpTab); }));
    root.querySelectorAll('[data-jump-tab]').forEach((el) => el.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(el.dataset.jumpTab);
      root.querySelector('.product-nav')?.scrollIntoView({ behavior: 'smooth' });
    }));

    function syncTabFromHash() {
      const h = (window.location.hash || '').toLowerCase();
      const map = {
        '#videos': 'videos',
        '#specs': 'specs',
        '#box': 'box',
        '#manuals': 'manuals',
        '#faq': 'faq',
        '#features': 'features',
      };
      const targetTab = map[h];
      if (!targetTab) return;
      if (targetTab === 'videos' && !videos.length) return;
      switchTab(targetTab);
      root.querySelector('.product-nav')?.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(syncTabFromHash, 120);
    window.addEventListener('hashchange', syncTabFromHash);

    // Quantity & Live Shopify Ajax Cart
    let qty = 1;
    let adding = false;
    const qtyInput = root.querySelector('#qty-input');
    const feedback = root.querySelector('#cart-feedback');
    const feedbackTxt = root.querySelector('#cart-feedback-text');
    root.querySelector('#qty-minus')?.addEventListener('click', () => { qty = Math.max(1, qty - 1); if (qtyInput) qtyInput.value = String(qty); });
    root.querySelector('#qty-plus')?.addEventListener('click', () => { qty = Math.min(10, qty + 1); if (qtyInput) qtyInput.value = String(qty); });
    root.querySelector('#cart-feedback-close')?.addEventListener('click', () => { if (feedback) feedback.hidden = true; });

    async function handleAdd() {
      const vid = currentVariant?.id;
      if (!vid || (currentVariant && !currentVariant.available) || adding) return;
      adding = true;
      if (atcBtn) atcBtn.disabled = true;
      if (stickyAtcBtn) stickyAtcBtn.disabled = true;
      let ok = false;
      try {
        if (window.SuntNeewCart && typeof window.SuntNeewCart.add === 'function') {
          ok = await window.SuntNeewCart.add(vid, qty);
        } else {
          const r = await fetch(cfg.cartAddUrl || '/cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ items: [{ id: vid, quantity: qty }] }),
          });
          ok = r.ok;
          if (ok) document.documentElement.dispatchEvent(new CustomEvent('cart:refresh', { bubbles: true }));
        }
      } catch (_) { ok = false; }
      if (feedback && feedbackTxt) {
        feedbackTxt.textContent = ok
          ? (isEn ? `Added ${qty}× SuntNeew ${model.modelCode} to EU bag.` : `${qty}× SuntNeew ${model.modelCode} zum EU-Warenkorb hinzugefügt.`)
          : (isEn ? 'Could not add to bag. Please retry.' : 'Konnte nicht hinzugefügt werden. Bitte erneut versuchen.');
        feedback.hidden = false;
      }
      adding = false;
      syncBuyState();
    }

    root.querySelector('#buy-form')?.addEventListener('submit', (e) => { e.preventDefault(); handleAdd(); });
    stickyAtcBtn?.addEventListener('click', handleAdd);

    // Sticky bar observer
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

    renderVariants();
    syncBuyState();
  }

  document.querySelectorAll('[data-sn-jump-eu-pdp]').forEach(bootJumpPdp);
})();
