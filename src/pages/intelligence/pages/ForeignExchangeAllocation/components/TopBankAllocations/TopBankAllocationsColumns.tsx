import { Box, Text } from "@chakra-ui/react";
import { IoList } from "react-icons/io5";
import { Icon } from "@chakra-ui/react";
import { createColumnHelper } from "@tanstack/react-table";
import { TopBankAllocationEntity } from "@/store/slices/currencyAllocation/topBankAllocations/interface";

const columnHelper = createColumnHelper<TopBankAllocationEntity>();

export const getTopBankAllocations = (viewClientModal: (bank: TopBankAllocationEntity) => void) => [
  columnHelper.accessor("bankingEntityName", {
    cell: (info) => (
      <Box justifyContent={"center"} display={'flex'} alignItems={'center'} gap={1} onClick={() => viewClientModal(info.row.original)} cursor={"pointer"}>
        <Text textAlign={"center"}>{info.getValue()}</Text>
        <Icon as={IoList} color="#00568E" />
      </Box>
    ),
    header: "Entidad Bancaria",
    id: "bankingEntityName",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "text",
      visibility: false,
      sort: true
    }
  }),
  // Columnas para clientes que no cumplen
  columnHelper.accessor("clientCount", {
    cell: (info) => info.getValue(),
    header: "Cantidad de Clientes",
    id: "clientCount",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("transactionCount", {
    cell: (info) => info.getValue(),
    header: "Cantidad de Operaciones",
    id: "transactionCount",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("totalAmount", {
    cell: (info) => info.getValue(),
    header: "Monto Asignado (USD)",
    id: "totalAmount",
    footer: (props) => props.column.id,
    meta: {
      filterVariant: "range",
      visibility: false,
      sort: true
    }
  }),
  columnHelper.accessor("totalCounterValueBs", {
    cell: (info) => info.getValue(),
    header: "Contravalor (VES)",
    id: "totalCounterValueBs",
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
