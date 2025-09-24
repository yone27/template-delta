import { PayloadAction } from "@reduxjs/toolkit";
import { liquidatedCreditsNaturalClientsFilterType, liquidatedCreditsNaturalClientsResponseType } from "./interface";
import { getLiquidatedCreditsNaturalClients } from "./thunks";

// ============== REDUCERS CLIENTES NATURALES ==============
export const naturalClientsReducers = {
  setLiquidatedCreditsNaturalClients: (state: any, action: PayloadAction<liquidatedCreditsNaturalClientsResponseType>) => {
    state.liquidatedCreditsNaturalClients = action.payload;
    state.loadingLiquidatedCreditsNaturalClients = false;
  },
  setLiquidatedCreditsNaturalClientsFilter: (state: any, action: PayloadAction<liquidatedCreditsNaturalClientsFilterType>) => {
    state.liquidatedCreditsNaturalClientsFilter = action.payload;
  },
  setLoadingButtonLiquidatedCreditsNaturalClients: (state: any, action: PayloadAction<boolean>) => {
    state.loadingButtonLiquidatedCreditsNaturalClients = action.payload;
  },
};

// ============== EXTRA REDUCERS CLIENTES NATURALES ==============
export const naturalClientsExtraReducers = (builder: any) => {
  
  builder.addCase(getLiquidatedCreditsNaturalClients.pending, (state: any, action: any) => {
    state.loadingLiquidatedCreditsNaturalClients = true;
    state.liquidatedCreditsNaturalClientsFilter = action.meta.arg;
  })
  builder.addCase(getLiquidatedCreditsNaturalClients.fulfilled, (state: any, action: any) => {
    state.loadingLiquidatedCreditsNaturalClients = false;
    state.liquidatedCreditsNaturalClients = action.payload;
  })
  builder.addCase(getLiquidatedCreditsNaturalClients.rejected, (state: any) => {
    state.loadingLiquidatedCreditsNaturalClients = false;
  })
}; 