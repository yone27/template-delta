import useDevice from '@/hooks/useDevice';
import { SpinnerLoading } from '@/pages/intelligence/components';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { Box, Center, SimpleGrid, Text } from '@chakra-ui/react';
import { CurrencyLayerAllocationFilter } from '.';
import LayerSummaryCard from '../../../ForeignExchangeAllocation/components/commons/LayerSummaryCard';
import CurrencyLayerAllocationChart from './CurrencyLayerAllocationChart';
import { CurrencyLayerAllocationTable } from './CurrencyLayerAllocationTable';

const layerConfigs = [
    { layer: 'Capa 1', color: '#4E6DD1' },
    { layer: 'Capa 2', color: '#9BD771' },
    { layer: 'Capa 3', color: '#EAB949' },
];

export const CurrencyLayerAllocation = ({ title, refCard }: { title: string, refCard: React.RefObject<HTMLDivElement> }) => {
    /* ======== hooks ======== */
    const { isMobile, isTablet } = useDevice();
    const {
        currencyLayerAllocation,
        loadingCurrencyLayerAllocation,
        loadingCurrencyLayerAllocationTable,
    } = useAppSelector((state: any) => state.currencyAllocationBCV);

    /* ====================   TARJETAS RESUMEN   ==================== */
    const layerSummaries: any[] = currencyLayerAllocation?.grandTotal?.byLayers?.map((cfg: any) => {
        const color = layerConfigs.find((config) => config.layer === cfg.layer)?.color;
        
        return {
            layer: cfg.layer,
            color: color,
            totalAmount: cfg.totalAmount,
            totalCounterValueBs: cfg.totalCounterValueBs,
            totalClientCount: cfg.totalClientCount,
            percentage: cfg.percentage,
        }
    })

    return (
        <Box minHeight={"500px"}>
            <Box display={"flex"} alignItems={"center"} mb={"16px"}>
                <Text className="titleAccordion" fontWeight={600} flex={1}>
                    {title}
                </Text>
                <CurrencyLayerAllocationFilter title={title} isLoading={loadingCurrencyLayerAllocation || loadingCurrencyLayerAllocationTable} refCard={refCard} />
            </Box>
            {
                loadingCurrencyLayerAllocation
                    ?
                    <SpinnerLoading text="Obteniendo información..." minHeight='500px' />
                    :
                    !currencyLayerAllocation?.dateRangeSummaries?.length
                        ?
                        <SimpleGrid columns={1} width={'100%'} height={'100%'} minHeight={"500px"}>
                            <Center>
                                <Text
                                    variant={'textBoldBig'}
                                >
                                    No hay información disponible para esta gráfica.
                                </Text>
                            </Center>
                        </SimpleGrid>
                        :
                        <SimpleGrid columns={1} width={'100%'} height={'100%'} minHeight={"500px"}>
                            <Box>
                                <CurrencyLayerAllocationChart />
                            </Box>
                            <Box mb={"32px"}>
                                <Box
                                    height={"1px"}
                                    bg={"#CBD5E0"}
                                />
                            </Box>
                            <Box
                                display="flex"
                                flexDirection={isMobile || isTablet ? 'column' : 'row'}
                                gap="20px"
                                mt="24px"
                            >
                                {layerSummaries.map(
                                    ({
                                        layer,
                                        color,
                                        totalAmount,
                                        totalClientCount,
                                        totalCounterValueBs,
                                        percentage,
                                    }) => (
                                        <LayerSummaryCard
                                            key={layer}
                                            summary={{
                                                count: totalClientCount,
                                                amount: totalAmount,
                                                countervalue: totalCounterValueBs,
                                                percentage: percentage,
                                            }}
                                            subColor="#5B6F97"
                                            color={color}
                                            name={layer}
                                            backgroundColor="#EDF2F7"
                                        />
                                    ),
                                )}
                            </Box>
                            <Text
                                fontSize={"14px"}
                                color={"#333"}
                                mt={"24px"}
                                fontWeight={400}
                            >
                                <b><i>Nota.</i></b> El cálculo del contravalor se estima tomando como base el promedio de las tasas oficiales del BCV correspondientes al período consultado.
                            </Text>
                            <CurrencyLayerAllocationTable />
                        </SimpleGrid>
            }
        </Box>
    )
} 