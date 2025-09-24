import { BANKING_ENTITIES } from '@/helpers/Constants';
import { CardWhiteTableOPT } from '@/pages/intelligence/components/Commons/Tables/components/CardWhiteTableOPT';
import { initialParamsModalCurrencyLayerInterventionComparisonBCV } from '@/store/slices/currencyAllocationBCV/currencyLayerInterventionComparisonBCV';
import { getCurrencyLayerInterventionComparisonBCVTable, setMinMaxDateModalCurrencyLayerInterventionComparisonBCV, setParamsCurrencyLayerInterventionComparisonBCVTable, setParamsModalCurrencyLayerInterventionComparisonBCV } from '@/store/slices/currencyAllocationBCV/currencyLayerInterventionComparisonBCV/actions';
import { useAppDispatch, useAppSelector } from '@/store/slices/hooks/hookStore';
import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Divider, Flex, Icon, Text, useDisclosure } from '@chakra-ui/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { IoList } from 'react-icons/io5';
import { LayerDetailModal } from '../../../ForeignExchangeAllocation/components/ComplianceDetailByLayerExchangeDesk/LayerDetailModal';
import { useBankRateLoader } from '../hooks/useBuildAndDispatch';
import { fmt, getCurrentTop } from '../utils/helpers';
import { CurrencyLayerInterventionComparisonBCVRow, getCurrencyLayerInterventionComparisonBCVColumns } from './CurrencyLayerInterventionComparisonBCVColumns';
import { getCurrencyLayerInterventionComparisonBCVModalColumns } from './CurrencyLayerInterventionComparisonBCVModalColumns';

export const CurrencyLayerInterventionComparisonBCVTable = () => {
    const {
        currencyLayerInterventionComparisonBCVTable,
        currencyLayerInterventionComparisonBCVFilter,
        paramsModalCurrencyLayerInterventionComparisonBCV,
        selectedCurrencyAllocationBCV,
        paramsCurrencyLayerInterventionComparisonBCVTable,
        loadingCurrencyLayerInterventionComparisonBCVTable,
        currencyLayerInterventionComparisonBCVSustitution
    } = useAppSelector((state) => state.currencyAllocationBCV);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const dispatch = useAppDispatch();

    const [entityTable, setEntityTable] = useState<CurrencyLayerInterventionComparisonBCVRow[]>([]);
    const [isExpanded, setIsExpanded] = useState<number>(1);

    // paginacion y filtrado de la tabla
    useBankRateLoader(
        paramsCurrencyLayerInterventionComparisonBCVTable,
        currencyLayerInterventionComparisonBCVFilter,
        getCurrencyLayerInterventionComparisonBCVTable
    );

    /* Construcción de filas */
    useEffect(() => {
        if (!currencyLayerInterventionComparisonBCVTable?.banks?.length) {
            setEntityTable([]);
            return;
        }

        const bankRows: CurrencyLayerInterventionComparisonBCVRow[] =
            currencyLayerInterventionComparisonBCVTable.banks.map((bank: any, indexParent: number) => {
                /* ── Meses dentro del banco ── */
                const monthRows: CurrencyLayerInterventionComparisonBCVRow[] =
                    (bank.dateRangeSummaries ?? []).map((summary: any, index: number) => {
                        const layersSubRows: CurrencyLayerInterventionComparisonBCVRow[] =
                            (summary.layers ?? [])
                                .filter((layer: any) => layer.layer !== 'Capa 4')
                                .map((layer: any) => ({
                                    bankName: bank.name,
                                    rangeLabel: summary.rangeMonths,
                                    layerLabel: layer.layer,
                                    totalClients: layer.clientCount,
                                    totalTransactionCount: layer.transactionCount ?? 0,
                                    totalAmount: layer.amount,
                                    rateBs: summary.exchangeRate,
                                    totalCounterValueBs: layer.counterValueBs,
                                    totalPercentage: layer.percentage,
                                }));

                        return {
                            top: getCurrentTop(indexParent, paramsCurrencyLayerInterventionComparisonBCVTable),
                            rowIndex: null,
                            jsxBankName: <>
                                <Text fontWeight={400}>{bank.name}</Text>
                                <Icon as={IoList} color="#00568E" cursor={"pointer"} onClick={() => viewClientModal(bank)} />
                            </>,
                            bankName: bank.name,
                            rangeLabel: summary.rangeMonths,
                            layerLabel: `Total ${summary.rangeMonths}`,
                            ...(currencyLayerInterventionComparisonBCVSustitution ? { totalClientsSustitution: bank.dateRangeSummaries[index].substitutedClientCount } : {}),
                            totalClients: bank.dateRangeSummaries[index].clientCount,
                            totalTransactionCount: bank.dateRangeSummaries[index].transactionCount,
                            totalAmount: bank.dateRangeSummaries[index].amount,
                            rateBs: summary.exchangeRate,
                            totalCounterValueBs: bank.dateRangeSummaries[index].counterValueBs,
                            totalPercentage: bank.dateRangeSummaries[index].percentage,
                            subRows: layersSubRows,
                            /* Icono para abrir modal */
                            operationDateJSX: (
                                <Flex alignItems="center" gap={1}>
                                    <Icon
                                        as={IoList}
                                        color="#00568E"
                                        cursor="pointer"
                                        onClick={() => viewClientModal(summary)}
                                    />
                                </Flex>
                            ),
                        } as CurrencyLayerInterventionComparisonBCVRow;
                    });

                const aka = BANKING_ENTITIES.find((b) => b.bankingEntityId === bank.id)?.aka ?? bank.name;

                return {
                    id: bank.id,
                    top: getCurrentTop(indexParent, paramsCurrencyLayerInterventionComparisonBCVTable),
                    bankName: bank.name,
                    jsxBankName: <>
                        <Text fontWeight={400}>{bank.name}</Text>
                        <Icon as={IoList} color="#00568E" cursor={"pointer"} onClick={() => viewClientModal(bank)} />
                    </>,
                    rangeLabel: `Total ${aka}`,
                    layerLabel: '-',
                    ...(currencyLayerInterventionComparisonBCVSustitution ? { totalClientsSustitution: bank.totalSubstitutedClientCount } : {}),
                    totalClients: bank.totalClientCount,
                    totalTransactionCount: bank.totalTransactionCount,
                    totalAmount: bank.totalAmount,
                    rateBs: bank.averageExchangeRate,
                    totalCounterValueBs: bank.totalCounterValueBs,
                    totalPercentage: bank.percentage,
                    subRows: monthRows,
                } as CurrencyLayerInterventionComparisonBCVRow;
            });


        console.log({ bankRows })
        setEntityTable(bankRows);
    }, [currencyLayerInterventionComparisonBCVTable, currencyLayerInterventionComparisonBCVSustitution]);

    const viewClientModal = useCallback((summary: any) => {
        const minFrom = currencyLayerInterventionComparisonBCVFilter.monthRanges[0].from;
        const maxTo = currencyLayerInterventionComparisonBCVFilter.monthRanges[0].to;

        const formatParams = {
            ...initialParamsModalCurrencyLayerInterventionComparisonBCV,
            ...currencyLayerInterventionComparisonBCVFilter,
            from: minFrom,
            to: maxTo,
            bankingEntityIds: [Number(summary.id)]
        };

        dispatch(setParamsModalCurrencyLayerInterventionComparisonBCV({
            ...formatParams,
            title: `Detalle de asignación de divisas para ${selectedCurrencyAllocationBCV.description.toLowerCase()} por capas.`,
        }));

        dispatch(setMinMaxDateModalCurrencyLayerInterventionComparisonBCV({
            from: minFrom,
            to: maxTo,
        }));

        onOpen();
    }, [currencyLayerInterventionComparisonBCVFilter]);

    const columns = useMemo(
        () => getCurrencyLayerInterventionComparisonBCVColumns(currencyLayerInterventionComparisonBCVSustitution),
        [currencyLayerInterventionComparisonBCVSustitution],
    );

    const footerData = useMemo(() => {
        return {
            ...(currencyLayerInterventionComparisonBCVSustitution ? { totalClientsSustitution: currencyLayerInterventionComparisonBCVTable.grandTotal.totalSubstitutedClientCount } : {}),
            totalClientCount: currencyLayerInterventionComparisonBCVTable.grandTotal.totalClientCount,
            totalTransactionCount: currencyLayerInterventionComparisonBCVTable.grandTotal.totalTransactionCount,
            totalAmount: currencyLayerInterventionComparisonBCVTable.grandTotal.totalAmount,
            totalCounterValueBs: currencyLayerInterventionComparisonBCVTable.grandTotal.totalCounterValueBs,
        }
    }, [currencyLayerInterventionComparisonBCVTable, currencyLayerInterventionComparisonBCVSustitution])

    const keysTotalized = useMemo(() => {
        return [
            "",
            "bankName",
            "",
            "",
            ...(currencyLayerInterventionComparisonBCVSustitution ? ["totalClientsSustitution"] : []),
            "totalClients",
            "totalTransactionCount",
            "totalAmount",
            "",
            "totalCounterValueBs",
            ""
        ]
    }, [currencyLayerInterventionComparisonBCVSustitution])

    const formatFooterRow = useMemo(() => {
        return [
            { name: "bankName", format: () => "Total Volumen" },
            ...(currencyLayerInterventionComparisonBCVSustitution ? [{ name: "totalClientsSustitution", format: () => fmt(footerData.totalClientsSustitution ?? 0, 0) }] : []),
            { name: "totalClients", format: () => fmt(footerData.totalClientCount, 0) },
            { name: "totalTransactionCount", format: () => fmt(footerData.totalTransactionCount, 0) },
            { name: "totalAmount", format: () => fmt(footerData.totalAmount, 2) },
            { name: "totalCounterValueBs", format: () => fmt(footerData.totalCounterValueBs, 2) },
        ]
    }, [currencyLayerInterventionComparisonBCVSustitution, footerData])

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
                                key={`bcv-${currencyLayerInterventionComparisonBCVSustitution ? 'with-s' : 'no-s'}-${columns.length}`}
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
                                setParamsTable={setParamsCurrencyLayerInterventionComparisonBCVTable}
                                paramsTable={paramsCurrencyLayerInterventionComparisonBCVTable}
                                count={currencyLayerInterventionComparisonBCVTable.count ?? 0}
                                loading={loadingCurrencyLayerInterventionComparisonBCVTable}
                                zIndexHeader={1}
                                isFilterInputPage={true}
                            />
                        )}
                    </AccordionPanel>
                    <AccordionButton
                        px={"20px"}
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
                    dispatch(setParamsModalCurrencyLayerInterventionComparisonBCV(initialParamsModalCurrencyLayerInterventionComparisonBCV))
                    dispatch(setMinMaxDateModalCurrencyLayerInterventionComparisonBCV({
                        from: "",
                        to: ""
                    }))
                }}
                typeParams="stats"
                columns={(transactionType: number) => getCurrencyLayerInterventionComparisonBCVModalColumns(transactionType, currencyLayerInterventionComparisonBCVSustitution)}
                setParamsModalDetail={setParamsModalCurrencyLayerInterventionComparisonBCV}
                paramsModalDetail={paramsModalCurrencyLayerInterventionComparisonBCV}
                showMultiMonthSelector={true}
                allowedRanges={currencyLayerInterventionComparisonBCVFilter.monthRanges}
                setMinMaxDateModal={setMinMaxDateModalCurrencyLayerInterventionComparisonBCV}
                isActiveTransactionTypeColumn={true}
                hasLayerColumn={true}
                isBcv={true}
                isSustitution={currencyLayerInterventionComparisonBCVSustitution}
            />
        </Box>
    );
}; 