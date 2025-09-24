import moment from "moment";
import { liquidatedCreditsVolumeByTypeFilterType, liquidatedCreditsVolumeByTypeType } from "./interface";

export interface LiquidatedCreditsVolumeByTypeState {
  loadingLiquidatedCreditsVolumeByType: boolean;
  liquidatedCreditsVolumeByType: liquidatedCreditsVolumeByTypeType;
  liquidatedCreditsVolumeByTypeFilter: liquidatedCreditsVolumeByTypeFilterType;
  loadingButtonLiquidatedCreditsVolumeByType: boolean;
}

export const initialLiquidatedCreditsVolumeByTypeState: LiquidatedCreditsVolumeByTypeState = {
  loadingLiquidatedCreditsVolumeByType: false,
  liquidatedCreditsVolumeByType: {
    data: {
      details: [],
      summary: []
    },
    count: 0,
    limit: 0,
    offset: 0
  },
  liquidatedCreditsVolumeByTypeFilter: {
    from: moment(
      new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    ).format("YYYY-MM-DD"),
    to: moment(new Date(new Date())).format("YYYY-MM-DD"),
    transactionType: 9,
    currencyId: 928,
    agreementTypeList: null,
    period: "Custom"
  },
  loadingButtonLiquidatedCreditsVolumeByType: false,
}; 