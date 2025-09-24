import moment from "moment";
import { ComplianceByStatsFilter, ComplianceDailyStatsEntities, initialComplianceStats, ParamsModalDetailStats } from "./interface";
import { ComplianceDetailDailyStatsEntities } from "../interface";

export interface ComplianceStatsState {
  complianceStats: ComplianceDailyStatsEntities;
  complianceByStatsFilter: ComplianceByStatsFilter;
  loadingComplianceStats: boolean;
  loadingModalDetailStats: boolean;
  loadingComplianceDetailDailyStats: boolean;
  complianceDetailDailyStats: ComplianceDetailDailyStatsEntities;
  paramsModalDetailStats: ParamsModalDetailStats;
}

export const initialParamsModalDetailStats = {
  from: "",
  to: "",
  subtitle: "",
  title: "",
  bg: "",
  transactionType: 2,
  hasTaxDebt: undefined,
  hasImports: undefined,
  amountGreaterThan1000: undefined,
  limit: 10,
  offset: 0,
  indexPage: 0,
  bankingEntityIds: [],
  clientName: "",
  taxId: "",
  personType: ""
}

export const initialComplianceStatsState: ComplianceStatsState = {
  complianceStats: initialComplianceStats,
  complianceByStatsFilter: {
    transactionType: 2,
    from: moment(
      new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    ).format("YYYY-MM-DD"),
    to: moment(new Date(new Date())).format("YYYY-MM-DD"),
    hasTaxDebt: undefined,
    hasImports: undefined,
    amountGreaterThan1000: undefined,
    personType: ""
  },
  loadingComplianceStats: false,
  loadingComplianceDetailDailyStats: false,
  loadingModalDetailStats: false,
  complianceDetailDailyStats: {
    data: [],
    count: 0
  },
  paramsModalDetailStats: initialParamsModalDetailStats
}; 