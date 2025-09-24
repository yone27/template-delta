import { BANKING_ENTITIES } from '@/helpers/Constants';
import useDevice from '@/hooks/useDevice';
import { SpinnerLoading } from '@/pages/intelligence/components';
import { TopBankAllocationEntity } from '@/store/slices/currencyAllocation/topBankAllocations/interface';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { Box, Center, SimpleGrid, Text } from '@chakra-ui/react';
import { BarChartWithSlider } from '../commons/BarChartWithSlider';
import { useEffect, useState } from 'react';
import LayerSummaryCard from '../commons/LayerSummaryCard';
import { TopBankAllocationsFilter } from './TopBankAllocationsFilter';
import { TopBankAllocationsTable } from './TopBankAllocationsTable';

export const TopBankAllocations = ({ title }: { title: string }) => {
    const { isMobile, isTablet } = useDevice();
    const { loadingTopBankAllocation, topBankAllocation } = useAppSelector((state: any) => state.currencyAllocation);

    const [categories, setCategories] = useState<string[]>([]);
    const [colors, setColors] = useState<string[]>([]);
    const [legendsNames, setLegendsNames] = useState<{label: string, name: string, color: string}[]>([]);
    const [bankData, setBankData] = useState<any[]>([]);

    useEffect(() => {
        const newCategories = topBankAllocation?.ranking?.map((bankGlobal: TopBankAllocationEntity) => 
            BANKING_ENTITIES.find(bank => bank.bankingEntityId === bankGlobal.bankingEntityId)?.aka
        ) || [];

        const newColors = topBankAllocation?.ranking?.map((bankGlobal: TopBankAllocationEntity) =>
            BANKING_ENTITIES.find(bank => bank.bankingEntityId === bankGlobal.bankingEntityId)?.color
        ) || [];
        const newLegendsNames = (topBankAllocation?.ranking || [])
            .map((bankGlobal: TopBankAllocationEntity) => ({
                label: BANKING_ENTITIES.find(bank => bank.bankingEntityId === bankGlobal.bankingEntityId)?.aka,
                name: BANKING_ENTITIES.find(bank => bank.bankingEntityId === bankGlobal.bankingEntityId)?.aka,
                color: BANKING_ENTITIES.find(bank => bank.bankingEntityId === bankGlobal.bankingEntityId)?.color,
            }));

        
        const newBankData = (topBankAllocation?.ranking || [])
            .map((bank_for_series: TopBankAllocationEntity) => {
                const series_data_points = newCategories.map(() => {
                    return {
                        amount: bank_for_series.totalAmount,
                        counterValue: bank_for_series.totalCounterValueBs,
                        percentage: bank_for_series.percentage,
                    };
                });
                return { data: series_data_points };
            });
            
        setCategories(newCategories);
        setColors(newColors);
        setLegendsNames(newLegendsNames);
        setBankData(newBankData);
    }, [topBankAllocation])

    const [filterLimit, setFilterLimit] = useState<number>(10);
    const [filterOffset, setFilterOffset] = useState<number>(0);
    const [indexPage, setIndexPage] = useState(0);

    useEffect(() => {
        if (loadingTopBankAllocation) {
            setFilterLimit(10);
            setFilterOffset(0);
            setIndexPage(0);
        }
    }, [loadingTopBankAllocation]);

    const banks = topBankAllocation?.ranking || [];

    const totals = banks.reduce((prev: any, current: TopBankAllocationEntity) => {
        prev.amount += current.totalAmount;
        prev.countervalue += current.totalCounterValueBs;
        prev.percentage += current.percentage;
        return prev;
    }, { amount: 0, countervalue: 0, percentage: 0 });

    const maxBank = banks.reduce((prev: TopBankAllocationEntity, current: TopBankAllocationEntity) =>
        current.totalAmount > prev.totalAmount ? current : prev,
        banks[0]
    );

    const minBank = banks.reduce((prev: TopBankAllocationEntity, current: TopBankAllocationEntity) =>
        current.totalAmount < prev.totalAmount ? current : prev,
        banks[0]
    );

    const maxBankData = {
        amount: maxBank?.totalAmount || 0,
        countervalue: maxBank?.totalCounterValueBs || 0,
        percentage: maxBank?.percentage || 0,
    };

    const minBankData = {
        amount: minBank?.totalAmount || 0,
        countervalue: minBank?.totalCounterValueBs || 0,
        percentage: minBank?.percentage || 0,
    };

    const layerConfigs = [
        {
            name: "Total asignado para todas las entidades bancarias",
            label: "Total asignado para todas las entidades bancarias",
            color: "#718096",
            summary: totals,
        },
        {
            name: "Entidad con mayor asignación:",
            label: "Entidad con mayor asignación:",
            color: "#718096",
            summary: maxBankData,
            subtitle: maxBank?.bankingEntityName,
            subColor: maxBank?.bankingEntityId ? BANKING_ENTITIES.find(bank => bank.bankingEntityId === maxBank.bankingEntityId)?.color : "#C1224F"

        },
        {
            name: "Entidad con menor asignación:",
            label: "Entidad con menor asignación:",
            color: "#718096",
            summary: minBankData,
            subtitle: minBank?.bankingEntityName,
            subColor: minBank?.bankingEntityId ? BANKING_ENTITIES.find(bank => bank.bankingEntityId === minBank.bankingEntityId)?.color : "#C1224F"
        },
    ];

    return (
        <Box minHeight={"500px"}>
            <Box display={"flex"} alignItems={"center"} justifyContent={isMobile ? "center" : "space-between"} flexWrap={"wrap"} gap={"16px"} mb={"16px"}>
                <Text className="titleAccordion" fontWeight={600} textAlign={isMobile ? "center" : "left"}>
                    {title}
                </Text>
                <TopBankAllocationsFilter isLoading={loadingTopBankAllocation} />
            </Box>
            {
                loadingTopBankAllocation
                    ?
                    <SpinnerLoading text="Obteniendo información..." minHeight='500px' />
                    :
                    (!topBankAllocation?.ranking?.length)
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
                                    barChartDataDailyTraffic={bankData}
                                    colorsBar={colors}
                                    legendsNames={legendsNames}
                                    isSingleBar={true}
                                    labelRotate={true}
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
                            <TopBankAllocationsTable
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
