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
import { Dispatch, SetStateAction, useEffect, useMemo, useRef, useState } from "react";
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
import { FaFilter } from "react-icons/fa";
import { SearchButton } from "../../Button/SearchButton";

interface TypePersonDataProps {
  onClickTr?: any,
  keyTr?: string,
  isCountFirstColumn?: boolean,
  data: any,
  footerData?: any,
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
  // setFilterSearchUser?: Dispatch<SetStateAction<ParamsUsersProps>>
  setFilterLimit: Dispatch<SetStateAction<number>>
  setFilterOffset: Dispatch<SetStateAction<number>>
  filterLimit: number,
  filterOffset: number,
  indexPage: number;
  setIndexPage: Dispatch<SetStateAction<number>>
  test?: string
  customClass?: string
  customClassTable?: string
  flagPaginationFront?: boolean
  formatPriceRow?: string[]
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
  bgHeaderTableColor?: string,
  colorTextHeaderTableColor?: string,
  bgTableColor?: string,
  stickyFirstColumn?: boolean;
  isFilterInputPage?: boolean;
  isBackPagination?: boolean;
  includeLeafRowsInTotals?: boolean;
}

export const CardWhiteTable = (props: TypePersonDataProps) => {
  const [pageCountButton, setPageCountButton] = useState([]);
  const [canShowFilterButtons, setCanShowFilterButtons] = useState(true);

  const {
    data,
    footerData = {},
    formatPriceRow = [],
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
    setFilterLimit,
    setFilterOffset,
    filterLimit,
    filterOffset,
    indexPage,
    setIndexPage,
    title,
    customClass,
    customClassTable,
    onClickTr,
    keyTr,
    isCountFirstColumn,
    flagPaginationFront = false,
    customTopHeader,
    formatRow,
    formatFooterRow,
    zIndexHeader = 2,
    colorHeaderBg = "#EBF4FC",
    keysTotalized,
    bgHeaderTableColor,
    colorTextHeaderTableColor,
    bgTableColor,
    stickyFirstColumn = false,
    isFilterInputPage = false,
    isBackPagination = false,
    includeLeafRowsInTotals = false,
  } = props;
  const [expanded, setExpanded] = useState<ExpandedState>({})

  const table = useReactTable({
    columns,
    data,
    state: { expanded },
    paginateExpandedRows: false,
    autoResetPageIndex: false,
    onExpandedChange: setExpanded,
    getSubRows: (row: any) =>
      (row as any).subRows ?? undefined,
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

  const scrollableRef = useRef<HTMLDivElement>(null);
  const { isMobile, isTablet } = useDevice();
  const [init, setInit] = useState(false);
  const [inputPage, setInputPage] = useState(0);

  const [isFilterActive, setIsFilterActive] = useState<{ [key: string]: boolean }>({});
  const [isFilterVisible, setIsFilterVisible] = useState<{ [key: string]: boolean }>({});
  const buttonRef = useRef(null);
  const [displayCalendar, setDisplayCalendar] = useState(false);

  const resetScroll = () => {
    if (scrollableRef.current) {
      scrollableRef.current.scrollTop = 0;
    }
  };
  const [pages, setPages] = useState(flagPaginationFront ? table.getPageCount() : Math.ceil(count / filterLimit));

  const defineOffset = (index: number) => {
    if (index == 0) {
      setFilterOffset(0);
      return;
    }
    setFilterOffset((index) * filterLimit);
  }

  useEffect(() => {
    table.setPageSize(filterLimit);
    setInputPage(indexPage + 1);
    if (indexPage === 0) {
      setInputPage(1);
    } else {
      setInputPage(indexPage + 1);
    }

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    table.setPageSize(filterLimit);
  }, [data]);

  useEffect(() => {
    setPages(flagPaginationFront ? table.getPageCount() : Math.ceil(count / filterLimit));
  }, [filterLimit, count, filterOffset, table.getPageCount()])

  useEffect(() => {
    // 1 - [2] - 3
    if (indexPage === 0) {
      setInputPage(1);
    } else {
      setInputPage(indexPage + 1);
    }
  }, [indexPage]);

  useEffect(() => {
    const paginationButtons: any = [];

    // Configuración del rango de botones
    const maxButtons = 3; // Máximo número de botones a mostrar
    const currentPage = indexPage;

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
  }, [data, filterLimit, indexPage, pages]);


  const functionActionPagination = (type: 'lastPage' | 'initialPage' | 'nextPage' | 'previousPage' | 'specificPage', page?: number) => {
    setInit(true);

    if (count <= filterLimit && indexPage + 1 >= pages) {
      return;
    }
    if (type === 'nextPage') {
      if (indexPage === 0 ? 1 : indexPage + 1 <= pages && indexPage < pages - 1) {
        table.nextPage();
        defineOffset(indexPage === 0 ? indexPage + 1 : indexPage + 1);
        setIndexPage(indexPage === 0 ? 1 : indexPage + 1);
        return;
      }
    }
    if (type === 'previousPage') {
      if (indexPage != 0) {
        table.previousPage();
        defineOffset(indexPage - 1);
        setIndexPage(indexPage - 1);
        return;
      }
    }
    if (type === 'initialPage') {
      if (indexPage === 1 ? 1 : indexPage + 1 != 1) {
        table.setPageIndex(0);
        defineOffset(0);
        setIndexPage(0);
        return;
      }
    }
    if (type === 'lastPage') {
      if (indexPage === 0 ? 1 : indexPage + 1 <= pages && indexPage < pages - 1) {
        table.setPageIndex(pages - 1);
        defineOffset(pages - 1);
        setIndexPage(pages - 1);
      }
    }
    if (type === 'specificPage') {
      if(isBackPagination){
        table.setPageIndex(0);
      }else{
        table.setPageIndex(page || 0);
      }
      defineOffset(page || 0);
      setIndexPage(page || 0);
    }
  }

  const handleFilterClick = (header: any) => {
    setIsFilterVisible((prevFilterVisible: any) => ({
      ...prevFilterVisible,
      // Establece todos los valores a false
      ...Object.keys(prevFilterVisible).reduce((acc, key) => ({
        ...acc,
        [key]: false,
      }), {}),
      // Finalmente, establece el filtro actual a true
      [header.id]: !prevFilterVisible[header.id],
    }));
  };

  const handleDocumentClick = (event: any) => {
    if (
      !event.target.closest('.button-filter-table') &&
      !event.target.closest('.container-filter-table') &&
      !event.target.closest('.react-datepicker__month-container') &&
      !event.target.closest('.button-reset-filter-table') &&
      !event.target.closest('.react-datepicker__navigation.react-datepicker__navigation--previous') &&
      !event.target.closest('.react-datepicker__navigation.react-datepicker__navigation--next')
    ) {
      setIsFilterVisible((prevFilterVisible) => ({
        ...Object.keys(prevFilterVisible).reduce((acc, key) => ({
          ...acc,
          [key]: false,
        }), {}),
      }));
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsFilterVisible((prevFilterVisible) => ({
        ...Object.keys(prevFilterVisible).reduce(
          (acc, key) => ({
            ...acc,
            [key]: false,
          }),
          {}
        ),
      }));
    }
  };

  useEffect(() => {
    if (flagPaginationFront) {
      setIndexPage(0)
    }
  }, [table.getFilteredRowModel()])

  useEffect(() => {
    const scrollableElement = scrollableRef.current;

    const updateFilterAvailabilityOnScroll = () => {
      if (stickyFirstColumn && scrollableElement) {
        if (scrollableElement.scrollLeft > 0) {
          // Cierra todos los filtros si hay scroll horizontal y stickyFirstColumn es true
          setIsFilterVisible(prevFilters => {
            const updatedFilters: { [key: string]: boolean } = {};
            for (const key in prevFilters) {
              if (Object.prototype.hasOwnProperty.call(prevFilters, key)) {
                updatedFilters[key] = false;
              }
            }
            return updatedFilters;
          });
          // Deshabilita la visualización/activación de nuevos filtros
          setCanShowFilterButtons(false);
          // Asegura que el calendario se cierre si estaba abierto
          setDisplayCalendar(false);
        } else {
          // Scroll en el inicio, habilita filtros
          setCanShowFilterButtons(true);
        }
      } else {
        // Si stickyFirstColumn no está activo o no hay elemento de scroll, los filtros están habilitados
        setCanShowFilterButtons(true);
      }
    };

    // Ejecutar al montar/actualizar para el estado inicial y cambios en stickyFirstColumn
    updateFilterAvailabilityOnScroll();

    if (scrollableElement) {
      scrollableElement.addEventListener('scroll', updateFilterAvailabilityOnScroll, { passive: true });
    }

    return () => {
      if (scrollableElement) {
        scrollableElement.removeEventListener('scroll', updateFilterAvailabilityOnScroll);
      }
    };
  }, [stickyFirstColumn]); // Dependencia principal

  /* ──────────────────  Totales dinámicos por página (footer) ───────────────── */
  /* ───────── 1. Mapa { key ➜ operación } ───────── */
  const totalMeta = useMemo<Record<string, 'sum' | 'avg' | 'total' | 'total volumen' | ''>>(() => {
    const meta: Record<string, any> = {};

    // A) lo que marques en <Column meta={{ total: 'sum' | 'avg' | … }}>
    columns.forEach((c: any) => {
      const op = (c.meta?.total ?? '').toString().toLowerCase(); // ej. "sum", "avg"
      const key = c.id ?? c.accessorKey;
      if (key) meta[key] = op as any;
    });

    // B) claves que vengan por props → asúmelas como "sum" (compatibilidad)
    (keysTotalized ?? []).forEach(k => { if (k) meta[k] = 'sum'; });

    return meta;
  }, [columns, keysTotalized]);

  /* ───────── 2. Totales (scope configurable) ───────── */
  const footerFrontMemo = useMemo(() => {
    // 1) ids de columnas visibles (incluye las que el usuario haya ocultado/mostrado)
    const visibleIds = table
      .getVisibleFlatColumns()
      .map(c => c.id);

    // 2) estructuras auxiliares
    const sum: Record<string, number> = {};
    const count: Record<string, number> = {};
    visibleIds.forEach(k => {
      sum[k] = 0;
      count[k] = 0;
    });

    // 3) elegir filas según el flag includeLeafRowsInTotals
    const rowsForTotals = includeLeafRowsInTotals
      ? table.getFilteredRowModel().flatRows.filter(r => !r.subRows?.length)
      : table.getRowModel().flatRows;

    // 4) recorrer SOLO las columnas visibles
    rowsForTotals.forEach(r =>
      visibleIds.forEach(k => {
        const op = totalMeta[k];
        if (op === 'sum' || op === 'avg') {
          const v = r.original?.[k];
          if (typeof v === 'number' && !Number.isNaN(v)) {
            sum[k] += v;
            count[k] += 1;
          }
        }
      })
    );

    // 5) resolver resultado
    const out: Record<string, string | number> = {};
    visibleIds.forEach(k => {
      switch (totalMeta[k]) {
        case 'sum':
          out[k] = sum[k];
          break;
        case 'avg':
          out[k] = count[k] ? sum[k] / count[k] : 0;
          break;
        case 'total':
          out[k] = 'Total';
          break;
        case 'total volumen':
          out[k] = 'Total Volumen';
          break;
        default:
          out[k] = '';
      }
    });

    return out;
  }, [
    table.getState().pagination.pageIndex,
    table.getState().pagination.pageSize,
    table.getRowModel().rows,
    table.getState().columnVisibility, // importante cuando se ocultan columnas
    includeLeafRowsInTotals,           // flag que cambia el alcance
    totalMeta,
  ]);

  /* ───────── 3. Mezcla con cualquier pie estático (si lo usas) ───────── */
  const mergedFooter = { ...footerFrontMemo, ...footerData };

  const hasTotals = useMemo(() => {
    return Object.values(totalMeta).some(op => op === 'sum' || op === 'avg' || op === 'total');
  }, [totalMeta]);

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
                  typeFilter === 'currencyAssignment' ||
                  typeFilter === 'traceability' ||
                  typeFilter === 'banks' ||
                  typeFilter === 'toptable' ||
                  typeFilter === 'excelDownload' ? true : false}
              typeFilter={typeFilter}
              setLoading={setLoading}
              setFilterSearchUser={setFilterSearchUser}
              setFilterOffset={setFilterOffset}
              filterLimit={filterLimit}
              filterOffset={filterOffset}
              setInit={init}
              setIndexPage={setIndexPage}
              indexPage={indexPage}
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
            bg={bgTableColor}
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
                          color={header.textColor ? header.textColor : '#A0AEC0'}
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
                          <Box display={"flex"} alignItems={"center"} justifyContent={"center"}>
                            {
                              header.tooltip &&
                              <Tooltip label={header.tooltipValue} title={header.tooltipTitle} bg="transparent" boxShadow={"none"} placement={header.tooltipPlacement}>
                                <button style={{ fontSize: "16px", marginRight: "4px" }}>
                                  <RiInformation2Line />
                                </button>
                              </Tooltip>
                            }
                            {
                              header.name
                            }
                          </Box>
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
                      {headerGroups.headers.map((header: any, index: any) => {
                        const filterVariant = header.column.columnDef.meta?.filterVariant || "";
                        const sortColumn = header.column.columnDef.meta?.sort || false;
                        const isTooltip = header.column.columnDef.meta?.tooltip || false;
                        const tooltipValue = header.column.columnDef.meta?.tooltipValue || false;

                        return (
                          <Th
                            borderColor="transparent"
                            textAlign={'center'}
                            key={header.id}
                            colSpan={header.colSpan}
                            position={stickyFirstColumn && index === 0 ? "sticky" : "relative"}
                            left={stickyFirstColumn && index === 0 ? 0 : undefined}
                            zIndex={
                              isFilterVisible[header.id]
                                ? 500
                                : stickyFirstColumn && index === 0
                                  ? (zIndexHeader + 1)
                                  : zIndexHeader
                            }
                            bg={stickyFirstColumn && index === 0 ? (bgHeaderTableColor) : bgHeaderTableColor}
                            borderTopLeftRadius={index === 0 ? '10px' : '0px'}
                            borderTopRightRadius={index === headerGroups.headers.length - 1 ? '10px' : '0px'}
                            style={{
                              fontSize: '12px',
                              fontStyle: 'normal',
                              fontWeight: 700,
                              lineHeight: '20px',
                              color: colorTextHeaderTableColor ? colorTextHeaderTableColor : "#A0AEC0",
                              border: isBordered ? '0.5px solid var(--gray-300, #CBD5E0)' : '',
                              borderRight:
                                customClassTable && index !== (headerGroups.headers.length - 1) && !(stickyFirstColumn && index === 0)
                                  ? "0.5px solid var(--gray-300, #A0AEC0)"
                                  : isBordered
                                    ? 'none'
                                    : 'none',
                              borderLeft:
                                stickyFirstColumn && index === 0
                                  ? 'none'
                                  : customClassTable && index !== 0
                                    ? "0.5px solid var(--gray-300, #A0AEC0)"
                                    : isBordered
                                      ? 'none'
                                      : 'none',
                              borderTop: isBordered ? 'none' : 'none',
                              height: customClassTable ? '32px' : '64px',
                              backdropFilter: stickyFirstColumn && index === 0 && !displayCalendar && !isFilterVisible[header.id] ? 'blur(8px)' : 'none',
                              WebkitBackdropFilter: stickyFirstColumn && index === 0 && !displayCalendar && !isFilterVisible[header.id] ? 'blur(8px)' : 'none',
                            }}
                          >
                            {header.isPlaceholder ? null : (
                              <>
                                <Box
                                  display={"flex"}
                                  alignItems={"center"}
                                  justifyContent={"center"}
                                  position="relative"
                                  zIndex={1}
                                >
                                  {(isCountFirstColumn && index === 0) && (
                                    <Box padding={"0.5em"} mr={"0.5em"} fontWeight={700} color={"#333"} borderRight={"0.5px solid var(--gray-300, #CBD5E0)"} minWidth={"40px"}>
                                    </Box>
                                  )}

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
                                  {header.column.getCanFilter() && filterVariant && (
                                    <Box>
                                      <Button
                                        ref={buttonRef}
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
                                        onClick={() => handleFilterClick(header)}
                                        isDisabled={stickyFirstColumn && index === 0 && !canShowFilterButtons}
                                        display={stickyFirstColumn && index === 0 && !canShowFilterButtons ? "none" : "block"}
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
                                        display={isFilterVisible[header.id] ? "block" : "none"}
                                        minW={"200px"}
                                        borderRadius={"4px"}
                                        padding={"10px 15px"}
                                        style={{
                                          opacity: isFilterVisible[header.id] ? 1 : 0,
                                          zIndex: isFilterVisible[header.id] ? 1000 : -10,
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
                                  )}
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
                  <Tbody
                    className={customClass}
                    position={"relative"}
                    zIndex={displayCalendar ? 0 : 1}
                    border={isBordered ? '1px solid #CBD5E0' : 'none'}
                    borderRadius={isBordered ? '16px' : '0px'}
                  >
                    {table.getRowModel().rows.map((row: any, rowIndex: number) => (
                      <Tr
                        key={row.id + '-' + rowIndex}
                        css={{
                          ":hover": {
                            backgroundColor: '#EDF2F7'
                          },
                        }}
                        className="hover-hover hover-row"
                      >
                        {
                          row.getVisibleCells().map((cell: any, cellIndex: number) => {
                            /* dentro del map de celdas */
                            const isSummary = cell.column.columnDef.meta?.rowSpanOnParent
                            const isParent = row.depth === 0

                            if (isSummary && !isParent) return null   // hijas: no pintan nada

                            const countVisibleDescendants = (r: any): number =>
                              !r.getIsExpanded() || !(r.subRows?.length)
                                ? 0
                                : r.subRows.reduce(
                                  (acc: number, sr: any) => acc + 1 + countVisibleDescendants(sr),
                                  0,
                                );
                            const visibleLeafs = countVisibleDescendants(row);

                            const rowSpan = isSummary && isParent ? 1 + visibleLeafs : undefined

                            return (
                              <Td
                                rowSpan={rowSpan}
                                style={{
                                  border: isBordered || customClassTable ? '0.5px solid var(--gray-300, #CBD5E0)' : '',
                                  borderRight: customClassTable && !(stickyFirstColumn && cellIndex === 0) ? "0.5px solid var(--gray-300, #CBD5E0)" : (isBordered ? 'none' : 'none'),
                                  borderLeft: customClassTable && cellIndex === 0 && !stickyFirstColumn ? "0.5px solid var(--gray-300, #CBD5E0)" : (stickyFirstColumn && cellIndex === 0 ? 'none' : (isBordered ? 'none' : 'none')),
                                  height: customClassTable ? 'auto' : '56px',
                                  whiteSpace: customClassTable ? 'nowrap' : 'normal',
                                  position: stickyFirstColumn && cellIndex === 0 ? "sticky" : "relative",
                                  left: stickyFirstColumn && cellIndex === 0 ? 0 : undefined,
                                  background: bgTableColor,
                                  zIndex: stickyFirstColumn && cellIndex === 0 ? 2 : 1, // Aumentamos el z-index para asegurar que esté por encima
                                  backdropFilter: stickyFirstColumn && cellIndex === 0 && !displayCalendar && !isFilterVisible[cell.column.id] ? 'blur(8px)' : 'none', // Agregamos un efecto de blur
                                  WebkitBackdropFilter: stickyFirstColumn && cellIndex === 0 && !displayCalendar && !isFilterVisible[cell.column.id] ? 'blur(8px)' : 'none', // Para soporte Safari
                                }}
                                padding={"0px"}
                                key={cell.id + '-' + rowIndex + '-' + cellIndex}
                              >
                                {
                                  (isCountFirstColumn && cellIndex === 0) ? (
                                    <Box
                                      style={{
                                        color: '#333',
                                        fontSize: '12px',
                                        fontWeight: cellIndex === 0 && typeFilter === 'toptable' ? 700 : 400,
                                        lineHeight: '20px'
                                      }}
                                      textAlign={'center'}
                                      ml={cell.column.id === keyTr ? "30px" : "0px"}
                                      mr={cell.column.id === keyTr ? "10px" : "0px"}
                                      display={"flex"}
                                    >
                                      <Box padding={"0.5em"} mr={"0.5em"} fontWeight={700} color={"#333"} borderRight={"0.5px solid var(--gray-300, #CBD5E0)"} minWidth={"40px"}>
                                        {(indexPage * filterLimit) + rowIndex + 1}
                                      </Box>

                                      {
                                        formatRow?.find((item: any) => item.name === cell.column.id)
                                          ? formatRow?.find((item: any) => item.name === cell.column.id)?.format(cell.getValue())
                                          : formatPriceRow?.find((item: string) => item === cell.column.id)
                                            ? typeof cell.getValue() === 'number' ? cell.getValue().toLocaleString('es-VE', {
                                              minimumFractionDigits: 2,
                                              maximumFractionDigits: 2,
                                            }) : cell.getValue()
                                            : flexRender(cell.column.columnDef.cell, cell.getContext())
                                      }
                                    </Box>
                                  ) : <Box
                                    padding={"0.5em"}
                                    style={{
                                      color: '#333',
                                      fontSize: '12px',
                                      fontWeight: cellIndex === 0 && typeFilter === 'toptable' ? 700 : 400,
                                      lineHeight: '20px'
                                    }}
                                    textAlign={'center'}
                                    ml={cell.column.id === keyTr ? "30px" : "0px"}
                                    mr={cell.column.id === keyTr ? "10px" : "0px"}
                                  >
                                    {
                                      formatRow?.find((item: any) => item.name === cell.column.id)
                                        ? formatRow?.find((item: any) => item.name === cell.column.id)?.format(cell.getValue())
                                        : formatPriceRow?.find((item: string) => item === cell.column.id)
                                          ? typeof cell.getValue() === 'number' ? cell.getValue().toLocaleString('es-VE', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                          }) : cell.getValue()
                                          : flexRender(cell.column.columnDef.cell, cell.getContext())
                                      }
                                  </Box>
                                }
                                {
                                  cell.column.id === keyTr ? (
                                    <Box className="floating-button"
                                      padding={"0.5em"}

                                    >
                                      <Tooltip
                                        id="tooltipCharts"
                                        placement="top"
                                        label={"Detalle del Cliente"}
                                      >
                                        <IconButton
                                          height={"1.5rem"}
                                          fontSize={"18px"}
                                          minWidth={"2rem"}
                                          onClick={() => onClickTr(row.original[keyTr || ""])}
                                          color={"#2B73A3"}
                                          aria-label="Detalle del Cliente">
                                          <RiExternalLinkFill />
                                        </IconButton>
                                      </Tooltip>
                                    </Box>
                                  ) : null
                                }
                              </Td>
                            )
                          }
                          )
                        }
                      </Tr>
                    ))}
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
                Object.entries(mergedFooter).length > 1 && hasTotals && (
                  <Tfoot position={'sticky'} bottom={"-1px"} zIndex={20}>
                    <Tr background={"#cbd5e0"}>
                      {
                        Object.entries(mergedFooter).map((entries: any, index: number) =>
                          <Td
                            style={{
                              border: isBordered || customClassTable ? '0.5px solid var(--gray-300, #CBD5E0)' : '',
                              borderRight: customClassTable ? "0.5px solid var(--gray-300, #CBD5E0)" : isBordered ? 'none' : 'none',
                              borderLeft: customClassTable && index == 0 ? "0.5px solid var(--gray-300, #CBD5E0)" : isBordered ? 'none' : 'none',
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
                                    entries[1].toLocaleString('es-VE', {
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2,
                                    })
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
                          setFilterLimit(Number(e.target.value));
                          setFilterOffset(0);
                          setInit(true);
                          setIndexPage(0);
                          table.setPageIndex(0)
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
                        value={inputPage || ''}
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

                          functionActionPagination('specificPage', Number(inputPage) - 1);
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
                        setIndexPage(0);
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
                        setIndexPage(indexPage - 1);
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
                            background: (indexPage == button.index ? '#00568E' : 'transparent'),
                            borderRadius: '6px',
                            color: (indexPage == button.index ? '#FFFFFF' : '#718096'),
                            border: (
                              indexPage != button.index
                                ? '0.5px solid var(--gray-500, #718096)'
                                : 'none'),
                            cursor: 'pointer'
                          }}
                          key={'pageCountButton' + button.index}
                          onClick={() => {
                            setInit(true);
                            resetScroll(); // reset scroll

                            if (indexPage === button.index && data)
                              return;
                            if (button.index === 0) {
                              setIndexPage(button.index);
                              table.setPageIndex(0);
                              defineOffset(button.index);
                              return;
                            }
                            if (indexPage != pages) {
                              setIndexPage(button.index);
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
                        setIndexPage(indexPage === 0 ? 1 : indexPage + 1);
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
                        setIndexPage(pages - 1);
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
