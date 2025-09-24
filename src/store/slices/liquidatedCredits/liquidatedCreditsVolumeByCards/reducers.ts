import { PayloadAction } from "@reduxjs/toolkit";
import { LiquidatedCreditsVolumeByCardsState } from "./initialState";
import { initialLiquidatedCreditsVolumeByCards, liquidatedCreditsVolumeByCardsFilterType, liquidatedCreditsVolumeByCardsType } from "./interface";
import { getLiquidatedCreditsVolumeByCards } from "./thunks";

export const volumeByCardsReducers = {
    setLiquidatedCreditsVolumeByCardsFilter: (
        state: LiquidatedCreditsVolumeByCardsState,
        action: PayloadAction<liquidatedCreditsVolumeByCardsFilterType>
    ) => {
        state.liquidatedCreditsVolumeByCardsFilter = action.payload;
    },
    clearLiquidatedCreditsVolumeByCardsData: (state: LiquidatedCreditsVolumeByCardsState) => {
        state.liquidatedCreditsVolumeByCards = initialLiquidatedCreditsVolumeByCards;
    },
    setLiquidatedCreditsVolumeByCardsData: (
        state: LiquidatedCreditsVolumeByCardsState,
        action: PayloadAction<liquidatedCreditsVolumeByCardsType>
    ) => {
        state.liquidatedCreditsVolumeByCards = action.payload;
    },
};


export const volumeByCardsExtraReducers = (builder: any) => {
    builder.addCase(getLiquidatedCreditsVolumeByCards.pending, (state: any, action: any) => {
        state.loadingLiquidatedCreditsVolumeByCards = true;
        state.liquidatedCreditsVolumeByCardsFilter = action.meta.arg;
    })
    builder.addCase(getLiquidatedCreditsVolumeByCards.fulfilled, (state: any, action: any) => {
        state.loadingLiquidatedCreditsVolumeByCards = false;
        state.liquidatedCreditsVolumeByCards = action.payload;
    })
    builder.addCase(getLiquidatedCreditsVolumeByCards.rejected, (state: any) => {
        state.loadingLiquidatedCreditsVolumeByCards = false;
        state.liquidatedCreditsVolumeByCards = initialLiquidatedCreditsVolumeByCards;
    })
}; 