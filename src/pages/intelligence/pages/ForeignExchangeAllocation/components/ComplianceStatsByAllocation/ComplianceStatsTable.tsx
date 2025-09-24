import { CardWhiteTable } from "@/pages/intelligence/components/Commons/Tables/components/CardWhiteTable";
import { initialParamsModalDetailStats, setParamsModalDetailStats } from "@/store/slices/currencyAllocation/complianceStats";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Divider, Icon, Text, useDisclosure } from "@chakra-ui/react";
import moment from "moment";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { IoList } from "react-icons/io5";
import { LayerDetailModal } from "../ComplianceDetailByLayerExchangeDesk/LayerDetailModal";
import { getComplianceStatsColumns } from "./ComplianceStatsColumns";
import { getComplianceStatsModalColumn } from "./ComplianceStatsModalColumn";

const generalTotalizedTable = [
    "TOTAL",
    "nonComplaintQuantity",
    "nonComplaintTransactionCount",
    "nonComplaintAmount",
    "nonComplaintCounter",
    "",
    "",
    "complaintQuantity",
    "complaintTransactionCount",
    "complaintAmount",
    "complaintCounter",
    "",
    "",
    "quantity",
    "transactionCount",
    "amount",
    "counter",
    "",
    ""
]

const numberFormat = (min: number, max: number) =>
    (amount: number) => amount.toLocaleString('es-VE', { minimumFractionDigits: min, maximumFractionDigits: max });

const sharedFormats = [
    { name: "complaintQuantity", format: numberFormat(0, 0) },
    { name: "complaintTransactionCount", format: numberFormat(0, 0) },
    { name: "complaintAmount", format: numberFormat(2, 2) },
    { name: "complaintCounter", format: numberFormat(2, 2) },
    { name: "complaintPercentage", format: (value: number) => `${numberFormat(2, 2)(value)} ${value ? "%" : ""}` },
    { name: "complaintBcvRate", format: numberFormat(2, 2) },
    { name: "nonComplaintQuantity", format: numberFormat(0, 0) },
    { name: "nonComplaintTransactionCount", format: numberFormat(0, 0) },
    { name: "nonComplaintAmount", format: numberFormat(2, 2) },
    { name: "nonComplaintCounter", format: numberFormat(2, 2) },
    { name: "nonComplaintPercentage", format: (value: number) => `${numberFormat(2, 2)(value)} ${value ? "%" : ""}` },
    { name: "nonComplaintBcvRate", format: numberFormat(2, 2) },
    { name: "quantity", format: numberFormat(0, 0) },
    { name: "transactionCount", format: numberFormat(0, 0) },
    { name: "amount", format: numberFormat(2, 2) },
    { name: "counter", format: numberFormat(2, 2) },
    { name: "percentage", format: (value: number) => `${numberFormat(2, 2)(value)} ${value ? "%" : ""}` },
    { name: "bcvRate", format: numberFormat(2, 2) },
];

const formatRow = sharedFormats;
const formatFooterRow = [
    { name: "operationDate", format: () => "Total" },
    ...sharedFormats,
];

interface ComplianceStatsTableProps {
    filterLimit: number;
    filterOffset: number;
    indexPage: number;
    setFilterLimit: Dispatch<SetStateAction<number>>;
    setFilterOffset: Dispatch<SetStateAction<number>>;
    setIndexPage: Dispatch<SetStateAction<number>>;
}

export const ComplianceStatsTable = ({
    filterLimit,
    filterOffset,
    indexPage,
    setFilterLimit,
    setFilterOffset,
    setIndexPage
}: ComplianceStatsTableProps) => {
    const [isExpanded, setIsExpanded] = useState<number>(1);
    const [entityTable, setEntityTable] = useState<any[]>([]);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const { loadingComplianceStats, complianceStats, paramsModalDetailStats, complianceDetailDailyStats, loadingModalDetailStats, complianceByStatsFilter } = useAppSelector(state => state.currencyAllocation);
    const dispatch = useAppDispatch();
    const [, setFilterSearch] = useState({});
    const { selectedTransactionLayer } = useAppSelector(state => state.currencyAllocation);

    const customTopHeader = [
        {
            start: 1,
            end: 6,
            name: "Porcentaje de clientes que no cumplen",
            color: "#F56565"
        },
        {
            start: 7,
            end: 12,
            name: "Porcentaje de clientes que cumplen",
            color: "#48BB78"
        },
        {
            start: 13,
            end: 18,
            name: `Total de asignación de ${selectedTransactionLayer.description} cumplan o no cumplan`,
            color: "#718096"
        },
    ]

    const processTableData = (data: any) => {
        if (!data?.dailyStats?.length) return [];

        return data.dailyStats.map((stat: any) => ({
            dateString: moment(stat.date).format('DD-MM-YYYY'),
            operationDateJSX: (
                <Box justifyContent={"center"} display={'flex'} alignItems={'center'} gap={1} onClick={() => viewClientModal(stat.date)} cursor={"pointer"}>
                    <Text textAlign={"center"}>{moment(stat.date).format('DD-MM-YYYY')}</Text>
                    <Icon as={IoList} color="#00568E" />
                </Box>
            ),
            // Datos de clientes que no cumplen (non-compliant)
            nonComplaintQuantity: stat.nonCompliant.clientCount,
            nonComplaintTransactionCount: stat.nonCompliant.transactionCount,
            nonComplaintAmount: stat.nonCompliant.amount,
            nonComplaintCounter: stat.nonCompliant.counterValueBs,
            nonComplaintBcvRate: stat.exchangeRate,
            nonComplaintPercentage: stat.nonCompliant.percentage,
            // Datos de clientes que cumplen (compliant)
            complaintQuantity: stat.compliant.clientCount,
            complaintTransactionCount: stat.compliant.transactionCount,
            complaintAmount: stat.compliant.amount,
            complaintCounter: stat.compliant.counterValueBs,
            complaintBcvRate: stat.exchangeRate,
            complaintPercentage: stat.compliant.percentage,
            // Totales
            quantity: stat.totalClients,
            transactionCount: stat.compliant.transactionCount + stat.nonCompliant.transactionCount,
            amount: stat.totalAmount,
            counter: stat.totalCounterValueBs,
            bcvRate: stat.exchangeRate,
            percentage: stat.nonCompliant.percentage + stat.compliant.percentage
        }));
    };

    useEffect(() => {
        const mappedEntity = processTableData(complianceStats);
        setEntityTable(mappedEntity)
    }, [complianceStats]);

    const viewClientModal = (date: string) => {
        const formatParams = {
            ...initialParamsModalDetailStats,
            ...complianceByStatsFilter      ,
            from: moment(date).format('YYYY-MM-DD'),
            to: moment(date).format('YYYY-MM-DD')
        }

        dispatch(setParamsModalDetailStats({
            ...formatParams,
            title: `Detalle de cumplimiento para la asignación de divisas por fecha de operación - ${selectedTransactionLayer.description}.`,
        }))
        onOpen();
    }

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
                        <CardWhiteTable
                            data={entityTable}
                            columns={getComplianceStatsColumns()}
                            keysTotalized={generalTotalizedTable}
                            formatRow={formatRow}
                            formatFooterRow={formatFooterRow}
                            minHeight="auto"
                            border="16px"
                            typeFilter="none"
                            setFilterSearchUser={setFilterSearch}
                            isPaginate={true}
                            count={entityTable.length ? entityTable.length : 0}
                            customClassTable={"table-custom-2"}
                            flagPaginationFront={true}
                            setFilterLimit={setFilterLimit}
                            setFilterOffset={setFilterOffset}
                            filterLimit={filterLimit}
                            filterOffset={filterOffset}
                            indexPage={indexPage}
                            setIndexPage={setIndexPage}
                            customTopHeader={customTopHeader}
                            loading={loadingComplianceStats}
                            stickyFirstColumn={true}
                            isFilterInputPage={true}
                        />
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
                    dispatch(setParamsModalDetailStats(initialParamsModalDetailStats))
                }}
                typeParams="stats"
                columns={getComplianceStatsModalColumn}
                setParamsModalDetail={setParamsModalDetailStats}
                paramsModalDetail={paramsModalDetailStats}
                complianceDetailDaily={complianceDetailDailyStats}
                loadingModalDetail={loadingModalDetailStats}
            />
        </Box>
    )
}
