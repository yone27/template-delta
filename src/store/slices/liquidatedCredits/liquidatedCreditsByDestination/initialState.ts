import moment from "moment";
import { LiquidatedCreditsByDestinationFilterType, LiquidatedCreditsByDestinationResponse } from "./interface";

export interface LiquidatedCreditsByDestinationState {
  liquidatedCreditsByDestination: LiquidatedCreditsByDestinationResponse;
  loadingLiquidatedCreditsByDestination: boolean;
  liquidatedCreditsByDestinationFilter: LiquidatedCreditsByDestinationFilterType;
  loadingButtonLiquidatedCreditsByDestination: boolean;
}

export const initialLiquidatedCreditsByDestinationState: LiquidatedCreditsByDestinationState = {
  liquidatedCreditsByDestination: {
    data: {
      details: [],
      summary: {
        currencyAmount: 0,
        currencyAmountCounterValue: 0,
        totalAmount: 0,
        totalLastAmount: 0,
        percentage: 0,
        exchangeRateAverage: 0
      }
    },
    count: 0,
    limit: 10,
    offset: 0
  },
  loadingLiquidatedCreditsByDestination: false,
  liquidatedCreditsByDestinationFilter: {
    from: moment(
      new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    ).format("YYYY-MM-DD"),
    to: moment(new Date(new Date())).format("YYYY-MM-DD"),
    transactionType: 9,
    agreementTypeList: "",
    period: "Custom"
  },
  loadingButtonLiquidatedCreditsByDestination: false,
};