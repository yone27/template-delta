export interface TransactionData {
  bankingEntity?: string;
  bankAccount?: string;
  name: string;
  document: string;
  currencyAmount: number;
  counterValueBs?: number;
  transactionCount: number;
  pactClassification?: string;
  clientId?: string;
}

export interface TransactionDetails {
  data: TransactionData[];
}

export interface TransactionType {
  NATURAL?: {
    Venta?: TransactionDetails;
    Compra?: TransactionDetails;
    Envia?: TransactionDetails;
    Recibe?: TransactionDetails;
  };
  BUSINESS?: {
    Venta?: TransactionDetails;
    Compra?: TransactionDetails;
    Envia?: TransactionDetails;
    Recibe?: TransactionDetails;
  };
}

export interface TransactionTypeCross {
  typeId: string;
  type: string;
  data: TransactionType;
}

export interface TransactionSchema {
  transactionType: TransactionType;
  transactionTypeCross: TransactionTypeCross[];
  currencyId: string;
}
