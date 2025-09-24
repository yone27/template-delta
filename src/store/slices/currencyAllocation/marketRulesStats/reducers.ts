import { PayloadAction } from "@reduxjs/toolkit";
import { initialMarketRulesStats, MarketRulesStatsEntities } from "./interface";
import { getMarketRulesStats } from "./thunks";

export const marketRulesStatsReducers = {
    setMarketRulesStats: (state: any, action: PayloadAction<MarketRulesStatsEntities>) => {
        state.marketRulesStats = action.payload;
    },
    setLoadingMarketRulesStats: (state: any, action: PayloadAction<boolean>) => {
        state.loadingMarketRulesStats = action.payload;
    },
    setMarketRulesStatsFilter: (state: any, action: PayloadAction<any>) => {
        state.marketRulesStatsFilter = {
            ...state.marketRulesStatsFilter,
            ...action.payload
        };
    },
    setParamsModalMarketRulesStats: (state: any, action: PayloadAction<any>) => {
        state.paramsModalMarketRulesStats = {
            ...state.paramsModalMarketRulesStats,
            ...action.payload
        };
    }
};

export const marketRulesStatsExtraReducers = (builder: any) => {
    builder.addCase(getMarketRulesStats.pending, (state: any, action: any) => {
      state.loadingMarketRulesStats = true;
      state.marketRulesStatsFilter = {
        ...state.marketRulesStatsFilter,
        ...action.meta.arg
      };
    })
    builder.addCase(getMarketRulesStats.fulfilled, (state: any, action: any) => {
      state.loadingMarketRulesStats = false;
      state.marketRulesStats = action.payload;
    })
    builder.addCase(getMarketRulesStats.rejected, (state: any) => {
      state.loadingMarketRulesStats = false;
      state.marketRulesStats = initialMarketRulesStats;
    })
  }; 