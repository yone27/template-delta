export interface ComplianceDetailDailyStatsEntities {
    data: DatumComplianceDetailDailyStatsEntities[];
    count: number;
}

export interface DatumComplianceDetailDailyStatsEntities {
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
    interventionMedium: string;
}