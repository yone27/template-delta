export interface ComplianceBreakdown {
  clientCount: number;
  percentage: number;
  amount: number;
  counterValueBs: number;
  transactionCount?: number;
}

/* ──────────────── Capas (detalle) ──────────────── */
export interface LayerDetail {
  layer: string;
  description: string;
  clientCount: number;
  amount: number;
  percentage: number;
  counterValueBs: number;
  transactionCount: number;
  compliant: ComplianceBreakdown;
  nonCompliant: ComplianceBreakdown;
}

/* ─────── Resumen de cada mes dentro de un banco ─────── */
export interface DateRangeSummary {
  range: { from: string; to: string };
  rangeLabel: string;
  rangeMonths: string;
  exchangeRate: number;

  /* métricas del mes (fila Total <mes>) */
  amount: number;
  counterValueBs: number;
  percentage: number;
  clientCount: number;
  transactionCount: number;

  /* capas (Capa 1/2/3) */
  layers: LayerDetail[];

  /* resumen agregado del mes */
  summary: {
    totalClients: number;
    totalAmount: number;
    totalCounterValueBs: number;
    compliant: Omit<ComplianceBreakdown, 'transactionCount'>;
    nonCompliant: Omit<ComplianceBreakdown, 'transactionCount'>;
  };
}

/* ──────── Gran total (todas las entidades) ──────── */
export interface LayerGrandTotal {
  layer: string;
  description: string;

  totalClientCount: number;
  totalAmount: number;
  totalCounterValueBs: number;
  totalTransactionCount: number;

  totalCompliant: ComplianceBreakdown;
  totalNonCompliant: ComplianceBreakdown;
  percentage: number;
}

export interface GrandTotal {
  totalClients: number;
  totalSubstitutedClients: number;
  totalAmount: number;
  totalCounterValueBs: number;
  totalTransactions: number;
  byLayers: LayerGrandTotal[];
}

/* ───────── Tipo principal de la respuesta ───────── */
export interface CurrencyLayerAllocationBCVType {
  dateRangeSummaries: DateRangeSummary[];
  grandTotal: GrandTotal;
  count?: number;
}

/* ───────── Filtro que consume el backend ───────── */
export interface CurrencyLayerAllocationBCVFilterType {
  transactionType: string | number;
  personType: string;
  monthRanges: { from: string; to: string }[];
}

export interface CurrencyLayerAllocationBCVTableType {
  transactionType: string | number;
  personType: string;
  dateRanges: { from: string; to: string }[];
}
