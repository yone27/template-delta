import { PayloadAction } from '@reduxjs/toolkit';
import { getCurrencyLayerAllocation, getCurrencyLayerAllocationTable } from './thunks';
import { CurrencyLayerAllocationBCVFilterType, CurrencyLayerAllocationBCVType } from './interface';

export const currencyLayerAllocationReducers = {
  setCurrencyLayerAllocation: (
    state: any,
    action: PayloadAction<CurrencyLayerAllocationBCVType>,
  ) => {
    state.currencyLayerAllocation = action.payload;
    state.loadingCurrencyLayerAllocation = false;
  },

  setCurrencyLayerAllocationFilter: (
    state: any,
    action: PayloadAction<CurrencyLayerAllocationBCVFilterType>,
  ) => {
    state.currencyLayerAllocationFilter = action.payload;
  },

  setLoadingButtonCurrencyLayerAllocation: (
    state: any,
    action: PayloadAction<boolean>,
  ) => {
    state.loadingButtonCurrencyLayerAllocation = action.payload;
  },
  setParamsModalCurrencyLayerAllocation: (
    state: any,
    action: PayloadAction<any>,
  ) => {
    state.paramsModalCurrencyLayerAllocation = {
      ...state.paramsModalCurrencyLayerAllocation,
      ...action.payload
    };
  },
  setMinMaxDateModalCurrencyLayerAllocation: (
    state: any,
    action: PayloadAction<any>,
  ) => {
    state.minMaxDateModalCurrencyLayerAllocation = action.payload;
  },
  setParamsCurrencyLayerAllocationTable: (
    state: any,
    action: PayloadAction<any>,
  ) => {
    state.paramsCurrencyLayerAllocationTable = {
      ...state.paramsCurrencyLayerAllocationTable,
      ...action.payload
    };
  },
  setCurrencyLayerAllocationSustitution: (
    state: any,
    action: PayloadAction<boolean>,
  ) => {
    state.currencyLayerAllocationSustitution = action.payload;
  },
};

/* ---------- Extra reducers para el thunk ---------- */
export const currencyLayerAllocationExtraReducers = (builder: any) => {
  builder
    .addCase(
      getCurrencyLayerAllocation.pending,
      (state: any, action: any) => {
        state.loadingCurrencyLayerAllocation = true;
        state.currencyLayerAllocationFilter = action.meta.arg;
        state.loadingCurrencyLayerAllocationTable = true;
        state.paramsCurrencyLayerAllocationTable = {
          monthRanges: action.meta.arg.monthRanges,
          personType: action.meta.arg.personType,
          transactionType: action.meta.arg.transactionType,
          limit: 10,
          offset: 0,
          indexPage: 0,
        };
      },
    )
    .addCase(
      getCurrencyLayerAllocation.fulfilled,
      (state: any, action: any) => {
        state.loadingCurrencyLayerAllocation = false;
        state.currencyLayerAllocation = action.payload;
        state.currencyLayerAllocationTable = action.payload;
        state.loadingCurrencyLayerAllocationTable = false;
      },
    )
    .addCase(
      getCurrencyLayerAllocation.rejected,
      (state: any) => {
        state.loadingCurrencyLayerAllocation = false;
        state.loadingCurrencyLayerAllocationTable = false;
      },
    );

  builder.addCase(getCurrencyLayerAllocationTable.pending, (state: any) => {
    state.loadingCurrencyLayerAllocationTable = true;
  });
  builder.addCase(getCurrencyLayerAllocationTable.fulfilled, (state: any, action: any) => {
    state.loadingCurrencyLayerAllocationTable = false;
    state.currencyLayerAllocationTable = action.payload;
  });
  builder.addCase(getCurrencyLayerAllocationTable.rejected, (state: any) => {
    state.loadingCurrencyLayerAllocationTable = false;
  });
};
