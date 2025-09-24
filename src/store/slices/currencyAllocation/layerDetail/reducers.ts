import { PayloadAction } from "@reduxjs/toolkit";
import { LayerDetailState } from "./initialState";
import { complianceDetailByLayerExchangeDeskInitial, LayerDetailEntities } from "./interface";
import { getModalDetailLayer, getComplianceDetailByLayerExchangeDesk, getModalTotalsLayer } from "./thunks";
import { complianceDetailByLayerExchangeDeskType } from "../currencyAllocationSlice.interface";

export const layerDetailReducers = {
    setLoadingModalDetailLayer: (state: LayerDetailState, action: PayloadAction<boolean>) => {
        state.loadingModalDetailLayer = action.payload;
    },
    setLoadingComplianceDetailByLayerExchangeDeskExcel: (state: LayerDetailState, action: PayloadAction<boolean>) => {
        state.loadingComplianceDetailByLayerExchangeDeskExcel = action.payload;
    },
    setLoadingComplianceDetailByLayerExchangeDesk: (state: LayerDetailState, action: PayloadAction<boolean>) => {
        state.loadingComplianceDetailByLayerExchangeDesk = action.payload;
    },
    setComplianceDetailByLayerExchangeDesk: (
        state: LayerDetailState,
        action: PayloadAction<complianceDetailByLayerExchangeDeskType>
    ) => {
        state.complianceDetailByLayerExchangeDesk = action.payload;
    },
    setParamsModalDetailLayer: (state: LayerDetailState, action: PayloadAction<any>) => {
        state.paramsModalDetailLayer = {
            ...state.paramsModalDetailLayer,
            ...action.payload
        };
    },
    setParamsModalTotalsLayer: (state: LayerDetailState, action: PayloadAction<any>) => {
        console.log("se ejecuta?")
        state.paramsModalTotalsLayer = {
            ...state.paramsModalTotalsLayer,
            ...action.payload
        };
    },
    setComplianceByLayerFxDeskFilter: (state: LayerDetailState, action: PayloadAction<any>) => {
        state.complianceByLayerFxDeskFilter = {
            ...state.complianceByLayerFxDeskFilter,
            ...action.payload
        };
    },
    setTableCurrencyAllocationModal: (state: LayerDetailState, action: PayloadAction<LayerDetailEntities>) => {
        state.tableCurrencyAllocationModal = action.payload;
    }
};


export const layerDetailExtraReducers = (builder: any) => {
    // get compliance detail by layer exchange desk
    builder.addCase(getComplianceDetailByLayerExchangeDesk.pending, (state: LayerDetailState, action: any) => {
        state.complianceByLayerFxDeskFilter = action.meta.arg;
        state.loadingComplianceDetailByLayerExchangeDesk = true;
    });
    builder.addCase(getComplianceDetailByLayerExchangeDesk.fulfilled, (state: LayerDetailState, action: any) => {
        state.complianceDetailByLayerExchangeDesk = action.payload;
        state.loadingComplianceDetailByLayerExchangeDesk = false;
    });
    builder.addCase(getComplianceDetailByLayerExchangeDesk.rejected, (state: LayerDetailState) => {
        state.loadingComplianceDetailByLayerExchangeDesk = false;
        state.complianceDetailByLayerExchangeDesk = complianceDetailByLayerExchangeDeskInitial;
    });

    // get modal detail layer
    builder.addCase(getModalDetailLayer.pending, (state: LayerDetailState, action: any) => {
        state.loadingModalDetailLayer = true;
        state.paramsModalDetailLayer = {
            ...state.paramsModalDetailLayer,
            ...action.meta.arg
        };
    });
    builder.addCase(getModalDetailLayer.fulfilled, (state: LayerDetailState, action: any) => {
        state.loadingModalDetailLayer = false;
        state.tableCurrencyAllocationModal = action.payload;
    });
    builder.addCase(getModalDetailLayer.rejected, (state: LayerDetailState) => {
        state.loadingModalDetailLayer = false;
        state.tableCurrencyAllocationModal = { data: [], count: 0 };
    });

    // get modal totals layer
    builder.addCase(getModalTotalsLayer.pending, (state: LayerDetailState, action: any) => {
        state.loadingModalDetailLayer = true;
        state.paramsModalTotalsLayer = {
            ...state.paramsModalTotalsLayer,
            ...action.meta.arg
        };
    });
    builder.addCase(getModalTotalsLayer.fulfilled, (state: LayerDetailState, action: any) => {
        state.loadingModalDetailLayer = false;
        state.tableCurrencyAllocationModal = action.payload;
    });
    builder.addCase(getModalTotalsLayer.rejected, (state: LayerDetailState) => {
        state.loadingModalDetailLayer = false;
        state.tableCurrencyAllocationModal = { data: [], count: 0 };
    });
}; 