export type QCStatus = "passed" | "quarantine" | "blocked" | "expired";

export interface KpiInput {
  b2bSales: number;
  b2cSales: number;
  pendingB2bKyc: number;
  pendingOverrides: number;
  coldChainBatches: { storageTempC: number }[];
  farmerProcurements: { qcStatus: QCStatus }[];
}

export interface KpiItem {
  label: string;
  value: string;
}

export const COLD_CHAIN_MIN_C = 2;
export const COLD_CHAIN_MAX_C = 4;

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const kpiInput: KpiInput = {
  b2bSales: 0,
  b2cSales: 0,
  pendingB2bKyc: 0,
  pendingOverrides: 0,
  coldChainBatches: [],
  farmerProcurements: [],
};

export function calculateKpis(input: KpiInput): KpiItem[] {
  const totalBusinessValue = input.b2bSales + input.b2cSales;
  const pendingB2bKycAndOverrides =
    input.pendingB2bKyc + input.pendingOverrides;
  const coldChainAlerts = input.coldChainBatches.filter(
    (batch) =>
      batch.storageTempC < COLD_CHAIN_MIN_C ||
      batch.storageTempC > COLD_CHAIN_MAX_C
  ).length;
  const farmerProcurementsQcPending = input.farmerProcurements.filter(
    (batch) => batch.qcStatus !== "passed"
  ).length;

  return [
    {
      label: "Total Business Value",
      value: currencyFormatter.format(totalBusinessValue),
    },
    {
      label: "Pending B2B KYC and Overrides",
      value: String(pendingB2bKycAndOverrides),
    },
    {
      label: "Read-Only Ops-Cold-Chain",
      value: String(coldChainAlerts),
    },
    {
      label: "Farmer Procurements QC",
      value: String(farmerProcurementsQcPending),
    },
  ];
}

export const kpis: KpiItem[] = calculateKpis(kpiInput);
