import { createColumnHelper } from "@tanstack/react-table";

interface TraceabilityTable {
  date: string;
  username: string;
  profile: string;
  module: string;
  subModule: string;
  actionDetail: string;
  ipAddress: string;
}

const columnHelper = createColumnHelper<TraceabilityTable>();

export const columnsTraceability = [
  columnHelper.accessor("date", {
    cell: (info) => info.getValue(),
    header: "Fecha",
    id: "date",
    footer: (props) => props.column.id
  }),
  columnHelper.accessor("username", {
    cell: (info) => info.getValue(),
    header: "Usuario",
    id: "username",
    footer: (props) => props.column.id
  }),
  columnHelper.accessor("profile", {
    cell: (info) => info.getValue(),
    header: "Perfil",
    id: "profile",
    footer: (props) => props.column.id
  }),
  columnHelper.accessor("module", {
    cell: (info) => info.getValue(),
    header: "Módulo",
    id: "module",
    footer: (props) => props.column.id
  }),
  columnHelper.accessor("subModule", {
    cell: (info) => info.getValue(),
    header: "Submódulo",
    id: "subModule",
    footer: (props) => props.column.id
  }),
  columnHelper.accessor("actionDetail", {
    cell: (info) => info.getValue(),
    header: "Detalle de acción",
    id: "actionDetail",
    footer: (props) => props.column.id
  }),
  columnHelper.accessor("ipAddress", {
    cell: (info) => info.getValue(),
    header: "Dirección IP",
    id: "ipAddress",
    footer: (props) => props.column.id
  })
];
