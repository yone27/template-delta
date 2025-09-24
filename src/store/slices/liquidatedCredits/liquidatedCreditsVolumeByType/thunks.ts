import { Api } from "@/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToastInfo } from "../../commons/commonsSlice";
import { initialLiquidatedCreditsVolumeByType, liquidatedCreditsVolumeByTypeFilterType } from "./interface";

export const getLiquidatedCreditsVolumeByType = createAsyncThunk<
  any,
  liquidatedCreditsVolumeByTypeFilterType
>(
  "liquidatedCredits/getLiquidatedCreditsVolumeByType",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await Api.get(
        `/dashboard/transaction-volume-transaction-type`,
        { params: params }
      );
      const data = response.data ?? initialLiquidatedCreditsVolumeByType;

      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo el volumen de créditos liquidados por tipo.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
); 