export interface currencyAllocationBCVFilterType {
  transactionType: string;
  personType: string;
  monthRanges: Array<{
    from: string;
    to: string;
  }>;
}

export interface selectedCurrencyAllocationBCVType {
  value: string;
  description: string;
}