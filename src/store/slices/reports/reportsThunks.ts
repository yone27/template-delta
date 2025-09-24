import { ParamsModuleReportProps, setFileReportName, setLoadingReport, setReportParams, setToastInfo } from "..";
import { Api } from "../../../api";
import { getCompleteStringDate } from "../../../pages/intelligence/pages/Home/helpers";

export const getReportFile = (paramsReport: ParamsModuleReportProps) => {
  return async (dispatch: any) => {
    try {
      const name =
        paramsReport.transactionType === 1
          ? "reporte_mesas_cambio"
          : paramsReport.transactionType === 2
          ? "reporte_intervencion_cambiaria"
          : "reporte_transferencias_electronicas";
      dispatch(setLoadingReport(true));
      dispatch(
        setFileReportName(
          `${name}_${getCompleteStringDate()}.xlsx`
        )
      );

      // solo pasamos el id del banco. ['1', '5', '2',  '4']
      const formattedBankingEntityId = paramsReport.bankingEntityId.map(
        (item: any) => item.value
      );
      paramsReport = {
        ...paramsReport,
        typeReport: paramsReport.transactionType === 1 ? 'downloadPDFMC' : 'downloadPDFIC',
        bankingEntityId: formattedBankingEntityId,
        top: paramsReport.top ? parseInt(paramsReport.top, 10) : undefined,
      }
      let post = {};
      if (paramsReport.transactionType === 1) {
        post = paramsReport;
      } else if (paramsReport.transactionType === 2) {
        post = {
          ...paramsReport,
          interventionCode:
            paramsReport.interventionCode?.toString() || undefined
        };
      }

      const dataReport = await Api.post(
        `/reports`,
        { data: post },
        {
          responseType: "arraybuffer",
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      if (dataReport.data) {
        dispatch(
          setReportParams(
            paramsReport
          )
        )
        const blob = new Blob([dataReport.data], {
          type: dataReport.headers["content-type"]
        });

        return blob;
      }
    } catch (error) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description:
              "Ocurrió un error en el reporte. Cambie los parámetros de búsqueda.",
            status: "error"
          }
        })
      );
      dispatch(setLoadingReport(false));
    }
  };
};

export const getReportDetailFile = (paramsReport: ParamsModuleReportProps) => {
  return async (dispatch: any) => {
    try {
      const name =
        paramsReport.transactionType === 1
          ? "reporte_detallado_mesas_cambio"
          : paramsReport.transactionType === 2
          ? "reporte_detallado_intervencion_cambiaria"
          : "reporte_detallado_transferencias_electronicas";
      dispatch(setLoadingReport(true));
      dispatch(
        setFileReportName(
          `${name}_${getCompleteStringDate()}.xlsx`
        )
      );

      let post = {};

      // solo pasamos el id del banco. ['1', '5', '2',  '4']
      const formattedBankingEntityId = paramsReport.bankingEntityId.map(
        (item: any) => item.value
      );
      paramsReport = {
        ...paramsReport,
        typeReport: paramsReport.transactionType === 1 ? 'downloadPDFDetailMC' : 'downloadPDFDetailIC',
        bankingEntityId: formattedBankingEntityId,
      }
      if (paramsReport.transactionType === 1) {
        post = paramsReport;
      } else if (paramsReport.transactionType === 2) {
        post = {
          ...paramsReport,
          interventionCode: paramsReport.interventionCode?.toString() || undefined
        };
      }

      const dataReport = await Api.post(
        `/reports/detail`,
        {
          data: post
        },
        {
          responseType: "arraybuffer",
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      if (dataReport.data) {
        const blob = new Blob([dataReport.data], {
          type: dataReport.headers["content-type"]
        });
        dispatch(
          setReportParams(
            paramsReport
          )
        )
        return blob;
      }
    } catch (error) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description:
              "Ocurrió un error en el reporte. Cambie los parámetros de búsqueda.",
            status: "error"
          }
        })
      );
      dispatch(setLoadingReport(false));
    }
  };
};

export const getReportDownloadFile = (paramsReport: ParamsModuleReportProps) => {
  return async (dispatch: any) => {
    try {
      if(paramsReport.setLoadingButton)
        paramsReport.setLoadingButton(true);
      const name = paramsReport.typeReport === 'downloadPDFDetailMC' || paramsReport.typeReport === 'downloadPDFDetailIC'
      ? 
      paramsReport.transactionType === 1
        ? "reporte_detallado_mesas_cambio"
        : paramsReport.transactionType === 2
        ? "reporte_detallado_intervencion_cambiaria"
        : "reporte_detallado_transferencias_electronicas"
        :
        paramsReport.transactionType === 1
        ? "reporte_mesas_cambio"
        : paramsReport.transactionType === 2
        ? "reporte_intervencion_cambiaria"
        : "reporte_transferencias_electronicas";

      const uriTypeReport = [
        {
          type: 'downloadPDFDetailMC',
          uri: '/reports/detail/pdf',
        },
        {
          type: 'downloadPDFDetailIC',
          uri: '/reports/detail/pdf',
        },
        {
          type: 'downloadPDFMC',
          uri: '/reports/pdf',
        },
        {
          type: 'downloadPDFIC',
          uri: '/reports/pdf',
        }
      ];
      const uri = uriTypeReport.find( x => x.type === paramsReport.typeReport )?.uri;
      const dataReport = await Api.post( uri ? uri : '',         {
        data: paramsReport
      },
      {
        responseType: "arraybuffer",
        headers: {
          "Content-Type": "application/json"
        }
      });
      const blob = new Blob([
        new Uint8Array([0xEF, 0xBB, 0xBF]), // UTF-8 BOM
        dataReport.data
      ],
      { type: "text/plain;charset=utf-8" });
      const href = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = href;
      link.setAttribute(
          'download', 
          `${name}_${getCompleteStringDate()}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(href);
      if(paramsReport.setLoadingButton)
        paramsReport.setLoadingButton(false);
    } catch (error) {
      if(paramsReport.setLoadingButton)
        paramsReport.setLoadingButton(false);
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Error",
            description:
              "Ocurrió un error generando en el reporte. Intente nuevamente.",
            status: "error"
          }
        })
      );
    }
  }
};

