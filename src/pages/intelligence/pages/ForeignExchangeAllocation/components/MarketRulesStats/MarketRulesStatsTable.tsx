import { CardWhiteTable } from '@/pages/intelligence/components/Commons/Tables/components/CardWhiteTable';
import { initialParamsModalMarketRulesStats, setParamsModalMarketRulesStats } from '@/store/slices/currencyAllocation/marketRulesStats';
import { useAppDispatch, useAppSelector } from '@/store/slices/hooks/hookStore';
import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Divider, Icon, Text, useDisclosure } from '@chakra-ui/react';
import moment from 'moment';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { IoList } from 'react-icons/io5';
import { LayerDetailModal } from '../ComplianceDetailByLayerExchangeDesk/LayerDetailModal';
import { getMarketRulesStatsColumns, MarketRulesStatsRow } from './MarketRulesStatsColumns';
import { getMarketRulesStatsModalColumn } from './MarketRulesStatsModalColumn';

// --- Configuraciones de la Tabla (constantes que permanecen aquí) ---
const numberFormat = (min: number, max: number) => (amount: number | undefined) =>
    (amount !== undefined && amount !== null) ? amount.toLocaleString('es-VE', { minimumFractionDigits: min, maximumFractionDigits: max }) : '0';

const customTopHeaderMarketRules = [
    { start: 1, end: 6, name: "Cumplen Reglas Mercado", color: "#239F95" },
    { start: 7, end: 12, name: "Clientes que no han importado", color: "#29668B" },
    { start: 13, end: 18, name: "Clientes que han importado", color: "#77387D" },
    { start: 19, end: 24, name: "En deuda con el SENIAT", color: "#C73F65" },
    {
        start: 25, end: 29, name: "Volumen total", color: "#718096",
        tooltip: true,
        tooltipValue: <Box
            bg={"#F7FAFC"}
            color={"#333"}
            maxW="260px"
            p={"16px"}
            borderRadius="8px"
            boxShadow="md"
        >
            <Text
                fontWeight="700"
                fontSize="16px"
                textAlign="center"
                mb={"10px"}
            >
                Nota aclaratoria
            </Text>

            <Text fontStyle={"normal"} fontWeight={400} fontSize="14px" lineHeight="1.4" mb={3}>
                El volumen total se calcula a partir de las asignaciones
                realizadas a clientes que cumplen con las reglas del mercado
                y/o están en deuda con el SENIAT.
            </Text>

            <Text fontStyle={"normal"} fontWeight={400} fontSize="14px" lineHeight="1.4">
                Los clientes que han o no importado pueden pertenecer a uno
                o ambos grupos, por lo que sus porcentajes no son excluyentes.
            </Text>
        </Box>,
        tooltipBg: "#F7FAFC",
        tooltipColor: "#333",
        tooltipPadding: "20px"
    },
];

const generalTotalizedKeysMarketRules = [
    "TOTAL",
    // 1. Cumplen con las reglas del mercado
    "compliantClientCount",
    "compliantTransactionCount",
    "compliantAmount",
    "compliantCounterValueBs",
    "",
    "",
    // 2. Clientes que No han importado
    "nonCompliantNoDebtNoImportsClientCount",
    "nonCompliantNoDebtNoImportsTransactionCount",
    "nonCompliantNoDebtNoImportsAmount",
    "nonCompliantNoDebtNoImportsCounterValueBs",
    "",
    "",
    // 3. Clientes que han importado
    "compliantNoDebtImportsClientCount",
    "compliantNoDebtImportsTransactionCount",
    "compliantNoDebtImportsAmount",
    "compliantNoDebtImportsCounterValueBs",
    "",
    "",
    // 4. Clientes en deuda con SENIAT
    "nonCompliantWithSeniatDebtClientCount",
    "nonCompliantWithSeniatDebtTransactionCount",
    "nonCompliantWithSeniatDebtAmount",
    "nonCompliantWithSeniatDebtCounterValueBs",
    "",
    "",
    "totalClients",
    "totalTransactionCount",
    "totalAmount",
    "totalCounterValueBs", ""
];

// Formateadores para el pie de página si CardWhiteTable los usa, o para la fila si no se hace en getMarketRulesStatsColumns
const formattersMarketRules = [
    { name: "exchangeRateCompliant", format: numberFormat(2, 2) },
    // 1. Cumplen con las reglas del mercado
    { name: "compliantClientCount", format: numberFormat(0, 0) },
    { name: "compliantTransactionCount", format: numberFormat(0, 0) },
    { name: "compliantAmount", format: numberFormat(2, 2) },
    { name: "compliantCounterValueBs", format: numberFormat(2, 2) },
    { name: "compliantPercentage", format: (value: number) => `${numberFormat(2, 2)(value)} ${value ? "%" : ""}` },
    { name: "compliantExchangeRate", format: numberFormat(2, 2) },

    // 2. Clientes que No han importado
    { name: "nonCompliantNoDebtNoImportsClientCount", format: numberFormat(0, 0) },
    { name: "nonCompliantNoDebtNoImportsTransactionCount", format: numberFormat(0, 0) },
    { name: "nonCompliantNoDebtNoImportsAmount", format: numberFormat(2, 2) },
    { name: "nonCompliantNoDebtNoImportsCounterValueBs", format: numberFormat(2, 2) },
    { name: "nonCompliantNoDebtNoImportsPercentage", format: (value: number) => `${numberFormat(2, 2)(value)} ${value ? "%" : ""}` },
    { name: "exchangeRateNonCompliantNoDebtNoImports", format: numberFormat(2, 2) },

    // 3. Clientes que han importado
    { name: "compliantNoDebtImportsClientCount", format: numberFormat(0, 0) },
    { name: "compliantNoDebtImportsTransactionCount", format: numberFormat(0, 0) },
    { name: "compliantNoDebtImportsAmount", format: numberFormat(2, 2) },
    { name: "compliantNoDebtImportsCounterValueBs", format: numberFormat(2, 2) },
    { name: "compliantNoDebtImportsPercentage", format: (value: number) => `${numberFormat(2, 2)(value)} ${value ? "%" : ""}` },
    { name: "exchangeRateCompliantNoDebtImports", format: numberFormat(2, 2) },

    // 4. Clientes en deuda con SENIAT
    { name: "nonCompliantWithSeniatDebtClientCount", format: numberFormat(0, 0) },
    { name: "nonCompliantWithSeniatDebtTransactionCount", format: numberFormat(0, 0) },
    { name: "nonCompliantWithSeniatDebtAmount", format: numberFormat(2, 2) },
    { name: "nonCompliantWithSeniatDebtCounterValueBs", format: numberFormat(2, 2) },
    { name: "nonCompliantWithSeniatDebtPercentage", format: (value: number) => `${numberFormat(2, 2)(value)} ${value ? "%" : ""}` },
    { name: "exchangeRateNonCompliantWithSeniatDebt", format: numberFormat(2, 2) },
    { name: "totalClients", format: numberFormat(0, 0) },
    { name: "totalTransactionCount", format: numberFormat(0, 0) },
    { name: "totalAmount", format: numberFormat(2, 2) },
    { name: "totalCounterValueBs", format: numberFormat(2, 2) },
    { name: "totalPercentage", format: (value: number) => `${numberFormat(2, 2)(value)} ${value ? "%" : ""}` },
    { name: "totalExchangeRate", format: numberFormat(2, 2) },
];

const formatFooterRow = [
    { name: "operationDate", format: () => "Total" },
    ...formattersMarketRules,
];

interface MarketRulesStatsTableProps {
    filterLimit: number;
    filterOffset: number;
    indexPage: number;
    setFilterLimit: Dispatch<SetStateAction<number>>;
    setFilterOffset: Dispatch<SetStateAction<number>>;
    setIndexPage: Dispatch<SetStateAction<number>>;
}

export const MarketRulesStatsTable = ({
    filterLimit,
    filterOffset,
    indexPage,
    setFilterLimit,
    setFilterOffset,
    setIndexPage
}: MarketRulesStatsTableProps) => {
    const dispatch = useAppDispatch();
    const {
        marketRulesStats,
        loadingMarketRulesStats,
        currencyAllocationFilterGlobal,
        complianceDetailDailyStats,
        loadingModalDetailStats,
        paramsModalMarketRulesStats,
        marketRulesStatsFilter
    } = useAppSelector((state) => state.currencyAllocation);
    const { selectedTransactionLayer } = useAppSelector(state => state.currencyAllocation);
    const [isExpanded, setIsExpanded] = useState<number>(1);
    const [entityTable, setEntityTable] = useState<MarketRulesStatsRow[]>([]);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [columns, setColumns] = useState<any[]>([]);
    const [, setFilterSearch] = useState({});

    useEffect(() => {
        setColumns(getMarketRulesStatsColumns());
    }, []);

    const viewClientModal = (date: string) => {
        const formatParams = {
            ...initialParamsModalMarketRulesStats,
            ...marketRulesStatsFilter,
            from: moment(date).format('YYYY-MM-DD'),
            to: moment(date).format('YYYY-MM-DD')
        }; 
        
        dispatch(setParamsModalMarketRulesStats({
            ...formatParams,
            title: `Detalle de cumplimiento para la asignación de divisas por fecha de operación - ${selectedTransactionLayer.description}.`,
        }));
        onOpen();
    };

    useEffect(() => {
        if (!marketRulesStats?.dailyStats?.length) {
            setEntityTable([]);
            return;
        }
        const mappedEntity: MarketRulesStatsRow[] = marketRulesStats.dailyStats.map((stat: any) => ({
            dateString: moment(stat.date).format('DD-MM-YYYY'),
            // Fecha Operación
            operationDateJSX: (
                <Box justifyContent={"center"} display={'flex'} alignItems={'center'} gap={1} onClick={() => viewClientModal(stat.date)} cursor={"pointer"}>
                    <Text textAlign={"center"}>{moment(stat.date).format('DD-MM-YYYY')}</Text>
                    <Icon as={IoList} color="#00568E" />
                </Box>
            ),
            // 1. Cumplen con las reglas del mercado
            compliantClientCount: stat.compliant.clientCount,
            compliantTransactionCount: stat.compliant.transactionCount,
            compliantAmount: stat.compliant.amount,
            compliantCounterValueBs: stat.compliant.counterValueBs,
            exchangeRateCompliant: stat.exchangeRate,
            compliantPercentage: stat.compliant.percentage,
            // 2. Clientes que No han importado
            nonCompliantNoDebtNoImportsClientCount: stat.nonCompliantNoDebtNoImports.clientCount,
            nonCompliantNoDebtNoImportsTransactionCount: stat.nonCompliantNoDebtNoImports.transactionCount,
            nonCompliantNoDebtNoImportsAmount: stat.nonCompliantNoDebtNoImports.amount,
            nonCompliantNoDebtNoImportsCounterValueBs: stat.nonCompliantNoDebtNoImports.counterValueBs,
            exchangeRateNonCompliantNoDebtNoImports: stat.exchangeRate,
            nonCompliantNoDebtNoImportsPercentage: stat.nonCompliantNoDebtNoImports.percentage,
            // 2. Clientes que han importado
            compliantNoDebtImportsClientCount: stat.importers?.clientCount,
            compliantNoDebtImportsTransactionCount: stat.importers?.transactionCount,
            compliantNoDebtImportsAmount: stat.importers?.amount,
            compliantNoDebtImportsCounterValueBs: stat.importers?.counterValueBs,
            exchangeRateCompliantNoDebtImports: stat.exchangeRate,
            compliantNoDebtImportsPercentage: stat.importers?.percentage,
            // 3. Clientes en deuda con SENIAT
            nonCompliantWithSeniatDebtClientCount: stat.nonCompliantWithSeniatDebt.clientCount,
            nonCompliantWithSeniatDebtTransactionCount: stat.nonCompliantWithSeniatDebt.transactionCount,
            nonCompliantWithSeniatDebtAmount: stat.nonCompliantWithSeniatDebt.amount,
            nonCompliantWithSeniatDebtCounterValueBs: stat.nonCompliantWithSeniatDebt.counterValueBs,
            exchangeRateNonCompliantWithSeniatDebt: stat.exchangeRate,
            nonCompliantWithSeniatDebtPercentage: stat.nonCompliantWithSeniatDebt.percentage,
            // 4. Volumen total
            totalClients: stat.totalClients,
            totalTransactionCount: stat.compliant.transactionCount + stat.nonCompliantWithSeniatDebt.transactionCount,
            totalAmount: stat.totalAmount,
            totalCounterValueBs: stat.totalCounterValueBs,
            totalPercentage: stat.nonCompliantWithSeniatDebt.percentage + stat.compliant.percentage
        }));
        setEntityTable(mappedEntity);
    }, [marketRulesStats, currencyAllocationFilterGlobal.transactionType]);

    return (
        <Box>
            <Accordion defaultIndex={[0]} allowToggle onChange={(e: number) => setIsExpanded(e)}>
                <AccordionItem border={"none"}>
                    <AccordionPanel padding={0}>
                        <Divider
                            width="100%"
                            border="1px #A0AEC0 solid"
                            boxSizing="border-box"
                            my={"24px"}
                        />
                        {columns.length > 0 && (
                            <CardWhiteTable
                                data={entityTable}
                                columns={columns}
                                keysTotalized={generalTotalizedKeysMarketRules}
                                formatRow={formattersMarketRules}
                                formatFooterRow={formatFooterRow}
                                minHeight="auto"
                                border="16px"
                                typeFilter="none"
                                setFilterSearchUser={setFilterSearch}
                                isPaginate={true}
                                count={entityTable.length}
                                customClassTable={"table-custom-2"}
                                flagPaginationFront={true}
                                setFilterLimit={setFilterLimit}
                                setFilterOffset={setFilterOffset}
                                filterLimit={filterLimit}
                                filterOffset={filterOffset}
                                indexPage={indexPage}
                                setIndexPage={setIndexPage}
                                customTopHeader={customTopHeaderMarketRules}
                                loading={loadingMarketRulesStats}
                                stickyFirstColumn={true}
                                isFilterInputPage={true}
                            />
                        )}
                    </AccordionPanel>
                    <AccordionButton
                        borderRadius={"8px"}
                        border={"1px solid #CBD5E0"}
                        width={"auto"}
                        margin={"24px auto 0"}
                        fontSize={"16px"}
                        fontWeight={700}
                        color={"#54595F"}
                    >
                        <Box as="span" flex="1" textAlign="left" >
                            {isExpanded === -1 ? "Ver detalle" : "Ocultar detalle"}
                        </Box>
                        <AccordionIcon />
                    </AccordionButton>
                </AccordionItem>
            </Accordion>
            <LayerDetailModal
                isOpen={isOpen}
                onClose={() => {
                    onClose()
                    dispatch(setParamsModalMarketRulesStats(initialParamsModalMarketRulesStats))
                }}
                typeParams="stats"
                columns={getMarketRulesStatsModalColumn}
                setParamsModalDetail={setParamsModalMarketRulesStats}
                paramsModalDetail={paramsModalMarketRulesStats}
                complianceDetailDaily={complianceDetailDailyStats}
                loadingModalDetail={loadingModalDetailStats}
            />
        </Box>
    );
}; 