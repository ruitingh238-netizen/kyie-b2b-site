export type ProductCategory =
  | "All"
  | "Drills"
  | "Grinding & Cutting Tools"
  | "Sanders & Polishers"
  | "Drywall & Wall Sanders"
  | "Multi-Tools & Bench Grinders"
  | "Mixers"
  | "Garden Tools";

export type NonAllCategory = Exclude<ProductCategory, "All">;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Drills",
  "Grinding & Cutting Tools",
  "Sanders & Polishers",
  "Drywall & Wall Sanders",
  "Multi-Tools & Bench Grinders",
  "Mixers",
  "Garden Tools",
];

export interface SpecRow {
  label: string;
  value: string;
}

export interface Product {
  model: string;
  name: string;
  shortName: string;
  category: NonAllCategory;
  isFeatured: boolean;
  image: string;
  powerHighlight: string;
  voltageHighlight: string;
  speedHighlight: string;
  certifications: string[];
  certificateNo?: string;
  packingSize: string;
  packingQty: string;
  netGrossWeight: string;
  summary: string;
  keyFeatures: string[];
  includedAccessories: string[];
  specs: SpecRow[];
  seoTitle: string;
  seoDescription: string;
}

const DEFAULT_OEM_SPEC_ROW: SpecRow = {
  label: "OEM Motor & Cord",
  value: "CCA default (100% Copper optional) / 2m VDE cord",
};

export const ALL_PRODUCTS: Product[] = [
  // ==========================================
  // TOP 5 FEATURED BESTSELLERS
  // ==========================================
  {
    model: "AG12582",
    name: "1200W Variable Speed Angle Grinder",
    shortName: "Angle Grinder",
    category: "Grinding & Cutting Tools",
    isFeatured: true,
    image: "/images/AG12582.jpg",
    powerHighlight: "1,200 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "3,000–12,000 rpm",
    certifications: ["GS", "EMC", "CE"],
    certificateNo: "S1M-DH82-125",
    packingSize: "41 × 28 × 26 cm",
    packingQty: "4 pcs / carton",
    netGrossWeight: "9.5 / 10.5 kg",
    summary:
      "Heavy-duty 125mm corded angle grinder featuring variable speed control, quick spindle lock, and ergonomic non-slip soft-grip body — engineered for European DIY chains and metalworking distributors.",
    keyFeatures: [
      "Lock-on switch for continuous grinding and cutting operation",
      "Variable speed dial (3,000–12,000 rpm) for optimal material control",
      "Spindle lock mechanism for fast, tool-assisted disc exchange",
      "Adjustable auxiliary side handle for left or right-hand stability",
      "Compact housing with non-slip soft-grip for reduced operator fatigue",
    ],
    includedAccessories: ["1 × Adjustable Side Handle", "1 × Pin Spanner"],
    specs: [
      { label: "Model Number", value: "AG12582" },
      { label: "Product Category", value: "Grinding & Cutting Tools" },
      { label: "Certificate No.", value: "S1M-DH82-125 (GS, EMC, CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "1,200 W" },
      { label: "No Load Speed", value: "3,000–12,000 rpm (Variable Speed)" },
      { label: "Grinding Disc Diameter", value: "125 mm" },
      { label: "Packing Size & Qty", value: "41 × 28 × 26 cm / 4 pcs" },
      { label: "N.W. / G.W.", value: "9.5 / 10.5 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "AG12582 1200W Variable Speed Angle Grinder (125mm) — GS/CE OEM | KYIE",
    seoDescription:
      "Factory direct OEM 1200W 125mm variable speed angle grinder Mod. AG12582. GS/CE/EMC certified (S1M-DH82-125), MOQ 500 pcs, FOB Ningbo Port.",
  },
  {
    model: "SD087",
    name: "200W 3-in-1 Multifunction Sander",
    shortName: "3-in-1 Multifunction Sander",
    category: "Sanders & Polishers",
    isFeatured: true,
    image: "/images/SD087.jpg",
    powerHighlight: "200 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "7,000–12,500 rpm",
    certifications: ["GS", "EMC", "CE"],
    certificateNo: "S1B-DH87",
    packingSize: "44 × 32 × 34.5 cm",
    packingQty: "8 pcs / carton",
    netGrossWeight: "12 / 13 kg",
    summary:
      "Versatile 3-in-1 universal sander combining delta, round, and rectangular hook-and-loop base plates with integrated dust box and variable speed — a top seller for European DIY retail promotions.",
    keyFeatures: [
      "3-in-1 universal base system: Delta (148×102mm), Rectangular (185×93mm), and Round (125mm)",
      "Adjustable vibration speed (7,000–12,500 rpm) for wood, paint, and corner finishing",
      "Quick hook-and-loop abrasive fastening system",
      "Integrated removable dust collection box plus external vacuum extraction port",
      "Ergonomic palm & handle soft-grip design for single-hand control",
    ],
    includedAccessories: [
      "1 × Removable Dust Collection Box",
      "1 × External Dust Extraction Adapter",
      "3 × Sanding Sheets (Delta, Round, Rectangular)",
    ],
    specs: [
      { label: "Model Number", value: "SD087" },
      { label: "Product Category", value: "Sanders & Polishers" },
      { label: "Certificate No.", value: "S1B-DH87 (GS, EMC, CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "200 W" },
      { label: "No Load Speed", value: "7,000–12,500 rpm (Variable Speed)" },
      {
        label: "Sanding Pad Sizes",
        value: "Delta 148×102 mm / Rectangular 185×93 mm / Round 125 mm",
      },
      { label: "Packing Size & Qty", value: "44 × 32 × 34.5 cm / 8 pcs" },
      { label: "N.W. / G.W.", value: "12 / 13 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "SD087 200W 3-in-1 Multifunction Sander — GS/CE/EMC OEM | KYIE",
    seoDescription:
      "OEM/ODM 200W 3-in-1 delta, orbital & sheet sander Mod. SD087 with dust box. GS/CE/EMC certified (S1B-DH87), 8 pcs/carton, factory direct from Yongkang.",
  },
  {
    model: "OS081",
    name: "250W Oscillating Multi Functional Tool",
    shortName: "Multi Functional Tool",
    category: "Multi-Tools & Bench Grinders",
    isFeatured: true,
    image: "/images/OS081.jpg",
    powerHighlight: "250 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "22,000 rpm",
    certifications: ["GS", "EMC", "CE"],
    certificateNo: "S1M-DH81-250",
    packingSize: "30 × 22 × 26 cm",
    packingQty: "6 pcs / carton",
    netGrossWeight: "8 / 9 kg",
    summary:
      "Compact 250W oscillating multi-tool delivering 22,000 opm for flush cutting, scraping, and detail sanding across wood, metal, and masonry — complete with a 5-piece starter accessory set.",
    keyFeatures: [
      "High-frequency 22,000 rpm oscillation for clean plunge cuts and renovation tasks",
      "Non-slip soft-grip ergonomic barrel for precision one-handed operation",
      "Versatile multi-material capability across wood, metal, grout, and concrete",
      "Compact 6-pcs master carton layout optimized for high container utilization",
      "Ready-to-retail kit including blades, scraper, and sanding delta plate",
    ],
    includedAccessories: [
      "1 × Plunge Cutting Blade",
      "1 × Round Cutting Blade",
      "1 × Scraping Knife",
      "1 × Delta Sanding Plate",
      "1 × Sanding Sheet",
    ],
    specs: [
      { label: "Model Number", value: "OS081" },
      { label: "Product Category", value: "Multi-Tools & Bench Grinders" },
      { label: "Certificate No.", value: "S1M-DH81-250 (GS, EMC, CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "250 W" },
      { label: "No Load Speed", value: "22,000 rpm" },
      { label: "Packing Size & Qty", value: "30 × 22 × 26 cm / 6 pcs" },
      { label: "N.W. / G.W.", value: "8 / 9 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "OS081 250W Oscillating Multi Functional Tool — GS/CE/EMC OEM | KYIE",
    seoDescription:
      "Factory direct 250W oscillating multi-tool Mod. OS081 with 5-pc blade & sanding kit. Certified GS/CE/EMC (S1M-DH81-250). Ideal for EU DIY chains.",
  },
  {
    model: "WS22581",
    name: "710W Long-Reach Drywall Sander",
    shortName: "Drywall Sander",
    category: "Drywall & Wall Sanders",
    isFeatured: true,
    image: "/images/WS22581.jpg",
    powerHighlight: "710 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "800–1,600 rpm",
    certifications: ["GS", "EMC", "CE"],
    packingSize: "62.5 × 27 × 24 cm",
    packingQty: "1 pc / carton",
    netGrossWeight: "5.5 / 6 kg",
    summary:
      "Professional 710W variable-speed long-reach drywall sander with integrated LED work light, removable edge-sanding segment, and 4m vacuum extraction hose for dust-controlled plasterboard finishing.",
    keyFeatures: [
      "710W variable-speed motor (800–1,600 rpm) tailored for plaster, drywall, and ceiling work",
      "Integrated LED work light reveals surface unevenness in low-light job sites",
      "Removable guard cover segment allows flush sanding right up to wall edges and corners",
      "220 mm hook-and-loop sanding pad (Ø 21.5 cm disc) for rapid abrasive changes",
      "Seamless external vacuum connection with included ~4 m flexible extraction hose",
    ],
    includedAccessories: [
      "1 × Dust Extraction Hose (~4 m)",
      "1 × External Vacuum Adapter",
      "1 × Hexagonal Wrench",
      "6 × Sanding Sheets (Ø 220 mm)",
    ],
    specs: [
      { label: "Model Number", value: "WS22581" },
      { label: "Product Category", value: "Drywall & Wall Sanders" },
      { label: "Certifications", value: "GS, EMC, CE" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "710 W" },
      { label: "No Load Speed", value: "800–1,600 rpm (Variable Speed)" },
      { label: "Disc Dimensions", value: "Ø 21.5 cm (220 mm hook-and-loop pad)" },
      { label: "Packing Size & Qty", value: "62.5 × 27 × 24 cm / 1 pc" },
      { label: "N.W. / G.W.", value: "5.5 / 6 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "WS22581 710W Variable Speed Drywall Sander (220mm) — GS/CE OEM | KYIE",
    seoDescription:
      "Wholesale 710W long-reach drywall & ceiling sander Mod. WS22581 with LED work light and 4m dust hose. GS/CE/EMC compliant, OEM factory direct.",
  },
  {
    model: "CLM3381",
    name: "20V Cordless Lawn Mower (33 cm)",
    shortName: "20V Cordless Lawn Mower",
    category: "Garden Tools",
    isFeatured: true,
    image: "/images/CLM3381.jpg",
    powerHighlight: "20V Cordless",
    voltageHighlight: "33 cm Cut / 32 L",
    speedHighlight: "3,650 rpm",
    certifications: ["GS", "EMC", "CE"],
    packingSize: "63 × 37 × 29 cm",
    packingQty: "1 pc / carton",
    netGrossWeight: "10 / 11 kg",
    summary:
      "Lightweight 20V cordless 33 cm rotary lawn mower featuring 2-in-1 collection and mulching capability, 5-level central cutting height adjustment, and a compact 3-position folding handle for European garden retail.",
    keyFeatures: [
      "2-in-1 mowing versatility with 32 L grass catcher bag and included mulch insert",
      "5-level cutting height adjustment (25–65 mm) suited for small to medium lawns",
      "3-position folding handle enables flat storage and efficient carton packing",
      "Dual-action safety switch prevents accidental start-up",
      "Zero-emission 20V cordless mobility with high-speed 3,650 rpm cutting deck",
    ],
    includedAccessories: ["1 × 32 L Grass Catcher", "1 × Mulch Insert"],
    specs: [
      { label: "Model Number", value: "CLM3381" },
      { label: "Product Category", value: "Garden Tools" },
      { label: "Certifications", value: "GS, EMC, CE" },
      { label: "Rated Voltage", value: "20V Cordless" },
      { label: "Cutting Width", value: "33 cm (330 mm)" },
      { label: "Cutting Height", value: "25–65 mm (5-level adjustment)" },
      { label: "No Load Speed", value: "3,650 rpm" },
      { label: "Grass Catcher Capacity", value: "32 L" },
      { label: "Packing Size & Qty", value: "63 × 37 × 29 cm / 1 pc" },
      { label: "N.W. / G.W.", value: "10 / 11 kg" },
    ],
    seoTitle:
      "CLM3381 20V Cordless Lawn Mower (33cm, 32L) — GS/CE OEM | KYIE",
    seoDescription:
      "OEM 20V cordless lawn mower Mod. CLM3381 with 33cm deck, 5-level height adjustment, 32L catcher & mulching kit. GS/CE/EMC certified.",
  },

  // ==========================================
  // ADDITIONAL 20 OEM MODELS (more_products.txt)
  // ==========================================

  // --- CATEGORY: Drills (3 models) ---
  {
    model: "ID1381",
    name: "500W Impact Drill (13 mm)",
    shortName: "Impact Drill",
    category: "Drills",
    isFeatured: false,
    image: "/images/ID1381.jpg",
    powerHighlight: "500 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "0–3,100 rpm",
    certifications: ["CE", "EMC"],
    certificateNo: "Z1J-DH81-13",
    packingSize: "40 × 27.5 × 24.5 cm",
    packingQty: "6 pcs / carton",
    netGrossWeight: "8.5 / 9.5 kg",
    summary:
      "Compact 500W 13mm corded impact drill with variable speed, forward/reverse selector, and non-slip soft-grip housing — suited for masonry, stone, metal, and wood DIY programs.",
    keyFeatures: [
      "Adjustable electronic rotation speed (0–3,100 rpm) for precision starts",
      "Forward and reverse rotation switch for drilling and screwdriving",
      "360° adjustable auxiliary side handle with integrated depth limiter",
      "Compact, lightweight body with non-slip soft-grip elements",
      "Ideal multi-material performance across concrete, stone, metal, and wood",
    ],
    includedAccessories: [
      "1 × Side Handle",
      "1 × Depth Limiter",
      "1 × Chuck Key",
    ],
    specs: [
      { label: "Model Number", value: "ID1381" },
      { label: "Product Category", value: "Drills" },
      { label: "Certificate No.", value: "Z1J-DH81-13 (CE, EMC)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "500 W" },
      { label: "No Load Speed", value: "0–3,100 rpm" },
      { label: "Chuck Size", value: "13 mm" },
      { label: "Packing Size & Qty", value: "40 × 27.5 × 24.5 cm / 6 pcs" },
      { label: "N.W. / G.W.", value: "8.5 / 9.5 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "ID1381 500W 13mm Impact Drill — CE/EMC OEM Factory | KYIE",
    seoDescription:
      "Factory direct 500W 13mm corded impact drill Mod. ID1381 (Cert. Z1J-DH81-13, CE/EMC). 0-3,100 rpm variable speed, 6 pcs/carton, FOB Ningbo.",
  },
  {
    model: "ID1387",
    name: "750W Impact Drill (13 mm)",
    shortName: "Impact Drill",
    category: "Drills",
    isFeatured: false,
    image: "/images/ID1387.jpg",
    powerHighlight: "750 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "0–3,000 rpm",
    certifications: ["GS", "CE", "EMC"],
    certificateNo: "Z1J-DH87-13",
    packingSize: "41 × 28 × 25 cm",
    packingQty: "6 pcs / carton",
    netGrossWeight: "9 / 10 kg",
    summary:
      "GS/CE/EMC certified 750W high-torque 13mm impact drill built for European DIY chains and hardware wholesalers, featuring variable speed, forward/reverse control, and ergonomic soft-grip.",
    keyFeatures: [
      "Powerful 750W motor with adjustable rotation speed (0–3,000 rpm)",
      "Forward and reverse rotation control for versatile fastening and drilling",
      "Adjustable side handle and depth stop for accurate masonry work",
      "Compact lightweight housing with non-slip soft-grip handle elements",
      "Engineered for concrete, stone, metal, and wood applications",
    ],
    includedAccessories: [
      "1 × Side Handle",
      "1 × Depth Limiter",
      "1 × Chuck Key",
    ],
    specs: [
      { label: "Model Number", value: "ID1387" },
      { label: "Product Category", value: "Drills" },
      { label: "Certificate No.", value: "Z1J-DH87-13 (GS, CE, EMC)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "750 W" },
      { label: "No Load Speed", value: "0–3,000 rpm" },
      { label: "Chuck Size", value: "13 mm" },
      { label: "Packing Size & Qty", value: "41 × 28 × 25 cm / 6 pcs" },
      { label: "N.W. / G.W.", value: "9 / 10 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "ID1387 750W 13mm Impact Drill — GS/CE/EMC OEM | KYIE",
    seoDescription:
      "GS/CE/EMC certified 750W 13mm impact drill Mod. ID1387 (Z1J-DH87-13). Factory direct OEM/ODM supplier in Yongkang, MOQ 500 pcs.",
  },
  {
    model: "ED1081",
    name: "300W 2-Speed Electric Drill (40 Nm)",
    shortName: "2-Speed Electric Drill",
    category: "Drills",
    isFeatured: false,
    image: "/images/ED1081.jpg",
    powerHighlight: "300 W / 40 Nm",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "0–400 / 0–1,600 rpm",
    certifications: ["CE"],
    certificateNo: "J1Z-DH81-10",
    packingSize: "30 × 27 × 45.5 cm",
    packingQty: "8 pcs / carton",
    netGrossWeight: "12 / 13 kg",
    summary:
      "Corded 300W 2-speed electric drill & screwdriver delivering up to 40 Nm torque with quick tool-free switching between drilling and screwing — an economical cordless alternative for EU retail.",
    keyFeatures: [
      "Mechanical 2-speed gearbox (0–400 rpm / 0–1,600 rpm) with variable speed trigger",
      "High 40 Nm max torque for effortless driving and wood/metal drilling",
      "Quick tool-free switch between drilling and screwdriving modes",
      "10 mm chuck in a compact, balanced non-slip soft-grip housing",
      "High-density 8 pcs/carton export packing for container efficiency",
    ],
    includedAccessories: ["2 × Drilling Bits"],
    specs: [
      { label: "Model Number", value: "ED1081" },
      { label: "Product Category", value: "Drills" },
      { label: "Certificate No.", value: "J1Z-DH81-10 (CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "300 W" },
      { label: "Max. Torque", value: "40 Nm" },
      {
        label: "No Load Speed",
        value: "0–400 rpm / 0–1,600 rpm (2-Speed Gearbox)",
      },
      { label: "Chuck Size", value: "10 mm" },
      { label: "Packing Size & Qty", value: "30 × 27 × 45.5 cm / 8 pcs" },
      { label: "N.W. / G.W.", value: "12 / 13 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "ED1081 300W 2-Speed Corded Electric Drill (40 Nm) — CE OEM | KYIE",
    seoDescription:
      "OEM 300W 2-speed electric drill screwdriver Mod. ED1081 with 40 Nm torque and 10mm chuck. CE certified (J1Z-DH81-10), 8 pcs/carton.",
  },

  // --- CATEGORY: Grinding & Cutting Tools (5 additional models) ---
  {
    model: "AG11581",
    name: "600W Angle Grinder (115 mm)",
    shortName: "Angle Grinder 115mm",
    category: "Grinding & Cutting Tools",
    isFeatured: false,
    image: "/images/AG11581.jpg",
    powerHighlight: "600 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "11,000 rpm",
    certifications: ["CE", "EMC"],
    certificateNo: "S1M-DH81-115",
    packingSize: "35.5 × 26 × 21.5 cm",
    packingQty: "6 pcs / carton",
    netGrossWeight: "8.5 / 9.5 kg",
    summary:
      "Compact 600W 115mm promotional angle grinder compatible with 115/125mm wheels, featuring spindle lock, lock-on switch, and ergonomic slim soft-grip barrel.",
    keyFeatures: [
      "High-speed 11,000 rpm output for fast metal cutting and weld grinding",
      "Lock-on switch for fatigue-free extended operation",
      "Spindle lock button for rapid grinding disc changes",
      "Adjustable auxiliary side handle for improved balance",
      "Compact slim body with non-slip soft-grip finish",
    ],
    includedAccessories: ["1 × Side Handle", "1 × Pin Spanner"],
    specs: [
      { label: "Model Number", value: "AG11581" },
      { label: "Product Category", value: "Grinding & Cutting Tools" },
      { label: "Certificate No.", value: "S1M-DH81-115 (CE, EMC)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "600 W" },
      { label: "No Load Speed", value: "11,000 rpm" },
      {
        label: "Grinding Disc Diameter",
        value: "115 mm (Compatible with 115/125 mm wheels)",
      },
      { label: "Packing Size & Qty", value: "35.5 × 26 × 21.5 cm / 6 pcs" },
      { label: "N.W. / G.W.", value: "8.5 / 9.5 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "AG11581 600W 115mm Angle Grinder — CE/EMC OEM Supplier | KYIE",
    seoDescription:
      "Wholesale 600W 115mm corded angle grinder Mod. AG11581 (S1M-DH81-115, CE/EMC). 11,000 rpm, 6 pcs/carton, factory direct from Yongkang.",
  },
  {
    model: "AG23081",
    name: "2000W Heavy-Duty Angle Grinder (230 mm)",
    shortName: "Heavy-Duty Angle Grinder",
    category: "Grinding & Cutting Tools",
    isFeatured: false,
    image: "/images/AG23081.jpg",
    powerHighlight: "2,000 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "6,500 rpm",
    certifications: ["CE", "EMC"],
    certificateNo: "S1M-DH81-230",
    packingSize: "54 × 17 × 25 cm",
    packingQty: "2 pcs / carton",
    netGrossWeight: "10 / 11 kg",
    summary:
      "Industrial 2000W 230mm angle grinder with die-cast aluminum gear housing, 3-position rotatable main handle, and tool-free safety guard adjustment for heavy masonry and steel cutting.",
    keyFeatures: [
      "Robust 2,000W motor delivering 6,500 rpm for 230mm cutting & grinding discs",
      "High-strength die-cast aluminum front gear housing for heat dissipation",
      "3-position adjustable main handle plus multi-position side handle",
      "Tool-free safety guard adjustment for fast angle positioning",
      "Integrated spindle lock for secure disc replacement",
    ],
    includedAccessories: ["1 × Auxiliary Side Handle", "1 × Spanner"],
    specs: [
      { label: "Model Number", value: "AG23081" },
      { label: "Product Category", value: "Grinding & Cutting Tools" },
      { label: "Certificate No.", value: "S1M-DH81-230 (CE, EMC)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "2,000 W" },
      { label: "No Load Speed", value: "6,500 rpm" },
      { label: "Grinding Disc Diameter", value: "230 mm" },
      { label: "Packing Size & Qty", value: "54 × 17 × 25 cm / 2 pcs" },
      { label: "N.W. / G.W.", value: "10 / 11 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "AG23081 2000W Heavy-Duty 230mm Angle Grinder — CE/EMC OEM | KYIE",
    seoDescription:
      "Factory direct 2000W 230mm heavy-duty angle grinder Mod. AG23081 (S1M-DH81-230, CE/EMC) with 3-position main handle and aluminum gear head.",
  },
  {
    model: "JS5581",
    name: "350W Variable Speed Jig Saw (55 mm)",
    shortName: "Jig Saw",
    category: "Grinding & Cutting Tools",
    isFeatured: false,
    image: "/images/JS5581.jpg",
    powerHighlight: "350 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "3,000 rpm",
    certifications: ["CE"],
    certificateNo: "M1Q-DH81-55",
    packingSize: "44 × 23 × 21 cm",
    packingQty: "6 pcs / carton",
    netGrossWeight: "7.5 / 8.5 kg",
    summary:
      "Compact 350W corded jig saw with 55mm wood cutting capacity, electronic variable speed, quick-exchange blade chuck, and 45° bevel base for curved and miter cuts.",
    keyFeatures: [
      "Electronic variable speed control (up to 3,000 rpm) for wood and sheet materials",
      "Lock-on switch for comfortable continuous curve cutting",
      "Quick-exchange saw blade holder minimizes downtime",
      "Variable miter cut base adjustment up to 45°",
      "Ergonomic soft-grip top handle with external dust extraction adapter",
    ],
    includedAccessories: [
      "1 × Saw Blade",
      "1 × Hex Key",
      "1 × External Dust Extraction Adapter",
    ],
    specs: [
      { label: "Model Number", value: "JS5581" },
      { label: "Product Category", value: "Grinding & Cutting Tools" },
      { label: "Certificate No.", value: "M1Q-DH81-55 (CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "350 W" },
      { label: "No Load Speed", value: "3,000 rpm" },
      { label: "Cutting Capacity", value: "55 mm" },
      { label: "Packing Size & Qty", value: "44 × 23 × 21 cm / 6 pcs" },
      { label: "N.W. / G.W.", value: "7.5 / 8.5 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "JS5581 350W 55mm Jig Saw — CE Certified OEM Power Tool | KYIE",
    seoDescription:
      "OEM 350W corded jig saw Mod. JS5581 (M1Q-DH81-55, CE) with 55mm cutting capacity, 45° bevel base, and dust extraction adapter.",
  },
  {
    model: "MS12702",
    name: "1100W Portable Metal Band Saw (127 × 127 mm)",
    shortName: "Portable Band Saw",
    category: "Grinding & Cutting Tools",
    isFeatured: false,
    image: "/images/MS12702.jpg",
    powerHighlight: "1,100 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "0–290 rpm",
    certifications: ["CE"],
    certificateNo: "J1G-DH02-127",
    packingSize: "28.5 × 30.5 × 42 cm",
    packingQty: "1 pc / carton",
    netGrossWeight: "12 / 13 kg",
    summary:
      "Dual-mode 1100W portable metal band saw (stationary bench base or hand-guided operation) with 127×127mm cutting capacity, variable speed, and integrated LED work light.",
    keyFeatures: [
      "Dual-use versatility: stationary cutting with base or freehand portable operation",
      "Variable speed (0–290 rpm) for clean, spark-free cutting of metal pipes and profiles",
      "Generous 127 × 127 mm deep cutting capacity",
      "Integrated LED work light illuminates the cutting line",
      "Adjustable auxiliary handle for controlled job-site handling",
    ],
    includedAccessories: ["1 × Band Saw Blade", "2 × Hex Keys"],
    specs: [
      { label: "Model Number", value: "MS12702" },
      { label: "Product Category", value: "Grinding & Cutting Tools" },
      { label: "Certificate No.", value: "J1G-DH02-127 (CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "1,100 W" },
      { label: "No Load Speed", value: "0–290 rpm" },
      { label: "Cutting Capacity", value: "127 × 127 mm" },
      { label: "Packing Size & Qty", value: "28.5 × 30.5 × 42 cm / 1 pc" },
      { label: "N.W. / G.W.", value: "12 / 13 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "MS12702 1100W Portable Metal Band Saw (127x127mm) — CE OEM | KYIE",
    seoDescription:
      "Wholesale 1100W dual-use portable band saw Mod. MS12702 (J1G-DH02-127, CE) with 127x127mm capacity, variable speed & LED work light.",
  },
  {
    model: "CS091",
    name: "550W Mini Circular Saw (85 mm)",
    shortName: "Mini Circular Saw",
    category: "Grinding & Cutting Tools",
    isFeatured: false,
    image: "/images/CS091.jpg",
    powerHighlight: "550 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "6,500 rpm",
    certifications: ["CE", "EMC"],
    packingSize: "52 × 25.5 × 20 cm",
    packingQty: "4 pcs / carton",
    netGrossWeight: "6 / 6.5 kg",
    summary:
      "Precision 550W 85mm mini circular saw with adjustable cutting depth (up to 26mm), 45° bevel capability, integrated 32mm dust port, and 85mm TCT blade for laminate, wood, and sheet cutting.",
    keyFeatures: [
      "Robust 550W motor running at 6,500 rpm for crisp, splinter-free cuts",
      "Adjustable cutting depth (max 26 mm) and bevel angle up to 45°",
      "Lightweight one-hand soft-grip ergonomic body",
      "Integrated 32 mm dust extraction port keeps work surfaces clean",
      "1.8 m flexible power cable (custom VDE lengths available)",
    ],
    includedAccessories: [
      "1 × Dust Adapter (32 mm)",
      "1 × Hex Key",
      "1 × Parallel Guide",
      "1 × 85 mm TCT Saw Blade",
    ],
    specs: [
      { label: "Model Number", value: "CS091" },
      { label: "Product Category", value: "Grinding & Cutting Tools" },
      { label: "Certifications", value: "CE, EMC" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "550 W" },
      { label: "No Load Speed", value: "6,500 rpm" },
      { label: "Blade Diameter", value: "85 mm (Max Depth: 26 mm)" },
      { label: "Packing Size & Qty", value: "52 × 25.5 × 20 cm / 4 pcs" },
      { label: "N.W. / G.W.", value: "6 / 6.5 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "CS091 550W 85mm Mini Circular Saw — CE/EMC OEM Factory | KYIE",
    seoDescription:
      "OEM 550W 85mm mini circular saw Mod. CS091 (CE/EMC) with 26mm depth adjustment, 45° bevel, parallel guide & TCT blade.",
  },

  // --- CATEGORY: Sanders & Polishers (6 additional models) ---
  {
    model: "SD085",
    name: "200W Power Detail Sander",
    shortName: "Power Sander",
    category: "Sanders & Polishers",
    isFeatured: false,
    image: "/images/SD085.jpg",
    powerHighlight: "200 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "14,000 rpm",
    certifications: ["CE"],
    certificateNo: "S1B-DH85",
    packingSize: "54 × 27 × 40 cm",
    packingQty: "8 pcs / carton",
    netGrossWeight: "10 / 11 kg",
    summary:
      "High-speed 200W 14,000 rpm detail power sander combining square (112×112mm) and triangular (93×93×92mm) sanding pad geometry with integrated dust box and external vacuum port.",
    keyFeatures: [
      "High-frequency 14,000 rpm sanding action for fast finishing",
      "Dual-zone pad (Square 112×112 mm + Triangular 93×93×92 mm tip)",
      "Ideal for small and hard-to-reach wood, plastic, or metal surfaces",
      "Fast hook-and-loop abrasive fastening system",
      "Removable dust collection box plus external vacuum connection",
    ],
    includedAccessories: [
      "1 × Dust Collection Box",
      "1 × External Dust Adapter",
      "3 × Sanding Sheets",
    ],
    specs: [
      { label: "Model Number", value: "SD085" },
      { label: "Product Category", value: "Sanders & Polishers" },
      { label: "Certificate No.", value: "S1B-DH85 (CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "200 W" },
      { label: "No Load Speed", value: "14,000 rpm" },
      {
        label: "Pad Size",
        value: "Square 112×112 mm / Triangular 93×93×92 mm",
      },
      { label: "Packing Size & Qty", value: "54 × 27 × 40 cm / 8 pcs" },
      { label: "N.W. / G.W.", value: "10 / 11 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "SD085 200W Power Detail Sander — CE OEM Manufacturer | KYIE",
    seoDescription:
      "Factory direct 200W 14,000 rpm detail power sander Mod. SD085 (S1B-DH85, CE) with dust box and 3 sanding sheets. 8 pcs/carton.",
  },
  {
    model: "SD089",
    name: "270W Random Orbital Sander (125 mm)",
    shortName: "Orbital Sander",
    category: "Sanders & Polishers",
    isFeatured: false,
    image: "/images/SD089.jpg",
    powerHighlight: "270 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "7,000–12,500 rpm",
    certifications: ["CE"],
    certificateNo: "S1B-DH89-125",
    packingSize: "54 × 32 × 33.5 cm",
    packingQty: "8 pcs / carton",
    netGrossWeight: "12 / 13 kg",
    summary:
      "Variable-speed 270W 125mm random orbital sander with hook-and-loop base, integrated dust box, external extraction port, and ergonomic soft-grip palm housing.",
    keyFeatures: [
      "Adjustable vibration speed (7,000–12,500 rpm) for swirl-free wood finishing",
      "Standard Ø 125 mm hook-and-loop pad for widely available sanding discs",
      "Integrated removable dust collection box plus external vacuum port",
      "Ergonomic soft-grip palm design reduces vibration fatigue",
      "High-volume 8 pcs/carton packing tailored for DIY chain stores",
    ],
    includedAccessories: [
      "1 × Dust Collection Box",
      "1 × External Dust Adapter",
      "1 × Sanding Sheet (Ø 125 mm)",
    ],
    specs: [
      { label: "Model Number", value: "SD089" },
      { label: "Product Category", value: "Sanders & Polishers" },
      { label: "Certificate No.", value: "S1B-DH89-125 (CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "270 W" },
      { label: "No Load Speed", value: "7,000–12,500 rpm" },
      { label: "Pad Size", value: "Ø 125 mm" },
      { label: "Packing Size & Qty", value: "54 × 32 × 33.5 cm / 8 pcs" },
      { label: "N.W. / G.W.", value: "12 / 13 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "SD089 270W 125mm Random Orbital Sander — CE OEM | KYIE",
    seoDescription:
      "OEM 270W 125mm variable-speed random orbital sander Mod. SD089 (S1B-DH89-125, CE) with dust box & vacuum adapter. MOQ 500 pcs.",
  },
  {
    model: "SD090",
    name: "270W Rectangular Sheet Sander (92 × 182 mm)",
    shortName: "Sheet Sander",
    category: "Sanders & Polishers",
    isFeatured: false,
    image: "/images/SD090.jpg",
    powerHighlight: "270 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "7,000–12,500 rpm",
    certifications: ["CE"],
    certificateNo: "S1B-DH90-92x182",
    packingSize: "44 × 32 × 34.5 cm",
    packingQty: "8 pcs / carton",
    netGrossWeight: "12 / 13 kg",
    summary:
      "270W variable-speed rectangular sheet sander (92×182mm base) featuring hook-and-loop fastening, removable dust box, and external extraction port for flat timber and furniture prep.",
    keyFeatures: [
      "Adjustable vibration speed (7,000–12,500 rpm) for coarse and fine finishing",
      "92 × 182 mm rectangular base compatible with standard hook-and-loop sheets",
      "Removable dust collection box plus external vacuum port",
      "Ergonomic soft-grip handle for balanced two-handed or one-handed control",
      "Compact 8 pcs/carton packaging for cost-effective sea freight",
    ],
    includedAccessories: [
      "1 × Dust Collection Box",
      "1 × External Dust Adapter",
      "1 × Sanding Sheet (92 × 182 mm)",
    ],
    specs: [
      { label: "Model Number", value: "SD090" },
      { label: "Product Category", value: "Sanders & Polishers" },
      { label: "Certificate No.", value: "S1B-DH90-92x182 (CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "270 W" },
      { label: "No Load Speed", value: "7,000–12,500 rpm" },
      { label: "Pad Size", value: "92 × 182 mm" },
      { label: "Packing Size & Qty", value: "44 × 32 × 34.5 cm / 8 pcs" },
      { label: "N.W. / G.W.", value: "12 / 13 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "SD090 270W Sheet Sander (92x182mm) — CE OEM Supplier | KYIE",
    seoDescription:
      "Factory direct 270W rectangular sheet sander Mod. SD090 (S1B-DH90-92x182, CE) with variable speed & dust box. 8 pcs/carton.",
  },
  {
    model: "SD081",
    name: "140W Delta Palm Sander (100 × 140 mm)",
    shortName: "Delta Palm Sander 140W",
    category: "Sanders & Polishers",
    isFeatured: false,
    image: "/images/SD081.jpg",
    powerHighlight: "140 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "12,500 rpm",
    certifications: ["CE", "EMC"],
    certificateNo: "S1B-DH81-100x140",
    packingSize: "34.5 × 19 × 29 cm",
    packingQty: "6 pcs / carton",
    netGrossWeight: "5.5 / 6.5 kg",
    summary:
      "Entry-level 140W delta palm sander (100×140mm) with hook-and-loop base, integrated extraction dust bag, and lightweight soft-grip shell — ideal for promotional European DIY packs.",
    keyFeatures: [
      "Compact 140W motor operating at 12,500 rpm for corner and window-frame sanding",
      "Ergonomic non-slip soft-grip palm shell for tight spaces",
      "Fast hook-and-loop 100 × 140 mm delta sanding sheet exchange",
      "Integrated dust extraction system with removable dust collection bag",
      "Ultra-lightweight 5.5 / 6.5 kg carton (6 pcs) for low landed freight cost",
    ],
    includedAccessories: ["1 × Removable Dust Bag", "1 × Delta Sanding Sheet"],
    specs: [
      { label: "Model Number", value: "SD081" },
      { label: "Product Category", value: "Sanders & Polishers" },
      { label: "Certificate No.", value: "S1B-DH81-100x140 (CE, EMC)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "140 W" },
      { label: "No Load Speed", value: "12,500 rpm" },
      { label: "Pad Size", value: "100 × 140 mm" },
      { label: "Packing Size & Qty", value: "34.5 × 19 × 29 cm / 6 pcs" },
      { label: "N.W. / G.W.", value: "5.5 / 6.5 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "SD081 140W Delta Palm Sander (100x140mm) — CE/EMC OEM | KYIE",
    seoDescription:
      "Promotional OEM 140W delta palm sander Mod. SD081 (S1B-DH81-100x140, CE/EMC) with dust bag & hook-and-loop base. MOQ 500 pcs.",
  },
  {
    model: "SD083",
    name: "160W Delta Palm Sander (100 × 140 mm)",
    shortName: "Delta Palm Sander 160W",
    category: "Sanders & Polishers",
    isFeatured: false,
    image: "/images/SD083.jpg",
    powerHighlight: "160 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "13,000 rpm",
    certifications: ["CE"],
    certificateNo: "S1B-DH83-100x140",
    packingSize: "33.5 × 25 × 30.5 cm",
    packingQty: "6 pcs / carton",
    netGrossWeight: "7 / 8 kg",
    summary:
      "Upgraded 160W 13,000 rpm delta palm sander (100×140mm) featuring a rigid removable dust collection box plus external vacuum port for cleaner indoor woodworking.",
    keyFeatures: [
      "Upgraded 160W motor running at 13,000 rpm for faster stock removal",
      "Ergonomic non-slip soft-grip palm design for corners and edges",
      "Hook-and-loop 100 × 140 mm delta abrasive pad",
      "Integrated rigid removable dust collection box",
      "Includes external vacuum extraction adapter for dust-free work",
    ],
    includedAccessories: [
      "1 × Dust Collection Box",
      "1 × External Dust Adapter",
      "1 × Delta Sanding Sheet",
    ],
    specs: [
      { label: "Model Number", value: "SD083" },
      { label: "Product Category", value: "Sanders & Polishers" },
      { label: "Certificate No.", value: "S1B-DH83-100x140 (CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "160 W" },
      { label: "No Load Speed", value: "13,000 rpm" },
      { label: "Pad Size", value: "100 × 140 mm" },
      { label: "Packing Size & Qty", value: "33.5 × 25 × 30.5 cm / 6 pcs" },
      { label: "N.W. / G.W.", value: "7 / 8 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "SD083 160W Delta Palm Sander with Dust Box — CE OEM | KYIE",
    seoDescription:
      "Factory direct 160W 13,000 rpm delta palm sander Mod. SD083 (S1B-DH83-100x140, CE) with dust box & external extraction adapter.",
  },
  {
    model: "P071",
    name: "800W Automotive Spot Repair Polisher (75 mm)",
    shortName: "Spot Repair Polisher",
    category: "Sanders & Polishers",
    isFeatured: false,
    image: "/images/P071.jpg",
    powerHighlight: "800 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "1,300–3,900 rpm",
    certifications: ["CE", "EMC"],
    packingSize: "41 × 35 × 22 cm",
    packingQty: "6 pcs / carton",
    netGrossWeight: "11.2 / 11.7 kg",
    summary:
      "Dedicated 800W 75mm automotive spot repair rotary polisher with 6-speed control, automatic power boost, and rubberized gear housing to safeguard vehicle paintwork.",
    keyFeatures: [
      "High-torque 800W motor with 6-speed electronic dial (1,300–3,900 rpm) & automatic power boost",
      "Compact Ø 75 mm pad engineered for automotive spot detailing and tight contours",
      "Rubberized gear housing protects vehicle paint against accidental bumps",
      "Integrated spindle lock for fast backing pad replacement",
      "Supplied with auxiliary handle, backing pad, and 80×25mm foam polishing pad",
    ],
    includedAccessories: [
      "1 × Auxiliary Handle",
      "1 × Ø 75 mm Backing Pad",
      "1 × Hook & Loop Foam Polishing Pad (80 × 25 mm)",
    ],
    specs: [
      { label: "Model Number", value: "P071" },
      { label: "Product Category", value: "Sanders & Polishers" },
      { label: "Certifications", value: "CE, EMC" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "800 W" },
      { label: "No Load Speed", value: "1,300–3,900 rpm (6-Speed + Boost)" },
      { label: "Pad Dimensions", value: "Ø 75 mm" },
      { label: "Packing Size & Qty", value: "41 × 35 × 22 cm / 6 pcs" },
      { label: "N.W. / G.W.", value: "11.2 / 11.7 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "P071 800W 75mm Automotive Spot Repair Polisher — CE/EMC OEM | KYIE",
    seoDescription:
      "OEM 800W 75mm spot repair car polisher Mod. P071 (CE/EMC) with 6-speed control, rubberized gear head & foam polishing pad.",
  },

  // --- CATEGORY: Drywall & Wall Sanders (2 additional models) ---
  {
    model: "WS18004",
    name: "1050W Wall & Floor Concrete Sander (180 mm)",
    shortName: "Wall & Floor Sander",
    category: "Drywall & Wall Sanders",
    isFeatured: false,
    image: "/images/WS18004.jpg",
    powerHighlight: "1,050 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "410–1,900 rpm",
    certifications: ["CE"],
    certificateNo: "WS-DH04-180",
    packingSize: "40 × 23 × 40 cm",
    packingQty: "2 pcs / carton",
    netGrossWeight: "9 / 10 kg",
    summary:
      "Heavy-duty 1050W 180mm variable-speed wall and floor renovation sander with removable edge-sanding hood, dual interchangeable attachments (carbide cup disc & sanding plate), and 25L dust bag.",
    keyFeatures: [
      "Powerful 1,050W variable-speed motor (410–1,900 rpm) for plaster, concrete, drywall, and wood",
      "Removable front hood segment enables flush edge-to-wall grinding",
      "2 exchangeable M14 attachments: hard-metal disc cup (180 mm) & hook-and-loop pad",
      "Integrated dust suction system with 1–3.5 m stretchy hose and 25 L collection bag",
      "External vacuum adapter included for industrial dust extractors",
    ],
    includedAccessories: [
      "1 × Hard-Metal Disc Cup (Ø 180 mm)",
      "1 × Stretchy Dust Hose (1–3.5 m)",
      "1 × Dust Collection Bag (25 L)",
      "1 × External Vacuum Adapter",
      "1 × Sanding Paper",
      "1 × Assembly Wrench",
    ],
    specs: [
      { label: "Model Number", value: "WS18004" },
      { label: "Product Category", value: "Drywall & Wall Sanders" },
      { label: "Certificate No.", value: "WS-DH04-180 (CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "1,050 W" },
      { label: "No Load Speed", value: "410–1,900 rpm" },
      { label: "Rated Capacity / Thread", value: "Ø 180 mm / M14" },
      { label: "Packing Size & Qty", value: "40 × 23 × 40 cm / 2 pcs" },
      { label: "N.W. / G.W.", value: "9 / 10 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "WS18004 1050W 180mm Wall & Floor Sander — CE OEM Manufacturer | KYIE",
    seoDescription:
      "Factory direct 1050W 180mm wall & floor sander Mod. WS18004 (WS-DH04-180, CE) with hard-metal cup disc, 25L dust bag & stretchy hose.",
  },
  {
    model: "WS22502",
    name: "710W Telescopic Drywall Sander (170 cm + 360° LED)",
    shortName: "Telescopic Drywall Sander",
    category: "Drywall & Wall Sanders",
    isFeatured: false,
    image: "/images/WS22502.jpg",
    powerHighlight: "710 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "800–1,600 rpm",
    certifications: ["CE", "EMC"],
    packingSize: "62.5 × 27 × 24 cm",
    packingQty: "1 pc / carton",
    netGrossWeight: "5.5 / 6 kg",
    summary:
      "Telescopic 710W drywall and ceiling sander extending up to 170 cm with built-in 360° LED ring light, articulating sanding head, and dual round/triangular disc compatibility.",
    keyFeatures: [
      "710W variable-speed motor (800–1,600 rpm) engineered for smooth ceiling & wall finishing",
      "Telescopic aluminum shaft extends up to 170 cm for high ceilings without ladders",
      "Built-in 360° LED work light highlights plaster imperfections",
      "Flexible articulating sanding head adapts seamlessly to wall and ceiling angles",
      "Dual disc support: Ø 21.5 cm Round pad and 28.5 × 28.5 cm Triangular corner pad",
    ],
    includedAccessories: [
      "1 × Extraction Hose (~4 m)",
      "1 × External Vacuum Adapter",
      "1 × Hex Wrench",
      "6 × Round / Triangular Sanding Sheets",
    ],
    specs: [
      { label: "Model Number", value: "WS22502" },
      { label: "Product Category", value: "Drywall & Wall Sanders" },
      { label: "Certifications", value: "CE, EMC" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "710 W" },
      { label: "No Load Speed", value: "800–1,600 rpm" },
      {
        label: "Disc Dimensions",
        value: "Ø 21.5 cm (Round) / 28.5 × 28.5 cm (Triangular)",
      },
      { label: "Telescopic Reach / Light", value: "Up to 170 cm / 360° LED" },
      { label: "Packing Size & Qty", value: "62.5 × 27 × 24 cm / 1 pc" },
      { label: "N.W. / G.W.", value: "5.5 / 6 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "WS22502 710W Telescopic Drywall Sander (170cm, 360° LED) — CE/EMC | KYIE",
    seoDescription:
      "OEM 710W telescopic drywall sander Mod. WS22502 (CE/EMC) extending to 170cm with 360° LED light, round/triangular heads & 4m dust hose.",
  },

  // --- CATEGORY: Multi-Tools & Bench Grinders (2 additional models) ---
  {
    model: "SE7502",
    name: "120W Mini Bench Grinder + 103-Pc Accessory Kit",
    shortName: "Mini Bench Grinder",
    category: "Multi-Tools & Bench Grinders",
    isFeatured: false,
    image: "/images/SE7502.jpg",
    powerHighlight: "120 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "0–11,500 rpm",
    certifications: ["CE"],
    certificateNo: "S1E-DH02-75",
    packingSize: "34 × 26.5 × 32.5 cm",
    packingQty: "4 pcs / carton",
    netGrossWeight: "9 / 10 kg",
    summary:
      "Variable-speed 120W dual-wheel 75mm mini bench grinder with 1m flexible drive shaft and a comprehensive 103-piece accessory set in a wooden case — a proven European workshop bestseller.",
    keyFeatures: [
      "Variable speed (0–11,500 rpm, 45 m/s) for grinding, cutting, polishing, and cleaning",
      "Dual 75 mm wheels (grinding wheel + polishing wheel) plus 1 m flexible drive shaft",
      "Adjustable transparent spark guards for safe benchtop operation",
      "Non-slip rubber feet with pre-drilled workbench mounting holes",
      "Delivered retail-ready with a 103-piece precision accessory set in wooden case",
    ],
    includedAccessories: [
      "103-Piece Accessory Set in Wooden Case (Cutters, Brushes, Sanding Belts, Collets, Felts, Cutting Discs)",
      "1 × 1 m Flexible Drive Shaft",
      "2 × 75 mm Wheels (Grinding & Polishing)",
    ],
    specs: [
      { label: "Model Number", value: "SE7502" },
      { label: "Product Category", value: "Multi-Tools & Bench Grinders" },
      { label: "Certificate No.", value: "S1E-DH02-75 (CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "120 W" },
      {
        label: "No Load Speed",
        value: "0–11,500 rpm (Circulation speed: 45 m/s)",
      },
      {
        label: "Disc / Shaft",
        value: "2 × 75 mm discs (grinding & polishing), 1 m flexible drive shaft",
      },
      { label: "Packing Size & Qty", value: "34 × 26.5 × 32.5 cm / 4 pcs" },
      { label: "N.W. / G.W.", value: "9 / 10 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "SE7502 120W Mini Bench Grinder + 103-Pc Kit — CE OEM Supplier | KYIE",
    seoDescription:
      "Factory direct 120W 75mm mini bench grinder Mod. SE7502 (S1E-DH02-75, CE) with 1m flex shaft & 103-pc wooden accessory case.",
  },
  {
    model: "MG081",
    name: "160W Multi Grinder Rotary Tool + 42-Pc Kit",
    shortName: "Multi Grinder (Rotary Kit)",
    category: "Multi-Tools & Bench Grinders",
    isFeatured: false,
    image: "/images/MG081.jpg",
    powerHighlight: "160 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "10,000–40,000 rpm",
    certifications: ["CE", "EMC"],
    certificateNo: "S1J-DH81-3",
    packingSize: "34 × 30 × 23 cm",
    packingQty: "4 pcs / carton",
    netGrossWeight: "8 / 8.5 kg",
    summary:
      "High-RPM 160W rotary multi grinder (10,000–40,000 rpm) complete with flexible drive shaft, extendable clamping bench stand, routing base, LED attachment, and 42-piece accessory box.",
    keyFeatures: [
      "Wide variable speed range (10,000–40,000 rpm) for drilling, milling, engraving, polishing, grinding & cutting",
      "Includes flexible drive shaft for fine detail craftsmanship",
      "Attachable LED spotlight illuminates intricate workpieces",
      "Extendable telescopic stand with bench clamping assembly",
      "Compatible with 3.2 mm and 2.4 mm standard rotary collets",
    ],
    includedAccessories: [
      "1 × Flexible Drive Shaft",
      "1 × Extendable Stand & Clamping Assembly",
      "1 × Routing Base",
      "1 × Attachable LED Light",
      "1 × Accessory Box with 42 Attachments",
    ],
    specs: [
      { label: "Model Number", value: "MG081" },
      { label: "Product Category", value: "Multi-Tools & Bench Grinders" },
      { label: "Certificate No.", value: "S1J-DH81-3 (CE, EMC)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "160 W" },
      { label: "No Load Speed", value: "10,000–40,000 rpm" },
      { label: "Chuck / Collet Size", value: "3.2 mm / 2.4 mm" },
      { label: "Packing Size & Qty", value: "34 × 30 × 23 cm / 4 pcs" },
      { label: "N.W. / G.W.", value: "8 / 8.5 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "MG081 160W Rotary Multi Grinder + 42-Pc Kit — CE/EMC OEM | KYIE",
    seoDescription:
      "OEM 160W rotary multi grinder Mod. MG081 (S1J-DH81-3, CE/EMC) with 10,000-40,000 rpm, flex shaft, stand, LED & 42-pc kit.",
  },

  // --- CATEGORY: Mixers (2 models) ---
  {
    model: "MX081",
    name: "1800W Twin Paddle Building Mixer (90 L)",
    shortName: "Twin Paddle Mixer",
    category: "Mixers",
    isFeatured: false,
    image: "/images/MX081.jpg",
    powerHighlight: "1,800 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "0–450 / 0–750 rpm",
    certifications: ["CE"],
    certificateNo: "J1Z-DH81-125",
    packingSize: "57 × 36 × 39 cm",
    packingQty: "2 pcs / carton",
    netGrossWeight: "13 / 14 kg",
    summary:
      "Heavy-duty 1800W counter-rotating twin paddle mixer rated for up to 90 L mixing batches with 2-speed electronic control and quick-release paddle holders for mortar, plaster, and tile adhesive.",
    keyFeatures: [
      "High-power 1,800W drive engineered for up to 90 L heavy building compounds",
      "Counter-rotating 210 mm twin paddles eliminate bucket torque twist",
      "Quick-release paddle holder system for fast setup and washdown",
      "2-gear electronic rotation speed control (0–450 rpm / 0–750 rpm)",
      "Energy-saving ergonomic mixing of both liquid and powdered materials",
    ],
    includedAccessories: ["2 × Mixing Paddles", "1 × Storage Bracket"],
    specs: [
      { label: "Model Number", value: "MX081" },
      { label: "Product Category", value: "Mixers" },
      { label: "Certificate No.", value: "J1Z-DH81-125 (CE)" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "1,800 W" },
      { label: "Max. Mixing Volume", value: "90 L" },
      { label: "No Load Speed", value: "0–450 rpm / 0–750 rpm" },
      { label: "Working Diameter", value: "210 mm" },
      { label: "Packing Size & Qty", value: "57 × 36 × 39 cm / 2 pcs" },
      { label: "N.W. / G.W.", value: "13 / 14 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle: "MX081 1800W Twin Paddle Mortar Mixer (90L) — CE OEM | KYIE",
    seoDescription:
      "Factory direct 1800W twin paddle mixer Mod. MX081 (J1Z-DH81-125, CE) with 90L capacity, 210mm working diameter & quick-release paddles.",
  },
  {
    model: "MX072",
    name: "1600W Paint and Mortar Mixer (6-Speed)",
    shortName: "Paint & Mortar Mixer",
    category: "Mixers",
    isFeatured: false,
    image: "/images/MX072.jpg",
    powerHighlight: "1,600 W",
    voltageHighlight: "230–240V / 110V~",
    speedHighlight: "0–800 rpm (6-Speed)",
    certifications: ["CE", "EMC"],
    packingSize: "38 × 36 × 24.5 cm",
    packingQty: "2 pcs / carton",
    netGrossWeight: "9 / 10 kg",
    summary:
      "Versatile 1600W paint and mortar paddle mixer featuring 6-level electronic speed control, robust M14 threaded Ø 138mm paddle connection, ergonomic dual handles, and lock-on switch.",
    keyFeatures: [
      "Powerful 1,600W motor handles paint, plaster, tile glue, and cement mortar",
      "6-level electronic speed control (0–800 rpm) prevents splashing at startup",
      "Ergonomic wrap-around dual-handle frame for firm, balanced grip",
      "Industry-standard robust M14 spindle thread with Ø 138 mm paddle",
      "Lock-on trigger switch for fatigue-free continuous batch mixing",
    ],
    includedAccessories: [
      "1 × Universal Mixing Paddle (Ø 138 mm, M14)",
      "2 × Assembly Wrenches",
    ],
    specs: [
      { label: "Model Number", value: "MX072" },
      { label: "Product Category", value: "Mixers" },
      { label: "Certifications", value: "CE, EMC" },
      { label: "Rated Voltage / Frequency", value: "230–240V / 110V~, 50/60Hz" },
      { label: "Input Power", value: "1,600 W" },
      {
        label: "No Load Speed",
        value: "0–800 rpm (6-Speed Electronic Control)",
      },
      { label: "Paddle Diameter / Thread", value: "Ø 138 mm / M14" },
      { label: "Packing Size & Qty", value: "38 × 36 × 24.5 cm / 2 pcs" },
      { label: "N.W. / G.W.", value: "9 / 10 kg" },
      DEFAULT_OEM_SPEC_ROW,
    ],
    seoTitle:
      "MX072 1600W 6-Speed Paint & Mortar Mixer (M14) — CE/EMC OEM | KYIE",
    seoDescription:
      "OEM 1600W 6-speed paint & mortar mixer Mod. MX072 (CE/EMC) with Ø 138mm M14 paddle and dual ergonomic handles. 2 pcs/carton.",
  },
];

export const FEATURED_PRODUCTS: Product[] = ALL_PRODUCTS.filter(
  (p) => p.isFeatured
);

export const CATALOG_OVERVIEW_GROUPS: Array<{
  title: string;
  category: NonAllCategory;
  summary: string;
  models: string[];
  powerRange: string;
}> = [
  {
    title: "Drills",
    category: "Drills",
    summary:
      "500W–750W 13mm impact drills and high-torque 300W 2-speed corded electric drills (40 Nm).",
    models: ["ID1381", "ID1387", "ED1081"],
    powerRange: "300W – 750W",
  },
  {
    title: "Grinding & Cutting Tools",
    category: "Grinding & Cutting Tools",
    summary:
      "115mm–230mm angle grinders, 55mm jig saws, 85mm mini circular saws, and 127mm portable band saws.",
    models: ["AG12582", "AG11581", "AG23081", "JS5581", "MS12702", "CS091"],
    powerRange: "350W – 2000W",
  },
  {
    title: "Sanders & Polishers",
    category: "Sanders & Polishers",
    summary:
      "3-in-1 multifunction, random orbital, sheet, delta palm sanders, and 800W automotive spot polishers.",
    models: ["SD087", "SD085", "SD089", "SD090", "SD081", "SD083", "P071"],
    powerRange: "140W – 800W",
  },
  {
    title: "Drywall & Wall Sanders",
    category: "Drywall & Wall Sanders",
    summary:
      "710W long-reach & 170cm telescopic ceiling sanders with LED light plus 1050W wall & floor sanders.",
    models: ["WS22581", "WS18004", "WS22502"],
    powerRange: "710W – 1050W",
  },
  {
    title: "Multi-Tools & Bench Grinders",
    category: "Multi-Tools & Bench Grinders",
    summary:
      "250W oscillating multi-tools, 160W rotary tool kits (42 pcs), and 120W mini bench grinders (103 pcs).",
    models: ["OS081", "SE7502", "MG081"],
    powerRange: "120W – 250W",
  },
  {
    title: "Mixers",
    category: "Mixers",
    summary:
      "1600W 6-speed M14 paint & mortar mixers and 1800W counter-rotating 90L twin paddle building mixers.",
    models: ["MX081", "MX072"],
    powerRange: "1600W – 1800W",
  },
  {
    title: "Garden Tools",
    category: "Garden Tools",
    summary:
      "20V cordless 33cm lawn mower with 32L catcher, mulching kit, and 3-position folding handle.",
    models: ["CLM3381"],
    powerRange: "20V Cordless",
  },
];

export function getProductByModel(model: string): Product | undefined {
  return ALL_PRODUCTS.find(
    (p) => p.model.toLowerCase() === model.toLowerCase()
  );
}

export function getAllModelOptions(): Array<{ model: string; label: string }> {
  return ALL_PRODUCTS.map((p) => ({
    model: p.model,
    label: `${p.model} — ${p.shortName} (${p.powerHighlight})`,
  }));
}
