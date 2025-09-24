import { createAction } from "@reduxjs/toolkit";
import { TopBankAllocationEntities } from "./interface";

export const setTopBankAllocation = createAction<TopBankAllocationEntities>("currencyAllocation/setTopBankAllocation");
export const setLoadingTopBankAllocation = createAction<boolean>("currencyAllocation/setLoadingTopBankAllocation");
export const setTopBankAllocationsFilter = createAction<any>("currencyAllocation/setTopBankAllocationsFilter");
export const setParamsModalTopBankAllocation = createAction<any>("currencyAllocation/setParamsModalTopBankAllocation"); 