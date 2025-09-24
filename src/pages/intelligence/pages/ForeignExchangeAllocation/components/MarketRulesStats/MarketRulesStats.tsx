import { Box, Center, SimpleGrid, Text } from '@chakra-ui/react';
import LayerSummaryCard from '../commons/LayerSummaryCard'; // Ajusta la ruta si es necesario
import { useEffect, useState } from 'react';
import { BarChartWithSlider } from '../commons/BarChartWithSlider'; // Ajusta la ruta si es necesario
import ChartCard from '../commons/ChartCard'; // Ajusta la ruta si es necesario
import useDevice from '@/hooks/useDevice';
import { MarketRulesStatsFilter } from './MarketRulesStatsFilter';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { SpinnerLoading } from '@/pages/intelligence/components';
import { MarketRulesStatsTable } from './MarketRulesStatsTable';
import moment from 'moment';

// Definición de las "capas" o categorías para MarketRulesStats
const marketLayerConfigs = [
    { name: "Clientes que no han importado", label: "Clientes que no han importado", color: "#29668B", dataKey: "nonCompliantNoDebtNoImports" },
    { name: "Clientes que han importado", label: "Clientes que han importado", color: "#77387D", dataKey: "importers" },
    { name: "Cumplen", label: "Cumplen con las reglas del mercado", color: "#239F95", dataKey: "compliant" },
    { name: "En deuda con el SENIAT", label: "En deuda con el SENIAT", color: "#C73F65", dataKey: "nonCompliantWithSeniatDebt" },
];

type Config = typeof marketLayerConfigs[number];

type DataKey = Config["dataKey"];

export const MarketRulesStats = ({ title }: { title: string }) => {
    const { isMobile, isTablet } = useDevice();
    const { marketRulesStats, loadingMarketRulesStats, currencyAllocationFilterGlobal } = useAppSelector((state: any) => state.currencyAllocation);

    const [categories, setCategories] = useState<string[]>([]);
    const [barChartData, setBarChartData] = useState<any[]>([]);
    const [colorsBar, setColorsBar] = useState<string[]>([]);
    const [legendsNames, setLegendsNames] = useState<any[]>([]);

    useEffect(() => {
        if (marketRulesStats?.dailyStats) {
            // Establecer categorías
            setCategories(marketRulesStats.dailyStats.map((stat: any) =>
                moment(stat.date).format("DD-MM-YYYY")
            ));

            // Preparar datos para BarChartWithSlider
            setBarChartData(marketLayerConfigs.map(config => ({
                name: config.label,
                data: marketRulesStats.dailyStats.map((stat: any) => ({
                    amount: stat[config.dataKey]?.amount || 0,
                    counterValue: stat[config.dataKey]?.counterValueBs || 0,
                    percentage: stat[config.dataKey]?.percentage || 0
                }))
            })));

            // Establecer colores y leyendas
            setColorsBar(marketLayerConfigs.map(config => config.color));
            setLegendsNames(marketLayerConfigs.map(config => ({
                label: config.label,
                name: config.name,
                color: config.color
            })));
        }
    }, [marketRulesStats]);

    const [filterLimit, setFilterLimit] = useState<number>(10);
    const [filterOffset, setFilterOffset] = useState<number>(0);
    const [indexPage, setIndexPage] = useState(0);

    useEffect(() => {
        if (loadingMarketRulesStats) {
            setFilterLimit(10);
            setFilterOffset(0);
            setIndexPage(0);
        }
    }, [loadingMarketRulesStats]);

    const combined = marketLayerConfigs.map(cfg => ({
        name: cfg.name,
        label: cfg.label,
        color: cfg.color,
        // aquí "as DataKey" asegura el tipo correcto
        ...marketRulesStats.summary[cfg.dataKey as DataKey]
    }));

    return (
        <Box minHeight={"500px"}>
            <Box display={"flex"} alignItems={"center"} justifyContent={isMobile ? "center" : "space-between"} flexWrap={"wrap"} gap={"16px"} mb={"16px"}>
                <Text className="titleAccordion" fontWeight={600} textAlign={isMobile ? "center" : "left"}>
                    {title}
                </Text>
                <MarketRulesStatsFilter isLoading={loadingMarketRulesStats} />
            </Box>
            {
                loadingMarketRulesStats
                    ?
                    <SpinnerLoading text="Obteniendo información..." minHeight='500px' />
                    :
                    !marketRulesStats?.dailyStats?.length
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
                                    combined.map(({ name, label, color, amount, clientCount, counterValueBs, percentage }) => {
                                        return (
                                            <LayerSummaryCard
                                                key={name}
                                                summary={{
                                                    count: clientCount,
                                                    amount: amount,
                                                    countervalue: counterValueBs,
                                                    percentage: percentage
                                                }}
                                                color={color}
                                                name={label}
                                                backgroundColor={'#EDF2F7'}
                                                minHTitle={"80px"}
                                            />
                                        );
                                    })
                                }
                                {/* ChartCard para el resumen general de Market Rules, similar al de ComplianceStatsByAllocation */}
                                    <ChartCard
                                        summary={
                                            combined.map(combined => ({
                                                value: combined.amount,
                                                percentage: combined.percentage,
                                                counterValueBs: combined.counterValueBs,
                                                name: combined.label
                                            }))
                                        }
                                        idTransaction={currencyAllocationFilterGlobal.transactionType}
                                        title=""
                                        loading={loadingMarketRulesStats}
                                        height={266}
                                        subTitle='Porcentaje de clientes que han importado o no, en deuda con el SENIAT y cumplen con las reglas del mercado.'
                                        currencyId={"840"}
                                        isLegend={false}
                                        border={"1px solid var(--gray-300, #CBD5E0)"}
                                        isPercentage={true}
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
                            <MarketRulesStatsTable
                                filterLimit={filterLimit}
                                filterOffset={filterOffset}
                                indexPage={indexPage}
                                setFilterLimit={setFilterLimit}
                                setFilterOffset={setFilterOffset}
                                setIndexPage={setIndexPage}
                            />
                        </SimpleGrid>
            }
        </Box>
    )
} 