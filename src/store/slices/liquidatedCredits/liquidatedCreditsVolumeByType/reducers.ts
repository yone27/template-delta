import { PayloadAction } from "@reduxjs/toolkit";
import { LiquidatedCreditsVolumeByTypeState } from "./initialState";
import { initialLiquidatedCreditsVolumeByType, liquidatedCreditsVolumeByTypeFilterType, liquidatedCreditsVolumeByTypeType } from "./interface";
import { getLiquidatedCreditsVolumeByType } from "./thunks";

export const volumeByTypeReducers = {
    setLiquidatedCreditsVolumeByTypeFilter: (
        state: LiquidatedCreditsVolumeByTypeState,
        action: PayloadAction<liquidatedCreditsVolumeByTypeFilterType>
    ) => {
        state.liquidatedCreditsVolumeByTypeFilter = action.payload;
    },
    setLoadingButtonLiquidatedCreditsVolumeByType: (
        state: LiquidatedCreditsVolumeByTypeState,
        action: PayloadAction<boolean>
    ) => {
        state.loadingButtonLiquidatedCreditsVolumeByType = action.payload;
    },
    clearLiquidatedCreditsVolumeByTypeData: (state: LiquidatedCreditsVolumeByTypeState) => {
        state.liquidatedCreditsVolumeByType = initialLiquidatedCreditsVolumeByType;
    },
    setLiquidatedCreditsVolumeByTypeData: (
        state: LiquidatedCreditsVolumeByTypeState,
        action: PayloadAction<liquidatedCreditsVolumeByTypeType>
    ) => {
        state.liquidatedCreditsVolumeByType = action.payload;
    },
};


export const volumeByTypeExtraReducers = (builder: any) => {
    builder.addCase(getLiquidatedCreditsVolumeByType.pending, (state: any, action: any) => {
        state.loadingLiquidatedCreditsVolumeByType = true;
        state.liquidatedCreditsVolumeByTypeFilter = action.meta.arg;
    })
    builder.addCase(getLiquidatedCreditsVolumeByType.fulfilled, (state: any, action: any) => {
        state.loadingLiquidatedCreditsVolumeByType = false;
        state.liquidatedCreditsVolumeByType = action.payload;
    })
    builder.addCase(getLiquidatedCreditsVolumeByType.rejected, (state: any) => {
        state.loadingLiquidatedCreditsVolumeByType = false;
    })
}; 