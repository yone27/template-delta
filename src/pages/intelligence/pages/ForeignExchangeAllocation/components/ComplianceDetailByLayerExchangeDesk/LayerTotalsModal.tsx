import { CardWhiteTableOPT } from "@/pages/intelligence/components/Commons/Tables/components/CardWhiteTableOPT";
import { setParamsModalTotalsLayer } from "@/store/slices/currencyAllocation/layerDetail/actions";
import { getModalTotalsLayer } from "@/store/slices/currencyAllocation/layerDetail/thunks";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import {
    Button,
    Center,
    Flex,
    Image,
    Modal,
    ModalBody,
    ModalContent,
    ModalOverlay,
    Text
} from "@chakra-ui/react";
import moment from "moment";
import { useEffect, useState } from "react";
import { getEntitiesMapped } from "../../../Traceability/components/helpers";
import { FormatComplianceBadgeColumns } from "../commons/FormatComplianceColumns";
import { getLayerTotalModalColumn } from "./LayerTotalModalColumn";
import { usePreventModalEscClose } from "@/hooks/usePreventModalEscClose";
import { BANKING_ENTITIES } from "@/helpers/Constants";

interface Props {
    isOpen: any,
    onClose: any,
}

const numberFormat = (min: number, max: number) =>
    (amount: number) =>
        amount === 0
            ? "0"
            : amount.toLocaleString('es-VE', {
                minimumFractionDigits: min,
                maximumFractionDigits: max,
            });

const sharedFormats = [
    { name: "amount", format: numberFormat(2, 2) },
    { name: "counterValueVes", format: numberFormat(2, 2) },
    { name: "bcvRate", format: numberFormat(2, 2) },
];

const formatFooterRow = sharedFormats;

const configData = {
    fields: [
        "operationDate",
        "taxId",
        "clientName",
        "bankingEntity",
        "amount",
        "counterValueVes",
        "bcvRate",
        "hasTaxDebt",
        "hasImports",
        "compliance",
        "economicActivity",
    ],
}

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
]

export const LayerTotalsModal: React.FC<Props> = ({ isOpen, onClose }) => {
    const dispatch = useAppDispatch();
    const { paramsModalTotalsLayer, tableCurrencyAllocationModal, loadingModalDetailLayer } = useAppSelector(state => state.currencyAllocation);
    const [entityTable, setEntityTable] = useState<any[]>([]);
    usePreventModalEscClose(isOpen);

    const formatRow = [
        ...sharedFormats,
        { name: "compliance", format: (data: any) => FormatComplianceBadgeColumns(data) },
        { name: "bankingEntity", format: (data: any) => {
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
        } }
    ]

    const processTableData = (data: any) => {
        return data.data.map((item: any) => {
            return {
                operationDate: moment(item.operationDate).format("DD-MM-YYYY"),
                taxId: item.taxId.replace(/^([A-Z])/, '$1-'),
                clientName: item.clientName,
                bankingEntity: item.bankingEntity,
                amount: item.amount,
                counterValueVes: item.counterValueVes,
                bcvRate: item.bcvRate,
                hasTaxDebt: item.hasTaxDebt,
                hasImports: item.hasImports,
                compliance: item.compliance,
                economicActivity: item.economicActivity
            };
        });
    };

    useEffect(() => {
        if (!tableCurrencyAllocationModal.data) return;

        // TABLE CONFIGURATION
        const dataTable = processTableData(tableCurrencyAllocationModal)
        const mappedEntity = getEntitiesMapped({ data: dataTable, ...configData });

        setEntityTable(mappedEntity)
    }, [tableCurrencyAllocationModal]);

    // pagination
    useEffect(() => {
        if (paramsModalTotalsLayer.from && paramsModalTotalsLayer.to) {
            const formatParams = {
                from: paramsModalTotalsLayer.from,
                to: paramsModalTotalsLayer.to,
                transactionType: paramsModalTotalsLayer.transactionType,
                bankingEntityIds: paramsModalTotalsLayer.bankingEntityIds,
                compliance: paramsModalTotalsLayer.compliance,
                limit: paramsModalTotalsLayer.limit,
                offset: paramsModalTotalsLayer.offset,
                taxId: paramsModalTotalsLayer.taxId,
                clientName: paramsModalTotalsLayer.clientName,
                personType: paramsModalTotalsLayer.personType
            }

            dispatch(getModalTotalsLayer(formatParams))
        }
    }, [paramsModalTotalsLayer.indexPage, 
        paramsModalTotalsLayer.limit, 
        paramsModalTotalsLayer.offset,
        paramsModalTotalsLayer.taxId,
        paramsModalTotalsLayer.clientName,
        paramsModalTotalsLayer.from,
        paramsModalTotalsLayer.to,
        paramsModalTotalsLayer.bankingEntityIds,
        paramsModalTotalsLayer.compliance,
        paramsModalTotalsLayer.personType
    ]);

    return (
        <Modal isOpen={isOpen} onClose={onClose} closeOnEsc={false}>
            <ModalOverlay />
            <ModalContent
                mx={8}
                my={8}
                padding="20px 20px"
                maxWidth={"90%"}
                bg={"#EBF4FC"}
            >
                <ModalBody p={0}>
                    <Text mb={"5px"} display={"inline-block"} bg={paramsModalTotalsLayer.bg} borderRadius={"4px"} fontSize={"16px"} fontWeight={700} color={"white"} p={"4px 10px"}>
                        {paramsModalTotalsLayer.subtitle}
                    </Text>
                    <Text color={"#54595F"} fontSize={"16px"} fontWeight={700} mb={"12px"}>
                        {paramsModalTotalsLayer.title}
                    </Text>
                    <CardWhiteTableOPT
                        data={entityTable}
                        columns={getLayerTotalModalColumn()}
                        keysTotalized={keysTotalized}
                        formatRow={formatRow}
                        formatFooterRow={formatFooterRow}
                        customClassTable={"table-custom-2"}
                        typeFilter="none"
                        isBordered={true}
                        border="16px"
                        isShadow={false}
                        minHeight="auto"
                        isPaginate={true}   
                        setParamsTable={setParamsModalTotalsLayer}
                        paramsTable={paramsModalTotalsLayer}
                        count={tableCurrencyAllocationModal.count}
                        loading={loadingModalDetailLayer}
                        zIndexHeader={1}
                        isFilterInputPage={true}
                    />
                    <Center>
                        <Button
                            bg="#00568E"
                            color="white"
                            _hover={{ bg: "#004B7A" }}
                            onClick={() => {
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
