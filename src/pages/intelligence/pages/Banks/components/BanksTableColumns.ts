import { createColumnHelper } from "@tanstack/react-table";
import { BanksEntities } from "./BanksEntities";

const columnHelper = createColumnHelper<BanksEntities>();

export const columnsBankTable = [
    columnHelper.accessor("rif", {
        cell: (info) => info.getValue(),
        header: "Rif",
        id: 'rif',
        footer: props => props.column.id,
    }),
    columnHelper.accessor("bankingEntity", {
        cell: (info) => info.getValue(),
        header: "Entidad Bancaria",
        id: 'bankingEntity',
        footer: props => props.column.id,
    }),
    columnHelper.accessor("president", {
        cell: (info) => info.getValue(),
        header: "Presidente",
        id: 'president',
        footer: props => props.column.id,
    }),
    columnHelper.accessor("bankingSectorId", {
        cell: (info) => info.getValue(),
        header: "Sector bancario",
        id: 'bankingSectorId',
        footer: props => props.column.id,
    }),
    columnHelper.accessor("bankEntityType", {
        cell: (info) => info.getValue(),
        header: "Tipo de entidad bancaria",
        id: 'bankEntityType',
        footer: props => props.column.id,
    }),
    columnHelper.accessor("status", {
        cell: (info) => info.getValue(),
        header: "Estatus",
        id: 'status',
        footer: props => props.column.id,
    }),
    columnHelper.accessor("action", {
        cell: (info) => info.getValue(),
        header: "Acción",
        id: 'action',
        footer: props => props.column.id,
    }),
]; 