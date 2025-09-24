import { currencyAllocationBCVSlice } from '../currencyAllocationBCVSlice';

// Exportar solo las acciones relacionadas con Banks
export const {
  setCurrencyAllocationComparisonBCV,
  setCurrencyAllocationComparisonBCVFilter,
  setLoadingButtonCurrencyAllocationComparisonBCV,
  setParamsModalCurrencyAllocationComparisonBCV,
  setMinMaxDateModalCurrencyAllocationComparisonBCV,
  setCurrencyAllocationComparisonBCVTable,
  setParamsCurrencyAllocationComparisonBCVTable,
  setCurrencyAllocationComparisonBCVSustitution
} = currencyAllocationBCVSlice.actions;

// También podemos exportar los thunks si existen
export * from './thunks'; 