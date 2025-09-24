import { PayloadAction } from "@reduxjs/toolkit";
import {
  getLiquidatedCreditsByBankAndType,
} from "./thunks";
import { LiquidatedCreditsByBankAndTypeState } from "./initialState";
import { LiquidatedCreditsByBankAndTypeFilterType, LiquidatedCreditsByBankAndTypeResponse } from "./interface";

export const creditsByBankAndTypeReducers = {
  setLiquidatedCreditsByBankAndTypeFilter: (
    state: LiquidatedCreditsByBankAndTypeState,
    action: PayloadAction<LiquidatedCreditsByBankAndTypeFilterType>
  ) => {
    state.liquidatedCreditsByBankAndTypeFilter = action.payload;
  },
  setLoadingButtonLiquidatedCreditsByBankAndType: (
    state: LiquidatedCreditsByBankAndTypeState,
    action: PayloadAction<boolean>
  ) => {
    state.loadingButtonLiquidatedCreditsByBankAndType = action.payload;
  },
  setLiquidatedCreditsByBankAndTypeData: (
    state: LiquidatedCreditsByBankAndTypeState,
    action: PayloadAction<LiquidatedCreditsByBankAndTypeResponse>
  ) => {
    state.liquidatedCreditsByBankAndType = action.payload;
  },
};

export const creditsByBankAndTypeExtraReducers = (builder: any) => {
  builder.addCase(getLiquidatedCreditsByBankAndType.pending, (state: any, action: any) => {
    state.loadingLiquidatedCreditsByBankAndType = true;
    state.liquidatedCreditsByBankAndTypeFilter = action.meta.arg;
  })
  builder.addCase(getLiquidatedCreditsByBankAndType.fulfilled, (state: any, action: any) => {
    state.loadingLiquidatedCreditsByBankAndType = false;
    state.liquidatedCreditsByBankAndType = action.payload;
  })
  builder.addCase(getLiquidatedCreditsByBankAndType.rejected, (state: any) => {
    state.loadingLiquidatedCreditsByBankAndType = false;
  });
}; 