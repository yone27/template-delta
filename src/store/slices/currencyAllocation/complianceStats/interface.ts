export interface ComplianceDailyStatsEntities {
  dailyStats: DailyStat[];
  summary: ComplianceDailyStatsSummary;
}

export interface DailyStat {
  date: string;
  exchangeRate: number;
  totalClients: number;
  totalAmount: number;
  totalCounterValueBs: number;
  compliant: Compliant;
  nonCompliant: Compliant;
}

export interface Compliant {
  clientCount: number;
  percentage: number;
  amount: number;
  counterValueBs: number;
  transactionCount: number;
}

export interface ComplianceDailyStatsSummary {
  totalClients: number;
  totalAmount: number;
  totalCounterValueBs: number;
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
}

export interface ComplianceByStatsFilter {
  transactionType: number;
  from: string;
  to: string;
  hasTaxDebt?: boolean;
  hasImports?: boolean;
  amountGreaterThan1000?: boolean;
  personType?: string;
}

export interface ParamsModalDetailStats {
  from: string,
  to: string,
  subtitle: string,
  title: string,
  bg: string,
  transactionType: number,
  hasTaxDebt: boolean | undefined,
  hasImports: boolean | undefined,
  amountGreaterThan1000: boolean | undefined,
  limit: number,
  offset: number,
  indexPage: number,
  bankingEntityIds: number[],
  clientName?: string,
  taxId?: string,
  personType?: string
}

export const initialComplianceStats = {
  dailyStats: [],
  summary: {
    totalClients: 0,
    totalAmount: 0,
    totalCounterValueBs: 0,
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