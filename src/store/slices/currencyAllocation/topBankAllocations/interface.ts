export interface TopBankAllocationEntity {
    bankingEntityId: string;
    bankingEntityName: string;
    totalAmount: number;
    clientCount: number;
    totalCounterValueBs: number;
    averageExchangeRate: number;
    percentage: number;
    transactionCount: number;
}

export interface TopBankAllocationEntities {
    ranking: TopBankAllocationEntity[];
}