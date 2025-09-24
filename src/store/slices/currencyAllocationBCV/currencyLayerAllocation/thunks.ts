import { Api } from '@/api';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { setToastInfo } from '../../commons/commonsSlice';
import { initialCurrencyLayerAllocationBCV } from './initialState';
import { CurrencyLayerAllocationBCVFilterType, CurrencyLayerAllocationBCVTableType } from './interface';
import { sortDateRanges } from '../helpers';

export const getCurrencyLayerAllocation = createAsyncThunk<
  any,
  CurrencyLayerAllocationBCVFilterType
>(
  'currencyAllocationBCV/getCurrencyLayerAllocation',
  async (params, { dispatch, rejectWithValue }) => {
    try {
      // Ajusta la URL según tu endpoint real
      const response = await Api.post(
        '/dashboard/currency-allocation/bcv/layers-analysis-by-date-ranges',
        {
          personType: params.personType,
          dateRanges: sortDateRanges(params.monthRanges),
          transactionType: Number(params.transactionType)
        },
      );

        const data = response.data ?? initialCurrencyLayerAllocationBCV;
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

export const getCurrencyLayerAllocationTable = createAsyncThunk<
  any,
  CurrencyLayerAllocationBCVTableType
>(
  'currencyAllocationBCV/getCurrencyLayerAllocationTable',
  async (params, { dispatch, rejectWithValue }) => {
    try {
      // Crear una copia de los parámetros y eliminar bankingEntities si existe
      const formatParams : any = { ...params };
      if (formatParams.bankingEntities) {
        delete formatParams.bankingEntities;
      }
      
      // Ajusta la URL según tu endpoint real
      const response = await Api.post(
        '/dashboard/currency-allocation/bcv/layers-analysis-by-date-ranges',
        {
          ...formatParams,
          dateRanges: sortDateRanges(params.dateRanges),
          transactionType: Number(params.transactionType)
        },
      );

        const data = response.data ?? initialCurrencyLayerAllocationBCV;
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
