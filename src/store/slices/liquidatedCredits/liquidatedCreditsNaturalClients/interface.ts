export interface liquidatedCreditsNaturalClientsFilterType {
  from: string;
  to: string;
  transactionType: number;
  currencyId: number;
  agreementTypeList?: string | null;
  period: string;
  limit: number;
  personTypeId: number;
}

export interface naturalClientType {
  personId: string;
  identification: string;
  personName: string;
  documentType: string;
  currencyAmount: number;
  currencyAmountCounterValue: number;
  totalAmount: number;
  exchangeRateAverage: number;
}

export interface liquidatedCreditsNaturalClientsResponseType {
  data: naturalClientType[];
  count: number;
  limit: number;
  offset: number;
}

export const initialLiquidatedCreditsNaturalClients: liquidatedCreditsNaturalClientsResponseType = {
  data: [],
  count: 0,
  limit: 10,
  offset: 0
}; 