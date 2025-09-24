import moment from "moment";
import { EconomicActivityEntities } from "./interface";

export interface EconomicActivityState {
    economicActivity: EconomicActivityEntities;
    loadingEconomicActivity: boolean;
    economicActivityFilter: {
        from: string;
        to: string;
        transactionType: number;
        personType?: string;
        economicActivityList?: string[];
        layerFilter?: string;
    };
    paramsModalEconomicActivity: {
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
        clientName: string,
        taxId: string,
        economicActivity: string,
        personType?: string;
    };
    economicActivityList: string[];
    loadingEconomicActivityList: boolean;
}

export const initialParamsModalEconomicActivity = {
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
    economicActivity: "",
    personType: ""
}

export const initialEconomicActivityState: EconomicActivityState = {
    economicActivity: {
        ranking: []
    },
    loadingEconomicActivity: false,
    economicActivityFilter: {
        transactionType: 2,
        from: moment(
            new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
        ).format("YYYY-MM-DD"),
        to: moment(new Date(new Date())).format("YYYY-MM-DD"),
        personType: "",
        economicActivityList: [],
        layerFilter: ""
    },
    paramsModalEconomicActivity: initialParamsModalEconomicActivity,
    economicActivityList: [],
    loadingEconomicActivityList: false
}; 