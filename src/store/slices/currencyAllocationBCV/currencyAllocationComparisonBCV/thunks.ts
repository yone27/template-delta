import { Api } from "@/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToastInfo } from "../../commons/commonsSlice";
import { initialCurrencyAllocationComparisonBCV, currencyAllocationComparisonBCVFilterType, currencyAllocationComparisonBCVTableFilterType } from "./interface";
import { sortDateRanges } from "../helpers";

export const getCurrencyAllocationComparisonBCV = createAsyncThunk<
  any,
  currencyAllocationComparisonBCVFilterType
>(
  "currencyAllocationBCV/getCurrencyAllocationComparisonBCV",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await Api.post(
        `/dashboard/currency-allocation/bcv/compliance-summary-by-date-ranges`,
        {
          personType: params.personType,
          dateRanges: sortDateRanges(params.monthRanges),
        }
      );
      const data = response.data ?? initialCurrencyAllocationComparisonBCV;

      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo los datos.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
);


export const getCurrencyAllocationComparisonBCVTable = createAsyncThunk<
  any,
  currencyAllocationComparisonBCVTableFilterType
>(
  "currencyAllocationBCV/getCurrencyAllocationComparisonBCVTable",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await Api.post(
        `/dashboard/currency-allocation/bcv/compliance-summary-by-date-ranges`,
        {
          ...params,
          personType: params.personType,
          dateRanges: sortDateRanges(params.dateRanges),
        }
      );
      const data = response.data ?? initialCurrencyAllocationComparisonBCV;

      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo los datos.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
);