import moment from "moment";
import { liquidatedCreditsFilterType, selectedLiquidatedCreditsType } from "../liquidatedCredits.interface";

export interface LiquidatedCreditsGlobalState {
  loadingLiquidatedCredits: boolean;
  liquidatedCreditsFilterGlobal: liquidatedCreditsFilterType;
  selectedLiquidatedCredits: selectedLiquidatedCreditsType;
}

export const initialLiquidatedCreditsGlobalState: LiquidatedCreditsGlobalState = {
  loadingLiquidatedCredits: false,
  liquidatedCreditsFilterGlobal: {
    transactionType: 9,
    from: moment(
      new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    ).format("YYYY-MM-DD"),
    to: moment(new Date(new Date())).format("YYYY-MM-DD"),
    currencyId: 928,
    agreementTypeList: "",
    period: "Custom"
  },
  selectedLiquidatedCredits: {
    value: "",
    description: "Créditos Liquidados"
  },
}; 