import { Api } from "@/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToastInfo } from "../../commons/commonsSlice";
import { initialLiquidatedCreditsVolumeByCards, liquidatedCreditsVolumeByCardsFilterType } from "./interface";

export const getLiquidatedCreditsVolumeByCards = createAsyncThunk<
  any,
  liquidatedCreditsVolumeByCardsFilterType
>(
  "liquidatedCredits/getLiquidatedCreditsVolumeByCards",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await Api.get(
        `/dashboard/top-summary-by-transaction`,
        { params: params }
      );
      const data = response.data ?? initialLiquidatedCreditsVolumeByCards;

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