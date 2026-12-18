export const SITE_URL = "https://kangyehardwaretool.com";

export const SITE_CONFIG = {
  brandName: "KYIE",
  brandTagline: "Professional Power Tools",
  companyName: "Yongkang Kangye Import and Export Co., Ltd.",
  factoryName: "Zhejiang Relentless Sea Tool Co., Ltd.",
  businessType: "Integrated Manufacturer & Exporter (Factory + Trading)",
  address:
    "Room 506, Jinsong Building, Headquarters Center, Yongkang City, Zhejiang Province, China",
  officeAddress:
    "Room 506, Jinsong Building, Headquarters Center, Yongkang City, Zhejiang Province, China",
  factoryAddress:
    "No. 9 Xinye Road, Xinbi Street, Jinyun County, Lishui City, Zhejiang Province, China",
  port: "Ningbo Port",
  email: "sales010@zjbalou.com",
  phoneDisplay: "+86 135 3480 9426",
  phoneRaw: "+8613534809426",
  whatsappNumber: "8613534809426",
  whatsappDefaultMessage:
    "Hello KYIE Team, I am interested in OEM/ODM power tools. Could you please share your latest B2B catalog and FOB Ningbo quotation?",
  alibabaUrl: "https://ykkangye.en.alibaba.com",
  responseTime: "Formal quotation & container loading plan within 12–24 hours.",
  terms: {
    moq: "500 pcs / model",
    leadTime: "45–90 Days",
    payment: "30% T/T deposit, 70% against copy of B/L",
    port: "FOB Ningbo Port",
    motorDefault: "Cost-effective CCA motor (100% Copper optional)",
    cordStandard:
      "Custom global power cords & lengths (EU/VDE, UK/BS, US/UL, SAA, Brazil; 1.8m–4m)",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.whatsappDefaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export const CORE_METRICS = [
  {
    value: "500 pcs",
    label: "Standard MOQ",
    detail: "Per model for OEM & private label",
  },
  {
    value: "GS / CE / EMC",
    label: "EU Certified",
    detail: "LVD, RoHS, REACH & SVHC compliant",
  },
  {
    value: "45–90 Days",
    label: "Reliable Lead Time",
    detail: "Stable factory production schedule",
  },
  {
    value: "Ningbo Port",
    label: "Direct Export",
    detail: "20GP / 40HQ container optimization",
  },
] as const;

export const CERTIFICATIONS = [
  {
    code: "GS",
    name: "Geprüfte Sicherheit",
    scope:
      "German & European voluntary safety certification trusted by DIY retail chains and supermarkets.",
  },
  {
    code: "CE",
    name: "Conformité Européenne",
    scope:
      "Full conformity with European Economic Area health, safety, and environmental protection standards.",
  },
  {
    code: "EMC",
    name: "Electromagnetic Compatibility",
    scope:
      "Verified suppression of electromagnetic interference for safe residential and workshop operation.",
  },
  {
    code: "LVD",
    name: "Low Voltage Directive",
    scope:
      "Electrical insulation and thermal safety compliance for 230–240V / 110V corded power tools.",
  },
  {
    code: "RoHS",
    name: "Restriction of Hazardous Substances",
    scope:
      "Strict control of restricted materials across motors, PCBs, switches, and internal wiring.",
  },
  {
    code: "REACH / SVHC",
    name: "EU Chemical Regulation",
    scope:
      "Tested housings, soft-grip elastomers, and power cords compliant with European SVHC thresholds.",
  },
] as const;
