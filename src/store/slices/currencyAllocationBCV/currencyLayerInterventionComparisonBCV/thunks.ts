import { Api } from '@/api';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { setToastInfo } from '../../commons/commonsSlice';
import {
  BankLayerInterventionComparisonBCVFilterType,
  CurrencyLayerInterventionComparisonBCVTableFilterType,
} from './interface';
import { BankingEntitiesCurrencyAllocationBCV, initialBCVBankingEntities } from '../interface';
import { sortDateRanges } from '../helpers';

export const getCurrencyLayerInterventionComparisonBCV = createAsyncThunk<
  any,
  BankLayerInterventionComparisonBCVFilterType
>(
  'currencyLayerInterventionBCV/getCurrencyLayerInterventionComparisonBCV',
  async (params, { dispatch, rejectWithValue }) => {
    try {
      // Ajusta la URL según tu endpoint real
      const response = await Api.post(
        '/dashboard/currency-allocation/bcv/layers-summary-by-date-ranges',
        {
          personType: params.personType,
          dateRanges: sortDateRanges(params.monthRanges),
          bankingEntities: params.bankingEntities,
          transactionType: Number(params.transactionType)
        },
      );

        const data = response.data ?? initialBCVBankingEntities;
      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: 'Error',
            description: 'Ocurrió un error obteniendo los datos.',
            status: 'error',
          },
        }),
      );
      return rejectWithValue(error);
    }
  },
);



export const getBankingEntitiesComparisonBCV = createAsyncThunk<
  BankingEntitiesCurrencyAllocationBCV[],
  BankLayerInterventionComparisonBCVFilterType
>(
  "currencyLayerInterventionBCV/getBankingEntitiesComparisonBCV",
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


export const getCurrencyLayerInterventionComparisonBCVTable = createAsyncThunk<
  any,
  CurrencyLayerInterventionComparisonBCVTableFilterType
>(
  'currencyLayerInterventionBCV/getCurrencyLayerInterventionComparisonBCVTable',
  async (params, { dispatch, rejectWithValue }) => {
    try {
      // Ajusta la URL según tu endpoint real
      const response = await Api.post(
        '/dashboard/currency-allocation/bcv/layers-summary-by-date-ranges',
        {
          ...params,
          dateRanges: sortDateRanges(params.dateRanges ?? []),
          transactionType: Number(params.transactionType)
        },
      );

        const data = response.data ?? initialBCVBankingEntities;
      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: 'Error',
            description: 'Ocurrió un error obteniendo los datos.',
            status: 'error',
          },
        }),
      );
      return rejectWithValue(error);
    }
  },
);
