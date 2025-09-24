import { convertirFecha } from "@/pages/intelligence/components/Commons/helpers";
import { setParamsModalTopBankAllocation } from "@/store/slices/currencyAllocation/topBankAllocations/actions";
import { createColumnHelper } from "@tanstack/react-table";

interface TopBankAllocationsModalColumn {
  operationDate: string;
  taxId: string;
  clientName: string;
  bankingEntity: string;
  amount: number;
  bcvRate: number;
  counterValueVes: number;
  hasTaxDebt: string;
  hasImports: string;
  compliance: string;
  economicActivity: string;
}

const columnHelper =
  createColumnHelper<TopBankAllocationsModalColumn>();

export const getTopBankAllocationsModalColumn = (
  transferType: number = 1
) => [
    columnHelper.accessor("operationDate", {
      cell: (info) => info.getValue(),
      header: "Fecha de Operación",
      id: "operationDate",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "dateGeneral",
        visibility: false,
        sort: true,
        type: "back",
        loading: "loadingModalDetailStats",
        isReset: "paramsModalTopBankAllocation",
        funcRedux: setParamsModalTopBankAllocation,
        mainState: "currencyAllocation",
        minMax: "topBankAllocationsFilter"
      },
      sortingFn: (rowA, rowB, columnId) => {
        const fechaA = convertirFecha(rowA.getValue(columnId));
        const fechaB = convertirFecha(rowB.getValue(columnId));
        return fechaA.getTime() - fechaB.getTime();
      }
    }),
    columnHelper.accessor("taxId", {
      cell: (info) => info.getValue(),
      header: "Rif/CI Cliente de Demanda",
      id: "taxId",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "documentGeneral",
        visibility: false,
        sort: true,
        type: "back",
        loading: "loadingModalDetailStats",
        isReset: "paramsModalTopBankAllocation",
        funcRedux: setParamsModalTopBankAllocation,
        mainState: "currencyAllocation",
        autoSearch: true
      }
    }),
    columnHelper.accessor("clientName", {
      cell: (info) => info.getValue(),
      header: "Cliente de Demanda",
      id: "clientName",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "textGeneral",
        visibility: false,
        sort: true,
        type: "back",
        loading: "loadingModalDetailStats",
        isReset: "paramsModalTopBankAllocation",
        funcRedux: setParamsModalTopBankAllocation,
        mainState: "currencyAllocation",
        keys: ["clientName"],
        placeholder: "Buscar cliente",
        maxLength: 100
      }
    }),
    columnHelper.accessor("bankingEntity", {
      cell: (info) => info.getValue(),
      header: "Entidad Bancaria",
      id: "bankingEntity",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "text",
        visibility: false,
        sort: true
      }
    }),
    columnHelper.accessor("amount", {
      cell: (info) => info.getValue(),
      header: `Monto ${transferType === 1 || transferType === 2 ? "(USD)" : "(VES)"
        }`,
      id: "amount",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "range",
        visibility: false,
        sort: true
      }
    }),
    columnHelper.accessor("counterValueVes", {
      cell: (info) => info.getValue(),
      header: `Contravalor ${transferType === 1 || transferType === 2 ? "(VES)" : "(USD)"
        }`,
      id: "counterValueVes",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "range",
        visibility: false,
        sort: true
      }
    }),
    columnHelper.accessor("bcvRate", {
      cell: (info) => info.getValue(),
      header: "Tasa BCV",
      id: "bcvRate",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "range",
        visibility: false,
        sort: true
      }
    }),
    columnHelper.accessor("hasTaxDebt", {
      cell: (info) => info.getValue(),
      header: "Deuda SENIAT",
      id: "hasTaxDebt",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "text",
        visibility: false,
        sort: true
      }
    }),
    columnHelper.accessor("hasImports", {
      cell: (info) => info.getValue(),
      header: `Importa`,
      id: "hasImports",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "text",
        visibility: false,
        sort: true
      }
    }),
    columnHelper.accessor("compliance", {
      cell: (info) => info.getValue(),
      header: "Cumplimiento",
      id: "compliance",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "text",
        visibility: false,
        sort: true
      }
    }),
    columnHelper.accessor("economicActivity", {
      cell: (info) => info.getValue(),
      header: "Actividad Económica SENIAT",
      id: "economicActivity",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "text",
        visibility: false,
        sort: true
      }
    })
  ];
