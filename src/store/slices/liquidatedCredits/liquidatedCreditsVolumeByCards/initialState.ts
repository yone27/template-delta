import moment from "moment";
import { liquidatedCreditsVolumeByCardsFilterType, liquidatedCreditsVolumeByCardsType } from "./interface";

export interface LiquidatedCreditsVolumeByCardsState {
  loadingLiquidatedCreditsVolumeByCards: boolean;
  liquidatedCreditsVolumeByCards: liquidatedCreditsVolumeByCardsType;
  liquidatedCreditsVolumeByCardsFilter: liquidatedCreditsVolumeByCardsFilterType;
}

export const initialLiquidatedCreditsVolumeByCardsState: LiquidatedCreditsVolumeByCardsState = {
  loadingLiquidatedCreditsVolumeByCards: false,
  liquidatedCreditsVolumeByCards: {
    data: {
      summary: {
        totalAmount: 0,
        totalAmountCounterValue: 0,
        totalTransaction: 0,
        totalClients: 0,
        totalBanks: 0,
        exchangeRateAverage: 0
      }
    }
  },
  liquidatedCreditsVolumeByCardsFilter: {
    from: moment(
      new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    ).format("YYYY-MM-DD"),
    to: moment(new Date(new Date())).format("YYYY-MM-DD"),
    transactionType: 9,
    currencyId: 928,
    agreementTypeList: null,
    period: "Custom"
  }
}; 