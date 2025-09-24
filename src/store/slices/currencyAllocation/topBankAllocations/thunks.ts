import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToastInfo } from "../../commons/commonsSlice";
import { Api } from "@/api";


export const getTopBankAllocation = createAsyncThunk(
    "currencyAllocation/getTopBankAllocation",
    async (
        params: {
            from: string;
            to: string;
            transactionType: number;
            personType?: string;
        },
        { dispatch, rejectWithValue }
    ) => {
        try {

            const response = await Api.post(
                "/dashboard/currency-allocation/top-banking-entities",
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