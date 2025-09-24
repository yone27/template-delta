import { Box, Center, SimpleGrid, Text } from '@chakra-ui/react'
import LayerSummaryCard from '../commons/LayerSummaryCard'
import { useEffect, useState } from 'react';
import { BarChartWithSlider } from '../commons/BarChartWithSlider';
import ChartCard from '../commons/ChartCard';
import useDevice from '@/hooks/useDevice';
import { ComplianceStatsFilter } from './ComplianceStatsFilter';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { SpinnerLoading } from '@/pages/intelligence/components';
import { ComplianceStatsTable } from './ComplianceStatsTable';
import moment from 'moment';

export const ComplianceStatsByAllocation = ({ title }: { title: string }) => {
    const { isMobile, isTablet } = useDevice();
    const { complianceStats, loadingComplianceStats } = useAppSelector((state: any) => state.currencyAllocation);

    const [categories, setCategories] = useState<string[]>([]);
    const [compliantData, setCompliantData] = useState<any[]>([]);
    const [nonCompliantData, setNonCompliantData] = useState<any[]>([]);
    
    const [filterLimit, setFilterLimit] = useState<number>(10);
    const [filterOffset, setFilterOffset] = useState<number>(0);
    const [indexPage, setIndexPage] = useState(0);

    useEffect(() => {
        if (loadingComplianceStats) {
            setFilterLimit(10);
            setFilterOffset(0);
            setIndexPage(0);
        }
    }, [loadingComplianceStats]);

    useEffect(() => {
        if (complianceStats?.dailyStats) {
            setCategories(complianceStats.dailyStats.map((state: any) =>
                moment(state.date).format("DD-MM-YYYY")
            ));

            setCompliantData(complianceStats.dailyStats.map((state: any) => ({
                amount: state.compliant.amount,
                counterValue: state.compliant.counterValueBs,
                percentage: state.compliant.percentage
            })));

            setNonCompliantData(complianceStats.dailyStats.map((state: any) => ({
                amount: state.nonCompliant.amount,
                counterValue: state.nonCompliant.counterValueBs,
                percentage: state.nonCompliant.percentage
            })));
        }
    }, [complianceStats]);

    // Totales consolidados (sin recorrer dailyStats)
    const compliantTotals = {
        // 👉 campos que espera LayerSummaryCard
        count: complianceStats?.summary?.compliant.clientCount ?? 0,
        amount: complianceStats?.summary?.compliant.amount ?? 0,
        countervalue: complianceStats?.summary?.compliant.counterValueBs ?? 0,
        percentage: complianceStats?.summary?.compliant.percentage ?? 0,

        // 👉 metadatos para la tarjeta
        layer: "Cumplen",
        color: "#48BB78",
    };

    const nonCompliantTotals = {
        count: complianceStats?.summary?.nonCompliant.clientCount ?? 0,
        amount: complianceStats?.summary?.nonCompliant.amount ?? 0,
        countervalue: complianceStats?.summary?.nonCompliant.counterValueBs ?? 0,
        percentage: complianceStats?.summary?.nonCompliant.percentage ?? 0,

        layer: "No cumplen",
        color: "#F56565",
    };

    return (
        <Box minHeight={"500px"}>
            <Box display={"flex"} alignItems={"center"} justifyContent={isMobile ? "center" : "space-between"} flexWrap={"wrap"} gap={"16px"} mb={"16px"}>
                <Text className="titleAccordion" fontWeight={600} textAlign={isMobile ? "center" : "left"}>
                    {title}
                </Text>
                <ComplianceStatsFilter isLoading={loadingComplianceStats} />
            </Box>
            {
                loadingComplianceStats
                    ?
                    <SpinnerLoading text="Obteniendo información..." minHeight='500px' />
                    :
                    !complianceStats?.dailyStats?.length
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
                                    barChartDataDailyTraffic={[
                                        {
                                            data: nonCompliantData,
                                        },
                                        {
                                            data: compliantData
                                        }
                                    ]}
                                    colorsBar={['#F56565', '#48BB78']}
                                    legendsNames={[
                                        { label: 'Clientes que no cumplen', name: 'No Cumplen', color: '#F56565' },
                                        { label: 'Clientes que cumplen', name: 'Cumplen', color: '#48BB78' }
                                    ]}
                                />
                            </Box>
                            <Box mt={"32px"} mb={"32px"}>
                                <Box
                                    height={"1px"}
                                    bg={"#CBD5E0"}
                                />
                            </Box>
                            <Box display={"flex"} flexDirection={isMobile || isTablet ? "column" : "row"} gap={"20px"} mt={"24px"}>
                                <LayerSummaryCard
                                    summary={{
                                        count: compliantTotals.count,
                                        amount: compliantTotals.amount,
                                        countervalue: compliantTotals.countervalue,
                                        percentage: compliantTotals.percentage,
                                    }}
                                    color={compliantTotals.color}
                                    name={compliantTotals.layer}
                                    backgroundColor="#EDF2F7"
                                />

                                <LayerSummaryCard
                                    summary={{
                                        count: nonCompliantTotals.count,
                                        amount: nonCompliantTotals.amount,
                                        countervalue: nonCompliantTotals.countervalue,
                                        percentage: nonCompliantTotals.percentage,
                                    }}
                                    color={nonCompliantTotals.color}
                                    name={nonCompliantTotals.layer}
                                    backgroundColor="#EDF2F7"
                                />
                                <ChartCard
                                    summary={[
                                        {
                                            value: complianceStats?.summary.compliant.amount || 0,
                                            percentage: complianceStats?.summary.compliant.percentage || 0,
                                            counterValueBs: complianceStats?.summary.compliant.counterValueBs || 0,
                                            name: "Cumplen"
                                        },
                                        {
                                            value: complianceStats?.summary.nonCompliant.amount || 0,
                                            percentage: complianceStats?.summary.nonCompliant.percentage || 0,
                                            counterValueBs: complianceStats?.summary.nonCompliant.counterValueBs || 0,
                                            name: "No cumplen"
                                        },
                                    ]}
                                    idTransaction={1}
                                    title=""
                                    loading={loadingComplianceStats}
                                    height={266}
                                    subTitle={'Porcentaje de asignación total clientes que cumplen o no cumplen en el período consultado.'}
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
                            <ComplianceStatsTable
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
