export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const WEB3FORMS_ACCESS_KEY = "a056157e-b716-4b28-b584-e1f26fe0956a";
export const CATALOG_PDF_URL = "/KYIE-Power-Tools-Catalog.pdf";
export const CATALOG_PDF_FILENAME = "KYIE-Power-Tools-Catalog.pdf";

export const RFQ_THANK_YOU_MESSAGE =
  "Thank you! Your RFQ has been sent. We will reply with a formal quotation within 12–24 hours.";

export const CUSTOM_PLUG_OPTION = "Other / Custom Plug & Cord Length";

export const TARGET_MARKET_PLUG_OPTIONS = [
  "Euro VDE (EU / Turkey, 230–240V, 50Hz)",
  "UK BS (UK / Ireland / UAE, 230V, 50Hz)",
  "Middle East / Saudi (Type G, 230V, 60Hz)",
  "Switzerland SEV (230V, 50Hz)",
  "US / Canada UL (110–120V, 60Hz)",
  "Australia / NZ SAA (230–240V, 50Hz)",
  "Brazil (Type N, 127V / 220V, 60Hz)",
  "South Africa SABS (230V, 50Hz)",
  "Argentina / LATAM (110–220V, 50/60Hz)",
  CUSTOM_PLUG_OPTION,
] as const;

export function formatTargetMarketSelection(
  targetMarket: string,
  customPlugSpec?: string
): string {
  const custom = customPlugSpec?.trim();
  if (targetMarket === CUSTOM_PLUG_OPTION && custom) {
    return `${targetMarket}: ${custom}`;
  }
  return targetMarket;
}

export interface FormatProductLineInput {
  model: string;
  shortName: string;
  qty: number | string;
  variant?: string;
}

export function formatProductsList(items: FormatProductLineInput[]): string {
  if (items.length === 0) {
    return "General OEM/ODM Inquiry (No specific model selected)";
  }

  return items
    .map((item, idx) => {
      const qtyStr =
        typeof item.qty === "number" ? `${item.qty} pcs` : String(item.qty);
      const modelWithVariant = item.variant
        ? `${item.model} — ${item.variant}`
        : item.model;
      const label = item.shortName
        ? `${modelWithVariant} (${item.shortName})`
        : modelWithVariant;
      return `${idx + 1}. ${label} - Qty: ${qtyStr}`;
    })
    .join("\n");
}

export interface SubmitWeb3FormsPayload {
  name: string;
  company: string;
  email: string;
  targetMarket: string;
  customPlugSpec?: string;
  productsList: string;
  containerEstimate?: string;
  message?: string;
  botcheck?: boolean;
}

export interface SubmitWeb3FormsResult {
  ok: boolean;
  message?: string;
}

export async function submitWeb3FormsRfq(
  payload: SubmitWeb3FormsPayload
): Promise<SubmitWeb3FormsResult> {
  const customPlugDetails =
    payload.targetMarket === CUSTOM_PLUG_OPTION
      ? payload.customPlugSpec?.trim() || ""
      : "";

  const body = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `New B2B RFQ from ${payload.company.trim() || payload.name.trim()}`,
    from_name: "KYIE Power Tools Website",
    name: payload.name.trim(),
    company: payload.company.trim(),
    email: payload.email.trim(),
    replyto: payload.email.trim(),
    target_market: formatTargetMarketSelection(
      payload.targetMarket,
      customPlugDetails
    ),
    ...(customPlugDetails
      ? { custom_plug_cord_details: customPlugDetails }
      : {}),
    products_list: payload.productsList,
    ...(payload.containerEstimate
      ? { container_estimate: payload.containerEstimate }
      : {}),
    message: payload.message?.trim() || "(No additional message)",
    botcheck: Boolean(payload.botcheck),
  };

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (response.ok && data?.success) {
      return { ok: true, message: data.message };
    }

    return {
      ok: false,
      message:
        data?.message ||
        "Unable to submit RFQ right now. Please try again or contact us via email / WhatsApp.",
    };
  } catch {
    return {
      ok: false,
      message:
        "Network error while sending RFQ. Please check your connection or reach us directly via email / WhatsApp.",
    };
  }
}

export interface SubmitCatalogLeadPayload {
  workEmail: string;
  company: string;
  botcheck?: boolean;
}

export async function submitCatalogLead(
  payload: SubmitCatalogLeadPayload
): Promise<SubmitWeb3FormsResult> {
  const body = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `Catalog Download Lead from ${payload.company.trim() || payload.workEmail.trim()}`,
    from_name: "KYIE Power Tools Website",
    email: payload.workEmail.trim(),
    replyto: payload.workEmail.trim(),
    company: payload.company.trim(),
    lead_type: "21-Page Electronic Catalog PDF Download",
    catalog_file: CATALOG_PDF_URL,
    botcheck: Boolean(payload.botcheck),
  };

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (response.ok && data?.success) {
      return { ok: true, message: data.message };
    }

    return {
      ok: false,
      message:
        data?.message ||
        "Unable to process your request right now. Please try again.",
    };
  } catch {
    return {
      ok: false,
      message:
        "Network error while submitting request. Please check your connection and try again.",
    };
  }
}
