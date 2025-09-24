import {
  Box,
  Grid,
  GridItem,
  Text,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Select,
  SimpleGrid,
  IconButton,
  Button,
  Tfoot,
  Tooltip,
  Input,
} from "@chakra-ui/react";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { FilterSearch } from './FilterSearch';
import {
  useReactTable,
  flexRender,
  getCoreRowModel,
  // SortingState,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  // ColumnFiltersState,
  getFacetedMinMaxValues,
  getFacetedUniqueValues,
  getFacetedRowModel,
  ExpandedState,
  getExpandedRowModel,

} from "@tanstack/react-table";
import { ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, ChevronUpIcon } from "@chakra-ui/icons";
import { CiFilter } from "react-icons/ci";
import { RiExternalLinkFill, RiInformation2Line } from "react-icons/ri";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useDevice from "@/hooks/useDevice";
import { SpinnerLoading } from "../..";
import { TypeFilter } from "./types";
import FilterTable from "./FilterTable";
import { useAppDispatch } from "@/store/slices/hooks/hookStore";
import { FaFilter } from "react-icons/fa";
import { useTableFilters } from "../../../../../../hooks/useTableFilters";
import { SearchButton } from "../../Button/SearchButton";

interface TypePersonDataProps {
  onClickTr?: any,
  keyTr?: string,
  data: any,
  count: number,
  zIndexHeader?: number,
  keysTotalized?: string[]; // lista de array con las keys de la tabla para totalizar. Nota: "" significa campo vacio y  "TOTAL" donde ira el texto Total.
  columns?: any
  title?: string
  typeTransaction?: 'mc' | 'ic',
  typePerson?: 'natural' | 'juridical',
  minHeight?: string,
  maxHeight?: string,
  isBordered?: boolean
  isShadow?: boolean,
  border?: string,
  typeFilter?: TypeFilter,
  loading?: boolean,
  isPaginate?: boolean,
  setLoading?: Dispatch<SetStateAction<boolean>>
  setFilterSearchUser?: any
  customClass?: string
  customClassTable?: string
  flagPaginationFront?: boolean
  customTopHeader?: any
  formatRow?: {
    name: string,
    format: any
  }[],
  formatFooterRow?: {
    name: string,
    format: any
  }[],
  colorHeaderBg?: string,
  setParamsTable: any
  paramsTable: any
  isFilterInputPage?: boolean
}

export const CardWhiteTableOPT = (props: TypePersonDataProps) => {
  const [pageCountButton, setPageCountButton] = useState([]);
  const [expanded, setExpanded] = useState<ExpandedState>({});

  const dispatch = useAppDispatch();
  const [inputPage, setInputPage] = useState(0);

  const {
    data,
    columns,
    minHeight,
    maxHeight,
    isBordered,
    isShadow,
    border,
    typeFilter,
    setLoading,
    loading,
    isPaginate,
    setFilterSearchUser,
    count,
    title,
    customClass,
    customClassTable,
    onClickTr,
    keyTr,
    flagPaginationFront = false,
    customTopHeader,
    formatRow,
    formatFooterRow,
    zIndexHeader = 2,
    colorHeaderBg = "#EBF4FC",
    keysTotalized,
    setParamsTable,
    paramsTable,
    isFilterInputPage = false
  } = props;

  const table = useReactTable({
    columns,
    data,
    state: { expanded },
    onExpandedChange: setExpanded,
    paginateExpandedRows: false,
    autoResetPageIndex: false,
    getSubRows: (row: any) => (row as any).subRows ?? undefined,
    getExpandedRowModel: getExpandedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    filterFromLeafRows: true,
  });
  const [footerFront, setFooterFront] = useState<any>({});
  const scrollableRef = useRef<HTMLDivElement>(null);

  // ✅ Reemplaza la lógica de filtros por el hook
  const {
    isFilterActive,
    activeFilterId,
    filterRefs,
    handleFilterToggle,
    setIsFilterActive
  } = useTableFilters();

  const resetScroll = () => {
    if (scrollableRef.current) {
      scrollableRef.current.scrollTop = 0;
    }
  };

  useEffect(() => {
    table.setPageSize(paramsTable.limit);
    setInputPage(paramsTable.indexPage + 1);
    if (paramsTable.indexPage === 0) {
      setInputPage(1);
    } else {
      setInputPage(paramsTable.indexPage + 1);
    }
  }, []);

  useEffect(() => {
    table.setPageSize(paramsTable.limit);
  }, [data]);

  useEffect(() => {
    if (!flagPaginationFront) {
      // cuando llegan nuevos datos del servidor, muestra siempre la 1ra página local
      table.setPageIndex(0);
    }
  }, [data, flagPaginationFront]);

  const [pages, setPages] = useState(flagPaginationFront ? table.getPageCount() : Math.ceil(count / paramsTable.limit));
  useEffect(() => {
    setPages(flagPaginationFront ? table.getPageCount() : Math.ceil(count / paramsTable.limit));
  }, [paramsTable.limit, count, paramsTable.offset, table.getPageCount()])

  const defineOffset = (index: number) => {
    if (index == 0) {
      dispatch(setParamsTable({
        offset: 0,
      }))
      return;
    }

    dispatch(setParamsTable({
      offset: (index) * paramsTable.limit,
    }))
  }

  useEffect(() => {
    // 1 - [2] - 3
    if (paramsTable.indexPage === 0) {
      setInputPage(1);
    } else {
      setInputPage(paramsTable.indexPage + 1);
    }
  }, [paramsTable.indexPage]);

  useEffect(() => {
    const paginationButtons: any = [];

    // Configuración del rango de botones
    const maxButtons = 3; // Máximo número de botones a mostrar
    const currentPage = paramsTable.indexPage;

    // Calcular rango de páginas a mostrar
    let startPage = Math.max(0, currentPage - Math.floor(maxButtons / 2));
    const endPage = Math.min(pages - 1, startPage + maxButtons - 1);

    // Ajustar si estamos cerca del final
    if (endPage - startPage + 1 < maxButtons && pages >= maxButtons) {
      startPage = Math.max(0, endPage - maxButtons + 1);
    }

    // Generar solo los botones necesarios
    for (let i = startPage; i <= endPage; i++) {
      paginationButtons.push({
        index: i
      });
    }

    setPageCountButton(paginationButtons);
  }, [data, paramsTable.limit, paramsTable.indexPage, pages]);

  const { isMobile, isTablet } = useDevice();
  const [init, setInit] = useState(false);

  const functionActionPagination = (type: 'lastPage' | 'initialPage' | 'nextPage' | 'previousPage' | 'specificPage', page?: number) => {
    setInit(true);

    if (count <= paramsTable.limit && paramsTable.indexPage + 1 >= pages) {
      return;
    }
    if (type === 'nextPage') {
      if (paramsTable.indexPage === 0 ? 1 : paramsTable.indexPage + 1 <= pages && paramsTable.indexPage < pages - 1) {
        table.nextPage();
        defineOffset(paramsTable.indexPage === 0 ? paramsTable.indexPage + 1 : paramsTable.indexPage + 1);
        // setIndexPage(paramsTable.indexPage === 0 ? 1 : paramsTable.indexPage + 1);

        dispatch(setParamsTable({
          indexPage: paramsTable.indexPage === 0 ? 1 : paramsTable.indexPage + 1,
        }))

        return;
      }
    }
    if (type === 'previousPage') {
      if (paramsTable.indexPage != 0) {
        table.previousPage();
        defineOffset(paramsTable.indexPage - 1);
        dispatch(setParamsTable({
          indexPage: paramsTable.indexPage - 1,
        }))
        return;
      }
    }
    if (type === 'initialPage') {
      if (paramsTable.indexPage === 1 ? 1 : paramsTable.indexPage + 1 != 1) {
        table.setPageIndex(0);
        defineOffset(0);

        dispatch(setParamsTable({
          indexPage: 0,
        }))
        return;
      }
    }
    if (type === 'lastPage') {
      if (paramsTable.indexPage === 0 ? 1 : paramsTable.indexPage + 1 <= pages && paramsTable.indexPage < pages - 1) {
        table.setPageIndex(pages - 1);
        defineOffset(pages - 1);
        // setIndexPage(pages - 1);
        dispatch(setParamsTable({
          indexPage: pages - 1,
        }))
      }
    }
    if (type === 'specificPage') {
      const pageIndex = page ? page - 1 : 0;
      table.setPageIndex(0);
      defineOffset(pageIndex);
      dispatch(setParamsTable({
        indexPage: pageIndex,
      }))
    }
  }

  const totalizedValuesFooter = () => {
    // Totalizar los valores de los campos definidos en `keysTotalized`.
    const totalizedValues: Record<string, number> = keysTotalized?.reduce(
      (totals: any, key, index) => {
        // Si la clave es un string vacío, ignorarla y continuar.
        if (key === "TOTAL") {
          // Si el key es una cadena vacía, asignar un valor vacío.
          totals[key] = "Total";
        } else if (key === "") {
          // Si el key es una cadena vacía, asignar un valor vacío.
          const keySpace = "space-" + index
          totals[keySpace] = "";
        } else {
          totals[key] = table
            .getRowModel()
            .rows.reduce((sum, row: any) => {
              const value = row.original[key];
              // Validar que el valor exista y sea un número válido antes de sumar
              return sum + (value !== undefined && value !== null && !isNaN(value) ? value : 0);
            }, 0);
        }
        return totals;
      },
      {}
    );

    // Actualizar el estado con los valores totalizados.
    setFooterFront({
      ...footerFront,
      ...totalizedValues,
    });
  }

  useEffect(() => {
    totalizedValuesFooter()
  }, [table.getRowModel()])

  const [displayCalendar, setDisplayCalendar] = useState(false);

  return (
    <>
      <Grid
        display={'flex'}
        flexDirection={'column'}
        height={'100%'}
        className="main-container-tables"
      >
        {
          typeFilter != 'none' &&
          <GridItem mb="20px" display={'flex'}>
            <FilterSearch
              isDisplayFilter={
                typeFilter === 'filtersReport' ||
                  typeFilter === 'filtersSituationReport' ||
                  typeFilter === 'filtersReportCTD' ||
                  typeFilter === 'filtersReportEIS' ||
                  typeFilter === 'users' ||
                  typeFilter === 'reportTemplate' ||
                  typeFilter === 'ventureCapitalRatio' ||
                  typeFilter === 'offices' ||
                  typeFilter === 'observations' ||
                  typeFilter === 'customerAndAccounts' ||
                  typeFilter === 'traceability' ||
                  typeFilter === 'banks' ||
                  typeFilter === 'toptable' ? true : false}
              typeFilter={typeFilter}
              setLoading={setLoading}
              setFilterSearchUser={setFilterSearchUser}
              // setFilterOffset={setFilterOffset}
              // filterLimit={paramsTable.limit}
              // filterOffset={paramsTable.offset}
              setInit={init}
            // setIndexPage={setIndexPage}
            // indexPage={paramsTable.indexPage}
            />
          </GridItem>
        }
        <GridItem display={'flex'}>
          <Box
            overflowY="auto"
            overflowX={'auto'}
            ref={scrollableRef}
            css={{
              "&::-webkit-scrollbar": {
                width: "6px",
                height: "6px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#8b96a2",
                borderRadius: "8px",
              },
            }}
            minH={
              displayCalendar
                ?
                '400px'
                :
                minHeight
                  ?
                  minHeight
                  :
                  isMobile || isTablet ? '800px' : props.typeTransaction === 'mc' ? '810px' : '580px'
            }
            maxH={
              maxHeight
                ?
                maxHeight
                :
                isMobile || isTablet ? '800px' : props.typeTransaction === 'mc' ? '810px' : '681px'
            }
            w={'100%'}
            style={{
              borderTopRightRadius: isBordered ? border : '8px',
              borderBottomRightRadius: isBordered ? border : '8px',
              borderTopLeftRadius: isBordered ? border : '8px',
              borderBottomLeftRadius: isBordered ? border : '8px',
            }}
            boxShadow={isShadow ? '0px 2px 4px -1px rgba(0, 0, 0, 0.06), 0px 4px 6px -1px rgba(0, 0, 0, 0.10)' : ''}
            backgroundColor='white'
            className={customClassTable}
            clipPath="inset(0px 0px 0px -20px)"
          >
            {
              title && <h2 className="title-graph-node">
                {title}
              </h2>
            }
            <Table
              className={customClass}
              minH={displayCalendar
                ?
                '400px' : minHeight}
            >
              <Thead position={'sticky'} top={0} zIndex={zIndexHeader}>
                {
                  customTopHeader?.length > 0 && (
                    <Tr bg={'transparent !important'} className="top-header">
                      {
                        customTopHeader?.map((item: any, key: number) => {
                          if (key === 0) {
                            return (
                              <>
                                {[...Array(item.start)].map((_, index) => (
                                  <Th
                                    key={index}
                                    background={colorHeaderBg}
                                    borderColor="transparent"
                                    style={{
                                      fontSize: '14px',
                                      fontStyle: 'normal',
                                      fontWeight: 700,
                                      borderBottom: "none",
                                      height: "32px",
                                    }}
                                  ></Th>
                                ))}
                              </>
                            );
                          }
                        })
                      }
                      {customTopHeader.map((header: any, index: number) => (
                        <Th
                          textAlign={'center'}
                          background={header.color}
                          colSpan={(header.end) - header.start + 1}
                          borderTopLeftRadius={index === 0 ? '10px' : '0px'}
                          borderTopRightRadius={index === customTopHeader.length - 1 ? '10px' : '0px'}
                          style={{
                            fontSize: '14px',
                            fontWeight: 700,
                            borderBottom: "none",
                            borderRight:
                              index !== (customTopHeader.length - 1)
                                ? "0.5px solid var(--gray-300, #A0AEC0)"
                                : isBordered
                                  ? 'none'
                                  : 'none',
                            borderLeft:
                              index != 0
                                ? "0.5px solid var(--gray-300, #A0AEC0)"
                                : isBordered
                                  ? 'none'
                                  : 'none',
                            height: "32px",
                          }}
                        >
                          {
                            header.name
                          }
                        </Th>
                      ))}
                      {
                        customTopHeader[customTopHeader.length - 1].end !== table.getHeaderGroups()[0].headers.length &&
                        <>
                          {[...Array(Math.abs(customTopHeader[customTopHeader.length - 1].end - (table.getHeaderGroups()[0].headers.length - 1)))].map((_, index) => (
                            <Th
                              key={index}
                              background={colorHeaderBg}
                              borderColor="transparent"
                              style={{
                                fontSize: '14px',
                                fontWeight: 700,
                                borderBottom: "none",
                                height: "32px",
                              }}
                            ></Th>
                          ))}
                        </>
                      }
                    </Tr>
                  )
                }
                {
                  table.getHeaderGroups().map((headerGroups) => (
                    <Tr key={'headerGroups' + headerGroups} bg={'white'}>
                      {headerGroups.headers.map((header, index) => {
                        // @ts-expect-error: necesito modificar el tipado
                        const filterVariant = header.column.columnDef.meta?.filterVariant || "";
                        // @ts-expect-error: necesito modificar el tipado
                        const sortColumn = header.column.columnDef.meta?.sort || false;

                        // @ts-expect-error: necesito modificar el tipado
                        const isTooltip = header.column.columnDef.meta?.tooltip || false;

                        // @ts-expect-error: necesito modificar el tipado
                        const tooltipValue = header.column.columnDef.meta?.tooltipValue || false;

                        // @ts-expect-error: necesito modificar el tipado
                        const width = header.column.columnDef.meta?.width || "auto";

                        return (
                          <Th
                            borderColor="transparent"
                            textAlign={'center'}
                            key={header.id}
                            colSpan={header.colSpan}
                            position={"relative"}
                            borderTopLeftRadius={index === 0 ? '10px' : '0px'}
                            borderTopRightRadius={index === headerGroups.headers.length - 1 ? '10px' : '0px'}
                            style={{
                              fontSize: '12px',
                              fontStyle: 'normal',
                              fontWeight: 700,
                              lineHeight: '20px',
                              color: "#A0AEC0",
                              border: isBordered ? '0.5px solid var(--gray-300, #CBD5E0)' : '',
                              borderRight:
                                customClassTable && index !== (headerGroups.headers.length - 1)
                                  ? "0.5px solid var(--gray-300, #A0AEC0)"
                                  : isBordered
                                    ? 'none'
                                    : 'none',
                              borderLeft:
                                customClassTable && index != 0
                                  ? "0.5px solid var(--gray-300, #A0AEC0)"
                                  : isBordered
                                    ? 'none'
                                    : 'none',
                              borderTop: isBordered ? 'none' : 'none',
                              height: customClassTable ? '32px' : '64px',
                              minWidth: width,
                            }}
                          >
                            {header.isPlaceholder ? null : (
                              <>
                                <Box
                                  display={"flex"}
                                  alignItems={"center"}
                                  justifyContent={"center"}
                                >
                                  {
                                    isTooltip &&
                                    <Tooltip label={tooltipValue} placement="bottom" bg={'#3182CE'}>
                                      <button style={{ fontSize: "14px", marginRight: "4px" }}>
                                        <RiInformation2Line />
                                      </button>
                                    </Tooltip>
                                  }
                                  <Text
                                    onClick={(event) => {
                                      if (sortColumn) {
                                        const toggleSortingHandler = header.column.getToggleSortingHandler();
                                        if (toggleSortingHandler) {
                                          toggleSortingHandler(event);
                                        }
                                        // setFilterOffset(0);
                                        // setInit(true);
                                        // setIndexPage(0);

                                        // manejando desde un estado centralizado
                                        // dispatch(setParamsTable({
                                        //   offset: 0,
                                        //   indexPage: 0
                                        // }))
                                        // table.setPageIndex(0)
                                      }
                                    }}
                                    className={header.column.getCanSort() && sortColumn
                                      ? 'cursor-pointer select-none'
                                      : ''}
                                  >
                                    {flexRender(
                                      header.column.columnDef.header,
                                      header.getContext()
                                    )}

                                  </Text>
                                  {{
                                    asc: <ChevronUpIcon ml={"3px"} fontSize={"16px"} />,
                                    desc: <ChevronDownIcon ml={"3px"} fontSize={"16px"} />,
                                  }[header.column.getIsSorted() as string] ?? null}
                                  {header.column.getCanFilter() && filterVariant ? (
                                    <Box
                                      ref={(el) => {
                                        if (el) {
                                          filterRefs.current[header.id] = el;
                                        }
                                      }}
                                    > {/* 🎯 AGREGAR esta ref aquí - es CRUCIAL */}
                                      <Button
                                        background={"transparent"}
                                        _hover={{
                                          background: "transparent",
                                          color: "#6a7481",
                                        }}
                                        padding="0px"
                                        height="auto"
                                        minWidth="auto"
                                        className="button-filter-table"
                                        ml="5px"
                                        onClick={() => handleFilterToggle(header.id)}
                                      >
                                        {
                                          isFilterActive[header.id] ?
                                            <FaFilter color="#00568E" fontSize={"14px"} />
                                            :
                                            <CiFilter
                                              color={isFilterActive[header.id] ? "#00568E" : "#738196"}
                                            />
                                        }
                                      </Button>
                                      <Box
                                        background={"#EDF2F7"}
                                        className="container-filter-table"
                                        position={"absolute"}
                                        boxShadow={"0px 4px 4px 0px rgba(0, 0, 0, 0.25)"}
                                        border={"0.5px solid var(--gray-400, #A0AEC0)"}
                                        left={index === headerGroups.headers.length - 1 ? "auto" : "20px"}
                                        right={index === headerGroups.headers.length - 1 ? "0px" : "auto"}
                                        display={activeFilterId === header.id ? "block" : "none"}
                                        minW={"200px"}
                                        borderRadius={"4px"}
                                        padding={"10px 15px"}
                                        style={{
                                          // CAMBIAR de isFilterVisible[header.id] a activeFilterId === header.id:
                                          opacity: activeFilterId === header.id ? 1 : 0,
                                          zIndex: activeFilterId === header.id ? 10 : -10,
                                          transition: 'opacity 0.3s ease-in-out',
                                        }}>
                                        <FilterTable
                                          column={header.column}
                                          setDisplayCalendar={setDisplayCalendar}
                                          setIsActiveFilter={(active: any) =>
                                            setIsFilterActive((prev: any) => ({ ...prev, [header.id]: active }))
                                          }
                                        />
                                      </Box>
                                    </Box>
                                  ) : null}
                                </Box>
                              </>
                            )}
                          </Th>
                        )
                      })}
                    </Tr>
                  ))
                }
              </Thead>
              {
                loading
                  ?
                  <Tbody className={customClass}>
                    <Tr>
                      <Td
                        colSpan={table.getHeaderGroups().map(headers => headers.headers.length)[0]}
                        background={'white'}
                      >
                        <SpinnerLoading text="Cargando..." />
                      </Td>
                    </Tr>
                  </Tbody>
                  :
                  <Tbody className={customClass} position={"relative"}>
                    {table.getRowModel().rows.map((rows: any, index) => {
                      const isSubtotalRow = rows.depth === 0; // 👈 fila “total”/subtotal
                      return (
                        <Tr
                          key={rows + index}
                          css={{
                            ":hover": {
                              backgroundColor: '#EDF2F7',
                            },
                          }}
                          className="hover-hover hover-row"
                        >
                          {rows.getVisibleCells().map((cell: any, cellIndex: number) => {
                            // ——— Comportamiento de rowSpan igual que en CardWhiteTable ———
                            const wantsSubtotal = cell.column.columnDef.meta?.subtotalStyle;
                            const styleSubtotal = isSubtotalRow && wantsSubtotal;
                            const isSummary = cell.column.columnDef.meta?.rowSpanOnParent;
                            const isParent = rows.depth === 0;
                            if (isSummary && !isParent) return null;

                            const countVisibleDescendants = (r: any): number =>
                              !r.getIsExpanded() || !(r.subRows?.length)
                                ? 0
                                : r.subRows.reduce((acc: number, sr: any) => acc + 1 + countVisibleDescendants(sr), 0);

                            const visibleLeafs = countVisibleDescendants(rows);
                            const rowSpan = isSummary && isParent ? 1 + visibleLeafs : undefined;

                            return (
                              <Td
                                style={{
                                  border: isBordered || customClassTable ? '0.5px solid var(--gray-300, #CBD5E0)' : '',
                                  borderRight: customClassTable ? "0.5px solid var(--gray-300, #CBD5E0)" : isBordered ? 'none' : 'none',
                                  borderLeft: customClassTable && index == 0 ? "0.5px solid var(--gray-300, #CBD5E0)" : isBordered ? '0.5px solid var(--gray-300, #CBD5E0)' : 'none',
                                  height: customClassTable ? 'auto' : '56px',
                                  whiteSpace: customClassTable ? 'nowrap' : 'normal',
                                }}
                                padding={"0.4em"}
                                key={cell.id + '-' + index + '-' + cellIndex}
                                rowSpan={rowSpan}
                                fontFamily={"Roboto"}
                              >
                                {
                                  cell.column.id === keyTr ? (
                                    <Box className="floating-button">
                                      <Tooltip
                                        id="tooltipCharts"
                                        placement="top"
                                        label={"Detalle del Cliente"}
                                      >
                                        <IconButton
                                          height={"1.5rem"}
                                          fontSize={"18px"}
                                          minWidth={"2rem"}
                                          onClick={() => onClickTr(rows.original[keyTr || ""])}
                                          color={"#2B73A3"}
                                          aria-label="Detalle del Cliente">
                                          <RiExternalLinkFill />
                                        </IconButton>
                                      </Tooltip>
                                    </Box>
                                  ) : null
                                }
                                <Box
                                  style={{
                                    color: styleSubtotal ? '#54595F' : '#333',
                                    fontSize: '12px',
                                    fontWeight: styleSubtotal ? 700 : index === 0 && typeFilter === 'toptable' ? 700 : 400,
                                    lineHeight: '20px',
                                    fontFamily: "Roboto"
                                  }}
                                  textAlign={'center'}
                                  ml={cell.column.id === keyTr ? "30px" : "0px"}
                                  mr={cell.column.id === keyTr ? "10px" : "0px"}
                                >
                                  {
                                    formatRow?.find((item: any) => item.name === cell.column.id)
                                      ? formatRow?.find((item: any) => item.name === cell.column.id)?.format(cell.getValue())
                                      : flexRender(cell.column.columnDef.cell, cell.getContext())
                                  }
                                </Box>
                              </Td>
                            )
                          })}
                        </Tr>
                      )
                    }
                    )}
                    {
                      !data?.length || table.getRowModel().rows.length == 0 ?
                        <Tr>
                          <Td
                            colSpan={table.getHeaderGroups().map(headers => headers.headers.length)[0]}
                            borderColor={customClassTable ? "#CBD5E0" : "transparent"}
                            style={{
                              backgroundColor: customClassTable ? "transparent" : 'white',
                              border: isBordered || customClassTable ? '0.5px solid var(--gray-300, #CBD5E0)' : '',
                              borderTop: customClassTable ? "2.5px solid var(--gray-300, #CBD5E0)" : isBordered ? 'none' : 'none',
                            }}
                          >
                            <Text
                              variant={'textCreate'}
                              style={{
                                fontWeight: 700,
                              }}
                              textAlign={'center'}
                            >
                              No hay registros disponibles.
                            </Text>
                          </Td>
                        </Tr> : null
                    }
                  </Tbody>
              }

              {
                Object.entries(footerFront).length > 1 && (
                  <Tfoot position={'sticky'} bottom={"-1px"}>
                    <Tr background={"#cbd5e0"}>
                      {
                        Object.entries(footerFront).map((entries: any, index: number) =>
                          <Td
                            style={{
                              border: isBordered || customClassTable ? '0.5px solid var(--gray-300, #A0AEC0)' : '',
                              borderRight: customClassTable ? "0.5px solid var(--gray-300, #A0AEC0)" : isBordered ? 'none' : 'none',
                              borderLeft: customClassTable && index == 0 ? "0.5px solid var(--gray-300, #A0AEC0)" : isBordered ? 'none' : 'none',
                              height: customClassTable ? 'auto' : '56px',
                            }}
                            key={entries + index}
                            padding={"0.5em"}
                          >
                            <Box
                              style={{
                                color: '#333',
                                fontFamily: 'Roboto',
                                fontSize: '12px',
                                fontStyle: 'normal',
                                fontWeight: 700,
                                lineHeight: '20px'
                              }}
                              textAlign={'center'}
                            >
                              {
                                entries[1] === "TOTAL" || entries[1] === "-" ? entries[1] :
                                  formatFooterRow?.find((item: any) => item.name === entries[0])
                                    ? formatFooterRow?.find((item: any) => item.name === entries[0])?.format(entries[1]) :
                                    entries[1]
                              }
                            </Box>
                          </Td>
                        )
                      }
                    </Tr>
                  </Tfoot>
                )
              }
            </Table>
          </Box>
        </GridItem>
        <GridItem display={isPaginate ? 'flex' : 'none'}>
          <Grid
            templateColumns={"repeat(6, 1fr)"}
            flexDirection={"row"}
            gap={'24px'}
            mt={'16px'}
            width={'100%'}
          >
            {
              data?.length > 0 &&
              <>
                <GridItem
                  colStart={1}
                  colEnd={isMobile ? 6 : 4}
                  display={'flex'}
                >
                  <SimpleGrid display={'flex'}>
                    <Box>
                      <Select
                        value={table.getState().pagination.pageSize}
                        onChange={e => {
                          table.setPageSize(Number(e.target.value));
                          // setFilterLimit(Number(e.target.value));
                          // setFilterOffset(0);
                          setInit(true);
                          // setIndexPage(0);
                          table.setPageIndex(0)

                          // manejando estado de la tabla desde redux
                          dispatch(setParamsTable({
                            limit: Number(e.target.value),
                            offset: 0,
                            indexPage: 0,
                          }))

                          resetScroll(); // reset scroll
                        }}
                        maxW={'80px'}
                        style={{
                          borderRadius: '6px',
                          border: '0.5px solid var(--gray-500, #718096)',
                          background: customClassTable ? "transparent" : isBordered ? '#E5F0FF' : 'white',
                          color: '#718096',
                          fontFamily: 'Roboto',
                          fontStyle: 'normal',
                          fontWeight: '700',
                        }}
                      >
                        {[10, 20, 50, 100].map(pageSize => (
                          <option key={pageSize} value={pageSize}>
                            {pageSize}
                          </option>
                        ))}
                      </Select>
                    </Box>
                    <Box display={"flex"} alignItems={"center"}>
                      <Text variant={"grayTextMedium"} ml={'12px'}>
                        Mostrando {table.getRowModel().rows.length} de {count} entradas
                      </Text>
                    </Box>
                  </SimpleGrid>
                </GridItem>
                <GridItem
                  display='flex'
                  alignItems={'center'}
                  justifyContent={'flex-end'}
                  gap={'6px'}
                  colStart={4}
                  colEnd={8}
                >
                  {
                    isFilterInputPage &&
                    <Box display={"flex"} alignItems={"center"} gap={"6px"} borderRight={"1px solid #A0AEC0"} pr={"16px"} height={"32px"}>
                      <Text fontWeight={700} fontSize={"14px"} color={"#54595F"}>Página</Text>
                      <Input
                        width={"120px"}
                        backgroundColor={"#fff"}
                        height={"32px"}
                        type="number"
                        min="1"
                        border={"0.5px solid #CBD5E0"}
                        borderRadius={"2px"}
                        padding={"12px"}
                        value={inputPage || ''}
                        onKeyDown={(e) => {
                          // Permitir: Backspace, Delete, Tab, Escape, Enter, Home, End, Arrow keys
                          const allowedKeys = [
                            'Backspace', 'Delete', 'Tab', 'Escape', 'Enter',
                            'Home', 'End', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'
                          ];

                          // Permitir teclas de control (Ctrl+A, Ctrl+C, Ctrl+V, etc.)
                          if (e.ctrlKey || e.metaKey) {
                            return;
                          }

                          // Permitir teclas especiales
                          if (allowedKeys.includes(e.key)) {
                            return;
                          }

                          // Permitir solo números (0-9)
                          if (!/[0-9]/.test(e.key)) {
                            e.preventDefault();
                          }
                        }}
                        onChange={(e) => {
                          const value = Number(e.target.value || 0);
                          if (value >= 1 || e.target.value === '') {
                            setInputPage(value);
                          }
                        }}
                        placeholder={`${pages} páginas`}
                        disabled={pageCountButton.length === 0}
                      />
                      <SearchButton
                        css={{
                          ':hover': {
                            background: '#1A73AD'
                          },
                          ':disabled': {
                            ':hover': {
                              background: '#1A73AD'
                            }
                          },
                          width: '32px',
                          height: '32px',
                        }}
                        className="mr8"
                        onClick={() => {
                          if (Number(inputPage) > pages || Number(inputPage) < 0) {
                            return;
                          }

                          functionActionPagination('specificPage', Number(inputPage));
                        }}
                        disabled={Number(inputPage) > pages || Number(inputPage) < 1 || !inputPage || pageCountButton.length === 0}
                      />
                    </Box>
                  }
                  <IconButton
                    variant={'none'}
                    aria-label='Previous-Page'
                    size={'xs'}
                    onClick={() => {
                      resetScroll(); // reset scroll

                      if (flagPaginationFront) {
                        table.setPageIndex(0)
                        // setIndexPage(0);
                        dispatch(setParamsTable({
                          indexPage: 0,
                        }))
                      } else {
                        functionActionPagination('initialPage');
                      }
                    }}
                    css={{
                      ':disabled': {
                        ':hover': {
                          background: 'transparent !important'
                        }
                      }
                    }}
                    disabled={!table.getCanPreviousPage()}
                    isDisabled={flagPaginationFront ? !table.getCanPreviousPage() : false}
                    icon={<ArrowLeftIcon />}
                    style={{
                      color: '#718096',
                      cursor: 'pointer'
                    }}
                  />
                  <IconButton
                    variant='none'
                    style={{
                      color: '#718096',
                      cursor: 'pointer'
                    }}
                    aria-label='Call Sage'
                    size={'24px'}
                    onClick={() => {
                      resetScroll(); // reset scroll

                      if (flagPaginationFront) {
                        table.previousPage()
                        // setIndexPage(paramsTable.indexPage - 1);

                        dispatch(setParamsTable({
                          indexPage: paramsTable.indexPage - 1,
                        }))
                      } else {
                        functionActionPagination('previousPage');
                      }
                    }}
                    css={{
                      ':disabled': {
                        ':hover': {
                          background: 'transparent !important'
                        }
                      }
                    }}
                    disabled={!table.getCanPreviousPage()}
                    isDisabled={flagPaginationFront ? !table.getCanPreviousPage() : false}
                    icon={<FiChevronLeft />}
                  />
                  {
                    pageCountButton.map((button: any) => {
                      return (
                        <Button
                          size={'lg'}
                          style={{
                            width: '32px',
                            height: '32px',
                            background: (paramsTable.indexPage == button.index ? '#00568E' : 'transparent'),
                            borderRadius: '6px',
                            color: (paramsTable.indexPage == button.index ? '#FFFFFF' : '#718096'),
                            border: (
                              paramsTable.indexPage != button.index
                                ? '0.5px solid var(--gray-500, #718096)'
                                : 'none'),
                            cursor: 'pointer'
                          }}
                          key={'pageCountButton' + button.index}
                          onClick={() => {
                            setInit(true);
                            resetScroll(); // reset scroll
                            if (paramsTable.indexPage === button.index && data)
                              return;
                            if (button.index === 0) {
                              // setIndexPage(button.index);
                              dispatch(setParamsTable({
                                indexPage: button.index,
                              }))
                              table.setPageIndex(0);
                              defineOffset(button.index);
                              return;
                            }
                            if (paramsTable.indexPage != pages) {
                              // setIndexPage(button.index);
                              dispatch(setParamsTable({
                                indexPage: button.index,
                              }))
                              table.setPageIndex(button.index);
                              defineOffset(button.index);
                            }
                          }}
                        >
                          {button.index + 1}
                        </Button>
                      )
                    })
                  }
                  <IconButton
                    variant='none'
                    aria-label='Call Sage'
                    style={{
                      color: '#718096',
                      cursor: 'pointer'
                    }}
                    css={{
                      ':disabled': {
                        ':hover': {
                          background: 'transparent !important'
                        }
                      }
                    }}
                    size='24px'
                    onClick={() => {
                      resetScroll(); // reset scroll

                      if (flagPaginationFront) {
                        table.nextPage()
                        // setIndexPage(paramsTable.indexPage === 0 ? 1 : paramsTable.indexPage + 1);
                        dispatch(setParamsTable({
                          indexPage: paramsTable.indexPage === 0 ? 1 : paramsTable.indexPage + 1,
                        }))
                      } else {
                        functionActionPagination('nextPage');
                      }
                    }}
                    disabled={!table.getCanNextPage()}
                    isDisabled={flagPaginationFront ? !table.getCanNextPage() : false}
                    icon={<FiChevronRight />}
                    mr={2}
                  />
                  <IconButton
                    variant='none'
                    aria-label='Call Sage'
                    size={'xs'}
                    css={{
                      ':disabled': {
                        ':hover': {
                          background: 'transparent !important'
                        }
                      }
                    }}
                    style={{
                      color: '#718096',
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      resetScroll(); // reset scroll

                      if (flagPaginationFront) {
                        table.setPageIndex(table.getPageCount() - 1)
                        // setIndexPage(pages - 1);
                        dispatch(setParamsTable({
                          indexPage: pages - 1,
                        }))
                      } else {
                        functionActionPagination('lastPage');
                      }
                    }}
                    disabled={!table.getCanNextPage()}
                    isDisabled={flagPaginationFront ? !table.getCanNextPage() : false}
                    icon={<ArrowRightIcon />}
                  />
                </GridItem>
              </>
            }
          </Grid>
        </GridItem>
      </Grid >
    </>
  );
};
