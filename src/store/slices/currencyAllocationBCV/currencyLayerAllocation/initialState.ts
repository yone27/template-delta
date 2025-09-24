import {
  MULTI_MONTH_RANGES_INITIAL,
  PERSON_TYPE_INITIAL,
  TRANSACTION_TYPE_INITIAL,
} from '../helpers';
import {
  CurrencyLayerAllocationBCVFilterType,
  CurrencyLayerAllocationBCVType,
} from './interface';
import { BankingEntitiesCurrencyAllocationBCV, initialBCVBankingEntities } from '../interface';
import { paramsBCVTable } from '../currencyAllocationBCV.interface';

// Forma completa del slice
export interface CurrencyLayerAllocationState {
  loadingCurrencyLayerAllocation: boolean;
  loadingCurrencyLayerAllocationTable: boolean;
  currencyLayerAllocation: CurrencyLayerAllocationBCVType;
  currencyLayerAllocationTable: CurrencyLayerAllocationBCVType;
  currencyLayerAllocationFilter: CurrencyLayerAllocationBCVFilterType;
  loadingButtonCurrencyLayerAllocation: boolean;
  paramsModalCurrencyLayerAllocation: {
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
  currencyLayerAllocationBankingEntities: BankingEntitiesCurrencyAllocationBCV[];
  minMaxDateModalCurrencyLayerAllocation: {
    from: string;
    to: string;
  };
  paramsCurrencyLayerAllocationTable: paramsBCVTable;
  currencyLayerAllocationSustitution: boolean;
}

// Filtros iniciales
export const initialCurrencyLayerAllocationFilter: CurrencyLayerAllocationBCVFilterType =
{
  transactionType: TRANSACTION_TYPE_INITIAL,
  monthRanges: MULTI_MONTH_RANGES_INITIAL,
  personType: PERSON_TYPE_INITIAL,
};

/* ---------- Objeto vacío con la misma forma de la respuesta ---------- */
export const initialCurrencyLayerAllocationBCV: CurrencyLayerAllocationBCVType = {
  dateRangeSummaries: [],
  grandTotal: {
    totalClients: 0,
    totalAmount: 0,
    totalCounterValueBs: 0,
    totalTransactions: 0,
    byLayers: [],
    totalSubstitutedClients: 0
  },
};

// Parámetros del modal
export const initialParamsModalCurrencyLayerAllocation = {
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

export const initialParamsCurrencyLayerAllocationTable = {
  monthRanges: MULTI_MONTH_RANGES_INITIAL,
  personType: PERSON_TYPE_INITIAL,
  transactionType: TRANSACTION_TYPE_INITIAL,
  limit: 10,
  offset: 0,
  indexPage: 0
}

// Estado global inicial
export const initialCurrencyLayerAllocationState: CurrencyLayerAllocationState =
{
  loadingCurrencyLayerAllocation: false,
  loadingCurrencyLayerAllocationTable: false,
  currencyLayerAllocationTable: initialCurrencyLayerAllocationBCV,
  currencyLayerAllocation: initialCurrencyLayerAllocationBCV,
  currencyLayerAllocationFilter: initialCurrencyLayerAllocationFilter,
  loadingButtonCurrencyLayerAllocation: false,
  paramsModalCurrencyLayerAllocation: initialParamsModalCurrencyLayerAllocation,
  currencyLayerAllocationBankingEntities: initialBCVBankingEntities,
  minMaxDateModalCurrencyLayerAllocation: {
    from: '',
    to: '',
  },
  paramsCurrencyLayerAllocationTable: initialParamsCurrencyLayerAllocationTable,
  currencyLayerAllocationSustitution: false,
};
