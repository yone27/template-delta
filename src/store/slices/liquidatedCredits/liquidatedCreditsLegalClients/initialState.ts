import moment from "moment";
import { liquidatedCreditsLegalClientsFilterType, liquidatedCreditsLegalClientsResponseType, initialLiquidatedCreditsLegalClients } from "./interface";

export interface LiquidatedCreditsLegalClientsState {
  loadingLiquidatedCreditsLegalClients: boolean;
  liquidatedCreditsLegalClients: liquidatedCreditsLegalClientsResponseType;
  liquidatedCreditsLegalClientsFilter: liquidatedCreditsLegalClientsFilterType;
  loadingButtonLiquidatedCreditsLegalClients: boolean;
}

export const initialLiquidatedCreditsLegalClientsState: LiquidatedCreditsLegalClientsState = {
  loadingLiquidatedCreditsLegalClients: false,
  liquidatedCreditsLegalClients: initialLiquidatedCreditsLegalClients,
  liquidatedCreditsLegalClientsFilter: {
    from: moment(
      new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    ).format("YYYY-MM-DD"),
    to: moment(new Date(new Date())).format("YYYY-MM-DD"),
    transactionType: 9,
    currencyId: 928,
    agreementTypeList: null,
    period: "Custom",
    limit: 10,
    personTypeId: 2
  },
  loadingButtonLiquidatedCreditsLegalClients: false,
}; 