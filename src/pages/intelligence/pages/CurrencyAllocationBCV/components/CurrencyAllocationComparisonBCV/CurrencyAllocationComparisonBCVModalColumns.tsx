import { convertirFecha } from "@/pages/intelligence/components/Commons/helpers";
import { setParamsModalCurrencyAllocationComparisonBCV } from "@/store/slices/currencyAllocationBCV/currencyAllocationComparisonBCV/actions";
import {
  Flex,
  Image,
  Text
} from "@chakra-ui/react";
import { createColumnHelper } from "@tanstack/react-table";
import { PopoverSustitution } from "../utils/PopoverSustitution";

interface CurrencyAllocationComparisonBCVModalColumn {
  id: string;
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
  interventionMedium?: string;
  isSustitution?: string;
}

const columnHelper =
  createColumnHelper<CurrencyAllocationComparisonBCVModalColumn>();

export const getCurrencyAllocationComparisonBCVModalColumns = (
  transactionType: number = 1,
  isSustitution: boolean = false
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
        loading: "loadingCurrencyAllocationComparisonBCV",
        isReset: "paramsModalCurrencyAllocationComparisonBCV",
        funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
        mainState: "currencyAllocationBCV",
        minMax: "minMaxDateModalCurrencyAllocationComparisonBCV"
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
        loading: "loadingCurrencyAllocationComparisonBCV",
        isReset: "paramsModalCurrencyAllocationComparisonBCV",
        funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
        mainState: "currencyAllocationBCV",
        autoSearch: true
      }
    }),
      columnHelper.accessor("clientName", {
        id: "clientName",
        header: "Cliente",
        cell: ({ row, getValue }) => {
          const data = (row.original as any).__meta.original || {};

        // Campos con fallback por si los nombres varían en tu payload
        const demandaNombre = data?.clientName
        const demandaDoc = data?.taxId

        const sustitutoNombre = data?.clientNameSubstitution
        const sustitutoDoc = data?.taxIdSubstitution

        const showIcon = sustitutoNombre && isSustitution

        return (
          <Flex align="center" justifyContent="center" gap={2}>
            <Text noOfLines={1}>{getValue()}</Text>

            {showIcon && transactionType !== 1 && (
              <PopoverSustitution demandaNombre={demandaNombre} demandaDoc={demandaDoc} sustitutoNombre={sustitutoNombre} sustitutoDoc={sustitutoDoc} />
            )}
          </Flex>
        );
      },
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "textGeneral",
        visibility: false,
        sort: true,
        type: "back",
        loading: "loadingCurrencyAllocationComparisonBCV",
        isReset: "paramsModalCurrencyAllocationComparisonBCV",
        funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
        mainState: "currencyAllocationBCV",
        keys: ["clientName"],
        placeholder: "Buscar cliente",
        maxLength: 100
      }
    }),

    // sustitution
    ...(isSustitution ? [
      columnHelper.accessor("isSustitution", {
        cell: (info) => info.getValue(),
        header: "Sustitución",
        id: "isSustitution",
        footer: (props) => props.column.id,
        meta: transactionType !== 1 ? {
          filterVariant: "booleanType",
          type: "back",
          loading: "loadingCurrencyAllocationComparisonBCV",
          isReset: "paramsModalCurrencyAllocationComparisonBCV",
          funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
          mainState: "currencyAllocationBCV",
          visibility: false,
          sort: false,
          key: "isSustitution",
          sortedValue: [
            { id: "1", text: "Si" },
            { id: "2", text: "No" }
          ]
        } : {}
      })
    ] : []),

    columnHelper.accessor("bankingEntity", {
      cell: ({ row, getValue }) => {
        return (
          <Flex pl={`0.5rem`} align="center" gap={4} justifyContent={"space-between"} w={"100%"}>
            <Flex alignItems={"center"} gap={3}>
              <Image src={`/intelligence/logos_bancos/${row.original?.id}_banco.svg`} width={4} height={4} />
              <Text fontWeight={700}>{getValue()}</Text>
            </Flex>
          </Flex>
        )
      },
      header: "Entidad Bancaria",
      id: "bankingEntity",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "bankEntities",
        type: "back",
        loading: "loadingCurrencyAllocationComparisonBCV",
        isReset: "paramsModalCurrencyAllocationComparisonBCV",
        funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
        mainState: "currencyAllocationBCV",
        visibility: true,
        sort: true,
        width: "240px"
      }
    }),
    columnHelper.accessor("amount", {
      cell: (info) => info.getValue(),
      header: `Monto ${transactionType === 1 || transactionType === 2 ? "(USD)" : "(VES)"
        }`,
      id: "amount",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "amountGeneral",
        visibility: false,
        sort: true,
        type: "back",
        loading: "loadingCurrencyAllocationComparisonBCV",
        isReset: "paramsModalCurrencyAllocationComparisonBCV",
        funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
        mainState: "currencyAllocationBCV",
        keys: ["minAmount", "maxAmount"],
      }
    }),
    columnHelper.accessor("counterValueVes", {
      cell: (info) => info.getValue(),
      header: `Contravalor ${transactionType === 1 || transactionType === 2 ? "(VES)" : "(USD)"
        }`,
      id: "counterValueVes",
      footer: (props) => props.column.id,
      meta: {
        //filterVariant: "range",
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
        //filterVariant: "range",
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
        filterVariant: "booleanType",
        type: "back",
        loading: "loadingCurrencyAllocationComparisonBCV",
        isReset: "paramsModalCurrencyAllocationComparisonBCV",
        funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
        mainState: "currencyAllocationBCV",
        visibility: true,
        sort: true,
        key: "hasTaxDebt",
        sortedValue: [
          { id: "1", text: "Si" },
          { id: "2", text: "No" }
        ]
      }
    }),
    columnHelper.accessor("hasImports", {
      cell: (info) => info.getValue(),
      header: `Importa`,
      id: "hasImports",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "booleanType",
        type: "back",
        loading: "loadingCurrencyAllocationComparisonBCV",
        isReset: "paramsModalCurrencyAllocationComparisonBCV",
        funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
        mainState: "currencyAllocationBCV",
        visibility: true,
        sort: true,
        key: "hasImports",
        sortedValue: [
          { id: "1", text: "Si" },
          { id: "2", text: "No" }
        ]
      }
    }),
    columnHelper.accessor("compliance", {
      cell: (info) => info.getValue(),
      header: "Cumplimiento",
      id: "compliance",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "booleanType",
        type: "back",
        loading: "loadingCurrencyAllocationComparisonBCV",
        isReset: "paramsModalCurrencyAllocationComparisonBCV",
        funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
        mainState: "currencyAllocationBCV",
        visibility: true,
        sort: true,
        key: "compliance",
        sortedValue: [
          { id: "1", text: "Cumple" },
          { id: "2", text: "No cumple" }
        ]
      }
    }),
    columnHelper.accessor("economicActivity", {
      cell: (info) => info.getValue(),
      header: "Actividad Económica SENIAT",
      id: "economicActivity",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "textGeneral",
        visibility: false,
        sort: true,
        type: "back",
        loading: "loadingCurrencyAllocationComparisonBCV",
        isReset: "paramsModalCurrencyAllocationComparisonBCV",
        funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
        mainState: "currencyAllocationBCV",
        keys: ["economicActivity"],
        placeholder: "Buscar actividad económica",
        maxLength: 100
      }
    }),
    // Solo mostrar la columna interventionMedium cuando transactionType sea 2 (Intervención Cambiaria)
    ...(transactionType === 2 ? [
      columnHelper.accessor("interventionMedium", {
        cell: (info) => info.getValue(),
        header: "Medio de Intervención",
        id: "interventionMedium",
        footer: (props) => props.column.id,
        meta: {
          filterVariant: "selectGeneral",
          visibility: false,
          sort: true,
          type: "back",
          loading: "loadingCurrencyAllocationComparisonBCV",
          isReset: "paramsModalCurrencyAllocationComparisonBCV",
          funcRedux: setParamsModalCurrencyAllocationComparisonBCV,
          mainState: "currencyAllocationBCV",
          key: "interventionMedium",
          placeholder: "Buscar medio de intervención",
          maxLength: 100,
          sortedValue: [
            { id: "EFECTIVO", text: "EFECTIVO" },
            { id: "TDC", text: "TDC" }
          ]
        }
      })
    ] : [])
  ];
