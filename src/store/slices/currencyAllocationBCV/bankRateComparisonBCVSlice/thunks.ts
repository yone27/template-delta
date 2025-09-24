import { Api } from "@/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToastInfo } from "../../commons/commonsSlice";
import { BankRateComparisonBCVFilterType, BankRateComparisonBCVFilterTypeBankingEntities, BankRateComparisonBCVTableFilterType, BankRateComparisonBCVType, initialBankRateComparisonBCV } from "./interface";
import { BankingEntitiesCurrencyAllocationBCV, initialBCVBankingEntities } from "../interface";
import { sortDateRanges } from "../helpers";

export const getBankRateComparisonBCV = createAsyncThunk<
  BankRateComparisonBCVType,
  BankRateComparisonBCVFilterType
>(
  "bankRateComparisonBCV/getBankRateComparisonBCV",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      // Crear objeto de parámetros dinámicamente
      const requestBody: any = {
        dateRanges: sortDateRanges(params.monthRanges),
        bankingEntities: params.bankingEntities,
        transactionType: Number(params.transactionType)
      };

      // Solo agregar personType si existe
      if (params.personType) {
        requestBody.personType = params.personType;
      }

      const response = await Api.post(
        `/dashboard/currency-allocation/bcv/banking-entities-by-date-ranges`,
        requestBody
      );
      const data = response.data ?? initialBankRateComparisonBCV;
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
      return rejectWithValue(error);
    }
  }
);

export const getBankingEntitiesComparisonBCV = createAsyncThunk<
  BankingEntitiesCurrencyAllocationBCV[],
  BankRateComparisonBCVFilterTypeBankingEntities
>(
  "bankRateComparisonBCV/getBankingEntitiesComparisonBCV",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await Api.post(
        `/dashboard/currency-allocation/bcv/banks-by-date-ranges`,
        {
          personType: params.personType,
          dateRanges: sortDateRanges(params.monthRanges),
          transactionType: Number(params.transactionType)
        }
      );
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
      return rejectWithValue(error);
    }
  }
);



export const getBankRateComparisonBCVTable = createAsyncThunk<
  BankRateComparisonBCVType,
  BankRateComparisonBCVTableFilterType
>(
  "bankRateComparisonBCV/getBankRateComparisonBCVTable",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      // Crear objeto de parámetros dinámicamente
      const requestBody: any = {
        ...params,
        dateRanges: sortDateRanges(params.dateRanges ?? []),
      };

      const response = await Api.post(
        `/dashboard/currency-allocation/bcv/banking-entities-by-date-ranges`,
        requestBody
      );
      const data = response.data ?? initialBankRateComparisonBCV;
      return data;
    } catch (error: any) {
      console.log(error);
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
      return rejectWithValue(error);
    }
  }
);