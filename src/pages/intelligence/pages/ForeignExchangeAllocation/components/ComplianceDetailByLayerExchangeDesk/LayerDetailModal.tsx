import { CardWhiteTableOPT } from "@/pages/intelligence/components/Commons/Tables/components/CardWhiteTableOPT";
import { setParamsModalDetailStats as setParamsModalDetailStatsStore } from "@/store/slices/currencyAllocation/complianceStats";
import { getComplianceDetailDailyStats } from "@/store/slices/currencyAllocation/currencyAllocationThunks";
import { setParamsModalDetailLayer } from "@/store/slices/currencyAllocation/layerDetail/actions";
import { getModalDetailLayer } from "@/store/slices/currencyAllocation/layerDetail/thunks";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import {
    Button,
    Center,
    FormControl,
    Modal,
    ModalBody,
    ModalContent,
    ModalOverlay,
    Text,
    Box,
    Flex,
    Image
} from "@chakra-ui/react";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { getEntitiesMapped } from "../../../Traceability/components/helpers";
import { FormatComplianceBadgeColumns } from "../commons/FormatComplianceColumns";
import { getLayerDetailModalColumn } from "./LayerDetailModalColumn";
import { usePreventModalEscClose } from "@/hooks/usePreventModalEscClose";
import { SelectCommons } from "@/pages/intelligence/components";
import { MultiMonthSelector } from "@/shared/components/MultiMonthSelector";
import { BANKING_ENTITIES } from "@/helpers/Constants";
import { capaTag } from "@/shared/components/capaTag";
import TooltipCopy from "@/shared/components/TooltipCopy";

const numberFormat = (min: number, max: number) =>
    (amount: number) =>
        amount === 0
            ? "0"
            : amount.toLocaleString('es-VE', {
                minimumFractionDigits: min,
                maximumFractionDigits: max,
            });



const getConfigData = (transactionType: number, hasLayerColumn?: boolean, isSustitution?: boolean) => ({
    fields: [
        "operationDate",
        "taxId",
        "clientName",
        ...(isSustitution ? ["isSustitution"] : []),
        "bankingEntity",
        ...(hasLayerColumn ? ["layer"] : []),
        "amount",
        "counterValueVes",
        "bcvRate",
        "hasTaxDebt",
        "hasImports",
        "compliance",
        "economicActivity",
        ...(transactionType === 2 ? ["interventionMedium"] : []),
        "__meta",
    ],
});

const getKeysTotalized = (transactionType: number, hasLayerColumn?: boolean, isSustitution?: boolean) => [
    "TOTAL",
    "",
    "",
    "",
    ...(isSustitution ? [""] : []),
    ...(hasLayerColumn ? [""] : []),
    "amount",
    "counterValueVes",
    "",
    "",
    "",
    "",
    "",
    ...(transactionType === 2 ? [""] : []),
];

// Para el caso cuando no es 'stats' (typeParams === 'layer')
const keysTotalized = [
    "TOTAL",
    "",
    "",
    "",
    "amount",
    "counterValueVes",
    "",
    "",
    "",
    "",
    "",
];

interface LayerDetailModalProps {
    isOpen: any,
    onClose: any,
    typeParams?: 'layer' | 'stats'
    columns?: any
    setParamsModalDetail?: any
    paramsModalDetail?: any
    complianceDetailDaily?: any
    loadingModalDetail?: boolean
    isActiveTransactionType?: boolean
    showMultiMonthSelector?: boolean
    allowedRanges?: any[]
    isRangeMonths?: boolean
    isActiveTransactionTypeColumn?: boolean
    isBankEntities?: boolean
    hasLayerColumn?: boolean
    setMinMaxDateModal?: any
    isBcv?: boolean
    isSustitution?: boolean
}

export const LayerDetailModal: React.FC<LayerDetailModalProps> = ({
    isOpen,
    onClose,
    typeParams = 'layer',
    columns,
    setParamsModalDetail: propsSetParamsModalDetail,
    paramsModalDetail: propsParamsModalDetail,
    complianceDetailDaily: propsComplianceDetailDaily,
    loadingModalDetail: propsLoadingModalDetail,
    isActiveTransactionType = false,
    showMultiMonthSelector = false,
    allowedRanges = [],
    isRangeMonths = false,
    isActiveTransactionTypeColumn = false,
    isBankEntities = false,
    hasLayerColumn = false,
    setMinMaxDateModal,
    isBcv = false,
    isSustitution = false
}) => {
    const dispatch = useAppDispatch();

    const sharedFormats = [
        { name: "amount", format: numberFormat(2, 2) },
        { name: "taxId", format: (data: any) => <TooltipCopy numberAccount={data} /> },
        { name: "bcvRate", format: numberFormat(2, 2) },
        { name: "counterValueVes", format: numberFormat(2, 2) },
    ];

    const formatFooterRow = sharedFormats;

    usePreventModalEscClose(isOpen);
    const {
        paramsModalDetailLayer,
        tableCurrencyAllocationModal,
        loadingModalDetailLayer,
        paramsModalDetailStats: storeParamsModalDetailStats,
        complianceDetailDailyStats: storeComplianceDetailDailyStats,
        loadingModalDetailStats: storeLoadingModalDetailStats
    } = useAppSelector(state => state.currencyAllocation);

    const { transactionTypes } = useAppSelector(state => state.commons);

    const transactionTypesSelector = useMemo(() =>
        transactionTypes
            .filter(tx => tx.transactionTypeId === '1' || tx.transactionTypeId === '2')
            .map(tx => ({ value: tx.transactionTypeId, description: tx.description }))
            .sort((a: any, b: any) => b.value - a.value),
        [transactionTypes]);

    const [entityTable, setEntityTable] = useState<any[]>([]);

    const paramsModalDetailStats = propsParamsModalDetail || storeParamsModalDetailStats;
    const complianceDetailDailyStats = propsComplianceDetailDaily || storeComplianceDetailDailyStats;
    const loadingModalDetailStats = propsLoadingModalDetail ?? storeLoadingModalDetailStats;
    const setParamsModalDetailStats = propsSetParamsModalDetail || setParamsModalDetailStatsStore;

    const formatRow = [
        ...sharedFormats,
        { name: "compliance", format: (data: any) => FormatComplianceBadgeColumns(data) },
        ...(isSustitution ? [{
            name: "isSustitution", format: (data: any) => {
                const bg = data === "Si" ? "#F2B50F" : "#A0AEC0";
                return (
                    <Text bg={bg} display={"inline-block"} color={"white"} fontWeight={500} fontSize={"12px"} p={"4px 10px"} borderRadius={"4px"}>
                        {paramsModalDetailStats.transactionType !== "1" ? (
                            <>{data}</>
                        ) : (
                            <>-</>
                        )}
                    </Text>
                )
            }
        }] : []),
        ...(hasLayerColumn ? [{ name: "layer", format: (data: any) => capaTag(data || "") }] : []),
        {
            name: "bankingEntity", format: (data: any) => {
                const bankingEntity = BANKING_ENTITIES.find((bank: any) => bank.name === data)?.bankingEntityId

                return (
                    <Flex alignItems={"center"} gap={1} padding={"0px 20px"} justifyContent={"center"} w={"100%"}>
                        {
                            bankingEntity && (
                                <Image src={`/intelligence/logos_bancos/${bankingEntity}_banco.svg`} width={4} height={4} />
                            )
                        }
                        <Text fontWeight={500} fontSize={"12px"}>{data}</Text>
                    </Flex>
                )
            }
        }
    ]

    const processTableData = (data: any) => {
        return data.data.map((item: any) => {
            return {
                operationDate: moment(item.operationDate).format("DD-MM-YYYY"),
                taxId: item.clientNameSubstitution ? item.taxIdSubstitution.replace(/^([A-Z])/, '$1-') : item.taxId.replace(/^([A-Z])/, '$1-'),
                clientName: item.clientNameSubstitution ? item.clientNameSubstitution : item.clientName,
                bankingEntity: item.bankingEntity,
                ...(isSustitution ? { isSustitution: item?.clientNameSubstitution ? "Si" : "No" } : {}),
                ...(hasLayerColumn ? { layer: item.layer } : {}),
                amount: item.amount,
                counterValueVes: item.counterValueVes,
                bcvRate: item.bcvRate,
                hasTaxDebt: item.hasTaxDebt,
                hasImports: item.hasImports,
                compliance: item.compliance,
                economicActivity: item.economicActivity,
                interventionMedium: item.interventionMedium,
                clientNameSubstitution: item.clientNameSubstitution,
                taxIdSubstitution: item.taxIdSubstitution,

                // 👇 meta oculto con ambas identidades
                __meta: {
                    original: {
                        ...item,
                    }
                },
            };
        });
    };

    useEffect(() => {
        const data = typeParams === 'stats' ? complianceDetailDailyStats : tableCurrencyAllocationModal;
        if (!data.data) return;

        // TABLE CONFIGURATION
        const dataTable = processTableData(data)
        const configData = getConfigData(Number(paramsModalDetailStats.transactionType), hasLayerColumn, isSustitution);
        const mappedEntity = getEntitiesMapped({ data: dataTable, ...configData });
        setEntityTable(mappedEntity)
    }, [tableCurrencyAllocationModal, complianceDetailDailyStats, paramsModalDetailStats.transactionType]);

    // pagination
    useEffect(() => {
        if (typeParams === 'layer') {
            if (paramsModalDetailLayer.from && paramsModalDetailLayer.to && paramsModalDetailLayer.layer) {
                const formatParams = {
                    from: paramsModalDetailLayer.from,
                    to: paramsModalDetailLayer.to,
                    transactionType: paramsModalDetailLayer.transactionType,
                    bankingEntities: paramsModalDetailLayer.bankingEntities,
                    layer: paramsModalDetailLayer.layer,
                    limit: paramsModalDetailLayer.limit,
                    offset: paramsModalDetailLayer.offset,
                    taxId: paramsModalDetailLayer.taxId,
                    clientName: paramsModalDetailLayer.clientName,
                    personType: paramsModalDetailLayer.personType
                }
                dispatch(getModalDetailLayer(formatParams))
            }
        }
    }, [
        paramsModalDetailLayer.indexPage,
        paramsModalDetailLayer.limit,
        paramsModalDetailLayer.offset,
        paramsModalDetailLayer.from,
        paramsModalDetailLayer.to,
        paramsModalDetailLayer.taxId,
        paramsModalDetailLayer.clientName,
        paramsModalDetailLayer.layer,
        paramsModalDetailLayer.personType
    ]);

    useEffect(() => {
        if (typeParams === 'stats') {
            if (paramsModalDetailStats.from && paramsModalDetailStats.to && isOpen) {
                const formatParams: any = {
                    from: paramsModalDetailStats.from,
                    to: paramsModalDetailStats.to,
                    transactionType: paramsModalDetailStats.transactionType,
                    hasTaxDebt: paramsModalDetailStats.hasTaxDebt,
                    hasImports: paramsModalDetailStats.hasImports,
                    amountGreaterThan1000: paramsModalDetailStats.amountGreaterThan1000,
                    limit: paramsModalDetailStats.limit,
                    offset: paramsModalDetailStats.offset,
                    bankingEntityIds: paramsModalDetailStats.bankingEntityIds,
                    taxId: paramsModalDetailStats.taxId,
                    clientName: paramsModalDetailStats.clientName,
                    economicActivity: paramsModalDetailStats.economicActivity,
                    amountFilter: {
                        min: paramsModalDetailStats.minAmount,
                        max: paramsModalDetailStats.maxAmount
                    },
                    bcv: isBcv
                };

                // Solo agregar personType si tiene valor válido
                if (paramsModalDetailStats.personType && paramsModalDetailStats.personType.trim() !== '') {
                    formatParams.personType = paramsModalDetailStats.personType;
                }

                // Solo agregar compliance si tiene valor válido
                if (typeof paramsModalDetailStats.compliance === 'boolean') {
                    formatParams.compliance = paramsModalDetailStats.compliance;
                }

                // Solo agregar compliance si tiene valor válido
                if (typeof paramsModalDetailStats.isSustitution === 'boolean') {
                    formatParams.hasSubstitution = paramsModalDetailStats.isSustitution;
                }

                // Solo agregar isSustitution si tiene valor válido
                if (typeof paramsModalDetailStats.isSustitution === 'boolean') {
                    formatParams.isSustitution = paramsModalDetailStats.isSustitution;
                }

                // Solo agregar interventionMedium si tiene valor válido
                if (paramsModalDetailStats.interventionMedium && paramsModalDetailStats.interventionMedium.trim() !== '') {
                    formatParams.interventionMedium = paramsModalDetailStats.interventionMedium;
                }

                const layerFilter = paramsModalDetailStats.layerFilter
                if (layerFilter && layerFilter.trim() !== '') {
                    const conditionalKey = layerFilter === "1" ?
                        { hasTaxDebt: undefined, hasImports: true, amountGreaterThan1000: true } :
                        layerFilter === "2" ?
                            { hasTaxDebt: undefined, hasImports: false, amountGreaterThan1000: true } :
                            layerFilter === "3" ?
                                { hasTaxDebt: undefined, hasImports: undefined, amountGreaterThan1000: false } :
                                { hasTaxDebt: undefined, hasImports: undefined, amountGreaterThan1000: undefined };

                    formatParams.hasTaxDebt = conditionalKey.hasTaxDebt;
                    formatParams.hasImports = conditionalKey.hasImports;
                    formatParams.amountGreaterThan1000 = conditionalKey.amountGreaterThan1000;
                }

                if (paramsModalDetailStats.amountFilter && paramsModalDetailStats.amountFilter.min != null && paramsModalDetailStats.amountFilter.min !== '' && !isNaN(Number(paramsModalDetailStats.amountFilter.min))) {
                    formatParams.amountFilter.min = Number(paramsModalDetailStats.amountFilter.min);
                }

                if (paramsModalDetailStats.amountFilter && paramsModalDetailStats.amountFilter.max != null && paramsModalDetailStats.amountFilter.max !== '' && !isNaN(Number(paramsModalDetailStats.amountFilter.max))) {
                    formatParams.amountFilter.max = Number(paramsModalDetailStats.amountFilter.max);
                }

                dispatch(getComplianceDetailDailyStats(formatParams))
            }
        }
    }, [
        paramsModalDetailStats.indexPage,
        paramsModalDetailStats.limit,
        paramsModalDetailStats.offset,
        paramsModalDetailStats.taxId,
        paramsModalDetailStats.clientName,
        paramsModalDetailStats.from,
        paramsModalDetailStats.to,
        paramsModalDetailStats.bankingEntityIds,
        paramsModalDetailStats.economicActivity,
        paramsModalDetailStats.personType,
        paramsModalDetailStats.transactionType,
        paramsModalDetailStats.hasTaxDebt,
        paramsModalDetailStats.hasImports,
        paramsModalDetailStats.amountGreaterThan1000,
        paramsModalDetailStats.compliance,
        paramsModalDetailStats.interventionMedium,
        paramsModalDetailStats.minAmount,
        paramsModalDetailStats.maxAmount,
        paramsModalDetailStats?.layer,
        paramsModalDetailStats?.isSustitution
    ])

    return (
        <Modal
            isOpen={isOpen}
            onClose={() => {
                onClose();
            }}
            closeOnEsc={false}>
            <ModalOverlay />
            <ModalContent
                mx={8}
                my={8}
                padding="20px 20px"
                maxWidth={"90%"}
                bg={"#EBF4FC"}
            >
                <ModalBody p={0}>
                    {
                        isRangeMonths && (
                            <Text mb={"5px"} display={"inline-block"} bg={"#718096"} borderRadius={"4px"} fontSize={"16px"} fontWeight={700} color={"white"} p={"4px 10px"}>
                                {paramsModalDetailStats.rangeMonths}
                            </Text>
                        )
                    }
                    {
                        isBankEntities && (
                            <Flex display={"inline-flex"} alignItems={"center"} gap={1} mb={"12px"} backgroundColor={"#CBD5E0"} p={"4px 10px"} borderRadius={"4px"}>
                                {
                                    paramsModalDetailStats?.bankingEntityIds?.length > 0 && (
                                        <Image src={`/intelligence/logos_bancos/${paramsModalDetailStats.bankingEntityIds[0]}_banco.svg`} width={4} height={4} />)
                                }
                                <Text fontWeight={700}>{BANKING_ENTITIES.find((bank: any) => Number(bank.bankingEntityId) === Number(paramsModalDetailStats.bankingEntityIds[0]))?.aka || paramsModalDetailStats.bankingEntityIds[0] || 'Resto de enditades bancarias'}</Text>
                            </Flex>
                        )
                    }
                    <Box display={"flex"} justifyContent={"space-between"} alignItems={"center"} mb={"12px"}>
                        {
                            typeParams === 'layer' ? (
                                <Box>
                                    <Text mb={"5px"} display={"inline-block"} bg={paramsModalDetailLayer.bg} borderRadius={"4px"} fontSize={"16px"} fontWeight={700} color={"white"} p={"4px 10px"}>
                                        {paramsModalDetailLayer.subtitle}
                                    </Text>
                                    <Text color={"#54595F"} fontSize={"16px"} fontWeight={700} mb={"12px"}>
                                        {paramsModalDetailLayer.title}
                                    </Text>
                                </Box>
                            ) : (
                                <Box>
                                    {paramsModalDetailStats.subtitle &&
                                        <Text mb={"5px"} display={"inline-block"} bg={paramsModalDetailStats.bg} borderRadius={"4px"} fontSize={"16px"} fontWeight={700} color={"white"} p={"4px 10px"}>
                                            {paramsModalDetailStats.subtitle}
                                        </Text>
                                    }
                                    <Text color={"#54595F"} fontSize={"16px"} fontWeight={700}>
                                        {paramsModalDetailStats.title}
                                    </Text>
                                </Box>
                            )
                        }
                        <Box display={"flex"} gap={"10px"} alignItems={"center"} justifyContent={"space-between"}>
                            {
                                isActiveTransactionType && (
                                    <FormControl maxW={"200px"}>
                                        <SelectCommons
                                            variant="filled"
                                            style={{
                                                borderRadius: '6px',
                                                color: '#00568E',
                                                fontFamily: 'Roboto',
                                                fontSize: '16px',
                                                border: '1px #3182CE solid',
                                                fontWeight: '700',
                                                background: 'transparent',
                                            }}
                                            value={paramsModalDetailStats.transactionType}
                                            onChangeMethod={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                                dispatch(setParamsModalDetailStats({
                                                    transactionType: e.target.value,
                                                    indexPage: 0,
                                                    limit: 10,
                                                    offset: 0
                                                }));
                                            }}
                                            options={transactionTypesSelector}
                                            isDisabled={loadingModalDetailStats}
                                        />
                                    </FormControl>
                                )
                            }
                            {showMultiMonthSelector && (
                                <MultiMonthSelector
                                    selectedRanges={[{
                                        from: paramsModalDetailStats?.from,
                                        to: paramsModalDetailStats?.to
                                    }]}
                                    onSelectionChange={(ranges) => {
                                        if (setMinMaxDateModal) {
                                            dispatch(setMinMaxDateModal({
                                                from: ranges[0].from,
                                                to: ranges[0].to,
                                            }))
                                        }

                                        dispatch(setParamsModalDetailStats({
                                            from: ranges[0].from,
                                            to: ranges[0].to,
                                            indexPage: 0,
                                            limit: 10,
                                            offset: 0
                                        }))


                                    }
                                    }
                                    placeholder="Fecha"
                                    isDisabled={loadingModalDetailStats}
                                    onRefresh={() => dispatch(getComplianceDetailDailyStats(paramsModalDetailStats))}
                                    singleRange
                                    allowedRanges={allowedRanges}
                                />
                            )}
                        </Box>

                    </Box>
                    <CardWhiteTableOPT
                        data={entityTable}
                        columns={
                            typeParams === 'stats' && isActiveTransactionTypeColumn ?
                                columns(Number(paramsModalDetailStats.transactionType))
                                : typeParams === 'stats' ?
                                    columns() :
                                    getLayerDetailModalColumn()}
                        keysTotalized={typeParams === 'stats' && isActiveTransactionTypeColumn ?
                            getKeysTotalized(Number(paramsModalDetailStats.transactionType), hasLayerColumn, isSustitution) :
                            keysTotalized}
                        formatRow={formatRow}
                        formatFooterRow={formatFooterRow}
                        customClassTable={"table-custom-2"}
                        typeFilter="none"
                        isBordered={true}
                        border="16px"
                        isShadow={false}
                        minHeight="300px"
                        isPaginate={true}
                        setParamsTable={typeParams === 'stats' ? setParamsModalDetailStats : setParamsModalDetailLayer}
                        paramsTable={typeParams === 'stats' ? paramsModalDetailStats : paramsModalDetailLayer}
                        count={typeParams === 'stats' ? complianceDetailDailyStats.count : tableCurrencyAllocationModal.count}
                        loading={typeParams === 'stats' ? loadingModalDetailStats : loadingModalDetailLayer}
                        zIndexHeader={1}
                        isFilterInputPage={true}
                    />
                    <Center>
                        <Button
                            bg="#00568E"
                            color="white"
                            _hover={{ bg: "#004B7A" }}
                            onClick={() => {
                                if (!propsSetParamsModalDetail) {
                                    dispatch(setParamsModalDetailStats({
                                        subtitle: ""
                                    }));
                                } else {
                                    propsSetParamsModalDetail({
                                        subtitle: ""
                                    });
                                }
                                onClose();
                            }}
                            minW={'163px'}
                            mt={'24px'}
                            justifyContent={'center'}
                        >
                            Cerrar
                        </Button>
                    </Center>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
};
