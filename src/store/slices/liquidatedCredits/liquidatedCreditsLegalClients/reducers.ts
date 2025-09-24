import { PayloadAction } from "@reduxjs/toolkit";
import { liquidatedCreditsLegalClientsFilterType, liquidatedCreditsLegalClientsResponseType } from "./interface";
import { getLiquidatedCreditsLegalClients } from "./thunks";

// ============== REDUCERS CLIENTES JURÍDICOS ==============
export const legalClientsReducers = {
  setLiquidatedCreditsLegalClients: (state: any, action: PayloadAction<liquidatedCreditsLegalClientsResponseType>) => {
    state.liquidatedCreditsLegalClients = action.payload;
    state.loadingLiquidatedCreditsLegalClients = false;
  },
  setLiquidatedCreditsLegalClientsFilter: (state: any, action: PayloadAction<liquidatedCreditsLegalClientsFilterType>) => {
    state.liquidatedCreditsLegalClientsFilter = action.payload;
  },
  setLoadingButtonLiquidatedCreditsLegalClients: (state: any, action: PayloadAction<boolean>) => {
    state.loadingButtonLiquidatedCreditsLegalClients = action.payload;
  },
};

// ============== EXTRA REDUCERS CLIENTES JURÍDICOS ==============
export const legalClientsExtraReducers = (builder: any) => {
  builder.addCase(getLiquidatedCreditsLegalClients.pending, (state: any, action: any) => {
    state.loadingLiquidatedCreditsLegalClients = true;
    state.liquidatedCreditsLegalClientsFilter = action.meta.arg;
  })
  builder.addCase(getLiquidatedCreditsLegalClients.fulfilled, (state: any, action: any) => {
    state.loadingLiquidatedCreditsLegalClients = false;
    state.liquidatedCreditsLegalClients = action.payload;
  })
  builder.addCase(getLiquidatedCreditsLegalClients.rejected, (state: any) => {
    state.loadingLiquidatedCreditsLegalClients = false;
  })
}; 