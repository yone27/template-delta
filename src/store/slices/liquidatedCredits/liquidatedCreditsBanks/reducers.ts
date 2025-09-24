import { PayloadAction } from "@reduxjs/toolkit";
import { liquidatedCreditsBanksFilterType, liquidatedCreditsBanksType } from "./interface";
import { getLiquidatedCreditsBanks } from "./thunks";

// ============== REDUCERS BANCOS ==============
export const banksReducers = {
  setLiquidatedCreditsBanks: (state: any, action: PayloadAction<liquidatedCreditsBanksType>) => {
    state.liquidatedCreditsBanks = action.payload;
    state.loadingLiquidatedCreditsBanks = false;
  },
  setLiquidatedCreditsBanksFilter: (state: any, action: PayloadAction<liquidatedCreditsBanksFilterType>) => {
    state.liquidatedCreditsBanksFilter = action.payload;
  },
  setLoadingButtonLiquidatedCreditsBanks: (state: any, action: PayloadAction<boolean>) => {
    state.loadingButtonLiquidatedCreditsBanks = action.payload;
  },
};

// ============== EXTRA REDUCERS BANCOS ==============
export const banksExtraReducers = (builder: any) => {
  builder.addCase(getLiquidatedCreditsBanks.pending, (state: any, action: any) => {
    state.loadingLiquidatedCreditsBanks = true;
    state.liquidatedCreditsBanksFilter = action.meta.arg;
  })
  builder.addCase(getLiquidatedCreditsBanks.fulfilled, (state: any, action: any) => {
    state.loadingLiquidatedCreditsBanks = false;
    state.liquidatedCreditsBanks = action.payload;
  })
  builder.addCase(getLiquidatedCreditsBanks.rejected, (state: any) => {
    state.loadingLiquidatedCreditsBanks = false;
  })
}; 