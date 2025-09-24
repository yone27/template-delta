import { createSlice } from "@reduxjs/toolkit";

// ============== IMPORTS DE ESTADOS INICIALES ==============
import { CurrencyAllocationComparisonBCVState, initialCurrencyAllocationComparisonBCVState } from "./currencyAllocationComparisonBCV/initialState";
import { CurrencyAllocationBCVGlobalState, initialCurrencyAllocationBCVGlobalState } from "./globalState/initialState";

// ============== IMPORTS DE REDUCERS ==============
import { BankRateComparisonBCVState, initialBankRateComparisonBCVState } from "./bankRateComparisonBCVSlice/initialState";
import { bankRateComparisonBCVExtraReducers, bankRateComparisonBCVReducers } from "./bankRateComparisonBCVSlice/reducers";
import { comparisonBCVExtraReducers, comparisonBCVReducers } from "./currencyAllocationComparisonBCV/reducers";
import { BankLayerInterventionComparisonBCVState, initialCurrencyLayerInterventionComparisonBCVState } from "./currencyLayerInterventionComparisonBCV/initialState";
import { bankLayerInterventionBCVExtraReducers, bankLayerInterventionBCVReducers } from "./currencyLayerInterventionComparisonBCV/reducers";
import { CurrencyLayerAllocationState, initialCurrencyLayerAllocationState } from "./currencyLayerAllocation/initialState";
import { currencyLayerAllocationExtraReducers, currencyLayerAllocationReducers } from "./currencyLayerAllocation/reducers";
import { globalExtraReducers, globalReducers } from "./globalState/reducers";

interface ChartsState extends
  CurrencyAllocationComparisonBCVState,
  CurrencyAllocationBCVGlobalState,
  BankRateComparisonBCVState,
  BankLayerInterventionComparisonBCVState,
  CurrencyLayerAllocationState
  {
}

// Define the initial state using that type
const initialState: ChartsState = {
  ...initialCurrencyAllocationBCVGlobalState,
  ...initialCurrencyAllocationComparisonBCVState,
  ...initialBankRateComparisonBCVState,
  ...initialCurrencyLayerInterventionComparisonBCVState,
  ...initialCurrencyLayerAllocationState,
  };

export const currencyAllocationBCVSlice = createSlice({
  name: "currencyAllocationBCV",
  initialState,
  reducers: {
    ...globalReducers,
    ...comparisonBCVReducers,
    ...bankRateComparisonBCVReducers,
    ...bankLayerInterventionBCVReducers,
    ...currencyLayerAllocationReducers,
  },
  extraReducers: (builder) => {
    comparisonBCVExtraReducers(builder);
    globalExtraReducers(builder);
    bankRateComparisonBCVExtraReducers(builder);
    bankLayerInterventionBCVExtraReducers(builder);
    currencyLayerAllocationExtraReducers(builder);
  }
});

export default currencyAllocationBCVSlice.reducer;
