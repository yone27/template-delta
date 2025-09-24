import { setParamsBankRateComparisonBCVTable } from "@/store/slices/currencyAllocationBCV/bankRateComparisonBCVSlice";
import { ChevronDownIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { Flex, IconButton, Image, Text } from "@chakra-ui/react";
import { createColumnHelper } from "@tanstack/react-table";
import moment from "moment";
import { subtotalMeta } from "../CurrencyAllocationComparisonBCV/CurrencyAllocationComparisonBCVColumns";
import { fmt } from "../utils/helpers";

export interface BankRateComparisonBCVRow {
  id?: string;
  top: number;
  rowIndex: number;
  jsxBankName: React.ReactNode;
  bankName: string;
  operationDate: string;
  totalClientsSustitution?: number;
  totalClients: number;
  totalTransactionCount: number;
  totalAmount: number;
  totalExchangeRate: number;
  totalCounterValueBs: number;
  totalPercentage: number;
}

const columnHelper = createColumnHelper<BankRateComparisonBCVRow>();

export const getBankRateComparisonBCVColumns = (isSustitution: boolean) => [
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
  columnHelper.accessor("bankName", {
    header: "Entidad bancaria",
    cell: ({ row }) => {
      const depth = row.depth

      return (
        <Flex px={`0.5rem`} align="center" gap={4} justifyContent={"space-between"} w={"100%"}>
          {depth === 0 ? (
            <Flex alignItems={"center"} gap={3} w={"100%"}>
              {
                row.original?.id && (
                  <Image src={`/intelligence/logos_bancos/${row.original?.id}_banco.svg`} width={4} height={4} />
                )
              }
              {row.original.jsxBankName}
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
      loading: "loadingBankRateComparisonBCV",
      isReset: "paramsBankRateComparisonBCVTable",
      funcRedux: setParamsBankRateComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      width: "200px"
    }
  }),

  columnHelper.accessor('operationDate', {
    id: 'operationDate',
    header: 'Mes/Año',
    meta: {
      filterVariant: "dateGeneralByMonth",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingBankRateComparisonBCV",
      isReset: "paramsBankRateComparisonBCVTable",
      funcRedux: setParamsBankRateComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      minMax: "bankRateComparisonBCVFilter",
      monthRangesPath: "bankRateComparisonBCVFilter.monthRanges",
      ...subtotalMeta
    },
    cell: ({ row, getValue }) => {
      if (row.depth === 0) return getValue<string>()
      const d = moment(getValue<string>())
      return d.format('MMM YYYY')
    },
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
        loading: "loadingBankRateComparisonBCV",
        isReset: "paramsBankRateComparisonBCVTable",
        funcRedux: setParamsBankRateComparisonBCVTable,
        mainState: "currencyAllocationBCV",
        keys: ["minClientsCountSustitutionFilter", "maxClientsCountSustitutionFilter"],
        ...subtotalMeta
      }
    })
  ] : []),


  columnHelper.accessor("totalClients", {
    cell: ({ getValue }) => fmt(getValue()),
    header: "Cantidad de Clientes",
    id: "totalClients",
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingBankRateComparisonBCV",
      isReset: "paramsBankRateComparisonBCVTable",
      funcRedux: setParamsBankRateComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minClientsCountFilter", "maxClientsCountFilter"],
      ...subtotalMeta
    }
  }),
  columnHelper.accessor("totalTransactionCount", {
    cell: ({ getValue }) => fmt(getValue()),
    header: "Cantidad de Operaciones",
    id: "totalTransactionCount",
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingBankRateComparisonBCV",
      isReset: "paramsBankRateComparisonBCVTable",
      funcRedux: setParamsBankRateComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minOperationsCountFilter", "maxOperationsCountFilter"],
      ...subtotalMeta
    }
  }),
  columnHelper.accessor("totalAmount", {
    cell: ({ getValue }) => fmt(getValue(), 2),
    header: "Monto (USD)",
    id: "totalAmount",
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingBankRateComparisonBCV",
      isReset: "paramsBankRateComparisonBCVTable",
      funcRedux: setParamsBankRateComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minAmountFilter", "maxAmountFilter"],
      ...subtotalMeta
    }
  }),
  columnHelper.accessor("totalExchangeRate", {
    cell: ({ getValue }) => fmt(getValue(), 2),
    header: "Tasa promedio BCV",
    id: "totalExchangeRate",
    meta: {
      width: 100,
      //filterVariant: "range",
      visibility: false,
      sort: true,
      ...subtotalMeta
    }
  }),
  columnHelper.accessor("totalCounterValueBs", {
    cell: ({ getValue }) => fmt(getValue(), 2),
    header: "Contravalor (VES)",
    id: "totalCounterValueBs",
    meta: {
      // filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingBankRateComparisonBCV",
      isReset: "paramsBankRateComparisonBCVTable",
      funcRedux: setParamsBankRateComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minCounterValueBsFilter", "maxCounterValueBsFilter"],
      ...subtotalMeta
    }
  }),
  columnHelper.accessor('totalPercentage', {
    header: 'Porcentaje de Asignación',
    id: 'totalPercentage',
    cell: ({ getValue }) => fmt(getValue(), 2) + "%",
    meta: {
      filterVariant: "amountGeneral",
      visibility: false,
      sort: true,
      type: "back",
      loading: "loadingBankRateComparisonBCV",
      isReset: "paramsBankRateComparisonBCVTable",
      funcRedux: setParamsBankRateComparisonBCVTable,
      mainState: "currencyAllocationBCV",
      keys: ["minPercentageFilter", "maxPercentageFilter"],
      ...subtotalMeta
    }
  }),
];
