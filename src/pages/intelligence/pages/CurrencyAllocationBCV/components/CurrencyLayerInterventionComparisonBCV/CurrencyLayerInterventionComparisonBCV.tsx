import { SpinnerLoading } from '@/pages/intelligence/components';
import CarouselChakraBasic from '@/pages/intelligence/components/Commons/CarouselChakraBasic/CarouselChakraBasic';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { Box, Center, SimpleGrid, Text } from '@chakra-ui/react';
import React, { useState } from 'react';
import { CurrencyLayerInterventionComparisonBCVFilter, CurrencyLayerInterventionComparisonBCVTable } from '.';
import LayerSummaryCard from '../../../ForeignExchangeAllocation/components/commons/LayerSummaryCard';
import { rangeLabelFunc, rangeLabelOnlyMonth } from '../utils/helpers';
import CurrencyLayerInterventionComparisonBCVChart from './CurrencyLayerInterventionComparisonBCVChart';

const layerConfigs = [
    { layer: 'Capa 1', color: '#4E6DD1' },
    { layer: 'Capa 2', color: '#9BD771' },
    { layer: 'Capa 3', color: '#EAB949' },
];

export const CurrencyLayerInterventionComparisonBCV = ({ title, refCard }: { title: string, refCard: React.RefObject<HTMLDivElement> }) => {
    /* ======== hooks ======== */
    const [slide, setSlide] = useState(0);
    const {
        currencyLayerInterventionComparisonBCV,
        loadingCurrencyLayerInterventionComparisonBCV,
        loadingCurrencyLayerInterventionComparisonBCVTable,
    } = useAppSelector((state: any) => state.currencyAllocationBCV);

    /**
    * Agrupa por mes (range.from|range.to) y calcula el banco con mayor asignación
    * para cada capa (1,2,3) en ese mes, además del % que representa vs el total
    * de esa capa en el mes.
    */
    const getMonthlyTopByLayer = () => {
        type MonthKey = string;

        // Estructura temporal: totales por mes y capa, y ganador por mes y capa
        const totals: Record<MonthKey, Record<string, number>> = {};
        const winners: Record<
            MonthKey,
            Record<
                string,
                {
                    bankId: string;
                    bankName: string;
                    amount: number;
                    counterValueBs: number;
                    clientCount: number;
                    rangeFrom: string;
                    rangeTo: string;
                    rangeLabel: string;
                }
            >
        > = {};

        const banks = currencyLayerInterventionComparisonBCV?.banks ?? [];

        banks.forEach((bank: any) => {
            (bank?.dateRangeSummaries ?? []).forEach((dr: any) => {
                const from = dr?.range?.from ?? '';
                const to = dr?.range?.to ?? '';
                const key: MonthKey = `${from}|${to}`;
                const rLabel = rangeLabelFunc(from, to, 'short');

                (dr?.layers ?? []).forEach((ly: any) => {
                    const layerName: string =
                        ly?.layer ?? ly?.description ?? ''; // backend puede mandar ambos
                    if (!layerName) return;

                    const amount = Number(ly?.amount ?? 0);

                    // acumula total por mes y capa
                    totals[key] = totals[key] || {};
                    totals[key][layerName] = (totals[key][layerName] ?? 0) + amount;

                    // determina ganador por mes y capa
                    winners[key] = winners[key] || {};
                    const curr = winners[key][layerName];
                    if (!curr || amount > curr.amount) {
                        winners[key][layerName] = {
                            bankId: bank?.id ?? '',
                            bankName: bank?.name ?? '',
                            amount,
                            counterValueBs: Number(ly?.counterValueBs ?? 0),
                            clientCount: Number(ly?.clientCount ?? 0),
                            rangeFrom: from,
                            rangeTo: to,
                            rangeLabel: rLabel,
                        };
                    }
                });
            });
        });

        // Construye arreglo final ordenado por fecha asc
        const months = Object.keys(winners).sort((a, b) => {
            const [fa] = a.split('|');
            const [fb] = b.split('|');
            return (fa || '').localeCompare(fb || '');
        });

        return months.map((key) => {
            const [rangeFrom, rangeTo] = key.split('|');
            const byLayer = winners[key];
            const totalByLayer = totals[key] || {};

            // Adapta al formato “que venimos manejando” por tarjeta
            const layersForMonth = layerConfigs.map((cfg) => {
                const win = byLayer[cfg.layer] || {};
                const total = totalByLayer[cfg.layer] ?? 0;
                const share = total ? (Number(win.amount || 0) / total) * 100 : 0;

                return {
                    layer: cfg.layer,
                    color: cfg.color,
                    topBank: win.bankName || '',
                    topStats: {
                        amount: Number(win.amount || 0),
                        counterValueBs: Number(win.counterValueBs || 0),
                        clientCount: Number(win.clientCount || 0),
                        percentage: share,
                    },
                };
            });

            // rangeLabel lo tomamos de cualquiera de los ganadores (todas las capas comparten rango)
            const anyLayer = Object.values(byLayer)[0] as any;
            const rangeLabel = (anyLayer && anyLayer.rangeLabel) || '';

            return {
                rangeKey: key,
                rangeFrom,
                rangeTo,
                rangeLabel,
                // Mantén ambas versiones:
                rangeLabelShort: rangeLabelFunc(rangeFrom, rangeTo, 'short'),
                rangeLabelOnlyMonth: rangeLabelOnlyMonth(rangeFrom, 'long'),
                monthYearShort: rangeLabelOnlyMonth(rangeFrom, 'short'),
                layers: layersForMonth,
            };
        });
    };

    const monthlyTopSummaries = getMonthlyTopByLayer();

    console.log({ monthlyTopSummaries })

    return (
        <Box minHeight={"500px"}>
            <Box display={"flex"} alignItems={"center"} mb={"16px"}>
                <Text className="titleAccordion" fontWeight={600} flex={1}>
                    {title}
                </Text>
                <CurrencyLayerInterventionComparisonBCVFilter title={title} isLoading={loadingCurrencyLayerInterventionComparisonBCV || loadingCurrencyLayerInterventionComparisonBCVTable} refCard={refCard} />
            </Box>
            {
                loadingCurrencyLayerInterventionComparisonBCV
                    ?
                    <SpinnerLoading text="Obteniendo información..." minHeight='500px' />
                    :
                    !currencyLayerInterventionComparisonBCV?.banks?.length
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
                                <CurrencyLayerInterventionComparisonBCVChart />
                            </Box>
                            <Box mb={"32px"}>
                                <Box
                                    height={"1px"}
                                    bg={"#CBD5E0"}
                                />
                            </Box>
                            <Box>
                                {monthlyTopSummaries.length > 0 && (
                                    <CarouselChakraBasic
                                        page={3}
                                        index={slide}
                                        onChange={setSlide}
                                        label={monthlyTopSummaries[slide].rangeLabelOnlyMonth}
                                        topLabels={monthlyTopSummaries.map(m => m.monthYearShort.toUpperCase())}
                                        isDisplayTopButtons={false}
                                    >
                                        {monthlyTopSummaries.flatMap(m => m.layers).map(({ layer, color, topBank, topStats }) => (
                                            <LayerSummaryCard
                                                key={`${monthlyTopSummaries[slide].rangeKey}-${layer}`}
                                                summary={{
                                                    count: topStats.clientCount,
                                                    amount: topStats.amount,
                                                    countervalue: topStats.counterValueBs,
                                                    percentage: topStats.percentage,
                                                }}
                                                subtitle={topBank}
                                                subColor="#5B6F97"
                                                color={color}
                                                name={layer}
                                                backgroundColor="#EDF2F7"
                                                dateRange={monthlyTopSummaries[slide].rangeLabelShort}
                                                dateRangeColor={'#A0AEC0'}
                                                isPercentage={false}
                                                isBankSubtitle={true}
                                            />
                                        ))}
                                    </CarouselChakraBasic>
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
                            <CurrencyLayerInterventionComparisonBCVTable />
                        </SimpleGrid>
            }
        </Box>
    )
} 