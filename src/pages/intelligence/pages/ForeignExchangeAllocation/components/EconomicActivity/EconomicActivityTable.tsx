import { CardWhiteTable } from "@/pages/intelligence/components/Commons/Tables/components/CardWhiteTable";
import { setParamsModalEconomicActivity } from "@/store/slices/currencyAllocation/economicActivity/actions";
import { initialParamsModalEconomicActivity } from "@/store/slices/currencyAllocation/economicActivity/initialState";
import { EconomicActivityEntity } from "@/store/slices/currencyAllocation/economicActivity/interface";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Divider, useDisclosure } from "@chakra-ui/react";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { LayerDetailModal } from "../ComplianceDetailByLayerExchangeDesk/LayerDetailModal";
import { numberFormat, percentageFormat } from "../utils/helpers";
import { getEconomicActivityColumns } from "./EconomicActivityColumns";
import { getEconomicActivityModalColumn } from "./EconomicActivityModalColumn";

const generalTotalizedTable = [
    "TOTAL",
    "clientCount",
    "transactionCount",
    "totalAmount",
    "totalCounterValueBs",
    "percentage",
]

const sharedFormats = [
    { name: "clientCount", format: numberFormat(0, 0) },
    { name: "transactionCount", format: numberFormat(0, 0) },
    { name: "totalAmount", format: numberFormat(2, 2) },
    { name: "totalCounterValueBs", format: numberFormat(2, 2) },
    { name: "percentage", format: percentageFormat },
];

const formatRow = sharedFormats;
const formatFooterRow = [
    { name: "economicActivity", format: () => "Total" },
    ...sharedFormats,
];

interface EconomicActivityTableProps {
    filterLimit: number;
    filterOffset: number;
    indexPage: number;
    setFilterLimit: Dispatch<SetStateAction<number>>;
    setFilterOffset: Dispatch<SetStateAction<number>>;
    setIndexPage: Dispatch<SetStateAction<number>>;
}

export const EconomicActivityTable = ({
    filterLimit,
    filterOffset,
    indexPage,
    setFilterLimit,
    setFilterOffset,
    setIndexPage
}: EconomicActivityTableProps) => {
    const [isExpanded, setIsExpanded] = useState<number>(1);
    const [entityTable, setEntityTable] = useState<any[]>([]);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const { loadingEconomicActivity, selectedTransactionLayer, economicActivity, economicActivityFilter, paramsModalEconomicActivity, complianceDetailDailyStats, loadingModalDetailStats } = useAppSelector(state => state.currencyAllocation);
    const dispatch = useAppDispatch();
    const [, setFilterSearch] = useState({});

    const processTableData = (data: any) => {
        if (!data?.ranking?.length) return [];

        return data.ranking.map((activity: EconomicActivityEntity) => ({
            ...activity,
            economicActivity: activity.economicActivity,
            clientCount: activity.clientCount,
            transactionCount: activity.transactionCount,
            totalAmount: activity.totalAmount,
            totalCounterValueBs: activity.totalCounterValueBs,
            percentage: activity.percentage,
        }));
    };

    useEffect(() => {
        const mappedEntity = processTableData(economicActivity);
        setEntityTable(mappedEntity)
    }, [economicActivity]);

    const viewClientModal = (activity: EconomicActivityEntity) => {
        const formatParams = {
            ...initialParamsModalEconomicActivity,
            ...economicActivityFilter,
            economicActivity: activity.economicActivity
        }

        const subtitle = activity.economicActivity;

        dispatch(setParamsModalEconomicActivity({
            ...formatParams,
            title: `Detalle de actividad económica - ${selectedTransactionLayer.description}.`,
            subtitle,
            bg: "#E0B453"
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
                            columns={getEconomicActivityColumns(viewClientModal)}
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
                            loading={loadingEconomicActivity}
                            isCountFirstColumn
                            isFilterInputPage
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
                    dispatch(setParamsModalEconomicActivity(initialParamsModalEconomicActivity))
                }}
                typeParams="stats"
                columns={getEconomicActivityModalColumn}
                setParamsModalDetail={setParamsModalEconomicActivity}
                paramsModalDetail={paramsModalEconomicActivity}
                complianceDetailDaily={complianceDetailDailyStats}
                loadingModalDetail={loadingModalDetailStats}
            />
        </Box>
    )
} 