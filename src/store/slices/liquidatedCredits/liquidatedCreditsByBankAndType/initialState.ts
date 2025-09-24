import moment from "moment";
import { LiquidatedCreditsByBankAndTypeFilterType, LiquidatedCreditsByBankAndTypeResponse } from "./interface";

export interface LiquidatedCreditsByBankAndTypeState {
  liquidatedCreditsByBankAndType: LiquidatedCreditsByBankAndTypeResponse;
  loadingLiquidatedCreditsByBankAndType: boolean;
  liquidatedCreditsByBankAndTypeFilter: LiquidatedCreditsByBankAndTypeFilterType;
  loadingButtonLiquidatedCreditsByBankAndType: boolean;
}

export const initialLiquidatedCreditsByBankAndTypeState: LiquidatedCreditsByBankAndTypeState = {
  liquidatedCreditsByBankAndType: {
    data: {
      details: [],
      summary: [],
      global: {
        totalAmount: 0,
        totalAmountCounterValue: 0,
        totalTransaction: 0
      }
    },
    count: 0,
    limit: 10,
    offset: 0
  },
  loadingLiquidatedCreditsByBankAndType: false,
  liquidatedCreditsByBankAndTypeFilter: {
    from: moment(
      new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    ).format("YYYY-MM-DD"),
    to: moment(new Date(new Date())).format("YYYY-MM-DD"),
    transactionType: 9,
    agreementTypeList: "",
    period: "Custom"
  },
  loadingButtonLiquidatedCreditsByBankAndType: false,
}; 