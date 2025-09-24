import { PayloadAction } from '@reduxjs/toolkit';
import {
  BankLayerInterventionComparisonBCVFilterType,
  BankLayerInterventionComparisonBCVType,
} from './interface';
import { getCurrencyLayerInterventionComparisonBCV, getBankingEntitiesComparisonBCV, getCurrencyLayerInterventionComparisonBCVTable } from './thunks';
import { BankingEntitiesCurrencyAllocationBCV } from '../interface';

export const bankLayerInterventionBCVReducers = {
  setCurrencyLayerInterventionComparisonBCV: (
    state: any,
    action: PayloadAction<BankLayerInterventionComparisonBCVType>,
  ) => {
    state.currencyLayerInterventionComparisonBCV = action.payload;
    state.loadingCurrencyLayerInterventionComparisonBCV = false;
  },

  setCurrencyLayerInterventionComparisonBCVFilter: (
    state: any,
    action: PayloadAction<BankLayerInterventionComparisonBCVFilterType>,
  ) => {
    state.currencyLayerInterventionComparisonBCVFilter = action.payload;
  },

  setLoadingButtonCurrencyLayerInterventionComparisonBCV: (
    state: any,
    action: PayloadAction<boolean>,
  ) => {
    state.loadingButtonBankLayerInterventionComparisonBCV = action.payload;
  },
  setParamsModalCurrencyLayerInterventionComparisonBCV: (
    state: any,
    action: PayloadAction<any>,
  ) => {
    state.paramsModalCurrencyLayerInterventionComparisonBCV = {
      ...state.paramsModalCurrencyLayerInterventionComparisonBCV,
      ...action.payload
    };
  },
  setCurrencyLayerInterventionComparisonBCVBankingEntities: (
    state: any,
    action: PayloadAction<BankingEntitiesCurrencyAllocationBCV[]>,
  ) => {
    state.currencyLayerInterventionComparisonBCVBankingEntities = action.payload;
  },
  setMinMaxDateModalCurrencyLayerInterventionComparisonBCV: (
    state: any,
    action: PayloadAction<any>,
  ) => {
    state.minMaxDateModalCurrencyLayerInterventionComparisonBCV = action.payload;
  },
  setParamsCurrencyLayerInterventionComparisonBCVTable: (
    state: any,
    action: PayloadAction<any>,
  ) => {
    state.paramsCurrencyLayerInterventionComparisonBCVTable = {
      ...state.paramsCurrencyLayerInterventionComparisonBCVTable,
      ...action.payload
    };
  },
  setCurrencyLayerInterventionComparisonBCVSustitution: (
    state: any,
    action: PayloadAction<boolean>,
  ) => {
    state.currencyLayerInterventionComparisonBCVSustitution = action.payload;
  },
};

/* ---------- Extra reducers para el thunk ---------- */
export const bankLayerInterventionBCVExtraReducers = (builder: any) => {
  builder
    .addCase(
      getCurrencyLayerInterventionComparisonBCV.pending,
      (state: any, action: any) => {
        state.loadingCurrencyLayerInterventionComparisonBCV = true;
        state.currencyLayerInterventionComparisonBCVFilter = action.meta.arg;
        state.loadingCurrencyLayerInterventionComparisonBCVTable = true;
        state.paramsCurrencyLayerInterventionComparisonBCVTable = {
          transactionType: action.meta.arg.transactionType,
          monthRanges: action.meta.arg.monthRanges,
          bankingEntities: action.meta.arg.bankingEntities,
          personType: action.meta.arg.personType,
          limit: 10,
          offset: 0,
          indexPage: 0
        };
      },
    )
    .addCase(
      getCurrencyLayerInterventionComparisonBCV.fulfilled,
      (state: any, action: any) => {
        state.loadingCurrencyLayerInterventionComparisonBCV = false;
        state.currencyLayerInterventionComparisonBCV = action.payload;
        state.currencyLayerInterventionComparisonBCVTable = action.payload;
        state.loadingCurrencyLayerInterventionComparisonBCVTable = false;
      },
    )
    .addCase(
      getCurrencyLayerInterventionComparisonBCV.rejected,
      (state: any) => {
        state.loadingCurrencyLayerInterventionComparisonBCV = false;
        state.loadingCurrencyLayerInterventionComparisonBCVTable = false;
      },
    );

  builder.addCase(getCurrencyLayerInterventionComparisonBCVTable.pending, (state: any) => {
    state.loadingCurrencyLayerInterventionComparisonBCVTable = true;
  });
  builder.addCase(getCurrencyLayerInterventionComparisonBCVTable.fulfilled, (state: any, action: any) => {
    state.loadingCurrencyLayerInterventionComparisonBCVTable = false;
    state.currencyLayerInterventionComparisonBCVTable = action.payload;
  });
  builder.addCase(getCurrencyLayerInterventionComparisonBCVTable.rejected, (state: any) => {
    state.loadingCurrencyLayerInterventionComparisonBCVTable = false;
  });

  builder.addCase(getBankingEntitiesComparisonBCV.pending, (state: any) => {
    state.loadingCurrencyLayerInterventionComparisonBCV = true;
  });
  builder.addCase(getBankingEntitiesComparisonBCV.fulfilled, (state: any, action: any) => {
    state.loadingCurrencyLayerInterventionComparisonBCV = false;
    state.currencyLayerInterventionComparisonBCVBankingEntities = action.payload;
  });
  builder.addCase(getBankingEntitiesComparisonBCV.rejected, (state: any) => {
    state.loadingCurrencyLayerInterventionComparisonBCV = false;
  });
};
