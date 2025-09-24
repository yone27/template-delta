import { CardWhiteTableOPT } from '@/pages/intelligence/components/Commons/Tables/components/CardWhiteTableOPT';
import { initialParamsModalCurrencyAllocationComparisonBCV, setMinMaxDateModalCurrencyAllocationComparisonBCV, setParamsCurrencyAllocationComparisonBCVTable, setParamsModalCurrencyAllocationComparisonBCV } from '@/store/slices/currencyAllocationBCV/currencyAllocationComparisonBCV';
import { getCurrencyAllocationComparisonBCVTable } from '@/store/slices/currencyAllocationBCV/currencyAllocationComparisonBCV/thunks';
import { useAppDispatch, useAppSelector } from '@/store/slices/hooks/hookStore';
import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Divider, Flex, Icon, Text, useDisclosure } from '@chakra-ui/react';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { IoList } from 'react-icons/io5';
import { LayerDetailModal } from '../../../ForeignExchangeAllocation/components/ComplianceDetailByLayerExchangeDesk/LayerDetailModal';
import { useBankRateLoader } from '../hooks/useBuildAndDispatch';
import { fmt } from '../utils/helpers';
import { CurrencyAllocationComparisonBCVRow, getCurrencyAllocationComparisonBCVColumns } from './CurrencyAllocationComparisonBCVColumns';
import { getCurrencyAllocationComparisonBCVModalColumns } from './CurrencyAllocationComparisonBCVModalColumns';

export const CurrencyAllocationComparisonBCVTable = () => {
    const {
        currencyAllocationComparisonBCVFilter,
        paramsModalCurrencyAllocationComparisonBCV,
        currencyAllocationComparisonBCVTable,
        loadingCurrencyAllocationComparisonBCVTable,
        paramsCurrencyAllocationComparisonBCVTable,
        currencyAllocationComparisonBCVSustitution
    } = useAppSelector((state) => state.currencyAllocationBCV);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const dispatch = useAppDispatch();

    const [entityTable, setEntityTable] = useState<CurrencyAllocationComparisonBCVRow[]>([]);
    const [columns, setColumns] = useState<any[]>([]);
    const [isExpanded, setIsExpanded] = useState<number>(1);

    // paginacion y filtrado de la tabla
    useBankRateLoader(
        paramsCurrencyAllocationComparisonBCVTable,
        currencyAllocationComparisonBCVFilter,
        getCurrencyAllocationComparisonBCVTable,
        false
    );

    useEffect(() => {
        setColumns(getCurrencyAllocationComparisonBCVColumns(currencyAllocationComparisonBCVSustitution));
    }, [currencyAllocationComparisonBCVSustitution]);

    useEffect(() => {
        if (!currencyAllocationComparisonBCVTable?.dateRangeSummaries?.length) {
            setEntityTable([]);
            return;
        }

        const rows = currencyAllocationComparisonBCVTable.dateRangeSummaries.map((summary: any) => {
            const rate = summary.exchangeRate ?? 0;
            const tx1 = summary.summaries.find((s: any) => s.transactionTypeId === 1);
            const tx2 = summary.summaries.find((s: any) => s.transactionTypeId === 2);

            const subRows: CurrencyAllocationComparisonBCVRow[] = [];
            if (tx1) {
                subRows.push({
                    transactionType: "Mesa de cambio",
                    rangeLabel: summary.range.from,
                    operationDateJSX: <></>,
                    // sustitution
                    ...(currencyAllocationComparisonBCVSustitution ? { totalClientsSustitution: tx1.totalSubstitutedClientCount } : {}),
                    totalClients: tx1.totalClientCount,
                    totalTransactionCount: tx1.transactionCount,
                    totalAmount: tx1.totalAmount,
                    rateBs: rate,
                    totalCounterValueBs: tx1.totalCounterValueBs,
                    totalPercentage: tx1.allocationPercentage,
                });
            }

            if (tx2) {
                subRows.push({
                    transactionType: "Intervención cambiaria",
                    rangeLabel: summary.range.from,
                    operationDateJSX: <></>,
                    // sustitution
                    ...(currencyAllocationComparisonBCVSustitution ? { totalClientsSustitution: tx2.totalSubstitutedClientCount } : {}),
                    totalClients: tx2.totalClientCount,
                    totalTransactionCount: tx2.transactionCount,
                    totalAmount: tx2.totalAmount,
                    rateBs: rate,
                    totalCounterValueBs: tx2.totalCounterValueBs,
                    totalPercentage: tx2.allocationPercentage,
                });
            }

            /** fila padre (el MES) con la suma de sus hijos */
            return {
                transactionType: `Total - ${summary.rangeMonths}`,
                rangeLabel: summary.range.from,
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
                // sustitution
                ...(currencyAllocationComparisonBCVSustitution ? { totalClientsSustitution: summary.substitutedClientCount } : {}),

                totalClients: summary.clientCount,
                totalTransactionCount: subRows.reduce((a, r) => a + r.totalTransactionCount, 0),
                // aqui tuve que sumarlo yo mismo porque pobre julio no vaya a ser que mande la respuesta completa 
                totalAmount: subRows.reduce((a, r) => a + r.totalAmount, 0),
                rateBs: rate,
                // mas de lo mismo, pero con el rate 
                totalCounterValueBs: rate * subRows.reduce((a, r) => a + r.totalAmount, 0),
                totalPercentage: summary.rangePercentage,
                subRows
            };
        });

        setEntityTable(rows);
    }, [currencyAllocationComparisonBCVTable, currencyAllocationComparisonBCVSustitution]);

    const viewClientModal = (summary: any) => {
        const formatParams = {
            ...initialParamsModalCurrencyAllocationComparisonBCV,
            ...currencyAllocationComparisonBCVFilter,
            from: moment(summary.range.from).format('YYYY-MM-DD'),
            to: moment(summary.range.to).format('YYYY-MM-DD'),
            rangeMonths: summary.rangeMonths,
            isSustitution: undefined
        };

        dispatch(setMinMaxDateModalCurrencyAllocationComparisonBCV({
            from: moment(summary.range.from).format('YYYY-MM-DD'),
            to: moment(summary.range.to).format('YYYY-MM-DD'),
        }));

        dispatch(setParamsModalCurrencyAllocationComparisonBCV({
            ...formatParams,
            title: `Detalle de asignación de divisas por fecha de operación para mesa de cambio e intervención cambiaria.`,
        }));

        onOpen();
    };

    const footerData: any = useMemo(() => {
        return {
            totalClientCount: currencyAllocationComparisonBCVTable.summary.grandTotal.totalClientCount,
            // sustitution
            ...(currencyAllocationComparisonBCVSustitution ? { totalClientsSustitution: currencyAllocationComparisonBCVTable.summary.grandTotal.totalSubstitutedClientCount } : {}),
            totalTransactionCount: currencyAllocationComparisonBCVTable.summary.grandTotal.transactionCount,
            totalAmount: currencyAllocationComparisonBCVTable.summary.grandTotal.totalAmount,
            totalCounterValueBs: currencyAllocationComparisonBCVTable.summary.grandTotal.totalCounterValueBs,
        }
    }, [currencyAllocationComparisonBCVTable, currencyAllocationComparisonBCVSustitution])

    const keysTotalized: any = useMemo(() => {
        return [
            "rangeLabel",
            "",
            ...(currencyAllocationComparisonBCVSustitution ? ["totalClientsSustitution"] : []),
            "totalClients",
            "totalTransactionCount",
            "totalAmount",
            "",
            "totalCounterValueBs",
            "",
        ]
    }, [currencyAllocationComparisonBCVSustitution])

    const formatFooterRow: any = useMemo(() => {
        return [
            { name: "rangeLabel", format: () => "Total Volumen" },
            { name: "totalClients", format: () => fmt(footerData.totalClientCount, 2) },
            { name: "totalTransactionCount", format: () => fmt(footerData.totalTransactionCount, 2) },
            { name: "totalAmount", format: () => fmt(footerData.totalAmount, 2) },
            { name: "totalCounterValueBs", format: () => fmt(footerData.totalCounterValueBs, 2) },
            // sustitution
            ...(currencyAllocationComparisonBCVSustitution ? [{ name: "totalClientsSustitution", format: () => fmt(footerData?.totalClientsSustitution ?? 0) }] : []),
        ]
    }, [currencyAllocationComparisonBCVSustitution, footerData])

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
                                key={`bcv-${currencyAllocationComparisonBCVSustitution ? 'with-s' : 'no-s'}-${columns.length}`}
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
                                setParamsTable={setParamsCurrencyAllocationComparisonBCVTable}
                                paramsTable={paramsCurrencyAllocationComparisonBCVTable}
                                count={currencyAllocationComparisonBCVTable.count ?? entityTable.length}
                                loading={loadingCurrencyAllocationComparisonBCVTable}
                                zIndexHeader={1}
                                isFilterInputPage={true}
                            />
                        )}
                    </AccordionPanel>
                    <AccordionButton
                        borderRadius={"8px"}
                        px={"30px"}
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
                    dispatch(setParamsModalCurrencyAllocationComparisonBCV(initialParamsModalCurrencyAllocationComparisonBCV))
                    dispatch(setMinMaxDateModalCurrencyAllocationComparisonBCV({
                        from: "",
                        to: ""
                    }))
                }}
                typeParams="stats"
                columns={(transactionType: number) => getCurrencyAllocationComparisonBCVModalColumns(transactionType, currencyAllocationComparisonBCVSustitution)}
                setParamsModalDetail={setParamsModalCurrencyAllocationComparisonBCV}
                paramsModalDetail={paramsModalCurrencyAllocationComparisonBCV}
                isActiveTransactionType={true}
                isRangeMonths={true}
                isActiveTransactionTypeColumn={true}
                isBcv={true}
                isSustitution={currencyAllocationComparisonBCVSustitution}
            />
        </Box>
    );
}; 