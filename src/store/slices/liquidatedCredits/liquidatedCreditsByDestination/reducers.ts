import { PayloadAction } from "@reduxjs/toolkit";
import {
  getLiquidatedCreditsByDestination,
} from "./thunks";
import { LiquidatedCreditsByDestinationState } from "./initialState";
import { LiquidatedCreditsByDestinationFilterType, LiquidatedCreditsByDestinationResponse } from "./interface";

export const creditsByDestinationReducers = {
  setLiquidatedCreditsByDestinationFilter: (
    state: LiquidatedCreditsByDestinationState,
    action: PayloadAction<LiquidatedCreditsByDestinationFilterType>
  ) => {
    state.liquidatedCreditsByDestinationFilter = action.payload;
  },
  setLoadingButtonLiquidatedCreditsByDestination: (
    state: LiquidatedCreditsByDestinationState,
    action: PayloadAction<boolean>
  ) => {
    state.loadingButtonLiquidatedCreditsByDestination = action.payload;
  },
  setLiquidatedCreditsByDestinationData: (
    state: LiquidatedCreditsByDestinationState,
    action: PayloadAction<LiquidatedCreditsByDestinationResponse>
  ) => {
    state.liquidatedCreditsByDestination = action.payload;
  },
};

export const creditsByDestinationExtraReducers = (builder: any) => {
  builder.addCase(getLiquidatedCreditsByDestination.pending, (state: any, action: any) => {
    state.loadingLiquidatedCreditsByDestination = true;
    state.liquidatedCreditsByDestinationFilter = action.meta.arg;
  })
  builder.addCase(getLiquidatedCreditsByDestination.fulfilled, (state: any, action: any) => {
    state.loadingLiquidatedCreditsByDestination = false;
    state.liquidatedCreditsByDestination = action.payload;
  })
  builder.addCase(getLiquidatedCreditsByDestination.rejected, (state: any) => {
    state.loadingLiquidatedCreditsByDestination = false;
  });
};