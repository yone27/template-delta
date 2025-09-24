export interface CurrencyAssignmentEntities {
    from: string;
    to: string;
    transactionType: string;
    fileName: string;
    interventionMedium: string;
}

export interface ParamsCurrencyAssignmentProps {
    from: string;
    to: string;
    limit: number;
    offset: number;
    transactionTypeId: string;
    fileName: string;
    interventionMedium: string;
} 