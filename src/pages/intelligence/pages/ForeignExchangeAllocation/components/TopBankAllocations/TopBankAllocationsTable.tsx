import { BANKING_ENTITIES } from "@/helpers/Constants";
import { CardWhiteTable } from "@/pages/intelligence/components/Commons/Tables/components/CardWhiteTable";
import { initialParamsModalTopBankAllocation, setParamsModalTopBankAllocation } from "@/store/slices/currencyAllocation/topBankAllocations";
import { TopBankAllocationEntities, TopBankAllocationEntity } from "@/store/slices/currencyAllocation/topBankAllocations/interface";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Divider, useDisclosure } from "@chakra-ui/react";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { LayerDetailModal } from "../ComplianceDetailByLayerExchangeDesk/LayerDetailModal";
import { getTopBankAllocations } from "./TopBankAllocationsColumns";
import { getTopBankAllocationsModalColumn } from "./TopBankAllocationsModalColumn";

const generalTotalizedTable = [
    "TOTAL",
    "clientCount",
    "transactionCount",
    "totalAmount",
    "totalCounterValueBs",
    "percentage",
]

const numberFormat = (min: number, max: number) =>
    (amount: number) =>
        amount === 0
            ? '0'
            : amount.toLocaleString('es-VE', {
                minimumFractionDigits: min,
                maximumFractionDigits: max,
            });

const sharedFormats = [
    { name: "clientCount", format: numberFormat(0, 0) },
    { name: "transactionCount", format: numberFormat(0, 0) },
    { name: "totalAmount", format: numberFormat(2, 2) },
    { name: "totalCounterValueBs", format: numberFormat(2, 2) },
    { name: "percentage", format: numberFormat(2, 2) },
];

const formatRow = sharedFormats;
const formatFooterRow = [
    { name: "bankingEntityName", format: () => "Total" },
    ...sharedFormats,
];

interface TopBankAllocationsTableProps {
    filterLimit: number;
    filterOffset: number;
    indexPage: number;
    setFilterLimit: Dispatch<SetStateAction<number>>;
    setFilterOffset: Dispatch<SetStateAction<number>>;
    setIndexPage: Dispatch<SetStateAction<number>>;
}

export const TopBankAllocationsTable = ({
    filterLimit,
    filterOffset,
    indexPage,
    setFilterLimit,
    setFilterOffset,
    setIndexPage
}: TopBankAllocationsTableProps) => {
    const [isExpanded, setIsExpanded] = useState<number>(1);
    const [entityTable, setEntityTable] = useState<any[]>([]);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const { loadingTopBankAllocation, selectedTransactionLayer, topBankAllocation, topBankAllocationsFilter, paramsModalTopBankAllocation, complianceDetailDailyStats, loadingModalDetailStats } = useAppSelector(state => state.currencyAllocation);
    const dispatch = useAppDispatch();
    const [, setFilterSearch] = useState({});

    const processTableData = (data: TopBankAllocationEntities) => {
        if (!data?.ranking?.length) return [];

        return data.ranking.map((bank: TopBankAllocationEntity) => ({
            ...bank,
            bankingEntityName: bank.bankingEntityName,
            clientCount: bank.clientCount,
            transactionCount: bank.transactionCount,
            totalAmount: bank.totalAmount,
            totalCounterValueBs: bank.totalCounterValueBs,
            percentage: bank.percentage,
        }));
    };

    useEffect(() => {
        const mappedEntity = processTableData(topBankAllocation);
        setEntityTable(mappedEntity)
    }, [topBankAllocation]);

    const viewClientModal = (bank: TopBankAllocationEntity) => {
        const formatParams = {
            ...initialParamsModalTopBankAllocation,
            ...topBankAllocationsFilter,
            bankingEntityIds: [Number(bank.bankingEntityId)]
        }

        const bg = BANKING_ENTITIES.find(bankLocal => bankLocal.bankingEntityId === bank.bankingEntityId)?.color || "";
        const subtitle = bank.bankingEntityName;

        console.log(formatParams);

        dispatch(setParamsModalTopBankAllocation({
            ...formatParams,
            title: `Detalle de asignación de divisas - ${selectedTransactionLayer.description}.`,
            subtitle,
            bg
        }));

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
                            columns={getTopBankAllocations(viewClientModal)}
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
                            loading={loadingTopBankAllocation}
                            isCountFirstColumn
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
                    dispatch(setParamsModalTopBankAllocation(initialParamsModalTopBankAllocation))
                }}
                typeParams="stats"
                columns={getTopBankAllocationsModalColumn}
                setParamsModalDetail={setParamsModalTopBankAllocation}
                paramsModalDetail={paramsModalTopBankAllocation}
                complianceDetailDaily={complianceDetailDailyStats}
                loadingModalDetail={loadingModalDetailStats}
            />
        </Box>
    )
}
