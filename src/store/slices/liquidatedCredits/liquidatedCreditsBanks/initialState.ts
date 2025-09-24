import moment from "moment";
import { initialLiquidatedCreditsBanks, liquidatedCreditsBanksFilterType, liquidatedCreditsBanksType } from "./interface";

export interface LiquidatedCreditsBanksState {
  loadingLiquidatedCreditsBanks: boolean;
  liquidatedCreditsBanks: liquidatedCreditsBanksType;
  liquidatedCreditsBanksFilter: liquidatedCreditsBanksFilterType;
  loadingButtonLiquidatedCreditsBanks: boolean;
}

export const initialLiquidatedCreditsBanksState: LiquidatedCreditsBanksState = {
  loadingLiquidatedCreditsBanks: false,
  liquidatedCreditsBanks: initialLiquidatedCreditsBanks,
  liquidatedCreditsBanksFilter: {
    from: moment(
      new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    ).format("YYYY-MM-DD"),
    to: moment(new Date(new Date())).format("YYYY-MM-DD"),
    transactionType: 9,
    currencyId: 928,
    agreementTypeList: null,
    period: "Custom"
  },
  loadingButtonLiquidatedCreditsBanks: false,
}; 