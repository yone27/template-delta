import { PayloadAction } from "@reduxjs/toolkit";
import { TopBankAllocationEntities } from "./interface";
import { TopBankAllocationsState } from "./initialState";
import { getTopBankAllocation } from "./thunks";

export const topBankAllocationsReducers = {
    setTopBankAllocation: (state: TopBankAllocationsState, action: PayloadAction<TopBankAllocationEntities>) => {
        state.topBankAllocation = action.payload;
    },
    setLoadingTopBankAllocation: (state: TopBankAllocationsState, action: PayloadAction<boolean>) => {
        state.loadingTopBankAllocation = action.payload;
    },
    setTopBankAllocationsFilter: (state: TopBankAllocationsState, action: PayloadAction<any>) => {
        state.topBankAllocationsFilter = {
            ...state.topBankAllocationsFilter,
            ...action.payload
        };
    },
    setParamsModalTopBankAllocation: (state: TopBankAllocationsState, action: PayloadAction<any>) => {
        state.paramsModalTopBankAllocation = {
            ...state.paramsModalTopBankAllocation,
            ...action.payload
        };
    }
};

export const topBankAllocationsExtraReducers = (builder: any) => {
    builder.addCase(getTopBankAllocation.pending, (state: TopBankAllocationsState, action: any) => {
        state.loadingTopBankAllocation = true;
        state.topBankAllocationsFilter = {
            ...state.topBankAllocationsFilter,
            ...action.meta.arg
        };
        state.paramsModalTopBankAllocation = {
            ...state.paramsModalTopBankAllocation,
            ...action.meta.arg
        };
    });
    builder.addCase(getTopBankAllocation.fulfilled, (state: TopBankAllocationsState, action: any) => {
        state.loadingTopBankAllocation = false;
        state.topBankAllocation = action.payload;
    });
    builder.addCase(getTopBankAllocation.rejected, (state: TopBankAllocationsState) => {
        state.loadingTopBankAllocation = false;
        state.topBankAllocation = { ranking: [] };
    });
}; 