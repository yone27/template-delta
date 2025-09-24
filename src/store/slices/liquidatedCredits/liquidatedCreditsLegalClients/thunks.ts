import { createAsyncThunk } from "@reduxjs/toolkit";
import { liquidatedCreditsLegalClientsFilterType, liquidatedCreditsLegalClientsResponseType } from "./interface";
import { Api } from "@/api";
import { setToastInfo } from "../../commons/commonsSlice";
import { initialLiquidatedCreditsLegalClients } from "./interface";

export const getLiquidatedCreditsLegalClients = createAsyncThunk<
  liquidatedCreditsLegalClientsResponseType,
  liquidatedCreditsLegalClientsFilterType
>(
  "liquidatedCredits/getLiquidatedCreditsLegalClients",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await Api.get("/dashboard/transaction-volume-person", { params: params });
      const data = response.data ?? initialLiquidatedCreditsLegalClients;
      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo el resumen de créditos liquidados por clientes jurídicos.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
); 