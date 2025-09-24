import { createSlice } from "@reduxjs/toolkit";
import { BanksEntities } from "../../../Entities";

// Define a type for the slice state
interface BanksState {
  data: BanksEntities[];
  viewBank: BanksEntities;
  count: any;
  errorMessage: any;
  bankingEntityType: any;
}

// Define the initial state using that type
const initialState: BanksState = {
  data: [],
  viewBank: <BanksEntities>{},
  count: "",
  errorMessage: undefined,
  bankingEntityType: []
};

export const banksSlice = createSlice({
  name: "banks",
  initialState,
  reducers: {
    onGetBanks: (state, { payload }) => {
      state.data = payload.data;
      state.viewBank = <BanksEntities>{};
      state.count = payload.count;
      state.errorMessage = undefined;
    },
    onviewBank: (state, { payload }) => {
      state.viewBank = payload;
      state.errorMessage = undefined;
    },
    setBankingEntityType: (state, { payload }) => {
      state.bankingEntityType = payload;
    },
    onClearErrorMessageBank: (state) => {
      state.errorMessage = undefined;
    },
    clearState: (state) => {
      state.data = [];
    }
  }
});

export const {
  onGetBanks,
  onviewBank,
  setBankingEntityType,
  onClearErrorMessageBank,
  clearState
} = banksSlice.actions;
