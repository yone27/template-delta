// Interfaces para la respuesta de bankRateComparisonBCV
export interface BankRateComparisonBCVRange {
    range: {
        from: string;
        to: string;
    };
    rangeLabel: string;
    rangeMonths: string;
    exchangeRate: number;
    amount: number;
    counterValueBs: number;
    percentage: number;
    clientCount: number;
    transactionCount: number;
    averageExchangeRate: number;
}

export interface BankRateComparisonBCVBank {
    id: string;
    name: string;
    totalAmount: number;
    totalCounterValueBs: number;
    percentage: number;
    totalClientCount: number;
    totalTransactionCount: number;
    dateRangeSummaries: BankRateComparisonBCVRange[];
}

export interface BankRateComparisonBCVGrandTotal {
    totalAmount: number;
    totalCounterValueBs: number;
    totalClientCount: number;
    totalTransactionCount: number;
    allocationPercentage: number;
    totalSubstitutedClientCount?: number;
}

export interface BankRateComparisonBCVType {
    banks: BankRateComparisonBCVBank[];
    grandTotal: BankRateComparisonBCVGrandTotal;
    count?: number;
}

export interface BankRateComparisonBCVFilterType {
    monthRanges: Array<{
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
}


export interface BankRateComparisonBCVTableFilterType {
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
}

export interface BankRateComparisonBCVFilterTypeBankingEntities {
    monthRanges: Array<{
        from: string;
        to: string;
    }>;
    personType: string;
    transactionType: string;
}

export const initialBankRateComparisonBCV: BankRateComparisonBCVType = {
    banks: [],
    grandTotal: {
        totalAmount: 0,
        totalCounterValueBs: 0,
        totalClientCount: 0,
        totalTransactionCount: 0,
        allocationPercentage: 0
    }
};
