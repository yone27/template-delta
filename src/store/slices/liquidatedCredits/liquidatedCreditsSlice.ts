import { createSlice } from "@reduxjs/toolkit";

// ============== IMPORTS DE ESTADOS INICIALES ==============
import { initialLiquidatedCreditsBanksState, LiquidatedCreditsBanksState } from "./liquidatedCreditsBanks/initialState";
import { initialLiquidatedCreditsLegalClientsState, LiquidatedCreditsLegalClientsState } from "./liquidatedCreditsLegalClients/initialState";
import { initialLiquidatedCreditsNaturalClientsState, LiquidatedCreditsNaturalClientsState } from "./liquidatedCreditsNaturalClients/initialState";
import { initialLiquidatedCreditsGlobalState, LiquidatedCreditsGlobalState } from "./globalState/initialState";
import { initialLiquidatedCreditsVolumeByTypeState, LiquidatedCreditsVolumeByTypeState } from "./liquidatedCreditsVolumeByType/initialState";
import { initialLiquidatedCreditsVolumeByCardsState, LiquidatedCreditsVolumeByCardsState } from "./liquidatedCreditsVolumeByCards/initialState";
import { initialLiquidatedCreditsByDestinationState, LiquidatedCreditsByDestinationState } from "./liquidatedCreditsByDestination/initialState";
import { initialLiquidatedCreditsByBankAndTypeState, LiquidatedCreditsByBankAndTypeState } from "./liquidatedCreditsByBankAndType/initialState";

// ============== IMPORTS DE REDUCERS ==============
import { banksExtraReducers, banksReducers } from "./liquidatedCreditsBanks/reducers";
import { globalExtraReducers, globalReducers } from "./globalState/reducers";
import { legalClientsExtraReducers, legalClientsReducers } from "./liquidatedCreditsLegalClients/reducers";
import { naturalClientsExtraReducers, naturalClientsReducers } from "./liquidatedCreditsNaturalClients/reducers";
import { volumeByTypeExtraReducers, volumeByTypeReducers } from "./liquidatedCreditsVolumeByType/reducers";
import { volumeByCardsExtraReducers, volumeByCardsReducers } from "./liquidatedCreditsVolumeByCards/reducers";
import { creditsByDestinationExtraReducers, creditsByDestinationReducers } from "./liquidatedCreditsByDestination/reducers";
import { creditsByBankAndTypeExtraReducers, creditsByBankAndTypeReducers } from "./liquidatedCreditsByBankAndType/reducers";

interface ChartsState extends
  LiquidatedCreditsBanksState,
  LiquidatedCreditsNaturalClientsState,
  LiquidatedCreditsLegalClientsState,
  LiquidatedCreditsGlobalState,
  LiquidatedCreditsVolumeByTypeState,
  LiquidatedCreditsVolumeByCardsState,
  LiquidatedCreditsByDestinationState,
  LiquidatedCreditsByBankAndTypeState {
}

// Define the initial state using that type
const initialState: ChartsState = {
  ...initialLiquidatedCreditsGlobalState,
  ...initialLiquidatedCreditsBanksState,
  ...initialLiquidatedCreditsNaturalClientsState,
  ...initialLiquidatedCreditsLegalClientsState,
  ...initialLiquidatedCreditsVolumeByTypeState,
  ...initialLiquidatedCreditsVolumeByCardsState,
  ...initialLiquidatedCreditsByDestinationState,
  ...initialLiquidatedCreditsByBankAndTypeState,
};

export const liquidatedCreditsSlice = createSlice({
  name: "liquidatedCredits",
  initialState,
  reducers: {
    ...globalReducers,
    ...banksReducers,
    ...naturalClientsReducers,
    ...legalClientsReducers,
    ...volumeByTypeReducers,
    ...volumeByCardsReducers,
    ...creditsByDestinationReducers,
    ...creditsByBankAndTypeReducers
  },
  extraReducers: (builder) => {
    banksExtraReducers(builder);
    naturalClientsExtraReducers(builder);
    legalClientsExtraReducers(builder);
    globalExtraReducers(builder);
    volumeByTypeExtraReducers(builder);
    volumeByCardsExtraReducers(builder);
    creditsByDestinationExtraReducers(builder);
    creditsByBankAndTypeExtraReducers(builder);
  }
});

export default liquidatedCreditsSlice.reducer;
