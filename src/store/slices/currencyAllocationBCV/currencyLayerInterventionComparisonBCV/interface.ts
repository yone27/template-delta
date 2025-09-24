/* --------- Capas dentro de cada rango y en el gran total --------- */
export interface LayerDetail {
  layer: string;
  description: string;
  clientCount: number;
  amount: number;
  percentage: number;
  counterValueBs: number;
}

/* --------- Resumen por rango de fechas dentro de cada banco --------- */
export interface DateRangeSummary {
  range: { from: string; to: string };
  rangeLabel: string;
  rangeMonths: string;
  exchangeRate: number;
  amount: number;
  counterValueBs: number;
  percentage: number;
  clientCount: number;
  transactionCount: number;
  layers: LayerDetail[];
}

/* --------- Resumen principal por banco --------- */
export interface BankInterventionSummary {
  id: string;
  name: string;
  totalAmount: number;
  totalCounterValueBs: number;
  percentage: number;
  totalClientCount: number;
  totalTransactionCount: number;
  dateRangeSummaries: DateRangeSummary[];
}

/* --------- Totales globales --------- */
export interface LayerGrandTotal extends Omit<LayerDetail, 'clientCount' | 'amount' | 'counterValueBs'> {
  totalClientCount: number;
  totalAmount: number;
  totalCounterValueBs: number;
}

export interface GrandTotal {
  totalClientCount: number;
  totalSubstitutedClientCount: number;
  totalAmount: number;
  totalCounterValueBs: number;
  totalTransactionCount: number;
  byLayers: LayerGrandTotal[];
}

/* --------- Tipo principal de la respuesta --------- */
export interface BankLayerInterventionComparisonBCVType {
  banks: BankInterventionSummary[];
  grandTotal: GrandTotal;
  count?: number;
}

/* --------- Filtro que recibe el backend --------- */
export interface BankLayerInterventionComparisonBCVFilterType {
  transactionType: string;
  personType: string;                                  // Natural / Jurídica, etc.
  monthRanges: { from: string; to: string }[];        // Rango (uno o varios meses)
  bankingEntities: number[];
}

export interface CurrencyLayerInterventionComparisonBCVTableFilterType {
  dateRanges?: Array<{
      from: string;
      to: string;
  }>;
  personType: string;
  bankingEntities: number[];
  transactionType: string;
  clientsCountFilter?: {
      min?: number;
      max?: number;
  };
  operationsCountFilter?: {
      min?: number;
      max?: number;
  };
  amountFilter?: {
      min?: number;
      max?: number;
  };
  counterValueBsFilter?: {
      min?: number;
      max?: number;
  };
  percentageFilter?: {
      min?: number;
      max?: number;
  };
  layerFilter?: number[];
  compliance?: string;
}