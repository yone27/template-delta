import { createAction } from "@reduxjs/toolkit";
import { MarketRulesStatsEntities } from "./interface";

export const setMarketRulesStats = createAction<MarketRulesStatsEntities>("currencyAllocation/setMarketRulesStats");
export const setLoadingMarketRulesStats = createAction<boolean>("currencyAllocation/setLoadingMarketRulesStats");
export const setMarketRulesStatsFilter = createAction<any>("currencyAllocation/setMarketRulesStatsFilter");
export const setParamsModalMarketRulesStats = createAction<any>("currencyAllocation/setParamsModalMarketRulesStats"); 

export * from './thunks'; 
