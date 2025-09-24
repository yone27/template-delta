import { Api } from "@/api";
import { setToastInfo } from "@/store";
import { createAsyncThunk } from "@reduxjs/toolkit";
import moment from "moment";

export const getMarketRulesStats = createAsyncThunk(
    "currencyAllocation/getMarketRulesStats",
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
                "/dashboard/currency-allocation/market-rules-stats",
                params
            );

            // Ordenar los dailyStats por fecha descendente (más reciente primero)
            const orderedStats = response.data.dailyStats.sort((a: { date: string }, b: { date: string }) =>
                moment(a.date).valueOf() - moment(b.date).valueOf()
            );

            return {
                dailyStats: orderedStats,
                summary: response.data.summary
            };
        } catch (error) {
            dispatch(
                setToastInfo({
                    showToast: true,
                    messageToast: {
                        title: "Error",
                        description:
                            "Ocurrió un error obteniendo las estadísticas de reglas de mercado.",
                        status: "error"
                    }
                })
            );
            return rejectWithValue(error);
        }
    }
);