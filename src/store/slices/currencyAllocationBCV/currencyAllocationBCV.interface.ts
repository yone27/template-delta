export interface paramsBCVTable {
    limit: number;
    offset: number;
    indexPage: number;
    monthRanges: any[];
    personType: string;
    bankingEntities?: any[];
    bankingEntityIds?: any[];
    transactionType: string;
    minClientsCountFilter?: number | null;
    maxClientsCountFilter?: number | null;
    minClientsCountSustitutionFilter?: number | null;
    maxClientsCountSustitutionFilter?: number | null;
    minOperationsCountFilter?: number | null;
    maxOperationsCountFilter?: number | null;
    minAmountFilter?: number | null;
    maxAmountFilter?: number | null;
    minCounterValueBsFilter?: number | null;
    maxCounterValueBsFilter?: number | null;
    minPercentageFilter?: number | null;
    maxPercentageFilter?: number | null;
    layerFilter?: number[];
    compliance?: string;
}

export const initialParamsBCVTable: any = {
    limit: 10,
    offset: 0,
    indexPage: 0,
    monthRanges: [],
    bankingEntities: [],
    bankingEntityIds: [],
    minClientsCountFilter: null,
    maxClientsCountFilter: null,
    minClientsCountSustitutionFilter: null,
    maxClientsCountSustitutionFilter: null,
    minOperationsCountFilter: null,
    maxOperationsCountFilter: null,
    minAmountFilter: null,
    maxAmountFilter: null,
    minCounterValueBsFilter: null,
    maxCounterValueBsFilter: null,
    minPercentageFilter: null,
    maxPercentageFilter: null,
    compliance: ""
}