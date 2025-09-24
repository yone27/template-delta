import useDevice from '@/hooks/useDevice';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { Box, Center, Text } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import ReactEcharts from 'echarts-for-react';
import { BarSeriesOption } from 'echarts/charts';
import { percentageFormat } from '../../../ForeignExchangeAllocation/components/utils/helpers';

/* ───────────────────  Config de capas  ─────────────────── */
const LAYERS = [
  { name: 'Capa 1', color: '#4E6DD1' },  // azul
  { name: 'Capa 2', color: '#9BD771' },  // verde
  { name: 'Capa 3', color: '#EAB949' },  // amarillo
];

/* ───────────────────  Componente  ─────────────────── */
const CurrencyLayerAllocationChart: React.FC = () => {
  const {
    currencyLayerAllocation : data,
} = useAppSelector((state: any) => state.currencyAllocationBCV);


  const { isTablet, isMobile } = useDevice();
  const [optionsEchart, setOptionsEchart] = useState<any>({});

  /* ====================  Construir opciones ECharts  ==================== */
  /* LAYERS y demás constantes siguen igual … */

  useEffect(() => {
    if (!data?.dateRangeSummaries?.length) {
      setOptionsEchart({});
      return;
    }
    /* ── Colecciones base ──────────────────────────────────── */
    const categories: string[] = [];            // eje-X (meses)
    const barTotals: number[] = [];             // para el rótulo “USD …”
    const layerMatrix: Record<string, any[]> = {};
    LAYERS.forEach(l => (layerMatrix[l.name] = []));

      /* ── Tipado auxiliar para las capas que vienen del backend ── */
  interface LayerAPI {
    layer?: string;
    description?: string;
    amount?: number;
    counterValueBs?: number;
    transactionCount?: number;
    percentage?: number;
    clientCount?: number;
  }

    /* ── Recorrer dateRangeSummaries (una barra por mes) ──── */
    (data?.dateRangeSummaries ?? []).forEach((dr: any) => {
      categories.push(dr.rangeMonths);          // p.ej. “03 al 30 Mar - 2024”

      /* valores por capa (C1, C2, C3) */
      LAYERS.forEach(({ name }) => {
        const layerObj =
          (dr.layers as LayerAPI[] ?? []).find(l => (l.layer ?? l.description) === name) ?? {};

        layerMatrix[name].push({
          value: layerObj.amount ?? 0,
          counterValue: layerObj.counterValueBs ?? 0,
          transactions: layerObj.transactionCount ?? 0,
          percentage: layerObj.percentage ?? 0,
          clientCount: layerObj.clientCount ?? 0,
          monthLabel: dr.rangeMonths,
          dateRange: dr.range,
          layer: name,
        });
      });

      /* total de la barra (suma C1+C2+C3) */
      const total = (dr.layers ?? []).reduce(
        (acc: number, l: any) => acc + (l.amount ?? 0),
        0,
      );
      barTotals.push(total);
    });

    /* ── Series de ECharts ────────────────────────────────── */
    const series: BarSeriesOption[] = [
      /* Barra invisible con la etiqueta “USD …” */
      {
        name: '__totals',
        type: 'bar' as const,
        // ❶ SIN stack: así no altera la pila real
        //  barGap superpuesto para compartir anchura
        barGap: '-100%',
        // ❷ Cada valor = total del mes  → posiciona el label arriba
        data: barTotals,                 //  ←  <<<<<<<<<<<<<<<<<<<<<<
        // ❸ Completamente transparente
        itemStyle: { color: 'rgba(0,0,0,0)' },
        tooltip: { show: false },
        emphasis: { disabled: true },
        silent: true,
        // ❹ Etiqueta visible
        label: {
          show: true,
          position: 'top',
          fontSize: 12,
          fontWeight: 400,
          align: 'center',
          color: '#54595F',
          formatter: (p: any) =>
            p.value
          ? `{usd|USD}\n{num|${Number(p.value).toLocaleString('es-VE')}}`
          : '', 
          rich: {
            usd: {
              fontSize: 11,
              fontWeight: 700,
              color: '#48BB78',
              lineHeight: 22,      // ↑ espacio tras “USD”
            },
            num: {
              fontSize: 11,
              fontWeight: 700,
              color: '#54595F',
              lineHeight: 5,      // ↑ espacio inferior si lo necesitas
            },
          },
        },
        labelLayout: { hideOverlap: true },
        z: 40,
        // ❺ Elevar la serie para que el label esté por encima
      },

      /* Capas reales apiladas */
      ...LAYERS.map(({ name, color }) => ({
        name,
        type: 'bar' as const,
        stack: 'total',
        itemStyle: { color },
        data: layerMatrix[name],
        emphasis: { focus: 'series' as const },
      })),
    ];

    /* ============ 3. Opciones ECharts ============ */
    const options = {
      tooltip: {
        trigger: 'item',
        axisPointer: { type: 'shadow' },
        formatter: (p: any) => {
          const d = p.data;
          return `
            <div style="padding:8px;line-height:22px">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
              <div style="width:12px;height:12px;border-radius:50%;background-color:${p.color};display:inline-block"></div>
              <b>${d.layer}</b>
              </div>
              <div style="margin-bottom:4px"><b>Fecha:</b> ${d.dateRange.from} al ${d.dateRange.to}</div>
              <div style="margin-bottom:4px"><b>Monto:</b> <span style="color:#48BB78">USD</span> ${Number(
            d.value,
          ).toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <div style="margin-bottom:4px"><b>Contravalor:</b> <span style="color:#2B73A3">VES</span> ${Number(
            d.counterValue,
          ).toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <div><b>Porcentaje de asignación:</b> ${ percentageFormat(d.percentage) } %</div>
            </div>
            </div>
          `;
        },
      },
      legend: {
        bottom: '15%',
        icon: 'circle',
        data: LAYERS.map(l => l.name),          // no incluye '__totals'
        textStyle: { fontSize: 14, fontWeight: 700, color: '#54595F' },
      },
      grid: { top: "6%", left: "3%", right: "3%", bottom: "22%", containLabel: true },
      xAxis: {
        type: 'category',
        data: categories,
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: {
          interval: 0,
          rotate: categories.length > 10 ? 45 : 0,
          fontSize: 11,
        },
        splitLine: {
          show: true,
          lineStyle: { color: '#E0E0E0', type: 'dashed' },
        },
      },

      yAxis: {
        type: 'value',
        splitNumber: 6,
        axisLabel: {
          formatter: (v: number) => v.toLocaleString('es-VE'),
        },
        splitLine: {
          lineStyle: { color: '#E0E0E0', type: 'dashed' },
        },
      },
      dataZoom: [
        {
          type: 'slider',
          xAxisIndex: 0,
          bottom: '7%',
          start: 0,
          end: Math.min(
            100,
            Math.max((10 / categories.length) * 100, 60),
          ),
          handleSize: 20,
          textStyle: { fontSize: 10 },
          zoomLock: true,
        },
      ],

      series,
    };

    setOptionsEchart(options);
  }, [data, isMobile, isTablet]);


  /* ====================  Render ==================== */
  if (
    !optionsEchart.series ||
    (Array.isArray(optionsEchart.series) && optionsEchart.series.length === 0)
  ) {
    return (
      <Center minHeight="400px">
        <Text fontSize="md" color="gray.500">
          No hay datos disponibles para mostrar el gráfico.
        </Text>
      </Center>
    );
  }

  return (
    <Box>
      <ReactEcharts
        option={optionsEchart}
        style={{ width: '100%', height: '100%', minHeight: '680px' }}
      />
    </Box>
  );
};

export default CurrencyLayerAllocationChart;
