import { currencyAllocationBCVSlice } from '../currencyAllocationBCVSlice';

export const {
  setBankRateComparisonBCV,
  setBankRateComparisonBCVFilter,
  setLoadingBankRateComparisonBCV,
  setParamsModalBankRateComparisonBCV,
  setBankRateComparisonBCVBankingEntities,
  setMinMaxDateModalBankRateComparisonBCV,
  setBankRateComparisonBCVTable,
  setParamsBankRateComparisonBCVTable,
  setBankRateComparisonBCVSustitution
} = currencyAllocationBCVSlice.actions;

export * from './thunks'; 