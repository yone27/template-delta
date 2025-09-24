type ComplianceLayer = {
  layer: string;
  description: string;
  clientCount: number;
  amount: number;
  compliant: {
    clientCount: number;
    percentage: number;
    amount: number;
    counterValueBs: number;
  };
  nonCompliant: {
    clientCount: number;
    percentage: number;
    amount: number;
    counterValueBs: number;
  };
  percentage: number;
  counterValueBs: number;
};

type BankingEntity = {
  id: string | null;
  name: string;
  percentage: number;
  amount: number;
  counterValueBs: number;
};

export type ComplianceSummary = {
  totalClients: number;
  totalAmount: number;
  totalCounterValueBs: number;
  totalNaturalAmount: number;
  totalNaturalClients: number;
  totalNaturalCounterValueBs: number;
  totalBusinessAmount: number;
  totalBusinessClients: number;
  totalBusinessCounterValueBs: number;
  compliant: {
    clientCount: number;
    percentage: number;
    amount: number;
    counterValueBs: number;
  };
  nonCompliant: {
    clientCount: number;
    percentage: number;
    amount: number;
    counterValueBs: number;
  };
};


export type complianceDetailByLayerExchangeDeskType = {
  layers: ComplianceLayer[];
  bankingEntities: BankingEntity[];
  summary: ComplianceSummary;
};

export type currencyAllocationFilterGlobalType = {
  transactionType: number;
  from: string;
  to: string;
  personType?: string;
};

export type currencyAllocationBanksType = {
  bankingEntity: string;
  bankingEntityId: string;
  codeEntity: string;
}[];

export interface ParamsCurrencyAllocationBanks {
  from: string;
  to: string;
  transactionType: number;
  personType?: string;
}

export interface ParamsComplianceDetailByLayerExchangeDesk {
  from: string;
  to: string;
  transactionType: number;
  bankingEntities: number[];
}

export interface ParamsModalDetailLayer {
  from: string;
  to: string;
  transactionType: number;
  bankingEntities: number[];
  layer: string;
  limit: number;
  offset: number;
  taxId?: string;
  clientName?: string;
}

export interface ParamsModalDetailTotalsLayer {
  from: string;
  to: string;
  transactionType: number;
  bankingEntityIds: number[];
  limit: number;
  offset: number;
  hasTaxDebt?: boolean;
  hasImports?: boolean;
  amountGreaterThan1000?: boolean;
  compliance?: boolean;
  taxId?: string;
}

type TableCurrencyAllocationModalElement = {
  operationDate: string;
  taxId: string;
  clientName: string;
  bankingEntity: string;
  amount: number;
  bcvRate: number;
  counterValueVes: number;
  hasTaxDebt: string;
  hasImports: string;
  compliance: string;
  economicActivity: string;
  interventionMedium?: string;
};

export interface TableCurrencyAllocationModalType {
  data: TableCurrencyAllocationModalElement[];
  count: number;
}

export interface PropsExcelLayer {
  transactionType: number;
  bankingEntities: number[];
  from: string;
  to: string;
  title: string;
  setLoadingButton: (param: boolean) => void;
}





export interface ComplianceDetailDailyStatsEntities {
  data:  DatumComplianceDetailDailyStatsEntities[];
  count: number;
}

export interface DatumComplianceDetailDailyStatsEntities {
  operationDate:      string;
  taxId:              string;
  clientName:         string;
  bankingEntity:      string;
  amount:             number;
  bcvRate:            number;
  counterValueVes:    number;
  hasTaxDebt:         string;
  hasImports:         string;
  compliance:         string;
  economicActivity:   string;
  interventionMedium: string;
}