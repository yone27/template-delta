import { PayloadAction } from "@reduxjs/toolkit";
import { BankRateComparisonBCVFilterType, BankRateComparisonBCVType } from "./interface";
import { getBankingEntitiesComparisonBCV, getBankRateComparisonBCV, getBankRateComparisonBCVTable } from "./thunks";
import { BankingEntitiesCurrencyAllocationBCV } from "../interface";

export const bankRateComparisonBCVReducers = {
  setBankRateComparisonBCV: (state: any, action: PayloadAction<BankRateComparisonBCVType>) => {
    state.bankRateComparisonBCV = action.payload;
    state.loadingBankRateComparisonBCV = false;
  },
  setBankRateComparisonBCVFilter: (state: any, action: PayloadAction<BankRateComparisonBCVFilterType>) => {
    state.bankRateComparisonBCVFilter = action.payload;
  },
  setLoadingBankRateComparisonBCV: (state: any, action: PayloadAction<boolean>) => {
    state.loadingBankRateComparisonBCV = action.payload;
  },
  setParamsModalBankRateComparisonBCV: (state: any, action: PayloadAction<any>) => {
    state.paramsModalBankRateComparisonBCV = {
      ...state.paramsModalBankRateComparisonBCV,
      ...action.payload
    };
  },
  setBankRateComparisonBCVBankingEntities: (state: any, action: PayloadAction<BankingEntitiesCurrencyAllocationBCV[]>) => {
    state.bankRateComparisonBCVBankingEntities = action.payload;
  },
  setMinMaxDateModalBankRateComparisonBCV: (state: any, action: PayloadAction<any>) => {
    state.minMaxDateModalBankRateComparisonBCV = {
      ...state.minMaxDateModalBankRateComparisonBCV,
      ...action.payload
    };
  },
  setBankRateComparisonBCVTable: (state: any, action: PayloadAction<BankRateComparisonBCVType[]>) => {
    state.bankRateComparisonBCVTable = action.payload;
    state.loadingBankRateComparisonBCVTable = false;
  },
  setParamsBankRateComparisonBCVTable: (state: any, action: PayloadAction<any>) => {
    state.paramsBankRateComparisonBCVTable = {
      ...state.paramsBankRateComparisonBCVTable,
      ...action.payload
    };
  },
  setBankRateComparisonBCVSustitution: (state: any, action: PayloadAction<boolean>) => {
    state.bankRateComparisonBCVSustitution = action.payload;
  }
};

export const bankRateComparisonBCVExtraReducers = (builder: any) => {
  builder.addCase(getBankRateComparisonBCV.pending, (state: any, action: any) => {
    state.loadingBankRateComparisonBCV = true;
    state.loadingBankRateComparisonBCVTable = true;
    state.bankRateComparisonBCVFilter = action.meta.arg;
    state.paramsBankRateComparisonBCVTable = {
      monthRanges: action.meta.arg.monthRanges,
      bankingEntities: action.meta.arg.bankingEntities,
      transactionType: action.meta.arg.transactionType,
      personType: action.meta.arg.personType,
      limit: 10,
      offset: 0,
      indexPage: 0
    };
  });
  builder.addCase(getBankRateComparisonBCV.fulfilled, (state: any, action: any) => {
    state.loadingBankRateComparisonBCV = false;
    state.loadingBankRateComparisonBCVTable = false;
    state.bankRateComparisonBCV = action.payload;
    state.bankRateComparisonBCVTable = action.payload;
  });
  builder.addCase(getBankRateComparisonBCV.rejected, (state: any) => {
    state.loadingBankRateComparisonBCV = false;
    state.loadingBankRateComparisonBCVTable = false;
  });

  builder.addCase(getBankingEntitiesComparisonBCV.pending, (state: any) => {
    state.loadingBankRateComparisonBCV = true;
  });
  builder.addCase(getBankingEntitiesComparisonBCV.fulfilled, (state: any, action: any) => {
    state.loadingBankRateComparisonBCV = false;
    state.bankRateComparisonBCVBankingEntities = action.payload;
  });
  builder.addCase(getBankingEntitiesComparisonBCV.rejected, (state: any) => {
    state.loadingBankRateComparisonBCV = false;
  });


  builder.addCase(getBankRateComparisonBCVTable.pending, (state: any) => {
    state.loadingBankRateComparisonBCVTable = true;
  });
  builder.addCase(getBankRateComparisonBCVTable.fulfilled, (state: any, action: any) => {
    state.loadingBankRateComparisonBCVTable = false;
    state.bankRateComparisonBCVTable = action.payload;
  });
  builder.addCase(getBankRateComparisonBCVTable.rejected, (state: any) => {
    state.loadingBankRateComparisonBCVTable = false;
  });
}; 