import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IconType } from "react-icons";
import { Dispatch, SetStateAction } from "react";
import { cardReportsTemp } from "@/shared/utils/helpers";

export interface ICardsReports {
  iconPrimary?: IconType;
  iconSecondary: string;
  title: string;
  description: string;
  link: string;
  status: boolean;
  id: number;
}

export interface ParamsModuleReportProps {
  top?: any;
  agreementTypeId: string[];
  bankingEntityId: string[];
  currencyId: string;
  from: string;
  to: string;
  transactionType: number;
  interventionCode?: string;
  typeReport?:
    | "downloadPDFDetailMC"
    | "downloadPDFMC"
    | "downloadPDFIC"
    | "downloadPDFDetailIC";
  setLoadingButton?: Dispatch<SetStateAction<boolean>>;
}

interface ReportsState {
  reportCards: ICardsReports[];
  reportEconomicCard: ICardsReports[];
  reportDownload: any;
  loadingReport: boolean;
  fileReportName: string;
  reportsParams: ParamsModuleReportProps;
}

const initialState: ReportsState = {
  reportCards: cardReportsTemp,
  reportEconomicCard: [],
  reportDownload: "",
  loadingReport: false,
  fileReportName: "",
  reportsParams: <ParamsModuleReportProps>{}
};

export const reportsSlice = createSlice({
  name: "reports",
  initialState,
  reducers: {
    setReportCards: (state, action: PayloadAction<ICardsReports[]>) => {
      state.reportCards = action.payload;
    },
    setReportCardFavorite: (state, action: PayloadAction<ICardsReports[]>) => {
      state.reportCards = action.payload;
    },
    setReportEconomicCards: (state, action: PayloadAction<ICardsReports[]>) => {
      state.reportEconomicCard = action.payload;
    },
    setReportEconomicCardFavorite: (
      state,
      action: PayloadAction<ICardsReports[]>
    ) => {
      state.reportEconomicCard = action.payload;
    },
    setReportDownload: (state, action: PayloadAction<any>) => {
      state.reportDownload = action.payload;
    },
    setLoadingReport: (state, action: PayloadAction<boolean>) => {
      state.loadingReport = action.payload;
    },
    setFileReportName: (state, action: PayloadAction<string>) => {
      state.fileReportName = action.payload;
    },
    resetReportState: (state) => {
      state = initialState;
      return state;
    },
    setReportParams: (
      state,
      action: PayloadAction<ParamsModuleReportProps>
    ) => {
      state.reportsParams = action.payload;
    }
  }
});

export const {
  setReportCards,
  setReportCardFavorite,
  setReportDownload,
  setLoadingReport,
  setFileReportName,
  resetReportState,
  setReportParams,
  setReportEconomicCards,
  setReportEconomicCardFavorite
} = reportsSlice.actions;
