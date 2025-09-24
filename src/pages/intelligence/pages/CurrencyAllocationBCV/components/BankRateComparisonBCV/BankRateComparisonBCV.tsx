import useDevice from '@/hooks/useDevice';
import { SpinnerLoading } from '@/pages/intelligence/components';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { Box, Center, SimpleGrid, Text } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { BarChartWithSlider } from '../../../ForeignExchangeAllocation/components/commons/BarChartWithSlider';
import LayerSummaryCard from '../../../ForeignExchangeAllocation/components/commons/LayerSummaryCard';
import { BankRateComparisonBCVFilter, BankRateComparisonBCVTable } from '.';
import { BANKING_ENTITIES } from '@/helpers/Constants';
import { percentageFormat } from '../../../ForeignExchangeAllocation/components/utils/helpers';

// Colores para cada mes
const monthColors = [
    '#7372A1',  // Enero 2024
    '#2AB6B8',  // Febrero 2024
    '#B952BA',  // Marzo 2024
    '#F17E7E',  // Abril 2024
    '#322171',  // Mayo 2024
    '#7053D8',  // Junio 2024
    '#4CABE5',  // Julio 2024
    '#41475C',  // Agosto 2024
    '#1A7278',  // Septiembre 2024
    '#9BD771',  // Octubre 2024
    '#B14F6A',  // Noviembre 2024
    '#9CB0BE',  // Diciembre 2024
];

export const BankRateComparisonBCV = ({ title, refCard }: { title: string, refCard: React.RefObject<HTMLDivElement> }) => {
    const { isMobile, isTablet } = useDevice();
    const { bankRateComparisonBCV, loadingBankRateComparisonBCV, loadingBankRateComparisonBCVTable } = useAppSelector((state: any) => state.currencyAllocationBCV);

    const [categories, setCategories] = useState<string[]>([]);
    const [barChartData, setBarChartData] = useState<any[]>([]);
    const [colorsBar, setColorsBar] = useState<string[]>([]);
    const [legendsNames, setLegendsNames] = useState<any[]>([]);

    useEffect(() => {
        if (bankRateComparisonBCV?.banks && bankRateComparisonBCV.banks.length > 0) {
            // Establecer categorías (nombres de los bancos)
            const bankNames = bankRateComparisonBCV.banks.map((bank: any) =>
                BANKING_ENTITIES.find(b => b.bankingEntityId === bank.id)?.aka || bank.name
            );

            setCategories(bankNames);

            // Obtener todos los meses únicos de los rangos
            const allMonths = new Set<string>();
            bankRateComparisonBCV.banks.forEach((bank: any) => {
                bank.dateRangeSummaries.forEach((range: any) => {
                    allMonths.add(range.rangeMonths || range.rangeLabel || 'Sin mes');
                });
            });
            const monthsArray = Array.from(allMonths);

            // Preparar datos para BarChartWithSlider - cada serie representa un mes
            const monthlyData = monthsArray.map((monthName) => {
                const data = bankRateComparisonBCV.banks.map((bank: any) => {
                    const monthData = bank.dateRangeSummaries.find((range: any) =>
                        (range.rangeMonths === monthName) || (range.rangeLabel === monthName)
                    );
                    return {
                        amount: monthData?.amount || 0,
                        name: bank.name,
                        date: monthData?.rangeLabel || 'Sin mes',
                        counterValue: monthData?.counterValueBs || 0,
                        percentage: monthData?.percentage || 0,
                        percentageFormat: percentageFormat(monthData?.percentage)
                    };
                });

                return {
                    name: monthName,
                    data: data
                };
            });

            setBarChartData(monthlyData);

            // Establecer colores para cada mes
            setColorsBar(monthlyData.map((_: any, index: number) => monthColors[index % monthColors.length]));

            // Establecer leyendas con los nombres de los meses
            setLegendsNames(monthlyData.map((month: any, index: number) => ({
                label: month.name,
                name: month.name,
                color: monthColors[index % monthColors.length]
            })));
        }
    }, [bankRateComparisonBCV]);

    // Calcular totales para las tarjetas de resumen
    const totalAmount = bankRateComparisonBCV?.grandTotal?.totalAmount || 0;
    const totalCounterValueBs = bankRateComparisonBCV?.grandTotal?.totalCounterValueBs || 0;
    const totalClientCount = bankRateComparisonBCV?.grandTotal?.totalClientCount || 0;

    // Encontrar el banco con mayor y menor monto
    const sortedBanks = bankRateComparisonBCV?.banks ? [...bankRateComparisonBCV.banks].sort((a: any, b: any) => b.totalAmount - a.totalAmount) : [];
    const highestBank = sortedBanks[0];
    const lowestBank = sortedBanks[sortedBanks.length - 1];

    return (
        <Box minHeight={"500px"}>
            <Box display={"flex"} alignItems={"center"} mb={"16px"}>
                <Text className="titleAccordion" fontWeight={600} flex={1}>
                    {title}
                </Text>
                <BankRateComparisonBCVFilter isLoading={loadingBankRateComparisonBCV || loadingBankRateComparisonBCVTable} refCard={refCard} />
            </Box>
            {
                loadingBankRateComparisonBCV
                    ?
                    <SpinnerLoading text="Obteniendo información..." minHeight='500px' />
                    :
                    !bankRateComparisonBCV?.banks?.length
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
                                    customTooltipFields={[
                                        {
                                            key: 'name',
                                            label: 'Nombre entidad bancaria'
                                        },
                                        {
                                            key: 'date',
                                            label: 'Fecha'
                                        },
                                    ]}
                                    orientation='vertical'
                                    labelRotate
                                />
                            </Box>
                            <Box mb={"32px"}>
                                <Box
                                    height={"1px"}
                                    bg={"#CBD5E0"}
                                />
                            </Box>
                            <Box display={"flex"} flexDirection={isMobile || isTablet ? "column" : "row"} gap={"20px"} mt={"24px"}>
                                {/* Tarjeta de total */}
                                <LayerSummaryCard
                                    key={"Monto total asignado para todas las entidades bancarias"}
                                    summary={{
                                        count: totalClientCount,
                                        amount: totalAmount,
                                        countervalue: totalCounterValueBs,
                                        percentage: 100
                                    }}
                                    color={"#718096"}
                                    name={"Monto total asignado para todas las entidades bancarias"}
                                    backgroundColor={'#EDF2F7'}
                                />
                                {/* Tarjetas de resumen por banco - Mayor y Menor monto */}
                                {highestBank && (
                                    <LayerSummaryCard
                                        key={highestBank.id || 'highest-bank'}
                                        summary={{
                                            count: highestBank.totalClientCount || 0,
                                            amount: highestBank.totalAmount || 0,
                                            countervalue: highestBank.totalCounterValueBs || 0,
                                            percentage: highestBank.percentage || 0
                                        }}
                                        subtitle={highestBank.name}
                                        subColor={BANKING_ENTITIES.find(bank => bank.bankingEntityId === highestBank.id)?.color || '#333'}
                                        color={"#718096"}
                                        name={`Entidad bancaria con mayor asignación`}
                                        backgroundColor={'#EDF2F7'}
                                    />
                                )}
                                {lowestBank && highestBank !== lowestBank && (
                                    <LayerSummaryCard
                                        key={lowestBank.id || 'lowest-bank'}
                                        summary={{
                                            count: lowestBank.totalClientCount || 0,
                                            amount: lowestBank.totalAmount || 0,
                                            countervalue: lowestBank.totalCounterValueBs || 0,
                                            percentage: lowestBank.percentage || 0
                                        }}
                                        subtitle={lowestBank.name}
                                        subColor={BANKING_ENTITIES.find(bank => bank.bankingEntityId === lowestBank.id)?.color || '#333'}
                                        color={"#718096"}
                                        name={`Entidad bancaria con menor asignación`}
                                        backgroundColor={'#EDF2F7'}
                                    />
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
                            <BankRateComparisonBCVTable  />
                        </SimpleGrid>
            }
        </Box>
    )
} 