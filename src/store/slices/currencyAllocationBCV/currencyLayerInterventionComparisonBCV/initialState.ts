import {
  MULTI_MONTH_RANGES_INITIAL,
  PERSON_TYPE_INITIAL,
  TRANSACTION_TYPE_INITIAL,
} from '../helpers';
import {
  BankLayerInterventionComparisonBCVFilterType,
  BankLayerInterventionComparisonBCVType,
} from './interface';
import { BankingEntitiesCurrencyAllocationBCV, initialBCVBankingEntities } from '../interface';
import { paramsBCVTable } from '../currencyAllocationBCV.interface';

// Forma completa del slice
export interface BankLayerInterventionComparisonBCVState {
  loadingCurrencyLayerInterventionComparisonBCV: boolean;
  currencyLayerInterventionComparisonBCV: BankLayerInterventionComparisonBCVType;
  currencyLayerInterventionComparisonBCVTable: BankLayerInterventionComparisonBCVType;
  loadingCurrencyLayerInterventionComparisonBCVTable: boolean;
  currencyLayerInterventionComparisonBCVFilter: BankLayerInterventionComparisonBCVFilterType;
  loadingButtonCurrencyLayerInterventionComparisonBCV: boolean;
  paramsModalCurrencyLayerInterventionComparisonBCV: {
    from: string;
    to: string;
    subtitle: string;
    title: string;
    bg: string;
    transactionType: number;
    hasTaxDebt?: boolean;
    hasImports?: boolean;
    amountGreaterThan1000?: boolean;
    limit: number;
    offset: number;
    indexPage: number;
    bankingEntityIds?: number[];
    taxId?: string;
    clientName?: string;
    personType?: string;
    economicActivity?: string;
    interventionMedium?: string;
    layer?: string;
    minAmount?: number | null;
    maxAmount?: number | null;
  };
  currencyLayerInterventionComparisonBCVBankingEntities: BankingEntitiesCurrencyAllocationBCV[];
  minMaxDateModalCurrencyLayerInterventionComparisonBCV: {
    from: string;
    to: string;
  };
  paramsCurrencyLayerInterventionComparisonBCVTable: paramsBCVTable;
  currencyLayerInterventionComparisonBCVSustitution: boolean; 
}

// Filtros iniciales
export const initialCurrencyLayerInterventionComparisonBCVFilter: BankLayerInterventionComparisonBCVFilterType =
{
  transactionType: TRANSACTION_TYPE_INITIAL,
  monthRanges: MULTI_MONTH_RANGES_INITIAL,
  personType: PERSON_TYPE_INITIAL,
  bankingEntities: [],
};

/* ---------- Objeto vacío con la misma forma de la respuesta ---------- */
export const initialBankLayerInterventionComparisonBCV: BankLayerInterventionComparisonBCVType = {
  banks: [],
  grandTotal: {
    totalClientCount: 0,
    totalAmount: 0,
    totalCounterValueBs: 0,
    totalTransactionCount: 0,
    byLayers: [],
    totalSubstitutedClientCount: 0,
  },
};

// Parámetros del modal
export const initialParamsModalCurrencyLayerInterventionComparisonBCV = {
  from: '',
  to: '',
  subtitle: '',
  title: '',
  bg: '',
  transactionType: 2,
  hasTaxDebt: undefined,
  hasImports: undefined,
  amountGreaterThan1000: undefined,
  limit: 10,
  offset: 0,
  indexPage: 0,
  bankingEntityIds: [],
  taxId: '',
  clientName: '',
  personType: '',
  economicActivity: '',
  interventionMedium: '',
  minAmount: null,
  maxAmount: null,
  layer: '',
};

export const initialParamsCurrencyLayerInterventionComparisonBCVTable = {
  monthRanges: MULTI_MONTH_RANGES_INITIAL,
  personType: PERSON_TYPE_INITIAL,
  bankingEntities: [],
  bankingEntityIds: [],
  transactionType: TRANSACTION_TYPE_INITIAL,
  limit: 10,
  offset: 0,
  indexPage: 0
}


// Estado global inicial
export const initialCurrencyLayerInterventionComparisonBCVState: BankLayerInterventionComparisonBCVState =
{
  loadingCurrencyLayerInterventionComparisonBCV: false,
  currencyLayerInterventionComparisonBCV: initialBankLayerInterventionComparisonBCV,
  currencyLayerInterventionComparisonBCVTable: initialBankLayerInterventionComparisonBCV,
  loadingCurrencyLayerInterventionComparisonBCVTable: false,
  currencyLayerInterventionComparisonBCVFilter: initialCurrencyLayerInterventionComparisonBCVFilter,
  loadingButtonCurrencyLayerInterventionComparisonBCV: false,
  paramsModalCurrencyLayerInterventionComparisonBCV: initialParamsModalCurrencyLayerInterventionComparisonBCV,
  currencyLayerInterventionComparisonBCVBankingEntities: initialBCVBankingEntities,
  minMaxDateModalCurrencyLayerInterventionComparisonBCV: {
    from: '',
    to: '',
  },
  paramsCurrencyLayerInterventionComparisonBCVTable: initialParamsCurrencyLayerInterventionComparisonBCVTable,
  currencyLayerInterventionComparisonBCVSustitution: false,
};
