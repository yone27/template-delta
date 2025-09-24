export const initialMarketRulesStats = {
    dailyStats: [],
    summary: {
        totalClients: 0,
        totalAmount: 0,
        totalCounterValueBs: 0,
        compliant: {
            clientCount: 0,
            amount: 0,
            counterValueBs: 0,
            percentage: 0
        },
        nonCompliantNoDebtNoImports: {
            clientCount: 0,
            amount: 0,
            counterValueBs: 0,
            percentage: 0
        },
        importers: {
            clientCount: 0,
            amount: 0,
            counterValueBs: 0,
            percentage: 0
        },
        nonCompliantWithSeniatDebt: {
            clientCount: 0,
            amount: 0,
            counterValueBs: 0,
            percentage: 0
        }
    }
}



export interface MarketRuleDetail {
    clientCount: number;
    amount: number;
    counterValueBs: number;
    percentage: number;
    transactionCount: number;
}

export interface MarketRuleSummaryDetail {
    clientCount: number;
    amount: number;
    counterValueBs: number;
    percentage: number;
}

export interface MarketRulesDailyStat {
    date: string;
    exchangeRate: number;
    totalClients: number;
    totalAmount: number;
    totalCounterValueBs: number;
    totalPercentage: number;
    compliant: MarketRuleDetail;
    nonCompliantNoDebtNoImports: MarketRuleDetail;
    importers: MarketRuleDetail;
    nonCompliantWithSeniatDebt: MarketRuleDetail;
}

export interface MarketRulesStatsEntities {
    dailyStats: MarketRulesDailyStat[];
    summary: MarketRulesSummary;
}

export interface MarketRulesSummary {
    totalClients: number;
    totalAmount: number;
    totalCounterValueBs: number;
    compliant: MarketRuleSummaryDetail;
    nonCompliantNoDebtNoImports: MarketRuleSummaryDetail;
    importers: MarketRuleSummaryDetail;
    nonCompliantWithSeniatDebt: MarketRuleSummaryDetail;
}