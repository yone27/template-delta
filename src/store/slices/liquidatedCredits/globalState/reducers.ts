import { PayloadAction } from "@reduxjs/toolkit";
import { liquidatedCreditsFilterType, selectedLiquidatedCreditsType } from "../liquidatedCredits.interface";

// ============== REDUCERS GLOBALES ==============
export const globalReducers = {
  setLoadingLiquidatedCredits: (state: any, action: PayloadAction<boolean>) => {
    state.loadingLiquidatedCredits = action.payload;
  },
  setLiquidatedCreditsFilterGlobal: (state: any, action: PayloadAction<liquidatedCreditsFilterType>) => {
    state.liquidatedCreditsFilterGlobal = action.payload;
  },
  setSelectedLiquidatedCredits: (state: any, action: PayloadAction<selectedLiquidatedCreditsType>) => {
    state.selectedLiquidatedCredits = action.payload;
  },
};

// ============== EXTRA REDUCERS GLOBALES ==============
export const globalExtraReducers = (builder: any) => {
  // Aquí puedes agregar extra reducers globales si es necesario en el futuro
  console.log(builder);
}; 