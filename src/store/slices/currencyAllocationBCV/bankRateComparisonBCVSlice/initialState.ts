import { MULTI_MONTH_RANGES_INITIAL, PERSON_TYPE_INITIAL, TRANSACTION_TYPE_INITIAL } from "../helpers";
import { BankRateComparisonBCVType, BankRateComparisonBCVFilterType, initialBankRateComparisonBCV } from "./interface";
import { BankingEntitiesCurrencyAllocationBCV, initialBCVBankingEntities } from "../interface";
import { paramsBCVTable } from "../currencyAllocationBCV.interface";

export interface BankRateComparisonBCVState {
  loadingBankRateComparisonBCV: boolean;
  bankRateComparisonBCV: BankRateComparisonBCVType;
  bankRateComparisonBCVTable: BankRateComparisonBCVType;
  loadingBankRateComparisonBCVTable: boolean;
  bankRateComparisonBCVFilter: BankRateComparisonBCVFilterType;
  paramsModalBankRateComparisonBCV: {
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
  };
  bankRateComparisonBCVBankingEntities: BankingEntitiesCurrencyAllocationBCV[];
  minMaxDateModalBankRateComparisonBCV: {
    from: string;
    to: string;
  };
  paramsBankRateComparisonBCVTable: paramsBCVTable;
  bankRateComparisonBCVSustitution: boolean;
}

export const initialBankRateComparisonBCVFilter: BankRateComparisonBCVFilterType = {
  monthRanges: MULTI_MONTH_RANGES_INITIAL,
  personType: PERSON_TYPE_INITIAL,
  bankingEntities: [],
  transactionType: TRANSACTION_TYPE_INITIAL,
};

export const initialParamsModalBankRateComparisonBCV = {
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
  maxAmount: null
}

export const initialParamsBankRateComparisonBCVTable = {
  monthRanges: MULTI_MONTH_RANGES_INITIAL,
  personType: PERSON_TYPE_INITIAL,
  bankingEntities: [],
  bankingEntityIds: [],
  transactionType: TRANSACTION_TYPE_INITIAL,
  limit: 10,
  offset: 0,
  indexPage: 0
}

export const initialBankRateComparisonBCVState: BankRateComparisonBCVState = {
  loadingBankRateComparisonBCV: false,
  bankRateComparisonBCV: initialBankRateComparisonBCV,
  bankRateComparisonBCVTable: initialBankRateComparisonBCV,
  loadingBankRateComparisonBCVTable: false,
  bankRateComparisonBCVFilter: initialBankRateComparisonBCVFilter,
  paramsModalBankRateComparisonBCV: initialParamsModalBankRateComparisonBCV,
  bankRateComparisonBCVBankingEntities: initialBCVBankingEntities,
  minMaxDateModalBankRateComparisonBCV: {
    from: "",
    to: ""
  },
  paramsBankRateComparisonBCVTable: initialParamsBankRateComparisonBCVTable,
  bankRateComparisonBCVSustitution: false
}; 