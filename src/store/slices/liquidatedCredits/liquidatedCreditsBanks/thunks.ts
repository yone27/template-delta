import { Api } from "@/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToastInfo } from "../../commons/commonsSlice";
import { initialLiquidatedCreditsBanks, liquidatedCreditsBanksFilterType } from "./interface";

export const getLiquidatedCreditsBanks = createAsyncThunk<
  any,
  liquidatedCreditsBanksFilterType
>(
  "liquidatedCredits/getLiquidatedCreditsBanks",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await Api.get(
        `/dashboard/transaction-volume-bank`,
        { params: params }
      );
      const data = response.data ?? initialLiquidatedCreditsBanks;

      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo el resumen de créditos liquidados.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
);
