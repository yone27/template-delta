import useDevice from '@/hooks/useDevice';
import { SpinnerLoading } from '@/pages/intelligence/components';
import { EconomicActivityEntity } from '@/store/slices/currencyAllocation/economicActivity/interface';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { Box, Center, SimpleGrid, Text } from '@chakra-ui/react';
import { BarChartWithSlider } from '../commons/BarChartWithSlider';
import { useEffect, useState } from 'react';
import LayerSummaryCard from '../commons/LayerSummaryCard';
import { EconomicActivityTable } from './EconomicActivityTable';
import { percentageFormat } from '../utils/helpers';
import { EconomicActivityFilter } from './EconomicActivityFilter';

export const EconomicActivity = ({ title }: { title: string }) => {
    const { isMobile, isTablet } = useDevice();
    const { loadingEconomicActivity, economicActivity, loadingEconomicActivityList } = useAppSelector((state: any) => state.currencyAllocation);

    const [categories, setCategories] = useState<string[]>([]);
    const [colors, setColors] = useState<string[]>([]);
    const [legendsNames, setLegendsNames] = useState<{ label: string, name: string, color: string }[]>([]);
    const [activityData, setActivityData] = useState<any[]>([]);

    useEffect(() => {
        const newCategories = economicActivity?.ranking?.map((_: EconomicActivityEntity, index: number) =>
            index + 1
        ) || [];

        const newColors = ['#D76868'];

        const newLegendsNames = (economicActivity?.ranking || [])
            .map((activity: EconomicActivityEntity) => ({
                label: activity.economicActivity,
                name: activity.economicActivity,
                color: '#E0B453',
            }));

        const newActivityData = (economicActivity?.ranking || [])
            .map((activity: EconomicActivityEntity) => {
                const series_data_points = newCategories.map(() => {
                    return {
                        amount: activity.totalAmount,
                        counterValue: activity.totalCounterValueBs,
                        percentage: activity.percentage,
                        economicActivity: activity.economicActivity,
                        percentageFormat: percentageFormat(activity.percentage),
                    };
                });
                return { data: series_data_points };
            });

        setCategories(newCategories);
        setColors(newColors);
        setLegendsNames(newLegendsNames);
        setActivityData(newActivityData);
    }, [economicActivity]);

    const [filterLimit, setFilterLimit] = useState<number>(10);
    const [filterOffset, setFilterOffset] = useState<number>(0);
    const [indexPage, setIndexPage] = useState(0);

    useEffect(() => {
        if (loadingEconomicActivity) {
            setFilterLimit(10);
            setFilterOffset(0);
            setIndexPage(0);
        }
    }, [loadingEconomicActivity]);

    const activities = economicActivity?.ranking || [];

    const totals = activities.reduce((prev: any, current: EconomicActivityEntity) => {
        prev.amount += current.totalAmount;
        prev.countervalue += current.totalCounterValueBs;
        prev.percentage += current.percentage;
        return prev;
    }, { amount: 0, countervalue: 0, percentage: 0 });

    const maxActivity = activities.reduce((prev: EconomicActivityEntity, current: EconomicActivityEntity) =>
        current.totalAmount > prev.totalAmount ? current : prev,
        activities[0]
    );

    const minActivity = activities[activities.length - 1];

    const maxActivityData = {
        amount: maxActivity?.totalAmount || 0,
        countervalue: maxActivity?.totalCounterValueBs || 0,
        percentage: maxActivity?.percentage || 0,
    };

    const minActivityData = {
        amount: minActivity?.totalAmount || 0,
        countervalue: minActivity?.totalCounterValueBs || 0,
        percentage: minActivity?.percentage || 0,
        percentageFormat: percentageFormat(minActivity?.percentage) || 0,
    };

    const layerConfigs = [
        {
            name: "Total asignado para todas las Actividades Económicas",
            label: "Monto total asignado para todas las actividades económicas",
            color: "#718096",
            summary: totals,
        },
        {
            name: "Actividad con mayor asignación:",
            label: "Actividad con mayor asignación:",
            color: "#718096",
            summary: maxActivityData,
            subtitle: maxActivity?.economicActivity,
            subColor: maxActivity?.color || "#18B255"
        },
        {
            name: "Actividad con menor asignación:",
            label: "Actividad con menor asignación:",
            color: "#718096",
            summary: minActivityData,
            subtitle: minActivity?.economicActivity,
            subColor: minActivity?.color || "#F56565"
        },
    ];

    return (
        <Box minHeight={"500px"}>
            <Box display={"flex"} alignItems={"center"} justifyContent={isMobile ? "center" : "space-between"} flexWrap={"wrap"} gap={"16px"} mb={"16px"}>
                <Text className="titleAccordion" fontWeight={600} textAlign={isMobile ? "center" : "left"}>
                    {title}
                </Text>
                <EconomicActivityFilter isLoading={loadingEconomicActivity || loadingEconomicActivityList} />
            </Box>
            {
                loadingEconomicActivity || loadingEconomicActivityList
                    ?
                    <SpinnerLoading text="Obteniendo información..." minHeight='500px' />
                    :
                    (!economicActivity?.ranking?.length)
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
                            <Box marginBottom={"-100px"}>
                                <BarChartWithSlider
                                    categories={categories}
                                    barChartDataDailyTraffic={activityData}
                                    colorsBar={colors}
                                    legendsNames={legendsNames}
                                    isSingleBar={true}
                                    customTooltipFields={[
                                        {
                                            key: 'economicActivity',
                                            label: 'Actividad Económica'
                                        }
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
                                {
                                    layerConfigs.map(({ name, label, color, summary, subtitle, subColor }) => {
                                        return (
                                            <LayerSummaryCard
                                                key={name}
                                                summary={summary}
                                                color={color}
                                                name={label}
                                                subtitle={subtitle}
                                                subColor={subColor}
                                                backgroundColor={'#EDF2F7'}
                                                minH={'auto'}
                                            />
                                        );
                                    })
                                }
                            </Box>
                            <Text
                                fontSize={"14px"}
                                color={"#333"}
                                mt={"24px"}
                                fontWeight={400}
                            >
                                <b><i>Nota.</i></b> El cálculo del contravalor se estima tomando como base el promedio de las tasas oficiales del BCV correspondientes al período consultado.
                            </Text>
                            <EconomicActivityTable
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