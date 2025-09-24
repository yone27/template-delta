import { TopBankAllocationEntities } from "./interface";
import moment from "moment";

export interface TopBankAllocationsState {
    topBankAllocation: TopBankAllocationEntities;
    loadingTopBankAllocation: boolean;
    topBankAllocationsFilter: {
        from: string;
        to: string;
        transactionType: number;
        personType?: string;
    };
    paramsModalTopBankAllocation: {
        title: string;
        subtitle: string;
        bg: string;
        from: string;
        to: string;
        transactionType: number;
        limit: number;
        offset: number;
        indexPage: number;
        bankingEntityIds: number[];
        clientName?: string;
        taxId?: string;
        personType?: string;
    };
}

export const initialParamsModalTopBankAllocation = {
    title: "",
    subtitle: "",
    bg: "",
    from: "",
    to: "",
    transactionType: 2,
    limit: 10,
    offset: 0,
    indexPage: 0,
    bankingEntityIds: [],
    clientName: "",
    taxId: "",
    personType: ""
}

export const initialTopBankAllocationsState: TopBankAllocationsState = {
    topBankAllocation: {
        ranking: []
    },
    loadingTopBankAllocation: false,
    topBankAllocationsFilter: {
        transactionType: 2,
        from: moment(
            new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
        ).format("YYYY-MM-DD"),
        to: moment(new Date(new Date())).format("YYYY-MM-DD"),
        personType: ""
    },
    paramsModalTopBankAllocation: initialParamsModalTopBankAllocation
}; 