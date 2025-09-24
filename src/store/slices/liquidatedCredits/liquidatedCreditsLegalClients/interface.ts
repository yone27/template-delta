export interface liquidatedCreditsLegalClientsFilterType {
  from: string;
  to: string;
  transactionType: number;
  currencyId: number;
  agreementTypeList?: string | null;
  period: string;
  limit: number;
  personTypeId: number;
}

export interface legalClientType {
  personId: string;
  identification: string;
  personName: string;
  documentType: string;
  currencyAmount: number;
  currencyAmountCounterValue: number;
  totalAmount: number;
  exchangeRateAverage: number;
}

export interface liquidatedCreditsLegalClientsResponseType {
  data: legalClientType[];
  count: number;
  limit: number;
  offset: number;
}

export const initialLiquidatedCreditsLegalClients: liquidatedCreditsLegalClientsResponseType = {
  data: [],
  count: 0,
  limit: 10,
  offset: 0
}; 