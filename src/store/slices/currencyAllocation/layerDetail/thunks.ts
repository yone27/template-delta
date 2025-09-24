import { createAsyncThunk } from "@reduxjs/toolkit";
import { Api } from "../../../../api";
import { setToastInfo } from "../../commons/commonsSlice";

export const getModalDetailLayer = createAsyncThunk(
  "layerDetail/getModalDetailLayer",
  async (
    params: {
      from: string;
      to: string;
      transactionType: number;
      bankingEntities: number[];
      layer: string;
      limit: number;
      offset: number;
      taxId?: string;
      clientName?: string;
      personType?: string;
    },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const response = await Api.post(
        `/dashboard/currency-allocation/detail-by-layers`,
        params
      );
      return response.data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo el detalle de capas.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
);

export const getComplianceDetailByLayerExchangeDesk = createAsyncThunk(
  "layerDetail/getComplianceDetailByLayerExchangeDesk",
  async (
    params: {
      from: string;
      to: string;
      transactionType: number;
      bankingEntities: number[];
      personType?: string;
    },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const response = await Api.post(
        `/dashboard/currency-allocation/summary-by-layers`,
        params
      );
      return response.data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo el resumen de capas.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
);

export const getModalTotalsLayer = createAsyncThunk(
  "layerDetail/getModalTotalsLayer",
  async (
    params: {
      compliance: boolean;
      from: string;
      to: string;
      transactionType: number;
      bankingEntityIds: number[];
      limit: number;
      offset: number;
      taxId?: string;
      clientName?: string;
      personType?: string;
    },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const response = await Api.post(
        `/dashboard/currency-allocation/compliance-detail`,
        {
          ...params
        }
      );
      return response.data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo el detalle de capas.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
); 