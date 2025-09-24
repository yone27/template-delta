import { PayloadAction } from "@reduxjs/toolkit";
import { EconomicActivityState } from "./initialState";
import { getEconomicActivity, getEconomicActivityList } from "./thunks";
import { EconomicActivityEntities } from "./interface";

export const economicActivityReducers = {
    setEconomicActivity: (state: EconomicActivityState, action: PayloadAction<EconomicActivityEntities>) => {
        state.economicActivity = action.payload;
    },
    setLoadingEconomicActivity: (state: EconomicActivityState, action: PayloadAction<boolean>) => {
        state.loadingEconomicActivity = action.payload;
    },
    setEconomicActivityFilter: (state: EconomicActivityState, action: PayloadAction<any>) => {
        state.economicActivityFilter = {
            ...state.economicActivityFilter,
            ...action.payload
        };
    },
    setParamsModalEconomicActivity: (state: EconomicActivityState, action: PayloadAction<any>) => {
        state.paramsModalEconomicActivity = {
            ...state.paramsModalEconomicActivity,
            ...action.payload
        };
    }
};

export const economicActivityExtraReducers = (builder: any) => {
    builder.addCase(getEconomicActivity.pending, (state: EconomicActivityState, action: any) => {
        state.loadingEconomicActivity = true;
        state.economicActivityFilter = {
            ...state.economicActivityFilter,
            ...action.meta.arg
        };
        state.paramsModalEconomicActivity = {
            ...state.paramsModalEconomicActivity,
            ...action.meta.arg
        };
    });
    builder.addCase(getEconomicActivity.fulfilled, (state: EconomicActivityState, action: any) => {
        state.loadingEconomicActivity = false;
        state.economicActivity = action.payload;
    });
    builder.addCase(getEconomicActivity.rejected, (state: EconomicActivityState) => {
        state.loadingEconomicActivity = false;
        state.economicActivity = { ranking: [] };
    });

    builder.addCase(getEconomicActivityList.pending, (state: EconomicActivityState) => {
        state.loadingEconomicActivityList = true;
        state.loadingEconomicActivity = true;
    });
    builder.addCase(getEconomicActivityList.fulfilled, (state: EconomicActivityState, action: any) => {
        state.loadingEconomicActivityList = false;
        state.economicActivityList = action.payload.economicActivities;
    });
    builder.addCase(getEconomicActivityList.rejected, (state: EconomicActivityState) => {
        state.loadingEconomicActivityList = false;
        state.loadingEconomicActivity = false;
        state.economicActivityList = [];
    });
}; 