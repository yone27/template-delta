export interface AgreementTypeData {
    agreementTypeId: string;
    agreementType: string;
    totalAmount: number;
    totalAmountCounterValue: number;
    totalTransaction: number;
}

export interface CreditByBankAndTypeDetail {
    bankingEntityId: string;
    bankingEntity: string;
    currencyId: string;
    currency: string;
    agreementTypeData: AgreementTypeData[];
    totalAmount: number;
    totalAmountCounterValue: number;
    totalTransaction: number;
    rank: number;
    percentage: number;
}

export interface CreditByBankAndTypeSummaryItem {
    agreementTypeId: string;
    agreementType: string;
    totalAmount: number;
    totalAmountCounterValue: number;
    totalTransaction: number;
    exchangeRateAverage: number;
}

export interface CreditByBankAndTypeGlobal {
    totalAmount: number;
    totalAmountCounterValue: number;
    totalTransaction: number;
}

export interface LiquidatedCreditsByBankAndTypeResponse {
    data: {
        details: CreditByBankAndTypeDetail[];
        summary: CreditByBankAndTypeSummaryItem[];
        global: CreditByBankAndTypeGlobal;
    };
    count: number;
    limit: number;
    offset: number;
}

export interface LiquidatedCreditsByBankAndTypeFilterType {
    from: string;
    to: string;
    transactionType: number;
    agreementTypeList: string;
    period: string;
} 