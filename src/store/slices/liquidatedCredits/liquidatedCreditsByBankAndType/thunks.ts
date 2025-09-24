import { Api } from "@/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToastInfo } from "../../commons/commonsSlice";
import { LiquidatedCreditsByBankAndTypeFilterType } from "./interface";

export const getLiquidatedCreditsByBankAndType = createAsyncThunk<
  any,
  LiquidatedCreditsByBankAndTypeFilterType
>(
  "liquidatedCredits/getLiquidatedCreditsByBankAndType",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const filteredParams = {
        ...params,
        currencyId: 928
      }
      const response = await Api.get(
        `/dashboard/transaction-volume-transaction-type-bank`,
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
            description: "Ocurrió un error obteniendo el volumen de créditos liquidados por banco y tipo.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
); 