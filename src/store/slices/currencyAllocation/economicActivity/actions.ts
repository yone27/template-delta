import { createAction } from "@reduxjs/toolkit";
import { EconomicActivityEntities } from "./interface";

export const setEconomicActivity = createAction<EconomicActivityEntities>("currencyAllocation/setEconomicActivity");
export const setLoadingEconomicActivity = createAction<boolean>("currencyAllocation/setLoadingEconomicActivity");
export const setEconomicActivityFilter = createAction<any>("currencyAllocation/setEconomicActivityFilter");
export const setParamsModalEconomicActivity = createAction<any>("currencyAllocation/setParamsModalEconomicActivity"); 