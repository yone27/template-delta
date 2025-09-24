import moment from "moment";
import { initialMarketRulesStats, MarketRulesStatsEntities } from "./interface";

export interface MarketRulesStatsState {
    marketRulesStats: MarketRulesStatsEntities;
    loadingMarketRulesStats: boolean;
    marketRulesStatsFilter: {
        from: string;
        to: string;
        transactionType: number;
        personType?: string;
    };
    paramsModalMarketRulesStats: {
        from: string;
        to: string;
        subtitle: string;
        title: string;
        bg: string;
        transactionType: number;
        hasTaxDebt: boolean | undefined;
        hasImports: boolean | undefined;
        amountGreaterThan1000: boolean | undefined;
        limit: number;
        offset: number;
        indexPage: number;
        bankingEntityIds?: number[];
        taxId?: string;
        clientName?: string;
        personType?: string;
    };
}

export const initialParamsModalMarketRulesStats = {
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
    taxId: "",
    clientName: "",
    personType: ""
}

export const initialMarketRulesStatsState: MarketRulesStatsState = {
    marketRulesStats: initialMarketRulesStats,
    loadingMarketRulesStats: false,
    marketRulesStatsFilter: {
        transactionType: 2,
        from: moment(
            new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
        ).format("YYYY-MM-DD"),
        to: moment(new Date(new Date())).format("YYYY-MM-DD"),
        personType: ""
    },
    paramsModalMarketRulesStats: initialParamsModalMarketRulesStats
}; 