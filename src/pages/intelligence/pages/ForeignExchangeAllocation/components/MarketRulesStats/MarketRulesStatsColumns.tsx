import { createColumnHelper } from "@tanstack/react-table";

// Interfaz para la forma de los datos de cada fila procesada
export interface MarketRulesStatsRow {
  dateString: string;
  operationDateJSX: JSX.Element;
  exchangeRateCompliant: number;
  exchangeRateNonCompliantNoDebtNoImports: number;
  exchangeRateNonCompliantWithSeniatDebt: number;
  compliantClientCount: number;
  compliantTransactionCount: number;
  compliantAmount: number;
  compliantCounterValueBs: number;
  compliantPercentage: number;
  nonCompliantNoDebtNoImportsClientCount: number;
  nonCompliantNoDebtNoImportsTransactionCount: number;
  nonCompliantNoDebtNoImportsAmount: number;
  nonCompliantNoDebtNoImportsCounterValueBs: number;
  nonCompliantNoDebtNoImportsPercentage: number;
  compliantNoDebtImportsClientCount: number;
  compliantNoDebtImportsTransactionCount: number;
  compliantNoDebtImportsAmount: number;
  compliantNoDebtImportsCounterValueBs: number;
  compliantNoDebtImportsPercentage: number;
  exchangeRateCompliantNoDebtImports: number;
  nonCompliantWithSeniatDebtClientCount: number;
  nonCompliantWithSeniatDebtTransactionCount: number;
  nonCompliantWithSeniatDebtAmount: number;
  nonCompliantWithSeniatDebtCounterValueBs: number;
  nonCompliantWithSeniatDebtPercentage: number;
  totalClients: number;
  totalTransactionCount: number;
  totalAmount: number;
  totalCounterValueBs: number;
  totalPercentage: number;
}

const columnHelper = createColumnHelper<MarketRulesStatsRow>();

export const getMarketRulesStatsColumns = () => [
  columnHelper.accessor("dateString", {
    header: "Fecha Operación",
    id: "operationDate",
    cell: (info) => info.row.original.operationDateJSX,
    footer: (props) => props.column.id,
    meta: {
      width: 130,
      filterVariant: "date",
      visibility: false,
      sort: true
    }
  }),
  // 1. Cumplen con las reglas del mercado
  columnHelper.accessor("compliantClientCount", {
    header: "Cantidad Clientes",
    id: "compliantClientCount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("compliantTransactionCount", {
    header: "Cantidad Operaciones",
    id: "compliantTransactionCount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("compliantAmount", {
    header: "Monto (USD)",
    id: "compliantAmount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 120,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("compliantCounterValueBs", {
    header: "Contravalor (VES)",
    id: "compliantCounterValueBs",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 120,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("exchangeRateCompliant", {
    header: "Tasa BCV",
    id: "exchangeRateCompliant",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("compliantPercentage", {
    header: "Porcentaje de asignación",
    id: "compliantPercentage",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 80,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),

  // 2. Clientes que No han importado
  columnHelper.accessor("nonCompliantNoDebtNoImportsClientCount", {
    header: "Cantidad Clientes",
    id: "nonCompliantNoDebtNoImportsClientCount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonCompliantNoDebtNoImportsTransactionCount", {
    header: "Cantidad Operaciones",
    id: "nonCompliantNoDebtNoImportsTransactionCount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonCompliantNoDebtNoImportsAmount", {
    header: "Monto (USD)",
    id: "nonCompliantNoDebtNoImportsAmount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 120,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonCompliantNoDebtNoImportsCounterValueBs", {
    header: "Contravalor (VES)",
    id: "nonCompliantNoDebtNoImportsCounterValueBs",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: { 
      width: 120,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("exchangeRateNonCompliantNoDebtNoImports", {
    header: "Tasa BCV",
    id: "exchangeRateNonCompliantNoDebtNoImports",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonCompliantNoDebtNoImportsPercentage", {
    header: "Porcentaje de asignación",
    id: "nonCompliantNoDebtNoImportsPercentage",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 80,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  // 3. Clientes que han importado
  columnHelper.accessor("compliantNoDebtImportsClientCount", {
    header: "Cantidad Clientes",
    id: "compliantNoDebtImportsClientCount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("compliantNoDebtImportsTransactionCount", {
    header: "Cantidad Operaciones",
    id: "compliantNoDebtImportsTransactionCount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("compliantNoDebtImportsAmount", {
    header: "Monto (USD)",
    id: "compliantNoDebtImportsAmount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("compliantNoDebtImportsCounterValueBs", {
    header: "Contravalor (VES)",
    id: "compliantNoDebtImportsCounterValueBs",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("exchangeRateCompliantNoDebtImports", {
    header: "Tasa BCV",
    id: "exchangeRateCompliantNoDebtImports",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("compliantNoDebtImportsPercentage", {
    header: "Porcentaje de asignación",
    id: "compliantNoDebtImportsPercentage",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
  }),



  // 4. Clientes en deuda con el SENIAT
  columnHelper.accessor("nonCompliantWithSeniatDebtClientCount", {
    header: "Cantidad Clientes",
    id: "nonCompliantWithSeniatDebtClientCount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonCompliantWithSeniatDebtTransactionCount", {
    header: "Cantidad Operaciones",
    id: "nonCompliantWithSeniatDebtTransactionCount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: { 
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonCompliantWithSeniatDebtAmount", {
    header: "Monto (USD)",
    id: "nonCompliantWithSeniatDebtAmount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 120,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonCompliantWithSeniatDebtCounterValueBs", {
    header: "Contravalor (VES)",
    id: "nonCompliantWithSeniatDebtCounterValueBs",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 120,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("exchangeRateNonCompliantWithSeniatDebt", {
    header: "Tasa BCV",
    id: "exchangeRateNonCompliantWithSeniatDebt",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonCompliantWithSeniatDebtPercentage", {
    header: "Porcentaje de asignación",
    id: "nonCompliantWithSeniatDebtPercentage",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 80,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),

  // 4. Volumen total
  columnHelper.accessor("totalClients", {
    header: "Cantidad Clientes",
    id: "totalClients",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("totalTransactionCount", {
    header: "Cantidad Operaciones",
    id: "totalTransactionCount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 100,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("totalAmount", {
    header: "Monto total (USD)",
    id: "totalAmount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 120,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("totalCounterValueBs", {
    header: "Contravalor total (VES)",
    id: "totalCounterValueBs",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 120,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("totalPercentage", {
    header: "Porcentaje de asignación total",
    id: "totalPercentage",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    meta: {
      width: 120,
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
]; 