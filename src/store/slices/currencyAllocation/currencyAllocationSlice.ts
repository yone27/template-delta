import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import moment from "moment";
import { ComplianceStatsState, initialComplianceStatsState } from "./complianceStats/initialState";
import { complianceStatsExtraReducers, complianceStatsReducers } from "./complianceStats/reducers";
import { EconomicActivityState, initialEconomicActivityState } from "./economicActivity/initialState";
import { economicActivityExtraReducers, economicActivityReducers } from "./economicActivity/reducers";
import { initialLayerDetailState, LayerDetailState } from "./layerDetail/initialState";
import { layerDetailExtraReducers, layerDetailReducers } from "./layerDetail/reducers";
import { initialMarketRulesStatsState, MarketRulesStatsState } from "./marketRulesStats/initialState";
import { initialTopBankAllocationsState, TopBankAllocationsState } from "./topBankAllocations/initialState";
import { topBankAllocationsExtraReducers, topBankAllocationsReducers } from "./topBankAllocations/reducers";

import {
  currencyAllocationBanksType,
  currencyAllocationFilterGlobalType,
  TableCurrencyAllocationModalType,
  ComplianceDetailDailyStatsEntities
} from "./currencyAllocationSlice.interface";
import { marketRulesStatsExtraReducers, marketRulesStatsReducers } from "./marketRulesStats/reducers";

// Define a type for the slice state
interface ChartsState extends ComplianceStatsState, MarketRulesStatsState, TopBankAllocationsState, EconomicActivityState, LayerDetailState {
  loadingCurrencyAllocationBanks: boolean;
  loadingModalDetailLayer: boolean;
  loadingModalTopBankAllocationByBanks: boolean;
  currencyAllocationBanks: currencyAllocationBanksType;
  currencyAllocationFilterGlobal: currencyAllocationFilterGlobalType;
  tableCurrencyAllocationModal: TableCurrencyAllocationModalType;
  topBankAllocationByBanks: ComplianceDetailDailyStatsEntities;
  selectedTransactionLayer: {
    value: string;
    description: string;
  };
}


export const initialCurrencyAllocationFilterGlobal: currencyAllocationFilterGlobalType = {
  transactionType: 2,
  from: moment(
    new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
  ).format("YYYY-MM-DD"),
  to: moment(new Date(new Date())).format("YYYY-MM-DD"),
  personType: ""
}

// Define the initial state using that type
const initialState: ChartsState = {
  ...initialComplianceStatsState,
  ...initialMarketRulesStatsState,
  ...initialTopBankAllocationsState,
  ...initialEconomicActivityState,
  ...initialLayerDetailState,

  loadingCurrencyAllocationBanks: false,
  currencyAllocationBanks: [],
  currencyAllocationFilterGlobal: initialCurrencyAllocationFilterGlobal,
  tableCurrencyAllocationModal: {
    data: [],
    count: 0
  },
  topBankAllocationByBanks: {
    data: [],
    count: 0
  },
  selectedTransactionLayer: {
    value: "2",
    description: "Intervención cambiaria"
  },
  loadingModalTopBankAllocationByBanks: false
};

export const currencyAllocationSlice = createSlice({
  name: "currencyAllocation",
  initialState,
  reducers: {
    // compliance stats
    ...complianceStatsReducers,
    // market rules stats
    ...marketRulesStatsReducers,
    // top bank allocations
    ...topBankAllocationsReducers,
    // economic activity
    ...economicActivityReducers,
    // layer detail
    ...layerDetailReducers,

    setLoadingCurrencyAllocationBanks: (
      state,
      action: PayloadAction<boolean>
    ) => {
      state.loadingCurrencyAllocationBanks = action.payload;
    },
    setLoadingModalDetailLayer: (state, action: PayloadAction<boolean>) => {
      state.loadingModalDetailLayer = action.payload;
    },
    setLoadingModalTopBankAllocationByBanks: (
      state,
      action: PayloadAction<boolean>
    ) => {
      state.loadingModalTopBankAllocationByBanks = action.payload;
    },
    setCurrencyAllocationBanks: (
      state,
      action: PayloadAction<currencyAllocationBanksType>
    ) => {
      state.currencyAllocationBanks = action.payload;
    },
    setCurrencyAllocationFilterGlobal: (
      state,
      action: PayloadAction<currencyAllocationFilterGlobalType>
    ) => {
      state.currencyAllocationFilterGlobal = action.payload;
    },
    setTableCurrencyAllocationModal: (
      state,
      action: PayloadAction<TableCurrencyAllocationModalType>
    ) => {
      state.tableCurrencyAllocationModal = action.payload;
    },
    setTopBankAllocationByBanks: (
      state,
      action: PayloadAction<ComplianceDetailDailyStatsEntities>
    ) => {
      state.topBankAllocationByBanks = action.payload;
    },
    setSelectedTransactionLayer: (state, action: PayloadAction<any>) => {
      state.selectedTransactionLayer = {
        ...state.selectedTransactionLayer,
        ...action.payload
      };
    },
  },
  extraReducers: (builder) => {
    // compliance stats
    complianceStatsExtraReducers(builder);
    // market rules stats
    marketRulesStatsExtraReducers(builder);
    // top bank allocations
    topBankAllocationsExtraReducers(builder);
    // economic activity
    economicActivityExtraReducers(builder);
    // layer detail
    layerDetailExtraReducers(builder);
  }
});

export const {
  setLoadingCurrencyAllocationBanks,
  setCurrencyAllocationBanks,
  setCurrencyAllocationFilterGlobal,
  setComplianceDetailByLayerExchangeDesk,
  setTableCurrencyAllocationModal,
  setLoadingModalDetailLayer,
  setLoadingModalTopBankAllocationByBanks,
  setTopBankAllocationByBanks,
  setSelectedTransactionLayer
} = currencyAllocationSlice.actions;

export default currencyAllocationSlice.reducer;
