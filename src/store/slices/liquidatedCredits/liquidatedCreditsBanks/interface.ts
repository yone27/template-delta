export interface liquidatedCreditsBanksType {
    data: {
        details: BankDetail[];
        summary: BankSummary;
    };
    count: number;
    limit: number;
    offset: number;
}

export interface BankDetail {
    bankingEntityId: string;
    bankingEntity: string;
    currencyId: number;
    currency: string;
    sectorId: string;
    bankingSector: string;
    currencyAmount: number;
    currencyAmountCounterValue: number;
    totalAmount: number;
    percentage: number;
}
export interface BankSummary {
    publicCurrencyAmount: number;
    publicCurrencyAmountCounterValue: number;
    publicTotalAmount: number;
    privateCurrencyAmount: number;
    privateCurrencyAmountCounterValue: number;
    privateTotalAmount: number;
    currencyAmount: number;
    currencyAmountCounterValue: number;
    totalAmount: number;
    totalLastAmount: number;
    percentage: number;
    exchangeRateAverage: number;
}


export interface liquidatedCreditsBanksFilterType {
    from: string;
    to: string;
    transactionType: number;
    agreementTypeList?: string | null;
    period?: string;
    currencyId: number;
    limit?: number;
    offset?: number;
}

export const initialLiquidatedCreditsBanks: liquidatedCreditsBanksType = {
    data: {
        details: [],
        summary: {
            publicCurrencyAmount: 0,
            publicCurrencyAmountCounterValue: 0,
            publicTotalAmount: 0,
            privateCurrencyAmount: 0,
            privateCurrencyAmountCounterValue: 0,
            privateTotalAmount: 0,
            currencyAmount: 0,
            currencyAmountCounterValue: 0,
            totalAmount: 0,
            totalLastAmount: 0,
            percentage: 0,
            exchangeRateAverage: 0
        },
    },
    count: 0,
    limit: 0,
    offset: 0
}
