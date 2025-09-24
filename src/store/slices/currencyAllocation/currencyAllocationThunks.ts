import { createAsyncThunk } from "@reduxjs/toolkit";
import { Api } from "../../../api";
import { setToastInfo } from "../commons/commonsSlice";
import { setComplianceDetailDailyStats, setLoadingModalDetailStats } from "./complianceStats";
import {
  setCurrencyAllocationBanks,
  setLoadingCurrencyAllocationBanks
} from "./currencyAllocationSlice";
import {
  ParamsCurrencyAllocationBanks,
  PropsExcelLayer
} from "./currencyAllocationSlice.interface";
import { setLoadingComplianceDetailByLayerExchangeDesk } from "./layerDetail";

export const getCurrencyAllocationBanks = (
  params: ParamsCurrencyAllocationBanks
) => {
  return async (dispatch: any) => {
    try {
      dispatch(setLoadingCurrencyAllocationBanks(true));
      dispatch(setLoadingComplianceDetailByLayerExchangeDesk(true));

      const response = await Api.get(
        `/dashboard/currency-allocation/banks-by-date-range`,
        { params }
      );

      const data = response.data || [];

      dispatch(setCurrencyAllocationBanks(data));
      dispatch(setLoadingCurrencyAllocationBanks(false));

      return data;
    } catch (error: any) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description: "Ocurrió un error obteniendo las entidades bancarias.",
            status: "error"
          }
        })
      );
      dispatch(setLoadingComplianceDetailByLayerExchangeDesk(false));
      dispatch(setLoadingCurrencyAllocationBanks(false));
      dispatch(setCurrencyAllocationBanks([]));
    }
  };
};


function generateCurrencyExcelFilename(from: string, to: string, type: 'mesa' | 'intervencion') {
  const formatDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-');
    return `${day}${month}${year}`;
  };

  const fromFormatted = formatDate(from);
  const toFormatted = formatDate(to);

  const base = type === 'mesa'
    ? 'Jornada_Ventas_Mesa_De_Cambio_BCV'
    : 'Jornada_Ventas_Intervencion_BCV';

  return `${base}_Del_${fromFormatted}_AL_${toFormatted}_CE_V.1.0`;
}

export const getLayerExcel = (params: PropsExcelLayer) => {
  return async (dispatch: any) => {
    try {
      if (params.setLoadingButton) {
        dispatch(params.setLoadingButton(true));
      }

      const dataReport = await Api.post(
        "/dashboard/currency-allocation/download-excel",
        {
          transactionType: params.transactionType,
          bankingEntities: params.bankingEntities,
          from: params.from,
          to: params.to
        },
        {
          responseType: "arraybuffer",
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      const blob = new Blob([dataReport.data], {
        type: dataReport.headers["content-type"]
      });

      if (dataReport.data) {
        const href = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = href;
        link.download = `${generateCurrencyExcelFilename(params.from, params.to, params.transactionType === 1 ? "mesa" : "intervencion")}.xlsx`;
        link.click();
        URL.revokeObjectURL(href);

        if (params.setLoadingButton) {
          dispatch(params.setLoadingButton(false));
        }
      }
    } catch (error) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description:
              "Ocurrió un error generando el excel. Intente nuevamente.",
            status: "error"
          }
        })
      );
      if (params.setLoadingButton) {
        dispatch(params.setLoadingButton(false));
      }
    }
  };
};

export const getComplianceDetailDailyStats = createAsyncThunk(
  "currencyAllocation/getComplianceDetailDailyStats",
  async (
    params: {
      from: string;
      to: string;
      transactionType: number;
      hasTaxDebt?: boolean;
      hasImports?: boolean;
      isSustitution?: boolean;
      amountGreaterThan1000?: boolean;
      limit: number;
      offset: number;
      taxId?: string;
      clientName?: string;
      personType?: string;
    },
    { dispatch, rejectWithValue }
  ) => {
    try {
      dispatch(setLoadingModalDetailStats(true));

      const formatParams = {
        ...params,
        hasSubstitution: params.isSustitution
      }

      if (typeof formatParams.isSustitution === 'boolean') {
        delete formatParams.isSustitution;
      }

      const response = await Api.post(
        "/dashboard/currency-allocation/compliance-detail",
        formatParams
      );

      dispatch(setComplianceDetailDailyStats(response.data));
      return response.data;
    } catch (error) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description:
              "Ocurrió un error obteniendo el detalle de cumplimiento.",
            status: "error"
          }
        })
      );
      return rejectWithValue(error);
    } finally {
      dispatch(setLoadingModalDetailStats(false));
    }
  }
);
