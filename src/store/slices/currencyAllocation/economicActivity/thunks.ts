import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToastInfo } from "../../commons/commonsSlice";
import { Api } from "@/api";

const Layer = Object.freeze({
    Layer1: '1',
    Layer2: '2',
    Layer3: '3',
});

const layerToNumber: any = Object.freeze({
    [Layer.Layer1]: 'Capa1',
    [Layer.Layer2]: 'Capa2',
    [Layer.Layer3]: 'Capa3',
});

export const getEconomicActivity = createAsyncThunk(
    "currencyAllocation/getEconomicActivity",
    async (
        params: {
            from: string;
            to: string;
            transactionType: number;
            personType?: string;
            economicActivityList?: string[];
            layerFilter?: string;
        },
        { dispatch, rejectWithValue }
    ) => {
        try {
            const layer = layerToNumber[params.layerFilter || ''];
            delete params.layerFilter;

            const response = await Api.post(
                "/dashboard/currency-allocation/top-economic-activities",
                {
                    ...params,
                    economicActivityList: params.economicActivityList?.join('|'),
                    layer: layer
                }
            );

            return response.data;
        } catch (error) {
            dispatch(
                setToastInfo({
                    showToast: true,
                    messageToast: {
                        title: "Error",
                        description:
                            "Ocurrió un error obteniendo las actividades económicas.",
                        status: "error"
                    }
                })
            );
            return rejectWithValue(error);
        }
    }
);

export const getEconomicActivityList = createAsyncThunk(
    "currencyAllocation/getEconomicActivityList",
    async (
        params: {
            from: string;
            to: string;
            transactionType: number;
            personType?: string;
            economicActivity?: string;
        },
        { dispatch, rejectWithValue }
    ) => {
        try {
            const response = await Api.post(
                "/dashboard/currency-allocation/economic-activities-list",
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
                            "Ocurrió un error obteniendo la lista de actividades económicas.",
                        status: "error"
                    }
                })
            );
            return rejectWithValue(error);
        }
    }
); 