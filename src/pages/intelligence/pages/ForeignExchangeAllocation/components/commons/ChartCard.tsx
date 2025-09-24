import { BANKING_ENTITIES, TYPE_SECTOR_COLORS } from '@/helpers/Constants';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { Box, Text } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import ReactEcharts from "echarts-for-react";

type ValLegend = {
    value: number,
    percentage: number,
    name?: string,
    counterValueBs?: number
}

interface Props {
    summary: ValLegend[],
    idTransaction: number,
    currencyId?: string,
    title: string,
    loading: boolean,
    width?: number,
    height?: number,
    subTitle?: string,
    isLegend?: boolean,
    border?: string
    radiusChart?: string[]
    isPercentage?: boolean
}

const ChartCard: React.FC<Props> = ({ summary, idTransaction, loading, currencyId, title, width, height, subTitle, isLegend = true, border, radiusChart = ['0', '65%'], isPercentage = false }) => {
    const [seriesDataVolumen, setSeriesDataVolumen] = useState<any[]>([]);
    const { currencies } = useAppSelector(state => state.commons);
    const [optionsEchart, setOptionsEchart] = useState<echarts.EChartsOption>({});

    useEffect(() => {
        setSeriesDataVolumen(summary)
    }, [summary])

    useEffect(() => {
        const allValuesZero = seriesDataVolumen.every(item => item.value === 0);
        const allPercentageZero = seriesDataVolumen.every(item => item.percentage === 0);

        // console.log({allValuesZero, allPercentageZero})
        if (!(allValuesZero && allPercentageZero) && currencies.length) {
            // Series = solo los porcentajes
            const series = seriesDataVolumen.map(item => ({
                value: item.percentage,
                name: item.name
            }));

            // Labels = los nombres
            const labels = seriesDataVolumen.map(item => item.name);

            // Opcional: si quieres acceder a `value` más adelante (ej. en tooltip personalizado)
            const valuesMap = seriesDataVolumen.map(item => item.value);
            const counterMap = seriesDataVolumen.map(item => item.counterValueBs);
            const percentageMap = seriesDataVolumen.map(item => item.percentage);
            setOptionsEchart({
                tooltip: {
                    trigger: 'item',

                    formatter: function (params: any) {
                        const { dataIndex } = params;

                        const name = labels[dataIndex];
                        const value = valuesMap[dataIndex]; // usar los valores reales, no el porcentaje
                        const counter = counterMap[dataIndex]; // usar los valores reales, no el porcentaje
                        const percentage = percentageMap[dataIndex];

                        // Personalizado al estilo que tú tienes
                        const formattedValue =
                            parseFloat(value) === 0
                                ? "0"
                                : parseFloat(value).toLocaleString("es-VE", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })

                        const formattedCounter =
                            parseFloat(counter) === 0
                                ? "0"
                                : parseFloat(counter).toLocaleString("es-VE", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })

                        const currencyLabel = (idTransaction === 1 || idTransaction === 2)
                            ? (currencyId ? currencies.find(x => x.currencyId === currencyId)?.currency_code : "USD")
                            : "VES";

                        const currencyCounterLabel = (idTransaction === 1 || idTransaction === 2)
                            ? "VES"
                            : "USD";

                        return `
                            <div style="padding: 10px; font-family: Roboto; background: white;">
                                <div style="padding-bottom: 10px; font-size: 14px; font-weight: 700; color: #333; line-height: 15px; background: white;">
                                    ${name}: 
                                    <span style="font-weight: 700; color: #7A7A7A; margin-left: 4px;">
                                    <strong style="color: ${currencyLabel === 'USD' ? '#48BB78' : '#3182CE'}">${currencyLabel}</strong> ${formattedValue}
                                    </span>
                                </div>
                                <div style="font-size: 14px; font-weight: 700; color: #333; line-height: 15px; background: white;">
                                    Contravalor: 
                                    <span style="font-weight: 700; color: #7A7A7A; margin-left: 4px;">
                                    <strong style="color: ${currencyCounterLabel === 'USD' ? '#48BB78' : '#3182CE'}">${currencyCounterLabel}</strong> ${formattedCounter}
                                    </span>
                                </div>
                                ${isPercentage ? `
                                <div style="font-size: 14px; font-weight: 700; color: #333; line-height: 15px; background: white; margin-top: 10px;">
                                    Porcentaje: 
                                    <span style="font-weight: 700; color: #7A7A7A; margin-left: 4px;">
                                     ${percentage}%
                                    </span>
                                </div>
                                ` : ''}
                            </div>
                        `;
                    }
                },
                series: [
                    {
                        type: 'pie',
                        radius: radiusChart,
                        center: ['50%', '45%'],
                        data: series,
                        itemStyle: {
                            borderColor: '#4A5568',
                            borderWidth: 1,
                            color: function (params: any) {
                                const { dataIndex } = params;
                                const name = labels[dataIndex];

                                const color =
                                    title === "Porcentaje de asignación por entidad bancaria."
                                        ? BANKING_ENTITIES.find(x => x.name.toLocaleLowerCase() === name.toLocaleLowerCase())?.color
                                        : TYPE_SECTOR_COLORS.find(x => x.name.toLocaleLowerCase() === name.toLocaleLowerCase())?.color;


                                return color || '#61a0a8';
                            },
                        },
                        label: {
                            show: true,
                            position: 'outside',
                            formatter: '{c}%',
                            fontSize: 12,
                            color: '#333',
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)',
                                borderRadius: 5,
                            },
                        }
                    },
                ],
                legend: {
                    show: isLegend,
                    orient: 'horizontal',
                    bottom: '0%',
                    icon: 'circle',
                    type: 'scroll',
                    textStyle: {
                        fontSize: 12,
                        color: '#333',
                    },
                    selectedMode: false
                },
            });
        }
    }, [seriesDataVolumen, currencies])

    return (
        <>
            {
                !loading && Object.keys(summary).length ?
                    <Box
                        bg={"#EDF2F7"}
                        border={border ? border : "0.5px solid var(--gray-400, #A0AEC0)"}
                        borderRadius={"5px"}
                        padding={"20px 0px"}
                        flex={1}
                        gap={"16px"}
                        minWidth={"200px"}
                    >
                        {
                            title && (
                                <Text fontSize="18px"
                                    fontWeight="700"
                                    color={"#54595F"}
                                    textAlign="center"
                                    mb={4}
                                    width={"90%"}
                                    minHeight={"80px"}
                                    display={"flex"}
                                    alignItems={"center"}
                                    justifyContent={"center"}
                                    margin={"0 auto"}>
                                    {title}
                                </Text>
                            )
                        }
                        <Box display={"flex"} justifyContent={"center"}>
                            <ReactEcharts
                                option={optionsEchart}
                                style={{ width: width ? width : '95%', height: height ? height : '500px' }}
                            />
                        </Box>
                        {
                            subTitle && (
                                <Text
                                    variant="textMedium"
                                    color={"#54595F"}
                                    textAlign="center"
                                    fontWeight={700}
                                    lineHeight={"18px"}
                                    p={"4px 32px"}
                                >
                                    {subTitle}
                                </Text>
                            )
                        }
                    </Box>
                    : null
            }
        </>
    )
}

export default ChartCard
