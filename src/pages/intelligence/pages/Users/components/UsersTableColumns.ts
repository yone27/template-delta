import { createColumnHelper } from "@tanstack/react-table";
import { UsersEntities } from "@/Entities/Users/UsersEntities";

const columnHelper = createColumnHelper<UsersEntities>();

export const columnsUserTable = [
    columnHelper.accessor("firstName", {
        cell: (info) => info.getValue(),
        header: "Persona responsable",
        id: 'firstName',
        footer: props => props.column.id,
    }),
    columnHelper.accessor("document", {
        cell: (info) => info.getValue(),
        header: "Cédula",
        id: 'document',
        footer: props => props.column.id,
    }),
    columnHelper.accessor("username", {
        cell: (info) => info.getValue(),
        header: "Usuario",
        id: 'username',
        footer: props => props.column.id,
    }),
    columnHelper.accessor("profile", {
        cell: (info) => info.getValue(),
        header: "Perfil",
        id: 'profile',
        footer: props => props.column.id,
    }),
    columnHelper.accessor("bankingEntity", {
        cell: (info) => info.getValue(),
        header: "Institución",
        id: 'bankingEntity',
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