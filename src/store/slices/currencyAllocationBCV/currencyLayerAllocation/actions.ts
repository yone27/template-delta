import { currencyAllocationBCVSlice } from '../currencyAllocationBCVSlice';

// Exportar solo las acciones relacionadas con Banks
export const {
  setCurrencyLayerAllocation,
  setCurrencyLayerAllocationFilter,
  setLoadingButtonCurrencyLayerAllocation,
  setParamsModalCurrencyLayerAllocation,
  setMinMaxDateModalCurrencyLayerAllocation,
  setParamsCurrencyLayerAllocationTable,
  setCurrencyLayerAllocationSustitution
} = currencyAllocationBCVSlice.actions;

// También podemos exportar los thunks si existen
export * from './thunks'; 