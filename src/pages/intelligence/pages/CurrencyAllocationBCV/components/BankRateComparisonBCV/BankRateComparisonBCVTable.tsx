import { BANKING_ENTITIES } from '@/helpers/Constants';
import { CardWhiteTableOPT } from '@/pages/intelligence/components/Commons/Tables/components/CardWhiteTableOPT';
import { initialParamsModalBankRateComparisonBCV, setMinMaxDateModalBankRateComparisonBCV, setParamsBankRateComparisonBCVTable, setParamsModalBankRateComparisonBCV } from '@/store/slices/currencyAllocationBCV/bankRateComparisonBCVSlice';
import { getBankRateComparisonBCVTable } from '@/store/slices/currencyAllocationBCV/bankRateComparisonBCVSlice/thunks';
import { useAppDispatch, useAppSelector } from '@/store/slices/hooks/hookStore';
import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Divider, Icon, Text, useDisclosure } from '@chakra-ui/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { LayerDetailModal } from '../../../ForeignExchangeAllocation/components/ComplianceDetailByLayerExchangeDesk/LayerDetailModal';
import { useBankRateLoader } from '../hooks/useBuildAndDispatch';
import { fmt, getCurrentTop } from '../utils/helpers';
import { getBankRateComparisonBCVColumns } from './BankRateComparisonBCVColumns';
import { getBankRateComparisonBCVModalColumns } from './BankRateComparisonBCVModalColumns';
import { IoList } from 'react-icons/io5';

export const BankRateComparisonBCVTable = () => {
    const {
        bankRateComparisonBCVTable,
        loadingBankRateComparisonBCVTable,
        bankRateComparisonBCVFilter,
        paramsModalBankRateComparisonBCV,
        selectedCurrencyAllocationBCV,
        paramsBankRateComparisonBCVTable,
        bankRateComparisonBCVSustitution
    } = useAppSelector((state) => state.currencyAllocationBCV);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const dispatch = useAppDispatch();
    const [entityTable, setEntityTable] = useState<any[]>([]);
    const [isExpanded, setIsExpanded] = useState<number>(1);
    const [columns, setColumns] = useState<any[]>([]);

    // paginacion y filtrado de la tabla
    useBankRateLoader(
        paramsBankRateComparisonBCVTable,
        bankRateComparisonBCVFilter,
        getBankRateComparisonBCVTable
    );

    useEffect(() => {
        setColumns(getBankRateComparisonBCVColumns(bankRateComparisonBCVSustitution));
    }, [bankRateComparisonBCVSustitution]);

    useEffect(() => {
        // 1) Si no hay datos, limpiamos la tabla
        if (!bankRateComparisonBCVTable?.banks?.length) {
            setEntityTable([])
            return
        }

        // 2) Transformamos cada banco al nuevo shape
        const tableData: any[] = bankRateComparisonBCVTable.banks.map((bank: any, index: number) => {
            const {
                id,
                name,
                dateRangeSummaries = [],
                averageExchangeRate,
                totalClientCount,
                totalTransactionCount,
                totalAmount,
                totalCounterValueBs,
                percentage
            } = bank

            const rootTotalExchangeRate = averageExchangeRate

            const subRows: any[] = dateRangeSummaries.map((s: any) => {
                return {
                    rowIndex: null,
                    bankName: name,
                    operationDate: s.range.from,
                    // sustitution
                    ...(bankRateComparisonBCVSustitution ? { totalClientsSustitution: s.substitutedClientCount } : {}),
                    totalClients: s.clientCount,
                    totalTransactionCount: s.transactionCount,
                    totalAmount: s.amount,
                    totalExchangeRate: s.exchangeRate,
                    totalCounterValueBs: s.counterValueBs,
                    totalPercentage: s.percentage
                }
            })

            return {
                top: getCurrentTop(index, paramsBankRateComparisonBCVTable),
                id: id,
                jsxBankName: <>
                    <Text fontWeight={400}>{name}</Text>
                    <Icon as={IoList} color="#00568E" cursor={"pointer"} onClick={() => viewClientModal(bank)} />
                </>,
                bankName: name,
                name,
                operationDate: `Total ${BANKING_ENTITIES.find((bank: any) => Number(bank.bankingEntityId) === Number(id))?.aka || name}`,
                totalExchangeRate: rootTotalExchangeRate,
                subRows,
                // sustitution
                ...(bankRateComparisonBCVSustitution ? { totalClientsSustitution: bank?.totalSubstitutedClientCount } : {}),
                totalClients: totalClientCount,
                totalTransactionCount: totalTransactionCount,
                totalAmount: totalAmount,
                totalCounterValueBs: totalCounterValueBs,
                totalPercentage: percentage
            }
        })

        // 3) Guardamos el resultado
        setEntityTable(tableData)
    }, [bankRateComparisonBCVTable, bankRateComparisonBCVSustitution])

    const viewClientModal = useCallback((summary: any) => {
        const minFrom = bankRateComparisonBCVFilter.monthRanges[0].from;
        const maxTo = bankRateComparisonBCVFilter.monthRanges[0].to;

        const bankingEntityId = summary.id ? [Number(summary.id)] : []

        const formatParams = {
            ...initialParamsModalBankRateComparisonBCV,
            personType: bankRateComparisonBCVFilter.personType,
            transactionType: bankRateComparisonBCVFilter.transactionType,
            from: minFrom,
            to: maxTo,
            bankingEntityIds: bankingEntityId
        };

        dispatch(setMinMaxDateModalBankRateComparisonBCV({
            from: minFrom,
            to: maxTo,
        }));

        dispatch(setParamsModalBankRateComparisonBCV({
            ...formatParams,
            title: `Detalle de asignación de divisas por mes para ${selectedCurrencyAllocationBCV.description.toLocaleLowerCase()}.`,
        }));

        onOpen();
    }, [bankRateComparisonBCVFilter]);

    const footerData = useMemo(() => {
        return {
            totalClientCount: bankRateComparisonBCVTable.grandTotal.totalClientCount,
            // sustitution
            ...(bankRateComparisonBCVSustitution ? { totalClientsSustitution: bankRateComparisonBCVTable.grandTotal.totalSubstitutedClientCount } : {}),
            totalTransactionCount: bankRateComparisonBCVTable.grandTotal.totalTransactionCount,
            totalAmount: bankRateComparisonBCVTable.grandTotal.totalAmount,
            totalCounterValueBs: bankRateComparisonBCVTable.grandTotal.totalCounterValueBs,
        }
    }, [bankRateComparisonBCVTable, bankRateComparisonBCVSustitution])

    const keysTotalized = useMemo(() => {
        return [
            "",
            "bankName",
            "",
            ...(bankRateComparisonBCVSustitution ? ["totalClientsSustitution"] : []),
            "totalClients",
            "totalTransactionCount",
            "totalAmount",
            "",
            "totalCounterValueBs",
            ""
        ]
    }, [bankRateComparisonBCVSustitution])

    const formatFooterRow = useMemo(() => {
        return [
            { name: "bankName", format: () => "Total Volumen" },
            // sustitution
            ...(bankRateComparisonBCVSustitution ? [{ name: "totalClientsSustitution", format: () => fmt(footerData?.totalClientsSustitution ?? 0) }] : []),
            { name: "totalClients", format: () => fmt(footerData.totalClientCount, 0) },
            { name: "totalTransactionCount", format: () => fmt(footerData.totalTransactionCount, 0) },
            { name: "totalAmount", format: () => fmt(footerData.totalAmount, 2) },
            { name: "totalCounterValueBs", format: () => fmt(footerData.totalCounterValueBs, 2) },
        ]
    }, [bankRateComparisonBCVSustitution, footerData])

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
                                key={`bcv-${bankRateComparisonBCVSustitution ? 'with-s' : 'no-s'}-${columns.length}`}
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
                                setParamsTable={setParamsBankRateComparisonBCVTable}
                                paramsTable={paramsBankRateComparisonBCVTable}
                                count={bankRateComparisonBCVTable.count ?? 0}
                                loading={loadingBankRateComparisonBCVTable}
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
                    dispatch(setParamsModalBankRateComparisonBCV(initialParamsModalBankRateComparisonBCV))
                    dispatch(setMinMaxDateModalBankRateComparisonBCV({
                        from: "",
                        to: ""
                    }))
                }}
                typeParams="stats"
                columns={(transactionType: number) => getBankRateComparisonBCVModalColumns(transactionType, bankRateComparisonBCVSustitution)}
                setParamsModalDetail={setParamsModalBankRateComparisonBCV}
                paramsModalDetail={paramsModalBankRateComparisonBCV}
                showMultiMonthSelector={true}
                allowedRanges={bankRateComparisonBCVFilter.monthRanges}
                setMinMaxDateModal={setMinMaxDateModalBankRateComparisonBCV}
                isActiveTransactionTypeColumn={true}
                isBankEntities={true}
                isBcv={true}
                isSustitution={bankRateComparisonBCVSustitution}
            />
        </Box>
    );
}; 