import { PayloadAction } from "@reduxjs/toolkit";
import { currencyAllocationBCVFilterType, selectedCurrencyAllocationBCVType } from "./interface";

// ============== REDUCERS GLOBALES ==============
export const globalReducers = {
  setLoadingCurrencyAllocationBCV: (state: any, action: PayloadAction<boolean>) => {
    state.loadingCurrencyAllocationBCV = action.payload;
  },
  setCurrencyAllocationBCVFilterGlobal: (state: any, action: PayloadAction<currencyAllocationBCVFilterType>) => {
    state.currencyAllocationBCVFilterGlobal = action.payload;
  },
  setSelectedCurrencyAllocationBCV: (state: any, action: PayloadAction<selectedCurrencyAllocationBCVType>) => {
    state.selectedCurrencyAllocationBCV = action.payload;
  },
  setCurrencyAllocationBCVSustitution: (state: any, action: PayloadAction<boolean>) => {
    state.currencyAllocationBCVSustitution = action.payload;
  },
};

// ============== EXTRA REDUCERS GLOBALES ==============
export const globalExtraReducers = (builder: any) => {
  // Aquí puedes agregar extra reducers globales si es necesario en el futuro
  console.log(builder);
}; 