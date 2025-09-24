import { createColumnHelper } from "@tanstack/react-table";

// Definimos una interfaz para la estructura de datos de la fila que la tabla realmente recibe
interface ComplianceStatsTableRow {
  dateString: string;
  operationDateJSX: JSX.Element;
  complaintQuantity: number;
  complaintTransactionCount: number;
  complaintAmount: number;
  complaintCounter: number;
  complaintBcvRate: number;
  complaintPercentage: number;
  nonComplaintQuantity: number;
  nonComplaintTransactionCount: number;
  nonComplaintAmount: number;
  nonComplaintCounter: number;
  nonComplaintBcvRate: number;
  nonComplaintPercentage: number;
  quantity: number;
  transactionCount: number;
  amount: number;
  counter: number;
  bcvRate: number;
  percentage: number;
}

const columnHelper = createColumnHelper<ComplianceStatsTableRow>();

export const getComplianceStatsColumns = () => [
  columnHelper.accessor("dateString", {
    id: "operationDate",
    header: "Fecha de operación",
    cell: (info) => info.row.original.operationDateJSX,
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "date",
      sort: true
    }
  }),
  // Columnas para clientes que no cumplen
  columnHelper.accessor("nonComplaintQuantity", {
    cell: (info) => info.getValue(),
    header: "Cantidad Clientes",
    id: "nonComplaintQuantity",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonComplaintTransactionCount", {
    cell: (info) => info.getValue(),
    header: "Cantidad operaciones",
    id: "nonComplaintTransactionCount",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonComplaintAmount", {
    cell: (info) => info.getValue(),
    header: "Monto (USD)",
    id: "nonComplaintAmount", 
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonComplaintCounter", {
    cell: (info) => info.getValue(),
    header: "Contravalor (VES)",
    id: "nonComplaintCounter",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonComplaintBcvRate", {
    cell: (info) => info.getValue(),
    header: "Tasa BCV",
    id: "nonComplaintBcvRate",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("nonComplaintPercentage", {
    cell: (info) => info.getValue(),
    header: "Porcentaje de asignación",
    id: "nonComplaintPercentage",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  // Columnas para clientes que cumplen
  columnHelper.accessor("complaintQuantity", {
    cell: (info) => info.getValue(),
    header: "Cantidad Clientes",
    id: "complaintQuantity",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("complaintTransactionCount", {
    cell: (info) => info.getValue(),
    header: "Cantidad operaciones",
    id: "complaintTransactionCount",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("complaintAmount", {
    cell: (info) => info.getValue(),
    header: "Monto (USD)",
    id: "complaintAmount",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("complaintCounter", {
    cell: (info) => info.getValue(),
    header: "Contravalor (VES)",
    id: "complaintCounter",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("complaintBcvRate", {
    cell: (info) => info.getValue(),
    header: "Tasa BCV",
    id: "complaintBcvRate",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("complaintPercentage", {
    cell: (info) => info.getValue(),
    header: "Porcentaje de asignación",
    id: "complaintPercentage",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  // Columnas totales
  columnHelper.accessor("quantity", {
    cell: (info) => info.getValue(),
    header: "Cantidad Total Clientes",
    id: "quantity",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("transactionCount", {
    cell: (info) => info.getValue(),
    header: "Cantidad Total Operaciones",
    id: "transactionCount",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("amount", {
    cell: (info) => info.getValue(),
    header: "Monto (USD)",
    id: "amount",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("counter", {
    cell: (info) => info.getValue(),
    header: "Contravalor (VES)",
    id: "counter",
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
  columnHelper.accessor("percentage", {
    cell: (info) => info.getValue(),
    header: "Porcentaje de asignación",
    id: "percentage",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  })
];
