import { useAppSelector } from "@/store/slices/hooks/hookStore";
import { Box, Center, Divider, SimpleGrid, Text } from "@chakra-ui/react";
import ComplianceDetailByLayerExchangeDeskFilter from "./ComplianceDetailByLayerExchangeDeskFilter";
import { SpinnerLoading } from "@/pages/intelligence/components";
import ComplianceCardsLayers from "./ComplianceLayers";
import ForeignCurrencyComplianceCharts from "./ForeignCurrencyComplianceCharts";
import useDevice from "@/hooks/useDevice";

interface Props {
    refCard: any
    title: string
}

const ComplianceDetailByLayerExchangeDesk: React.FC<Props> = ({ refCard, title }) => {
    const { loadingCurrencyAllocationBanks, complianceDetailByLayerExchangeDesk, loadingComplianceDetailByLayerExchangeDesk } = useAppSelector(state => state.currencyAllocation);
    const loading = loadingComplianceDetailByLayerExchangeDesk || loadingCurrencyAllocationBanks;
    const { isMobile } = useDevice();
    const isEmptyData = complianceDetailByLayerExchangeDesk?.layers?.every(layer =>
        layer.clientCount === 0 && layer.amount === 0
    );

    return (
        <Box minHeight={"500px"}>
            <Box display={"flex"} alignItems={"center"} justifyContent={isMobile ? "center" : "space-between"} flexWrap={"wrap"} gap={"16px"} mb={"16px"}>
                <Text className="titleAccordion" fontWeight={600} textAlign={isMobile ? "center" : "left"}>
                    {title}
                </Text>
                <ComplianceDetailByLayerExchangeDeskFilter isLoading={loading} refCard={refCard} title={title} />
            </Box>

            {
                loading ?
                    <SpinnerLoading minHeight={"611px"} text="Obteniendo información..." />
                    :
                    !isEmptyData ?
                        <>
                            <Box>
                                <ForeignCurrencyComplianceCharts />
                                <Text color={"#333"} mt={"24px"} >
                                    <strong style={{ fontStyle: "italic" }}>Nota.</strong> El cálculo del Contravalor se estima tomando como base el promedio de las tasas oficiales del BCV correspondientes al periodo consultado. </Text>
                                <Divider
                                    width="100%"
                                    border="1px #A0AEC0 solid"
                                    boxSizing="border-box"
                                    my={"24px"}
                                />
                                <ComplianceCardsLayers />
                            </Box>
                        </>
                        :
                        <SimpleGrid columns={1} width={'100%'} height={'100%'} minHeight={"500px"}>
                            <Center>
                                <Text
                                    variant={'textBoldBig'}
                                >
                                    No hay información disponible para esta gráfica.
                                </Text>
                            </Center>
                        </SimpleGrid>

            }
        </Box>
    )
}

export default ComplianceDetailByLayerExchangeDesk
