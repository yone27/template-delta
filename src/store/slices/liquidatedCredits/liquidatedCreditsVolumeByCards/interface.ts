export interface LiquidatedCreditsVolumeByCardsSummary {
  totalAmount: number;
  totalAmountCounterValue: number;
  totalTransaction: number;
  totalClients: number;
  totalBanks: number;
  exchangeRateAverage: number;
}

export interface liquidatedCreditsVolumeByCardsFilterType {
  from: string;
  to: string;
  transactionType: number;
  currencyId: number;
  agreementTypeList?: string | null;
  period: string;
}

export interface liquidatedCreditsVolumeByCardsType {
  data: {
    summary: LiquidatedCreditsVolumeByCardsSummary;
  };
}

export const initialLiquidatedCreditsVolumeByCards: liquidatedCreditsVolumeByCardsType = {
  data: {
    summary: {
      totalAmount: 0,
      totalAmountCounterValue: 0,
      totalTransaction: 0,
      totalClients: 0,
      totalBanks: 0,
      exchangeRateAverage: 0
    }
  }
}; 