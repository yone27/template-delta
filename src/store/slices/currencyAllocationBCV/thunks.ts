import { setToastInfo } from "@/store/slices/commons/commonsSlice";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { Api } from "@/api";
import { BankingEntitiesCurrencyAllocationBCV, initialBCVBankingEntities } from "./interface";
import { BankRateComparisonBCVFilterTypeBankingEntities } from "./bankRateComparisonBCVSlice/interface";
import { setBankRateComparisonBCVBankingEntities, setLoadingBankRateComparisonBCV } from "./bankRateComparisonBCVSlice/actions";
import { setCurrencyLayerInterventionComparisonBCVBankingEntities, setLoadingButtonCurrencyLayerInterventionComparisonBCV } from "./currencyLayerInterventionComparisonBCV/actions";
import { sortDateRanges } from "./helpers";


export const getBankingEntitiesComparisonBCV = createAsyncThunk<
  BankingEntitiesCurrencyAllocationBCV[],
  BankRateComparisonBCVFilterTypeBankingEntities
>(
  "bankRateComparisonBCV/getBankingEntitiesComparisonBCV",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoadingBankRateComparisonBCV(true));
      dispatch(setLoadingButtonCurrencyLayerInterventionComparisonBCV(true));

      const response = await Api.post(
        `/dashboard/currency-allocation/bcv/banks-by-date-ranges`,
        {
          personType: params.personType,
          dateRanges: sortDateRanges(params.monthRanges),
          transactionType: Number(params.transactionType)
        }
      );
      dispatch(setBankRateComparisonBCVBankingEntities(response.data));
      dispatch(setCurrencyLayerInterventionComparisonBCVBankingEntities(response.data));
      
      const data = response.data ?? initialBCVBankingEntities;
      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo los datos de comparación de tasas por banco.",
            status: "error"
          }
        })
      );
      dispatch(setLoadingBankRateComparisonBCV(false));
      dispatch(setLoadingButtonCurrencyLayerInterventionComparisonBCV(false));
      return rejectWithValue(error);
    }
  }
);