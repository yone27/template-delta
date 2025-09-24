import moment from "moment";
import { liquidatedCreditsNaturalClientsFilterType, liquidatedCreditsNaturalClientsResponseType, initialLiquidatedCreditsNaturalClients } from "./interface";

export interface LiquidatedCreditsNaturalClientsState {
  loadingLiquidatedCreditsNaturalClients: boolean;
  liquidatedCreditsNaturalClients: liquidatedCreditsNaturalClientsResponseType;
  liquidatedCreditsNaturalClientsFilter: liquidatedCreditsNaturalClientsFilterType;
  loadingButtonLiquidatedCreditsNaturalClients: boolean;
}

export const initialLiquidatedCreditsNaturalClientsState: LiquidatedCreditsNaturalClientsState = {
  loadingLiquidatedCreditsNaturalClients: false,
  liquidatedCreditsNaturalClients: initialLiquidatedCreditsNaturalClients,
  liquidatedCreditsNaturalClientsFilter: {
    from: moment(
      new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    ).format("YYYY-MM-DD"),
    to: moment(new Date(new Date())).format("YYYY-MM-DD"),
    transactionType: 9,
    currencyId: 928,
    agreementTypeList: null,
    period: "Custom",
    limit: 10,
    personTypeId: 1
  },
  loadingButtonLiquidatedCreditsNaturalClients: false,
}; 