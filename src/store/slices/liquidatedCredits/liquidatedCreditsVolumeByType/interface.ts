export interface LiquidatedCreditsVolumeByTypeDataEntry {
  agreementDate: string;
  currencyId: string;
  currency: string;
  agreementTypeData: Array<{
    agreementTypeId: string;
    agreementType: string;
    totalAmount: number;
    totalAmountCounterValue: number;
    totalTransaction: number;
  }>;
}

export interface LiquidatedCreditsVolumeByTypeSummaryEntry {
  agreementTypeId: string;
  agreementType: string;
  totalAmount: number;
  totalAmountCounterValue: number;
  totalTransaction: number;
  exchangeRateAverage: number;
}

export interface LiquidatedCreditsVolumeByTypeResponse {
  data: {
    details: LiquidatedCreditsVolumeByTypeDataEntry[];
    summary: LiquidatedCreditsVolumeByTypeSummaryEntry[];
  };
  count: number;
  limit: number;
  offset: number;
}

export interface liquidatedCreditsVolumeByTypeFilterType {
  from: string;
  to: string;
  transactionType: number;
  currencyId: number;
  agreementTypeList?: string | null;
  period: string;
}

export interface liquidatedCreditsVolumeByTypeType {
  data: {
    details: LiquidatedCreditsVolumeByTypeDataEntry[];
    summary: LiquidatedCreditsVolumeByTypeSummaryEntry[];
  };
  count: number;
  limit: number;
  offset: number;
}

export const initialLiquidatedCreditsVolumeByType: liquidatedCreditsVolumeByTypeType = {
  data: {
    details: [],
    summary: []
  },
  count: 0,
  limit: 10,
  offset: 0
}; 