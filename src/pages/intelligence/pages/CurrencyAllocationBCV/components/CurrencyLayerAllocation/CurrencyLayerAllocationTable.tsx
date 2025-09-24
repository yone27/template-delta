import { CardWhiteTableOPT } from '@/pages/intelligence/components/Commons/Tables/components/CardWhiteTableOPT';
import { initialParamsModalCurrencyLayerAllocation } from '@/store/slices/currencyAllocationBCV/currencyLayerAllocation';
import { getCurrencyLayerAllocationTable, setMinMaxDateModalCurrencyLayerAllocation, setParamsCurrencyLayerAllocationTable, setParamsModalCurrencyLayerAllocation } from '@/store/slices/currencyAllocationBCV/currencyLayerAllocation/actions';
import { useAppDispatch, useAppSelector } from '@/store/slices/hooks/hookStore';
import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Divider, Flex, Icon, Text, useDisclosure } from '@chakra-ui/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { IoList } from 'react-icons/io5';
import { LayerDetailModal } from '../../../ForeignExchangeAllocation/components/ComplianceDetailByLayerExchangeDesk/LayerDetailModal';
import { fmt, getCurrentTop } from '../utils/helpers';
import { CurrencyLayerAllocationRow, getCurrencyLayerAllocationColumns } from './CurrencyLayerAllocationColumns';
import { getCurrencyLayerAllocationModalColumns } from './CurrencyLayerAllocationModalColumns';
import { useBankRateLoader } from '../hooks/useBuildAndDispatch';

export const CurrencyLayerAllocationTable = () => {
    const {
        currencyLayerAllocationFilter,
        paramsModalCurrencyLayerAllocation,
        selectedCurrencyAllocationBCV,
        currencyLayerAllocationTable,
        loadingCurrencyLayerAllocationTable,
        paramsCurrencyLayerAllocationTable,
        currencyLayerAllocationSustitution
    } = useAppSelector((state) => state.currencyAllocationBCV);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const dispatch = useAppDispatch();
    const [entityTable, setEntityTable] = useState<CurrencyLayerAllocationRow[]>([]);
    const [isExpanded, setIsExpanded] = useState<number>(1);

    // paginacion y filtrado de la tabla
    useBankRateLoader(
        paramsCurrencyLayerAllocationTable,
        currencyLayerAllocationFilter,
        getCurrencyLayerAllocationTable
    );

    useEffect(() => {
        if (!currencyLayerAllocationTable?.dateRangeSummaries?.length) {
            setEntityTable([]);
            return;
        }

        const monthRows: CurrencyLayerAllocationRow[] =
            currencyLayerAllocationTable.dateRangeSummaries.map((summary: any, index: number) => {
                const layers = (summary.layers ?? [])
                    .map((layer: any) => ({
                        top: getCurrentTop(index, paramsCurrencyLayerAllocationTable),
                        rangeLabel: summary.rangeMonths,
                        layerLabel: layer.layer,
                        ...(currencyLayerAllocationSustitution ? { totalClientsSustitution: layer.substitutedClientCount } : {}),
                        totalClients: layer.clientCount,
                        totalTransactionCount: layer.transactionCount ?? 0,
                        totalAmount: layer.amount,
                        exchangeRate: summary.exchangeRate,
                        totalCounterValueBs: layer.counterValueBs,
                        totalPercentage: layer.percentage,
                    }));

                return {
                    top: getCurrentTop(index, paramsCurrencyLayerAllocationTable),
                    layerLabel: `Total ${summary.rangeMonths}`,
                    rangeLabel: summary.rangeMonths,
                    operationDateJSX: (
                        <Flex alignItems={"center"} gap={1}>
                            <Text>{summary.rangeMonths}</Text>
                            <Icon
                                as={IoList}
                                color="#00568E"
                                cursor="pointer"
                                onClick={() => viewClientModal(summary)}
                            />
                        </Flex>
                    ),
                    ...(currencyLayerAllocationSustitution ? { totalClientsSustitution: summary.summary.totalSubstitutedClients } : {}),
                    totalClients: summary.summary.totalClients,
                    totalTransactionCount: summary.summary.totalTransactions,
                    totalAmount: summary.summary.totalAmount,
                    exchangeRate: summary.exchangeRate,
                    totalCounterValueBs: summary.summary.totalCounterValueBs,
                    totalPercentage: summary.percentage,
                    subRows: layers,
                } as CurrencyLayerAllocationRow;
            });
        setEntityTable(monthRows);
    }, [currencyLayerAllocationTable, currencyLayerAllocationSustitution]);

    const viewClientModal = useCallback((summary: any) => {
        const formatParams = {
            ...initialParamsModalCurrencyLayerAllocation,
            ...currencyLayerAllocationFilter,
            from: summary.range.from,
            to: summary.range.to,
            rangeMonths: summary.rangeMonths
        };

        dispatch(setParamsModalCurrencyLayerAllocation({
            ...formatParams,
            title: `Detalle de asignación de divisas para ${selectedCurrencyAllocationBCV.description.toLocaleLowerCase()} por capas.`,
        }));

        dispatch(setMinMaxDateModalCurrencyLayerAllocation({
            from: summary.range.from,
            to: summary.range.to,
        }));

        onOpen();
    }, [currencyLayerAllocationFilter]);

    const columns = useMemo(
        () => getCurrencyLayerAllocationColumns(currencyLayerAllocationSustitution),
        [currencyLayerAllocationSustitution],
    );

    const footerData = useMemo(() => {
        return {
            ...(currencyLayerAllocationSustitution ? { totalClientsSustitution: currencyLayerAllocationTable.grandTotal.totalSubstitutedClients } : {}),
            totalClients: currencyLayerAllocationTable.grandTotal.totalClients,
            totalTransactionCount: currencyLayerAllocationTable.grandTotal.totalTransactions,
            totalAmount: currencyLayerAllocationTable.grandTotal.totalAmount,
            totalCounterValueBs: currencyLayerAllocationTable.grandTotal.totalCounterValueBs,
        }
    }, [currencyLayerAllocationTable, currencyLayerAllocationSustitution])

    const keysTotalized = useMemo(() => {
        return [
            "",
            "rangeLabel",
            "",
            ...(currencyLayerAllocationSustitution ? ["totalClientsSustitution"] : []),
            "totalClients",
            "totalTransactionCount",
            "totalAmount",
            "",
            "totalCounterValueBs",
            ""
        ]
    }, [currencyLayerAllocationSustitution])

    const formatFooterRow = useMemo(() => {
        return [
            { name: "rangeLabel", format: () => "Total Volumen" },
            ...(currencyLayerAllocationSustitution ? [{ name: "totalClientsSustitution", format: () => fmt(footerData?.totalClientsSustitution ?? 0) }] : []),
            { name: "totalClients", format: () => fmt(footerData.totalClients, 0) },
            { name: "totalTransactionCount", format: () => fmt(footerData.totalTransactionCount, 0) },
            { name: "totalAmount", format: () => fmt(footerData.totalAmount, 2) },
            { name: "totalCounterValueBs", format: () => fmt(footerData.totalCounterValueBs, 2) },
        ]
    }, [footerData, currencyLayerAllocationSustitution])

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
                            <CardWhiteTableOPT
                                key={`bcv-${currencyLayerAllocationSustitution ? 'with-s' : 'no-s'}-${columns.length}`}
                                data={entityTable}
                                columns={columns}
                                keysTotalized={keysTotalized}
                                formatFooterRow={formatFooterRow}
                                customClassTable={"table-custom-2"}
                                typeFilter="none"
                                isBordered={true}
                                border="16px"
                                isShadow={false}
                                minHeight="300px"
                                isPaginate={true}
                                setParamsTable={setParamsCurrencyLayerAllocationTable}
                                paramsTable={paramsCurrencyLayerAllocationTable}
                                count={currencyLayerAllocationTable.count ?? 0}
                                loading={loadingCurrencyLayerAllocationTable}
                                zIndexHeader={1}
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
                    dispatch(setParamsModalCurrencyLayerAllocation(initialParamsModalCurrencyLayerAllocation))
                    dispatch(setMinMaxDateModalCurrencyLayerAllocation({
                        from: "",
                        to: ""
                    }))
                }}
                typeParams="stats"
                columns={(transactionType: number) => getCurrencyLayerAllocationModalColumns(transactionType, currencyLayerAllocationSustitution)}
                setParamsModalDetail={setParamsModalCurrencyLayerAllocation}
                paramsModalDetail={paramsModalCurrencyLayerAllocation}
                allowedRanges={currencyLayerAllocationFilter.monthRanges}
                isActiveTransactionTypeColumn={true}
                hasLayerColumn={true}
                isRangeMonths={true}
                isBcv={true}
                isSustitution={currencyLayerAllocationSustitution}
            />
        </Box>
    );
}; 