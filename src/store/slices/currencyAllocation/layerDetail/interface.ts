import { complianceDetailByLayerExchangeDeskType } from "../currencyAllocationSlice.interface";


export interface LayerDetailEntities {
  data: any[];
  count: number;
}

export interface LayerDetailState {
  loadingModalDetailLayer: boolean;
  loadingComplianceDetailByLayerExchangeDeskExcel: boolean;
  loadingComplianceDetailByLayerExchangeDesk: boolean;
  paramsModalDetailLayer: {
    bg: string;
    title: string;
    subtitle: string;
    from: string;
    to: string;
    transactionType: number;
    bankingEntities: number[];
    layer: string;
    limit: number;
    offset: number;
    indexPage: number;
    taxId?: string;
    clientName?: string;
    personType?: string;
  };
  paramsModalTotalsLayer: {
    bg: string;
    compliance: boolean;
    title: string;
    subtitle: string;
    from: string;
    to: string;
    transactionType: number;
    bankingEntityIds: number[];
    layer: string;
    limit: number;
    offset: number;
    indexPage: number;
    flag?: boolean;
    taxId?: string;
    clientName?: string;
    personType?: string;
  };
  complianceByLayerFxDeskFilter: {
    from: string;
    to: string;
    transactionType: number;
    bankingEntities: number[];
    personType?: string;
  };
  tableCurrencyAllocationModal: LayerDetailEntities;
  complianceDetailByLayerExchangeDesk: {
    layers: any[];
    bankingEntities: any[];
    summary: {
      totalAmount: number;
      totalBusinessAmount: number;
      totalBusinessClients: number;
      totalBusinessCounterValueBs: number;
      totalClients: number;
      totalCounterValueBs: number;
      totalNaturalAmount: number;
      totalNaturalClients: number;
      totalNaturalCounterValueBs: number;
      compliant: {
        clientCount: number;
        percentage: number;
        amount: number;
        counterValueBs: number;
      },
      nonCompliant: {
        clientCount: number;
        percentage: number;
        amount: number;
        counterValueBs: number;
      }
    }
  },
}


export const complianceDetailByLayerExchangeDeskInitial: complianceDetailByLayerExchangeDeskType = {
  layers: [], bankingEntities: [], summary: {
    totalClients: 0,
    totalAmount: 0,
    totalCounterValueBs: 0,
    totalNaturalAmount: 0,
    totalNaturalClients: 0,
    totalNaturalCounterValueBs: 0,
    totalBusinessAmount: 0,
    totalBusinessClients: 0,
    totalBusinessCounterValueBs: 0,
    compliant: {
      clientCount: 0,
      percentage: 0,
      amount: 0,
      counterValueBs: 0
    },
    nonCompliant: {
      clientCount: 0,
      percentage: 0,
      amount: 0,
      counterValueBs: 0
    }
  }
}