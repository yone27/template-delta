import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToastInfo } from "@/store";
import Api from "@/api/api";

export const getComplianceStats = createAsyncThunk(
  "currencyAllocation/getComplianceStats",
  async (
    params: {
      from: string;
      to: string;
      transactionType: number;
      hasTaxDebt?: boolean;
      hasImports?: boolean;
      amountGreaterThan1000?: boolean;
      personType?: string;
    },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const response = await Api.post(
        "/dashboard/currency-allocation/compliance-stats",
        params
      );
      return response.data;
    } catch (error) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description:
              "Ocurrió un error obteniendo las estadísticas de cumplimiento.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    }
  }
);
