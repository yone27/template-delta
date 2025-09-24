import { currencyAllocationBCVSlice } from '../currencyAllocationBCVSlice';

// Exportar solo las acciones relacionadas con Banks
export const {
  setCurrencyLayerInterventionComparisonBCV,
  setCurrencyLayerInterventionComparisonBCVFilter,
  setLoadingButtonCurrencyLayerInterventionComparisonBCV,
  setParamsModalCurrencyLayerInterventionComparisonBCV,
  setCurrencyLayerInterventionComparisonBCVBankingEntities,
  setMinMaxDateModalCurrencyLayerInterventionComparisonBCV,
  setParamsCurrencyLayerInterventionComparisonBCVTable,
  setCurrencyLayerInterventionComparisonBCVSustitution,
} = currencyAllocationBCVSlice.actions;

// También podemos exportar los thunks si existen
export * from './thunks'; 