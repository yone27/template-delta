import { setParamsCurrencyAllocationComparisonBCVTable } from "@/store/slices/currencyAllocationBCV/currencyAllocationComparisonBCV";
import { ChevronDownIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { Flex, IconButton, Text } from "@chakra-ui/react";
import { createColumnHelper } from "@tanstack/react-table";
import { fmt } from "../utils/helpers";

/* ───────────────────  Tipos de fila ─────────────────── */
export interface CurrencyAllocationComparisonBCVRow {
  transactionType: string;
  rangeLabel: string;
  operationDateJSX: JSX.Element;
  totalClientsSustitution?: number;
  totalClients: number;
  totalTransactionCount: number;
  totalAmount: number;
  rateBs: number;
  totalCounterValueBs: number;
  totalPercentage: number;
}

/* ───────────────────  Helpers ─────────────────── */
const columnHelper = createColumnHelper<CurrencyAllocationComparisonBCVRow>();
export const subtotalMeta = { subtotalStyle: true };

const tag = (label: string) => (
  <Text as="span" fontWeight={600} color="white" bg={label === "Mesa de cambio" ? "#2C578E" : "#D76868"} px={2} py={0.5} borderRadius="4px">
    {label}
  </Text>
);

export const subtotalText = (row: any, getValue: any, dec = 0, isPercentage = false) => (
  row.depth === 0
    ? <Text fontWeight={600} color={"#54595F"} fontSize={"12px"}>{fmt(getValue(), dec)} {isPercentage ? "%" : ""}</Text>
    : fmt(getValue(), dec) + (isPercentage ? "%" : "")
);

export const getCurrencyAllocationComparisonBCVColumns = (isSustitution?: boolean) => [
  columnHelper.accessor("rangeLabel", {
    header: "Mes/Año",
    id: "rangeLabel",
    cell: ({ row }) => {
      if (row.depth === 0) {
        return (
          <Flex px={`0.5rem`} align="center" gap={4} justifyContent={"space-between"} w={"100%"}>
            {row.original.operationDateJSX}

            {row.getCanExpand() && (
              <IconButton
                size="xs"
                variant="ghost"
                aria-label="toggle"
                icon={row.getIsExpanded() ? <ChevronDownIcon /> : <ChevronRightIcon />}
                onClick={row.getToggleExpandedHandler()}
              />
            )}
          </Flex>
        );
      }

      return null;
    },
    meta: {
      rowSpanOnParent: true,
      filterVariant: "dateGeneralByMonth",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyAllocationComparisonBCV",
      isReset: "paramsCurrencyAllocationComparisonBCVTable",
      funcRedux: setParamsCurrencyAllocationComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      minMax: "currencyAllocationComparisonBCVFilter",
      monthRangesPath: "currencyAllocationComparisonBCVFilter.monthRanges",
    },
  }),

  columnHelper.accessor("transactionType", {
    header: "Tipo de Transacción",
    id: "transactionType",
    cell: ({ row, getValue }) =>
      row.depth === 0
        ? <Text fontWeight={600} color={"#54595F"} fontSize={"12px"}>{getValue()}</Text>
        : tag(getValue()),
    meta: {
      filterVariant: "selectGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyAllocationComparisonBCV",
      isReset: "paramsCurrencyAllocationComparisonBCVTable",
      funcRedux: setParamsCurrencyAllocationComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      key: "transactionType",
      placeholder: "Buscar tipo de transacción",
      maxLength: 100,
      sortedValue: [
        { id: "1", text: "Mesa de cambio" },
        { id: "2", text: "Intervención cambiaria" }
      ],
      ...subtotalMeta
    }
  }),

  // sustitution
  ...(isSustitution ? [
    columnHelper.accessor("totalClientsSustitution", {
      cell: ({ getValue }) => fmt(getValue() ?? 0),
      header: "Cantidad de Clientes Sustitución",
      id: "totalClientsSustitution",
      footer: (props) => props.column.id,
      meta: {
        filterVariant: "amountGeneral",
        visibility: false,
        sort: true,
        type: "back",
        loading: "loadingCurrencyAllocationComparisonBCV",
        isReset: "paramsCurrencyAllocationComparisonBCVTable",
        funcRedux: setParamsCurrencyAllocationComparisonBCVTable,
        mainState: "currencyAllocationBCV",
        keys: ["minClientsCountSustitutionFilter", "maxClientsCountSustitutionFilter"],
        ...subtotalMeta
      }
    })
  ] : []),


  columnHelper.accessor("totalClients", {
    id: "totalClients",
    header: "Cantidad de Clientes",
    cell: ({ getValue }) => fmt(getValue()),
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyAllocationComparisonBCV",
      isReset: "paramsCurrencyAllocationComparisonBCVTable",
      funcRedux: setParamsCurrencyAllocationComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minClientsCountFilter", "maxClientsCountFilter"],
      ...subtotalMeta
    }
  }),

  columnHelper.accessor("totalTransactionCount", {
    id: "totalTransactionCount",
    header: "Cantidad de Operaciones",
    cell: ({ getValue }) => fmt(getValue()),
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyAllocationComparisonBCV",
      isReset: "paramsCurrencyAllocationComparisonBCVTable",
      funcRedux: setParamsCurrencyAllocationComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minOperationsCountFilter", "maxOperationsCountFilter"],
      ...subtotalMeta
    },
  }),

  columnHelper.accessor("totalAmount", {
    id: "totalAmount",
    header: "Monto (USD)",
    cell: ({ getValue }) => fmt(getValue(), 2),
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyAllocationComparisonBCV",
      isReset: "paramsCurrencyAllocationComparisonBCVTable",
      funcRedux: setParamsCurrencyAllocationComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minAmountFilter", "maxAmountFilter"],
      ...subtotalMeta
    },
  }),

  columnHelper.accessor("rateBs", {
    id: "rateBs",
    header: "Tasa promedio BCV",
    cell: ({ getValue }) => fmt(getValue(), 2),
    meta: {
      width: 100,
      //filterVariant: "range",
      visibility: false,
      sort: true,
      ...subtotalMeta
    },
  }),

  columnHelper.accessor("totalCounterValueBs", {
    id: "totalCounterValueBs",
    header: "Contravalor (VES)",
    cell: ({ getValue }) => fmt(getValue(), 2),
    meta: {
      //filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyAllocationComparisonBCV",
      isReset: "paramsCurrencyAllocationComparisonBCVTable",
      funcRedux: setParamsCurrencyAllocationComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minCounterValueBsFilter", "maxCounterValueBsFilter"],
      ...subtotalMeta
    },
  }),

  columnHelper.accessor("totalPercentage", {
    id: "totalPercentage",
    header: "Porcentaje de Asignación",
    cell: ({ getValue }) => fmt(getValue(), 2) + "%",
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyAllocationComparisonBCV",
      isReset: "paramsCurrencyAllocationComparisonBCVTable",
      funcRedux: setParamsCurrencyAllocationComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minPercentageFilter", "maxPercentageFilter"],
      ...subtotalMeta
    },
  }),
];
