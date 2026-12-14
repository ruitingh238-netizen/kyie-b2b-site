export type CertificateCategory =
  | "All Certificates"
  | "Product Safety & CE"
  | "Management Systems"
  | "Social & Factory Audit"
  | "Partnership & Export Letter";

export type NonAllCertificateCategory = Exclude<
  CertificateCategory,
  "All Certificates"
>;

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  "All Certificates",
  "Product Safety & CE",
  "Management Systems",
  "Social & Factory Audit",
  "Partnership & Export Letter",
];

export interface FactoryCertificate {
  id: string;
  code: string;
  image: string;
  category: NonAllCertificateCategory;
  tag: string;
  isHighlight?: boolean;
  title: string;
  subtitle: string;
  issuingBody: string;
  referenceLabel: string;
  referenceValue: string;
  dateLabel: string;
  dateValue: string;
  scopeLabel: string;
  scopeValue: string;
  highlights: string[];
}

export const FACTORY_CERTIFICATES: FactoryCertificate[] = [
  {
    id: "declaration-letter",
    code: "01",
    image: "/images/factory/declaration-letter.jpg",
    category: "Partnership & Export Letter",
    tag: "工贸合规声明 · Export Authorization",
    isHighlight: true,
    title: "Association, Compliance & Product Conformity Declaration",
    subtitle:
      "Yongkang Kangye Import & Export Co., Ltd. & Zhejiang Relentless Sea Tool Co., Ltd.",
    issuingBody: "Joint Corporate Affiliation Declaration (Signed & Sealed)",
    referenceLabel: "Document Ref",
    referenceValue: "Authorized Strategic Export Framework",
    dateLabel: "Applicability",
    dateValue: "Global Export Shipments",
    scopeLabel: "Key Takeaway",
    scopeValue:
      "Officially declares that Exporter and Manufacturer are affiliated entities under the same ownership. All manufacturing certifications apply universally to all global export shipments.",
    highlights: [
      "Dual Red-Seal Certified",
      "KYIE Brand Exclusive International Division",
      "Full Legal Conformity",
    ],
  },
  {
    id: "tuv-gs-certificate",
    code: "02",
    image: "/images/factory/tuv-gs-certificate.jpg",
    category: "Product Safety & CE",
    tag: "Product Safety · GS Mark",
    title: "TÜV SÜD GS Certificate of Conformity",
    subtitle: "German Product Safety Act (ProdSG) Certification",
    issuingBody: "TÜV SÜD Product Service GmbH (Germany)",
    referenceLabel: "Certificate No.",
    referenceValue: "Z1A ****** Rev. 00 (Redacted)",
    dateLabel: "Validity",
    dateValue: "Valid until August 28, 2030",
    scopeLabel: "Certified Scope",
    scopeValue:
      "Lawn mowers / Cordless lawn mower (Model CLM3381, 20V d.c., 3650/min, IPX1)",
    highlights: [
      "TÜV SÜD Verified",
      "GS Geprüfte Sicherheit",
      "Full EU Market Access",
    ],
  },
  {
    id: "tuv-ce-aoc",
    code: "03",
    image: "/images/factory/tuv-ce-aoc.jpg",
    category: "Product Safety & CE",
    tag: "EU Conformity · CE",
    title: "TÜV SÜD Attestation of Conformity (AoC)",
    subtitle: "EU Machinery Directive 2006/42/EC Compliance",
    issuingBody: "TÜV SÜD Product Service GmbH",
    referenceLabel: "Attestation No.",
    referenceValue: "M8A ****** Rev. 00 (Redacted)",
    dateLabel: "Issue Date",
    dateValue: "August 29, 2025",
    scopeLabel: "Certified Scope",
    scopeValue:
      "Lawn mowers / Cordless lawn mower (Model CLM3381, EN 62841-1, EN IEC 62841-4-3)",
    highlights: [
      "EU Machinery Directive compliant",
      "Tested to EN Standards",
    ],
  },
  {
    id: "iso9001-certificate",
    code: "04",
    image: "/images/factory/iso9001-certificate.jpg",
    category: "Management Systems",
    tag: "Quality Standard · ISO 9001",
    title: "ISO 9001:2015 Quality Management System",
    subtitle: "International Standard for Quality Management",
    issuingBody: "WIT Assessment (IAF / CNAS Accredited)",
    referenceLabel: "Certificate No.",
    referenceValue: "15/25Q****** (Redacted)",
    dateLabel: "Validity",
    dateValue: "Valid until February 13, 2028",
    scopeLabel: "Certified Scope",
    scopeValue:
      "Design and production of portable power tools (Sander, Angle Grinder, Impact Drill, Jig Saw)",
    highlights: [
      "IAF & CNAS Accredited",
      "Full Process Quality Assurance",
    ],
  },
  {
    id: "iso14001-certificate",
    code: "05",
    image: "/images/factory/iso14001-certificate.jpg",
    category: "Management Systems",
    tag: "Environmental Standard · ISO 14001",
    title: "ISO 14001:2015 Environmental Management System",
    subtitle: "International Standard for Environmental Management",
    issuingBody: "HIC (CNAS Accredited)",
    referenceLabel: "Certificate No.",
    referenceValue: "123825EZ****** (Redacted)",
    dateLabel: "Validity",
    dateValue: "Valid until December 14, 2028",
    scopeLabel: "Certified Scope",
    scopeValue:
      "Design, production, and environmental management of portable electric power tools",
    highlights: [
      "CNAS Accredited",
      "Green Factory Standard",
      "Eco-friendly Production",
    ],
  },
  {
    id: "bsci-report",
    code: "06",
    image: "/images/factory/bsci-report.jpg",
    category: "Social & Factory Audit",
    tag: "Social Responsibility · BSCI",
    title: "amfori BSCI Social Audit Summary Report",
    subtitle: "European Retailers Social Compliance Standard",
    issuingBody: "amfori BSCI / ALGI Holding Company LLC",
    referenceLabel: "Monitoring ID",
    referenceValue: "26-******* (Redacted)",
    dateLabel: "Audit Validity",
    dateValue: "Valid through January 30, 2027",
    scopeLabel: "Overall Rating",
    scopeValue:
      "Rating C (Fully compliant with EU retail social & labor standards, A in Workers Protection)",
    highlights: [
      "Audited by ALGI",
      "Ethical Manufacturing",
      "EU Supermarket Approved",
    ],
  },
];

export const SUPPLY_CHAIN_BADGES = [
  "VDE Marks Approval",
  "ASTA Diamond Mark",
  "CE / GS / RoHS Compliant",
] as const;
