import { Api } from "@/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToastInfo } from "../../commons/commonsSlice";
import { LiquidatedCreditsByDestinationFilterType } from "./interface";

export const getLiquidatedCreditsByDestination = createAsyncThunk<
  any,
  LiquidatedCreditsByDestinationFilterType
>(
  "liquidatedCredits/getLiquidatedCreditsByDestination",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const filteredParams = Object.fromEntries(
        Object.entries(params).filter(([key]) => key !== 'currencyId')
      );
      
      const response = await Api.get(
        `/dashboard/transaction-volume-currency`,
        { params: filteredParams }
      );
      const data = response.data ?? [];

      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo el volumen de créditos liquidados por destino.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
); 