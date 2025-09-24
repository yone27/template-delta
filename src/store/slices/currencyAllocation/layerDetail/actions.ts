import { createAction } from "@reduxjs/toolkit";
import { LayerDetailEntities } from "./interface";

export const setLoadingModalDetailLayer = createAction<boolean>("currencyAllocation/setLoadingModalDetailLayer");
export const setLoadingComplianceDetailByLayerExchangeDeskExcel = createAction<boolean>("currencyAllocation/setLoadingComplianceDetailByLayerExchangeDeskExcel");
export const setLoadingComplianceDetailByLayerExchangeDesk = createAction<boolean>("currencyAllocation/setLoadingComplianceDetailByLayerExchangeDesk");
export const setParamsModalDetailLayer = createAction<any>("currencyAllocation/setParamsModalDetailLayer");
export const setParamsModalTotalsLayer = createAction<any>("currencyAllocation/setParamsModalTotalsLayer");
export const setComplianceByLayerFxDeskFilter = createAction<any>("currencyAllocation/setComplianceByLayerFxDeskFilter");
export const setTableCurrencyAllocationModal = createAction<LayerDetailEntities>("currencyAllocation/setTableCurrencyAllocationModal"); 
export const setLoadingModalTotalsLayer = createAction<boolean>("currencyAllocation/setLoadingModalTotalsLayer");