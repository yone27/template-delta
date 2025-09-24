import { MULTI_MONTH_RANGES_INITIAL, PERSON_TYPE_INITIAL, SELECTED_CURRENCY_ALLOCATION_BCV_INITIAL, TRANSACTION_TYPE_INITIAL } from "../helpers";
import { currencyAllocationBCVFilterType, selectedCurrencyAllocationBCVType } from "./interface";

export interface CurrencyAllocationBCVGlobalState {
  loadingCurrencyAllocationBCV: boolean;
  currencyAllocationBCVFilterGlobal: currencyAllocationBCVFilterType;
  selectedCurrencyAllocationBCV: selectedCurrencyAllocationBCVType;
  currencyAllocationBCVSustitution: boolean;
}

export const initialCurrencyAllocationBCVFilterGlobal: currencyAllocationBCVFilterType = {
  transactionType: TRANSACTION_TYPE_INITIAL,
  monthRanges: MULTI_MONTH_RANGES_INITIAL,
  personType: PERSON_TYPE_INITIAL,
}

export const initialCurrencyAllocationBCVGlobalState: CurrencyAllocationBCVGlobalState = {
  loadingCurrencyAllocationBCV: false,
  currencyAllocationBCVFilterGlobal: initialCurrencyAllocationBCVFilterGlobal,
  selectedCurrencyAllocationBCV: SELECTED_CURRENCY_ALLOCATION_BCV_INITIAL,
  currencyAllocationBCVSustitution: false
}; 