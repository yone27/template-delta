import { createColumnHelper } from "@tanstack/react-table";

interface CurrencyAssignmentFile {
  id: string;
  fileName: string;
  fileUploadDate: string;
  transactionTypeId: string;
  createdAt: string;
  updatedAt: string;
  fileHash: string;
  interventionMedium: string;
  fecha_creacion: string;
  fecha_actualizacion: string;
  transactionType: {
    descripcion: string;
  };
  onDownload: any
}

const columnHelper = createColumnHelper<CurrencyAssignmentFile>();

export const columnsCurrencyAssignment = [
  columnHelper.accessor("fileUploadDate", {
    cell: (info) => info.getValue(),
    header: "Fecha",
    id: "fileUploadDate",
  }),
  columnHelper.accessor("fileName", {
    cell: (info) => info.getValue(),
    header: "Nombre del Archivo",
    id: "fileName",
  }),
  columnHelper.accessor("transactionType", {
    cell: (info) => info.getValue(),
    header: "Tipo de Transacción",
    id: "transactionType",
  }),
  columnHelper.accessor("interventionMedium", {
    cell: (info) => info.getValue(),
    header: "Medio de Intervención",
    id: "interventionMedium",
  }),
  columnHelper.accessor("onDownload", {
    cell: (info) => info.getValue(),
    header: "Acción",
    id: "onDownload",
  })
];

