import { ChevronDownIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { Flex, IconButton, Text } from "@chakra-ui/react";
import { createColumnHelper } from "@tanstack/react-table";
import { fmt } from "../utils/helpers";
import { subtotalMeta } from "../CurrencyAllocationComparisonBCV/CurrencyAllocationComparisonBCVColumns";
import { setParamsCurrencyLayerAllocationTable } from "@/store/slices/currencyAllocationBCV/currencyLayerAllocation/actions";

/* ───────────────────  Tipos de fila ─────────────────── */
export interface CurrencyLayerAllocationRow {
  top: number;
  layerLabel: string;            // Etiqueta (azul / roja) solo en el padre
  rangeLabel: string;                 // “Ene 2024” … (en hijos) | “Total” (en padre)
  operationDateJSX: JSX.Element;      // JSX con el icono de lista
  /* Métricas de Volumen Total (se llenan tanto en padre como en hijo) */
  totalClientsSustitution?: number;
  totalClients: number;
  totalTransactionCount: number;
  totalAmount: number;
  exchangeRate: number;
  totalCounterValueBs: number;
  totalPercentage: number;
}

/* ───────────────────  Helpers ─────────────────── */
const columnHelper = createColumnHelper<CurrencyLayerAllocationRow>();

/* Badge de capa */
export const capaTag = (label: string) => {
  const bg =
    label.includes('1') ? '#4E6DD1' :
      label.includes('2') ? '#9BD771' :
        label.includes('3') ? '#EAB949' :
          '#A0AEC0';
  return (
    <Text as="span" fontWeight={600} color="white" bg={bg} px={2} py={0.5} borderRadius="4px">
      {label}
    </Text>
  );
};

/* ───────────────────  Definición de columnas ─────────────────── */
export const getCurrencyLayerAllocationColumns = (isSustitution: boolean) => [
  columnHelper.accessor("top", {
    cell: (info) => <Text fontWeight={700} color={"#54595F"} fontSize={"12px"}>{info.getValue()}</Text>,
    header: "Top",
    id: "top",
    meta: {
      rowSpanOnParent: true,
      visibility: false,
      sort: true,
    }
  }),
  /* Mes/Año  (solo visible en la fila padre) */
  columnHelper.accessor("rangeLabel", {
    header: "Mes/Año",
    id: "rangeLabel",
    cell: ({ row }) => {
      /*  Fila padre (el mes) → botón + label + ícono de lista  */
      if (row.depth === 0) {
        return (
          <Flex pl={`0.5rem`} align="center" gap={4} justifyContent={"space-between"} w={"100%"}>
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

      /*  Fila hija (Mesa / Intervención) → celda vacía  */
      return null;
    },
    meta: {
      filterVariant: "dateGeneralByMonth",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerAllocationTable",
      isReset: "paramsCurrencyLayerAllocationTable",
      funcRedux: setParamsCurrencyLayerAllocationTable,
      mainState: "currencyAllocationBCV",
      minMax: "currencyLayerAllocationFilter",
      monthRangesPath: "currencyLayerAllocationFilter.monthRanges",
      ...subtotalMeta
    },
  }),

  /* Tipo de Transacción */
  columnHelper.accessor("layerLabel", {
    header: "Capas",
    id: "layerLabel",
    cell: ({ row, getValue }) =>
      row.depth === 0
        ? <Text fontWeight={700} color={"#54595F"} fontSize={"12px"}>{getValue()}</Text>
        : capaTag(getValue()),
    meta: {
      filterVariant: "selectGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerAllocationTable",
      isReset: "paramsCurrencyLayerAllocationTable",
      funcRedux: setParamsCurrencyLayerAllocationTable,
      mainState: "currencyAllocationBCV",
      key: "layerFilter",
      placeholder: "Buscar capa",
      maxLength: 100,
      sortedValue: [
        { id: "1", text: "Capa 1" },
        { id: "2", text: "Capa 2" },
        { id: "3", text: "Capa 3" }
      ]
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
        loading: "loadingCurrencyLayerAllocationTable",
        isReset: "paramsCurrencyLayerAllocationTable",
        funcRedux: setParamsCurrencyLayerAllocationTable,
        mainState: "currencyAllocationBCV",
        keys: ["minClientsCountSustitutionFilter", "maxClientsCountSustitutionFilter"],
        ...subtotalMeta
      }
    })
  ] : []),

  /* 3. Cantidad de Clientes */
  columnHelper.accessor("totalClients", {
    id: "totalClients",
    header: "Cantidad de Clientes",
    cell: ({ row, getValue }) =>
      row.depth === 0
        ? fmt(getValue())
        : fmt(getValue()),
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerAllocationTable",
      isReset: "paramsCurrencyLayerAllocationTable",
      funcRedux: setParamsCurrencyLayerAllocationTable,
      mainState: "currencyAllocationBCV",
      keys: ["minClientsCountFilter", "maxClientsCountFilter"],
      ...subtotalMeta
    }
  }),

  /* 4. Cantidad de Operaciones */
  columnHelper.accessor("totalTransactionCount", {
    id: "totalTransactionCount",
    header: "Cantidad de Operaciones",
    cell: ({ row, getValue }) =>
      row.depth === 0
        ? fmt(getValue())
        : fmt(getValue()),
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerAllocationTable",
      isReset: "paramsCurrencyLayerAllocationTable",
      funcRedux: setParamsCurrencyLayerAllocationTable,
      mainState: "currencyAllocationBCV",
      keys: ["minOperationsCountFilter", "maxOperationsCountFilter"],
      ...subtotalMeta
    }
  }),

  /* 5. Monto (USD) */
  columnHelper.accessor("totalAmount", {
    id: "totalAmount",
    header: "Monto (USD)",
    cell: ({ row, getValue }) =>
      row.depth === 0
        ? fmt(getValue(), 2)
        : fmt(getValue(), 2),
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerAllocationTable",
      isReset: "paramsCurrencyLayerAllocationTable",
      funcRedux: setParamsCurrencyLayerAllocationTable,
      mainState: "currencyAllocationBCV",
      keys: ["minAmountFilter", "maxAmountFilter"],
      ...subtotalMeta
    }
  }),

  /* 6. Tasa promedio BCV */
  columnHelper.accessor("exchangeRate", {
    id: "exchangeRate",
    header: "Tasa promedio BCV",
    cell: ({ getValue }) => fmt(getValue(), 2),
    meta: {
      width: 100,
      visibility: false,
      sort: true,
    },
  }),

  /* 7. Contravalor (VES) */
  columnHelper.accessor("totalCounterValueBs", {
    id: "totalCounterValueBs",
    header: "Contravalor (VES)",
    cell: ({ row, getValue }) =>
      row.depth === 0
        ? fmt(getValue(), 2)
        : fmt(getValue(), 2),
    meta: {
      // filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerAllocationTable",
      isReset: "paramsCurrencyLayerAllocationTable",
      funcRedux: setParamsCurrencyLayerAllocationTable,
      mainState: "currencyAllocationBCV",
      keys: ["minCounterValueBsFilter", "maxCounterValueBsFilter"],
      ...subtotalMeta
    }
  }),

  /* 8. Porcentaje de Asignación */
  columnHelper.accessor("totalPercentage", {
    id: "totalPercentage",
    header: "Porcentaje de Asignación",
    cell: ({ getValue }) => {
      return `${fmt(getValue(), 2)}%`;
    },
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerAllocationTable",
      isReset: "paramsCurrencyLayerAllocationTable",
      funcRedux: setParamsCurrencyLayerAllocationTable,
      mainState: "currencyAllocationBCV",
      keys: ["minPercentageFilter", "maxPercentageFilter"],
      ...subtotalMeta
    }
  }),
];
