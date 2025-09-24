
export interface CreditByDestinationDetail {
    fundsDestinationId: string;
    fundsDestination: string;
    currencyId: number;
    currency: string;
    currencyAmount: number;
    currencyAmountCounterValue: number;
    totalTransaction: number;
    percentage: number;
}

export interface CreditByDestinationSummary {
    currencyAmount: number;
    currencyAmountCounterValue: number;
    totalAmount: number;
    totalLastAmount: number;
    percentage: number;
    exchangeRateAverage: number;
}

export interface LiquidatedCreditsByDestinationResponse {
    data: {
        details: CreditByDestinationDetail[];
        summary: CreditByDestinationSummary;
    };
    count: number;
    limit: number;
    offset: number;
}

export interface LiquidatedCreditsByDestinationFilterType {
    from: string;
    to: string;
    transactionType: number;
    agreementTypeList: string;
    period: string;
  }