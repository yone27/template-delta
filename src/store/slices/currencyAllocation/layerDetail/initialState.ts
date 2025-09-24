import moment from "moment";
import { complianceDetailByLayerExchangeDeskInitial, LayerDetailState } from "./interface";

export type { LayerDetailState };

export const initialParamsModalDetailLayer = {
  bg: "",
  title: "",
  subtitle: "",
  from: "",
  to: "",
  transactionType: 2,
  bankingEntities: [],
  layer: "",
  limit: 10,
  offset: 0,
  indexPage: 0,
  taxId: "",
  clientName: "",
  personType: ""
}

export const initialParamsModalTotalsLayer = {
  compliance: false,
  bg: "",
  title: "",
  subtitle: "",
  from: "",
  to: "",
  transactionType: 2,
  bankingEntityIds: [],
  layer: "",
  limit: 10,
  offset: 0,
  indexPage: 0,
  flag: false,
  taxId: "",
  clientName: "",
  personType: ""
}

export const initialLayerDetailState: LayerDetailState = {
  loadingModalDetailLayer: false,
  loadingComplianceDetailByLayerExchangeDesk: false,
  loadingComplianceDetailByLayerExchangeDeskExcel: false,
  paramsModalDetailLayer: initialParamsModalDetailLayer,
  paramsModalTotalsLayer: initialParamsModalTotalsLayer,
  complianceByLayerFxDeskFilter: {
    transactionType: 2,
    bankingEntities: [],
    from: moment(
      new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    ).format("YYYY-MM-DD"),
    to: moment(new Date(new Date())).format("YYYY-MM-DD"),
    personType: ""
  },
  tableCurrencyAllocationModal: {
    data: [],
    count: 0
  },
  complianceDetailByLayerExchangeDesk: complianceDetailByLayerExchangeDeskInitial
}; 