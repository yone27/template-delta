export interface liquidatedCreditsFilterType {
  from: string;
  to: string;
  transactionType: number;
  currencyId: number;
  agreementTypeList?: string | null;
  period: string;
}

export interface selectedLiquidatedCreditsType {
  value: string;
  description: string;
}