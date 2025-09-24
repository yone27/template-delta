import useDevice from '@/hooks/useDevice';
import { SpinnerLoading } from '@/pages/intelligence/components';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { Box, Center, SimpleGrid, Text } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { BarChartWithSlider } from '../../../ForeignExchangeAllocation/components/commons/BarChartWithSlider';
import ChartCard from '../../../ForeignExchangeAllocation/components/commons/ChartCard';
import LayerSummaryCard from '../../../ForeignExchangeAllocation/components/commons/LayerSummaryCard';
import { CurrencyAllocationComparisonBCVFilter } from './CurrencyAllocationComparisonBCVFilter';
import { CurrencyAllocationComparisonBCVTable } from './CurrencyAllocationComparisonBCVTable';
import { percentageFormat } from '../../../ForeignExchangeAllocation/components/utils/helpers';

const currencyAllocationLayerConfigs = [
    { name: "Volumen monto total mesa de cambio", label: "Mesa de cambio", color: "#2C578E", dataKey: "transactionType1" },
    { name: "Volumen monto total intervención cambiaria", label: "Intervención cambiaria", color: "#D76868", dataKey: "transactionType2" },
];

export const CurrencyAllocationComparisonBCV = ({ title, refCard }: { title: string, refCard: React.RefObject<HTMLDivElement> }) => {
    const { isMobile, isTablet } = useDevice();
    const { currencyAllocationComparisonBCV, loadingCurrencyAllocationComparisonBCV, currencyAllocationComparisonBCVFilter, loadingCurrencyAllocationComparisonBCVTable } = useAppSelector((state: any) => state.currencyAllocationBCV);

    const [categories, setCategories] = useState<string[]>([]);
    const [barChartData, setBarChartData] = useState<any[]>([]);
    const [colorsBar, setColorsBar] = useState<string[]>([]);
    const [legendsNames, setLegendsNames] = useState<any[]>([]);

    useEffect(() => {
        if (currencyAllocationComparisonBCV?.dateRangeSummaries) {
            // Establecer categorías
            setCategories(currencyAllocationComparisonBCV.dateRangeSummaries.map((summary: any) =>
                summary.rangeMonths
            ));

            // Preparar datos para BarChartWithSlider
            setBarChartData(currencyAllocationLayerConfigs.map(config => ({
                name: config.label,
                data: currencyAllocationComparisonBCV.dateRangeSummaries.map((summary: any) => {
                    const transactionData = summary.summaries.find((s: any) =>
                        s.transactionTypeId === (config.dataKey === 'transactionType1' ? 1 : 2)
                    );
                    return {
                        amount: transactionData?.totalAmount || 0,
                        counterValue: transactionData?.totalCounterValueBs || 0,
                        percentage: percentageFormat(transactionData?.allocationPercentage || 0)
                    };
                })
            })));

            // Establecer colores y leyendas
            setColorsBar(currencyAllocationLayerConfigs.map(config => config.color));
            setLegendsNames(currencyAllocationLayerConfigs.map(config => ({
                label: config.label,
                name: config.name,
                color: config.color
            })));
        }
    }, [currencyAllocationComparisonBCV]);

    const combined = currencyAllocationLayerConfigs.map(cfg => ({
        name: cfg.name,
        label: cfg.label,
        color: cfg.color,
        // Obtener datos del summary general
        ...currencyAllocationComparisonBCV.summary?.byTransactionType?.find((item: any) =>
            item.transactionTypeId === (cfg.dataKey === 'transactionType1' ? 1 : 2)
        )
    }));

    const totalPercentage = (combined.find((item: any) => item.label === "Mesa de cambio")?.percentage || 0) + (combined.find((item: any) => item.label === "Intervención cambiaria")?.percentage || 0)

    const isDataAvailable = currencyAllocationComparisonBCV?.summary?.byTransactionType?.length

    return (
        <Box minHeight={"500px"}>
            <Box display={"flex"} alignItems={"center"} mb={"16px"}>
                <Text className="titleAccordion" fontWeight={600} flex={1}>
                    {title}
                </Text>
                <CurrencyAllocationComparisonBCVFilter isLoading={loadingCurrencyAllocationComparisonBCV || loadingCurrencyAllocationComparisonBCVTable} refCard={refCard} />
            </Box>
            {
                loadingCurrencyAllocationComparisonBCV
                    ?
                    <SpinnerLoading text="Obteniendo información..." minHeight='500px' />
                    :
                    !isDataAvailable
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
                                <BarChartWithSlider
                                    categories={categories}
                                    barChartDataDailyTraffic={barChartData}
                                    colorsBar={colorsBar}
                                    legendsNames={legendsNames}
                                />
                            </Box>
                            <Box mt={"32px"} mb={"32px"}>
                                <Box
                                    height={"1px"}
                                    bg={"#CBD5E0"}
                                />
                            </Box>
                            <Box display={"flex"} flexDirection={isMobile || isTablet ? "column" : "row"} gap={"20px"} mt={"24px"}>
                                {
                                    combined.map(({ name, label, color, totalAmount, totalClientCount, totalCounterValueBs, percentage }) => {
                                        return (
                                            <LayerSummaryCard
                                                key={name}
                                                summary={{
                                                    count: totalClientCount || 0,
                                                    amount: totalAmount || 0,
                                                    countervalue: totalCounterValueBs || 0,
                                                    percentage: percentage || 0
                                                }}
                                                color={color}
                                                name={label}
                                                backgroundColor={'#EDF2F7'}
                                            />
                                        );
                                    })
                                }
                                <LayerSummaryCard
                                    key={"Total volumen"}
                                    summary={{
                                        count: currencyAllocationComparisonBCV.summary.grandTotal.totalClientCount || 0,
                                        amount: currencyAllocationComparisonBCV.summary.grandTotal.totalAmount || 0,
                                        countervalue: currencyAllocationComparisonBCV.summary.grandTotal.totalCounterValueBs || 0,
                                        percentage: totalPercentage || 0
                                    }}
                                    color={"#718096"}
                                    name={"Total volumen"}
                                    backgroundColor={'#EDF2F7'}
                                />
                                {/* ChartCard para el resumen general de CurrencyAllocationComparisonBCV */}
                                <ChartCard
                                    summary={
                                        combined.map(combined => ({
                                            value: combined.totalAmount,
                                            percentage: combined.percentage,
                                            counterValueBs: combined.totalCounterValueBs,
                                            name: combined.label,
                                        }))
                                    }
                                    idTransaction={Number(currencyAllocationComparisonBCVFilter.transactionType)}
                                    title=""
                                    loading={loadingCurrencyAllocationComparisonBCV}
                                    height={266}
                                    subTitle='Comparación de asignaciones de divisas entre mesa de cambio e intervención cambiaria.'
                                    currencyId={"840"}
                                    isLegend={false}
                                    border={"1px solid var(--gray-300, #CBD5E0)"}
                                />
                            </Box>
                            <Text
                                fontSize={"14px"}
                                color={"#333"}
                                mt={"24px"}
                                fontWeight={400}
                            >
                                <b><i>Nota.</i></b> El cálculo del contravalor se estima tomando como base el promedio de las tasas oficiales del BCV correspondientes al período consultado.
                            </Text>
                            <CurrencyAllocationComparisonBCVTable />
                        </SimpleGrid>
            }
        </Box>
    )
} 