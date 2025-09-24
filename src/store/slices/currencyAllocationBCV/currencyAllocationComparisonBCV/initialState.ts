import { MULTI_MONTH_RANGES_INITIAL, PERSON_TYPE_INITIAL, TRANSACTION_TYPE_INITIAL } from "../helpers";
import { paramsBCVTable } from "../currencyAllocationBCV.interface";
import { currencyAllocationComparisonBCVFilterType, currencyAllocationComparisonBCVType, initialCurrencyAllocationComparisonBCV } from "./interface";

export interface CurrencyAllocationComparisonBCVState {
  loadingCurrencyAllocationComparisonBCV: boolean;
  currencyAllocationComparisonBCV: currencyAllocationComparisonBCVType;
  currencyAllocationComparisonBCVFilter: currencyAllocationComparisonBCVFilterType;
  loadingButtonCurrencyAllocationComparisonBCV: boolean;
  paramsModalCurrencyAllocationComparisonBCV: {
    from: string;
    to: string;
    subtitle: string;
    title: string;
    bg: string;
    transactionType: number;
    hasTaxDebt: boolean | undefined;
    hasImports: boolean | undefined;
    amountGreaterThan1000: boolean | undefined;
    limit: number;
    offset: number;
    indexPage: number;
    bankingEntityIds?: number[];
    taxId?: string;
    clientName?: string;
    personType?: string;
    economicActivity?: string;
    interventionMedium?: string;
    minAmount?: number | null;
    maxAmount?: number | null;
    isSustitution?: boolean | undefined;
  };
  minMaxDateModalCurrencyAllocationComparisonBCV: {
    from: string;
    to: string;
  },
  currencyAllocationComparisonBCVTable: currencyAllocationComparisonBCVType;
  loadingCurrencyAllocationComparisonBCVTable: boolean;
  paramsCurrencyAllocationComparisonBCVTable: paramsBCVTable;
  currencyAllocationComparisonBCVSustitution: boolean;
}

export const initialCurrencyAllocationComparisonBCVFilter: currencyAllocationComparisonBCVFilterType = {
  transactionType: TRANSACTION_TYPE_INITIAL,
  monthRanges: MULTI_MONTH_RANGES_INITIAL,
  personType: PERSON_TYPE_INITIAL
}

export const initialParamsModalCurrencyAllocationComparisonBCV = {
  from: "",
  to: "",
  subtitle: "",
  title: "",
  bg: "",
  transactionType: 2,
  hasTaxDebt: undefined,
  hasImports: undefined,
  amountGreaterThan1000: undefined,
  limit: 10,
  offset: 0,
  indexPage: 0,
  bankingEntityIds: [],
  taxId: "",
  clientName: "",
  personType: "",
  economicActivity: "",
  interventionMedium: "",
  minAmount: null,
  maxAmount: null,
  isSustitution: undefined
}

export const initialParamsCurrencyAllocationComparisonBCVTable = {
  monthRanges: MULTI_MONTH_RANGES_INITIAL,
  personType: PERSON_TYPE_INITIAL,
  bankingEntities: [],
  bankingEntityIds: [],
  transactionType: "",
  limit: 10,
  offset: 0,
  indexPage: 0
}


export const initialCurrencyAllocationComparisonBCVState: CurrencyAllocationComparisonBCVState = {
  loadingCurrencyAllocationComparisonBCV: false,
  currencyAllocationComparisonBCV: initialCurrencyAllocationComparisonBCV,
  currencyAllocationComparisonBCVFilter: initialCurrencyAllocationComparisonBCVFilter,
  loadingButtonCurrencyAllocationComparisonBCV: false,
  paramsModalCurrencyAllocationComparisonBCV: initialParamsModalCurrencyAllocationComparisonBCV,
  minMaxDateModalCurrencyAllocationComparisonBCV: {
    from: "",
    to: ""
  },
  currencyAllocationComparisonBCVTable: initialCurrencyAllocationComparisonBCV,
  loadingCurrencyAllocationComparisonBCVTable: false,
  paramsCurrencyAllocationComparisonBCVTable: initialParamsCurrencyAllocationComparisonBCVTable,
  currencyAllocationComparisonBCVSustitution: false
}; 