// Interfaces para la nueva estructura de respuesta
export interface TransactionSummary {
    transactionTypeId: number;
    totalClientCount: number;
    transactionCount: number;
    totalAmount: number;
    totalCounterValueBs: number;
    allocationPercentage?: number; // Para summaries dentro de dateRangeSummaries
    percentage?: number; // Para summaries en el summary general
}

export interface DateRangeSummary {
    range: {
        from: string;
        to: string;
    };
    rangeLabel: string;
    rangeMonths: string;
    summaries: TransactionSummary[];
}

export interface GrandTotal {
    totalClientCount: number;
    totalSubstitutedClientCount: number;
    transactionCount: number;
    totalAmount: number;
    totalCounterValueBs: number;
    percentage: number;
}

export interface SummaryData {
    byTransactionType: TransactionSummary[];
    grandTotal: GrandTotal;
}

export interface currencyAllocationComparisonBCVType {
    dateRangeSummaries: DateRangeSummary[];
    summary: SummaryData;
    count?: number;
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


export interface currencyAllocationComparisonBCVFilterType {
    transactionType: string;
    personType: string;
    monthRanges: Array<{
        from: string;
        to: string;
    }>;
}

export interface currencyAllocationComparisonBCVTableFilterType {
    transactionType: string;
    personType: string;
    dateRanges: Array<{
        from: string;
        to: string;
    }>;
}

export const initialCurrencyAllocationComparisonBCV: currencyAllocationComparisonBCVType = {
    dateRangeSummaries: [],
    summary: {
        byTransactionType: [],
        grandTotal: {
            totalClientCount: 0,
            transactionCount: 0,
            totalAmount: 0,
            totalCounterValueBs: 0,
            percentage: 0,
            totalSubstitutedClientCount: 0
        }
    }
}
