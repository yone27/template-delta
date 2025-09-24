import { createAsyncThunk } from "@reduxjs/toolkit";
import { liquidatedCreditsNaturalClientsFilterType, liquidatedCreditsNaturalClientsResponseType } from "./interface";
import { Api } from "@/api";
import { setToastInfo } from "../../commons/commonsSlice";
import { initialLiquidatedCreditsNaturalClients } from "./interface";

export const getLiquidatedCreditsNaturalClients = createAsyncThunk<
  liquidatedCreditsNaturalClientsResponseType,
  liquidatedCreditsNaturalClientsFilterType
>(
  "liquidatedCredits/getLiquidatedCreditsNaturalClients",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await Api.get("/dashboard/transaction-volume-person", { params: params });
      const data = response.data ?? initialLiquidatedCreditsNaturalClients;
      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo el resumen de créditos liquidados por clientes naturales.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
);
