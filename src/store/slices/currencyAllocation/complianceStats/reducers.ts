import { PayloadAction } from "@reduxjs/toolkit";
import { getComplianceStats } from "./thunks";
import { ComplianceByStatsFilter, ComplianceDailyStatsEntities, initialComplianceStats } from "./interface";
import { ComplianceDetailDailyStatsEntities } from "../interface";

// ============== REDUCERS ==============
export const complianceStatsReducers = {
  setLoadingModalDetailStats: (state: any, action: PayloadAction<boolean>) => {
    state.loadingModalDetailStats = action.payload;
  },
  setLoadingComplianceStats: (state: any, action: PayloadAction<boolean>) => {
    state.loadingComplianceStats = action.payload;
  },
  setLoadingComplianceDetailDailyStats: (
    state: any,
    action: PayloadAction<boolean>
  ) => {
    state.loadingComplianceDetailDailyStats = action.payload;
  },
  setComplianceStats: (
    state: any,
    action: PayloadAction<ComplianceDailyStatsEntities>
  ) => {
    state.complianceStats = action.payload;
  },
  setParamsModalDetailStats: (state: any, action: PayloadAction<any>) => {
    state.paramsModalDetailStats = {
      ...state.paramsModalDetailStats,
      ...action.payload
    };
  },
  setComplianceDetailDailyStats: (
    state: any,
    action: PayloadAction<ComplianceDetailDailyStatsEntities>
  ) => {
    state.complianceDetailDailyStats = action.payload;
  },
  setComplianceByStatsFilter: (state: any, action: PayloadAction<ComplianceByStatsFilter>) => {
    state.complianceByStatsFilter = {
      ...state.complianceByStatsFilter,
      ...action.payload
    };
  },
};

// ============== EXTRA REDUCERS ==============
export const complianceStatsExtraReducers = (builder: any) => {
  builder.addCase(getComplianceStats.pending, (state: any, action: any) => {
    state.loadingComplianceStats = true;
    state.complianceByStatsFilter = {
      ...state.complianceByStatsFilter,
      ...action.meta.arg
    };
  })
  builder.addCase(getComplianceStats.fulfilled, (state: any, action: any) => {
    state.loadingComplianceStats = false;
    state.complianceStats = action.payload;
  })
  builder.addCase(getComplianceStats.rejected, (state: any) => {
    state.loadingComplianceStats = false;
    state.complianceStats = initialComplianceStats;
  })
}; 