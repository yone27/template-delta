import { PayloadAction } from "@reduxjs/toolkit";
import { currencyAllocationComparisonBCVFilterType, currencyAllocationComparisonBCVType } from "./interface";
import { getCurrencyAllocationComparisonBCV, getCurrencyAllocationComparisonBCVTable } from "./thunks";

// ============== REDUCERS BANCOS ==============
export const comparisonBCVReducers = {
  setCurrencyAllocationComparisonBCV: (state: any, action: PayloadAction<currencyAllocationComparisonBCVType>) => {
    state.currencyAllocationComparisonBCV = action.payload;
    state.loadingCurrencyAllocationComparisonBCV = false;
  },
  setCurrencyAllocationComparisonBCVFilter: (state: any, action: PayloadAction<currencyAllocationComparisonBCVFilterType>) => {
    state.currencyAllocationComparisonBCVFilter = action.payload;
  },
  setLoadingButtonCurrencyAllocationComparisonBCV: (state: any, action: PayloadAction<boolean>) => {
    state.loadingButtonCurrencyAllocationComparisonBCV = action.payload;
  },
  setParamsModalCurrencyAllocationComparisonBCV: (state: any, action: PayloadAction<any>) => {
    state.paramsModalCurrencyAllocationComparisonBCV = {
      ...state.paramsModalCurrencyAllocationComparisonBCV,
      ...action.payload
    };
  },
  setMinMaxDateModalCurrencyAllocationComparisonBCV: (state: any, action: PayloadAction<any>) => {
    state.minMaxDateModalCurrencyAllocationComparisonBCV = {
      ...state.minMaxDateModalCurrencyAllocationComparisonBCV,
      ...action.payload
    };
  },
  setCurrencyAllocationComparisonBCVTable: (state: any, action: PayloadAction<currencyAllocationComparisonBCVType[]>) => {
    state.currencyAllocationComparisonBCVTable = action.payload;
    state.loadingCurrencyAllocationComparisonBCVTable = false;
  },
  setParamsCurrencyAllocationComparisonBCVTable: (state: any, action: PayloadAction<any>) => {
    state.paramsCurrencyAllocationComparisonBCVTable = {
      ...state.paramsCurrencyAllocationComparisonBCVTable,
      ...action.payload
    };
  },
  setCurrencyAllocationComparisonBCVSustitution: (state: any, action: PayloadAction<boolean>) => {
    state.currencyAllocationComparisonBCVSustitution = action.payload;
  }
};

// ============== EXTRA REDUCERS BANCOS ==============
export const comparisonBCVExtraReducers = (builder: any) => {
  builder.addCase(getCurrencyAllocationComparisonBCV.pending, (state: any, action: any) => {
    state.loadingCurrencyAllocationComparisonBCV = true;
    state.currencyAllocationComparisonBCVFilter = action.meta.arg;
    state.loadingCurrencyAllocationComparisonBCVTable = true;
    state.paramsCurrencyAllocationComparisonBCVTable = {
        monthRanges: action.meta.arg.monthRanges,
        bankingEntities: action.meta.arg.bankingEntities,
        personType: action.meta.arg.personType,
        limit: 10,
        offset: 0,
        indexPage: 0
      };
  })
  builder.addCase(getCurrencyAllocationComparisonBCV.fulfilled, (state: any, action: any) => {
    state.loadingCurrencyAllocationComparisonBCV = false;
    state.currencyAllocationComparisonBCV = action.payload;
    state.currencyAllocationComparisonBCVTable = action.payload;
    state.loadingCurrencyAllocationComparisonBCVTable = false;
  })
  builder.addCase(getCurrencyAllocationComparisonBCV.rejected, (state: any) => {
    state.loadingCurrencyAllocationComparisonBCV = false;
    state.loadingCurrencyAllocationComparisonBCVTable = false;
  })

  
  builder.addCase(getCurrencyAllocationComparisonBCVTable.pending, (state: any) => {
    state.loadingCurrencyAllocationComparisonBCVTable = true;
  });
  builder.addCase(getCurrencyAllocationComparisonBCVTable.fulfilled, (state: any, action: any) => {
    state.loadingCurrencyAllocationComparisonBCVTable = false;
    state.currencyAllocationComparisonBCVTable = action.payload;
  });
  builder.addCase(getCurrencyAllocationComparisonBCVTable.rejected, (state: any) => {
    state.loadingCurrencyAllocationComparisonBCVTable = false;
  });
}; 