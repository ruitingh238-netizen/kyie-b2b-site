import { getProductByModel } from "@/data/products";

export const CONTAINER_CAPACITIES = {
  "20GP": 28,
  "40HQ": 68,
} as const;

export type ContainerType = keyof typeof CONTAINER_CAPACITIES;

export interface ContainerLineEstimate {
  model: string;
  qty: number;
  pcsPerCarton: number;
  cartons: number;
  isFullCarton: boolean;
  roundedFullQty: number;
  cbm: number;
  grossWeightKg: number;
}

export interface ContainerLoadingEstimate {
  lines: ContainerLineEstimate[];
  byModel: Record<string, ContainerLineEstimate>;
  totalCartons: number;
  totalCbm: number;
  totalGrossWeightKg: number;
  recommendedContainer: ContainerType;
}

export function calculateContainerEstimate(
  items: Array<{ itemKey?: string; model: string; qty: number }>
): ContainerLoadingEstimate {
  const lines: ContainerLineEstimate[] = [];
  const byModel: Record<string, ContainerLineEstimate> = {};

  let totalCartons = 0;
  let totalCbm = 0;
  let totalGrossWeightKg = 0;

  for (const item of items) {
    const product = getProductByModel(item.model);
    if (!product) continue;

    const safeQty = Math.max(1, Math.round(item.qty));
    const pcsPerCarton = Math.max(1, product.pcsPerCarton);
    const cartons = Math.ceil(safeQty / pcsPerCarton);
    const isFullCarton = safeQty % pcsPerCarton === 0;
    const roundedFullQty = cartons * pcsPerCarton;
    const singleCartonCbm =
      (product.cartonLengthCm *
        product.cartonWidthCm *
        product.cartonHeightCm) /
      1_000_000;
    const cbm = singleCartonCbm * cartons;
    const grossWeightKg = product.grossWeightKg * cartons;

    const line: ContainerLineEstimate = {
      model: product.model,
      qty: safeQty,
      pcsPerCarton,
      cartons,
      isFullCarton,
      roundedFullQty,
      cbm,
      grossWeightKg,
    };

    lines.push(line);
    const lookupKey = item.itemKey || product.model;
    byModel[lookupKey] = line;
    if (!byModel[product.model]) {
      byModel[product.model] = line;
    }

    totalCartons += cartons;
    totalCbm += cbm;
    totalGrossWeightKg += grossWeightKg;
  }

  const recommendedContainer: ContainerType =
    totalCbm <= CONTAINER_CAPACITIES["20GP"] ? "20GP" : "40HQ";

  return {
    lines,
    byModel,
    totalCartons,
    totalCbm,
    totalGrossWeightKg,
    recommendedContainer,
  };
}

export function formatContainerEstimateSummary(
  estimate: ContainerLoadingEstimate,
  activeContainer: ContainerType = estimate.recommendedContainer
): string {
  const capacity = CONTAINER_CAPACITIES[activeContainer];
  const utilizationPct =
    capacity > 0 ? Math.round((estimate.totalCbm / capacity) * 100) : 0;
  const remainingCbm = Math.max(0, capacity - estimate.totalCbm);

  let statusLine: string;
  if (estimate.totalCbm > CONTAINER_CAPACITIES["40HQ"]) {
    const pct40 = Math.round(
      (estimate.totalCbm / CONTAINER_CAPACITIES["40HQ"]) * 100
    );
    const containersNeeded = Math.ceil(
      estimate.totalCbm / CONTAINER_CAPACITIES["40HQ"]
    );
    statusLine = `Exceeds 1 x 40HQ (${pct40}% of 68 CBM) - Approx. ${containersNeeded} x 40HQ split shipment needed`;
  } else if (
    activeContainer === "20GP" &&
    estimate.totalCbm > CONTAINER_CAPACITIES["20GP"]
  ) {
    const pct40 = Math.round(
      (estimate.totalCbm / CONTAINER_CAPACITIES["40HQ"]) * 100
    );
    statusLine = `Exceeds 1 x 20GP (${utilizationPct}% of 28 CBM) - Upgrade to 40HQ (${pct40}% of 68 CBM)`;
  } else {
    statusLine = `${utilizationPct}% of ${activeContainer} (${capacity} CBM) - approx. ${remainingCbm.toFixed(1)} CBM remaining`;
  }

  return [
    `Total Cartons: ${estimate.totalCartons} ctns`,
    `Total Volume: ${estimate.totalCbm.toFixed(2)} CBM`,
    `Est. Gross Weight: ${estimate.totalGrossWeightKg.toFixed(1)} kg`,
    `Suggested Container: ${estimate.recommendedContainer} (Selected view: ${activeContainer} - ${statusLine})`,
  ].join(" | ");
}
