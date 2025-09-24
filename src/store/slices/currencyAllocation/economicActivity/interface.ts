export interface EconomicActivityEntity {
    economicActivity: string;
    totalAmount: number;
    clientCount: number;
    totalCounterValueBs: number;
    averageExchangeRate: number;
    percentage: number;
    transactionCount: number;
}

export interface EconomicActivityEntities {
    ranking: EconomicActivityEntity[];
}