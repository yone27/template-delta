import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  BanksEntities,
  CurrencyEntities,
  DocumentTypeEntities,
  PaymentMethodEntities,
  ProfilesEntities,
  AgreementTypesEntities,
  StatesEntities,
  ParishesEntities,
  MunicipalitiesEntities
} from "../../../Entities";
import { TransactionTypeEntities } from "../../../Entities/Commons/TransactionTypeEntities";
import { BankingSectorEntities } from "../../../Entities/Commons/BankingSectorEntities";
import { ModulesEntities } from "../../../Entities/Commons/ModulesEntities";
import { StatusTypeEntities } from "@/Entities/Commons/StatusTypeEntities";
import { EconomicDatesEntities } from "@/Entities/Commons/EconomicDatesEntities";

// Define a type for the slice state
interface CommonsState {
  banks: BanksEntities[];
  documentTypes: DocumentTypeEntities[];
  currencies: CurrencyEntities[];
  paymentMethods: PaymentMethodEntities[];
  transactionTypes: TransactionTypeEntities[];
  profiles: ProfilesEntities[];
  modules: ModulesEntities[];
  phones: string[];
  titleHeader: string;
  showToast: boolean;
  messageToast: {
    title: string;
    description: string;
    colorScheme: string;
    status: "loading" | "success" | "error" | "warning" | "info";
  };
  agreementTypes: AgreementTypesEntities[];
  states: StatesEntities[];
  municipalities: MunicipalitiesEntities[];
  bankingSector: BankingSectorEntities[];
  parishes: ParishesEntities[];
  statusType: StatusTypeEntities[];
  pactClassification: any[];
  observationType: any[];
  economicDates: EconomicDatesEntities[];
  countries: any[];
  loadingCommons: boolean;
}

// Define the initial state using that type
const initialState: CommonsState = {
  banks: [],
  documentTypes: [],
  currencies: [],
  paymentMethods: [],
  transactionTypes: [],
  modules: [],
  profiles: [],
  countries: [],
  titleHeader: "",
  phones: ["0414", "0416", "0412", "0424", "0426", "0212"],
  showToast: false,
  messageToast: {
    title: "",
    description: "",
    colorScheme: "#00568e",
    status: "success"
  },
  agreementTypes: [],
  economicDates: [],
  states: [],
  municipalities: [],
  bankingSector: [],
  parishes: [],
  statusType: [],
  pactClassification: [],
  observationType: [],
  loadingCommons: true
};

export const commonsSlice = createSlice({
  name: "commons",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setBanks: (state, action: PayloadAction<BanksEntities[]>) => {
      state.banks = action.payload;
    },
    setCountries: (state, action: PayloadAction<any[]>) => {
      state.countries = action.payload;
    },
    setDocumentTypes: (
      state,
      action: PayloadAction<DocumentTypeEntities[]>
    ) => {
      state.documentTypes = action.payload;
    },
    setCurrencies: (state, action: PayloadAction<CurrencyEntities[]>) => {
      state.currencies = action.payload;
    },
    setPaymentMethod: (
      state,
      action: PayloadAction<PaymentMethodEntities[]>
    ) => {
      state.paymentMethods = action.payload;
    },
    setTransactionType: (
      state,
      action: PayloadAction<TransactionTypeEntities[]>
    ) => {
      state.transactionTypes = action.payload;
    },
    setProfiles: (state, action: PayloadAction<ProfilesEntities[]>) => {
      state.profiles = action.payload;
    },
    setModules: (state, action: PayloadAction<ModulesEntities[]>) => {
      state.modules = action.payload;
    },
    setTitleHeader: (state, action: PayloadAction<string>) => {
      state.titleHeader = action.payload;
    },
    setToastInfo: (state, action: PayloadAction<any>) => {
      state.showToast = action.payload.showToast;
      state.messageToast = action.payload.messageToast;
    },
    setAgreementType: (
      state,
      action: PayloadAction<AgreementTypesEntities[]>
    ) => {
      state.agreementTypes = action.payload;
    },
    setStates: (state, action: PayloadAction<StatesEntities[]>) => {
      state.states = action.payload;
    },
    setBankingSector: (
      state,
      action: PayloadAction<BankingSectorEntities[]>
    ) => {
      state.bankingSector = action.payload;
    },
    setMunicipalities: (
      state,
      action: PayloadAction<MunicipalitiesEntities[]>
    ) => {
      state.municipalities = action.payload;
    },
    setParishes: (state, action: PayloadAction<ParishesEntities[]>) => {
      state.parishes = action.payload;
    },
    setStatusType: (state, action: PayloadAction<StatusTypeEntities[]>) => {
      state.statusType = action.payload;
    },
    setLoadingCommons: (state, action: PayloadAction<boolean>) => {
      state.loadingCommons = action.payload;
    },
    setPactClassification: (state, action: PayloadAction<any>) => {
      state.pactClassification = action.payload;
    },
    setObservationType: (state, action: PayloadAction<any>) => {
      state.observationType = action.payload;
    },
    setEconomicDates: (state, action: PayloadAction<EconomicDatesEntities[]>) => {
      state.economicDates = action.payload;
    }
  }
});

export const {
  setStatusType,
  setEconomicDates,
  setBanks,
  setDocumentTypes,
  setCurrencies,
  setPaymentMethod,
  setTransactionType,
  setProfiles,
  setTitleHeader,
  setToastInfo,
  setAgreementType,
  setStates,
  setMunicipalities,
  setParishes,
  setPactClassification,
  setLoadingCommons,
  setBankingSector,
  setCountries,
  setObservationType,
  setModules,
} = commonsSlice.actions;
