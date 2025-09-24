import { setParamsCurrencyLayerInterventionComparisonBCVTable } from "@/store/slices/currencyAllocationBCV/currencyLayerInterventionComparisonBCV/actions";
import { ChevronDownIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { Flex, IconButton, Image, Text } from "@chakra-ui/react";
import { createColumnHelper } from "@tanstack/react-table";
import { subtotalMeta } from "../CurrencyAllocationComparisonBCV/CurrencyAllocationComparisonBCVColumns";
import { fmt } from "../utils/helpers";
import { capaTag } from "@/shared/components/capaTag";

/* ───────────────────  Tipos de fila ─────────────────── */
export interface CurrencyLayerInterventionComparisonBCVRow {
  id?: string;
  top: number;
  rowIndex: number | null;
  /* Columnas visibles */
  bankName: string;                 // Entidad bancaria  (solo depth 0)
  jsxBankName: React.ReactNode;
  rangeLabel: string;               // “Ene-2024”, etc.  (depth 1)
  layerLabel: string;               // “Total Ene-2024” | “Capa 1”, etc. (depth ≥1)
  // sustitution
  totalClientsSustitution?: number;

  /* Métricas */
  totalClients: number;
  totalTransactionCount: number;
  totalAmount: number;
  rateBs: number;
  totalCounterValueBs: number;
  totalPercentage: number;

  /* Hijos */
  subRows?: CurrencyLayerInterventionComparisonBCVRow[];
}

/* ───────────────────  Helpers ─────────────────── */
const columnHelper = createColumnHelper<CurrencyLayerInterventionComparisonBCVRow>();

/* ───────────────────  Definición de columnas ─────────────────── */
export const getCurrencyLayerInterventionComparisonBCVColumns = (isSustitution: boolean) => [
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

  /* 1. Entidad Bancaria */
  columnHelper.accessor("bankName", {
    header: "Entidad bancaria",
    cell: ({ row }) => {
      const depth = row.depth

      return (
        <Flex px={`0.5rem`} align="center" gap={4} justifyContent={"space-between"} w={"100%"}>
          {depth === 0 ? (
            <Flex alignItems={"center"} gap={3}>
              <Image src={`/intelligence/logos_bancos/${row.original?.id}_banco.svg`} width={4} height={4} />
              {row.original?.jsxBankName}
            </Flex>
          ) : null}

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
      )
    },
    meta: {
      filterVariant: "bankEntities",
      rowSpanOnParent: true,
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerInterventionComparisonBCV",
      isReset: "paramsCurrencyLayerInterventionComparisonBCVTable",
      funcRedux: setParamsCurrencyLayerInterventionComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      width: "200px"
    }
  }),

  /* 2. Mes/Año (fila-mes con flecha) */
  columnHelper.accessor('rangeLabel', {
    header: 'Mes/Año',
    id: 'rangeLabel',
    cell: ({ row, getValue }) => {
      if (row.depth === 0) return getValue();
      if (row.depth === 2) return;

      return (
        <Flex align="center" gap={2} pl="0.5rem">
          {row.getCanExpand() && (
            <IconButton
              size="xs"
              variant="ghost"
              aria-label="toggle"
              icon={row.getIsExpanded() ? <ChevronDownIcon /> : <ChevronRightIcon />}
              onClick={row.getToggleExpandedHandler()}
            />
          )}

          {/* texto del mes (Ene-2024, etc.) */}
          <Text>{getValue()}</Text>
        </Flex>
      );
    },
    meta: {
      filterVariant: "dateGeneralByMonth",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerInterventionComparisonBCV",
      isReset: "paramsCurrencyLayerInterventionComparisonBCVTable",
      funcRedux: setParamsCurrencyLayerInterventionComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      minMax: "currencyLayerInterventionComparisonBCVFilter",
      monthRangesPath: "currencyLayerInterventionComparisonBCVFilter.monthRanges",
      ...subtotalMeta
    },
  }),

  /* 3. Capas */
  columnHelper.accessor('layerLabel', {
    header: 'Capas',
    id: 'layerLabel',
    cell: ({ row, getValue }) =>
      row.depth === 1
        ? getValue()
        : row.depth === 2
          ? capaTag(getValue())
          : "-",
    meta: {
      filterVariant: "selectGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerInterventionComparisonBCV",
      isReset: "paramsCurrencyLayerInterventionComparisonBCVTable",
      funcRedux: setParamsCurrencyLayerInterventionComparisonBCVTable,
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
          loading: "loadingCurrencyLayerInterventionComparisonBCV",
          isReset: "paramsCurrencyLayerInterventionComparisonBCVTable",
          funcRedux: setParamsCurrencyLayerInterventionComparisonBCVTable,
          mainState: "currencyAllocationBCV",
          keys: ["minClientsCountSustitutionFilter", "maxClientsCountSustitutionFilter"],
          ...subtotalMeta
        }
      })
    ] : []),

  /* 4. Cantidad de Clientes */
  columnHelper.accessor('totalClients', {
    header: 'Cantidad de Clientes',
    id: 'totalClients',
    cell: ({ row, getValue }) => {
      return row.depth < 2
        ? fmt(getValue())
        : fmt(getValue())
    },
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerInterventionComparisonBCV",
      isReset: "paramsCurrencyLayerInterventionComparisonBCVTable",
      funcRedux: setParamsCurrencyLayerInterventionComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minClientsCountFilter", "maxClientsCountFilter"],
      ...subtotalMeta
    }
  }),

  /* 5. Cantidad de Operaciones */
  columnHelper.accessor('totalTransactionCount', {
    header: 'Cantidad de Operaciones',
    id: 'totalTransactionCount',
    cell: ({ row, getValue }) =>
      row.depth < 2
        ? fmt(getValue())
        : fmt(getValue()),
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerInterventionComparisonBCV",
      isReset: "paramsCurrencyLayerInterventionComparisonBCVTable",
      funcRedux: setParamsCurrencyLayerInterventionComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minOperationsCountFilter", "maxOperationsCountFilter"],
      ...subtotalMeta
    }
  }),

  /* 6. Monto (USD) */
  columnHelper.accessor('totalAmount', {
    header: 'Monto (USD)',
    id: 'totalAmount',
    cell: ({ row, getValue }) =>
      (row.depth === 0 || row.depth === 1)
        ? fmt(getValue(), 2)
        : fmt(getValue(), 2),
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerInterventionComparisonBCV",
      isReset: "paramsCurrencyLayerInterventionComparisonBCVTable",
      funcRedux: setParamsCurrencyLayerInterventionComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minAmountFilter", "maxAmountFilter"],
      ...subtotalMeta
    }
  }),

  /* 7. Tasa promedio BCV */
  columnHelper.accessor('rateBs', {
    header: 'Tasa promedio BCV',
    id: 'rateBs',
    cell: ({ getValue }) => fmt(getValue(), 2),
    meta: {
      //filterVariant: "range",
      visibility: false,
      sort: true,
      ...subtotalMeta
    }
  }),

  /* 8. Contravalor (VES) */
  columnHelper.accessor('totalCounterValueBs', {
    header: 'Contravalor (VES)',
    id: 'totalCounterValueBs',
    cell: ({ row, getValue }) =>
      (row.depth === 0 || row.depth === 1)
        ? fmt(getValue(), 2)
        : fmt(getValue(), 2),
    meta: {
      // filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerInterventionComparisonBCV",
      isReset: "paramsCurrencyLayerInterventionComparisonBCVTable",
      funcRedux: setParamsCurrencyLayerInterventionComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minCounterValueBsFilter", "maxCounterValueBsFilter"],
      ...subtotalMeta
    }
  }),

  /* 9. Porcentaje de Asignación */
  columnHelper.accessor('totalPercentage', {
    header: 'Porcentaje de Asignación',
    id: 'totalPercentage',
    cell: ({ getValue }) => {
      return `${fmt(getValue(), 2)}%`;
    },
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingCurrencyLayerInterventionComparisonBCV",
      isReset: "paramsCurrencyLayerInterventionComparisonBCVTable",
      funcRedux: setParamsCurrencyLayerInterventionComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minPercentageFilter", "maxPercentageFilter"],
      ...subtotalMeta
    }
  }),
];
