import { currencyAllocationBCVSlice } from "../currencyAllocationBCVSlice";

// Exportar solo las acciones principales (globales)
export const {
  setLoadingCurrencyAllocationBCV,
  setCurrencyAllocationBCVFilterGlobal,
  setSelectedCurrencyAllocationBCV,
  setCurrencyAllocationBCVSustitution
} = currencyAllocationBCVSlice.actions;
