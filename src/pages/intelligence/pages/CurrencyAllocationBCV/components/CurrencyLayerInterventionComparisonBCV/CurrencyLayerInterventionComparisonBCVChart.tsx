import useDevice from '@/hooks/useDevice';
import { useAppSelector } from '@/store/slices/hooks/hookStore';
import { Box, Center, Text } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import ReactEcharts from 'echarts-for-react';
import { BarSeriesOption } from 'echarts/charts';
import { BANKING_ENTITIES } from '@/helpers/Constants';
import { percentageFormat } from '../../../ForeignExchangeAllocation/components/utils/helpers';

/* ───────────────────  Config de capas  ─────────────────── */
const LAYERS = [
  { name: 'Capa 1', color: '#4E6DD1' },  // azul
  { name: 'Capa 2', color: '#9BD771' },  // verde
  { name: 'Capa 3', color: '#EAB949' },  // amarillo
];

// Úsalo en tu archivo del chart
const formatMonthYear = (val: any) => {
  const s = String(val);
  const rx = /^(Ene|Feb|Mar|Abr|May|Jun|Jul|Ago|Sep|Oct|Nov|Dic|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}$/i;
  if (!rx.test(s)) return s;                 // no toca "BANESCO", "BDV", etc.
  const [mon, year] = s.split(/\s+/);
  return `${mon}\n${year}`;
};

/* ───────────────────  Componente  ─────────────────── */
const CurrencyLayerInterventionComparisonBCVChart: React.FC = () => {
  const {
    currencyLayerInterventionComparisonBCV: data,
  } = useAppSelector((state) => state.currencyAllocationBCV);

  const { isTablet, isMobile } = useDevice();
  const [optionsEchart, setOptionsEchart] = useState<any>({});

  /* ====================  Construir opciones ECharts  ==================== */
  /* LAYERS y demás constantes siguen igual … */

  useEffect(() => {
    if (!data?.banks?.length) {
      setOptionsEchart({});
      return;
    }

    const MAX_AKA = 50;
    const truncate12 = (s: string, max = MAX_AKA) =>
      s && s.length > max ? s.slice(0, max - 3).trimEnd() + '...' : s;

    /* ============ 1. Preparar arrays base ============ */
    const categories: string[] = [];           // eje #0 → banco__mes   (una por barra)
    const bankAxis: string[] = [];             // eje #1 → '' | banco  (una por barra)

    const layerMatrix: Record<string, any[]> = {};
    LAYERS.forEach((l) => (layerMatrix[l.name] = []));

    /* Nº de meses que trae cada banco (asumimos que todos traen los mismos) */
    const monthsPerBank = data.banks[0]?.dateRangeSummaries?.length ?? 1;
    const middlePos = Math.floor(monthsPerBank / 2);

    const INITIAL_BANKS = isMobile ? 4 : isTablet ? 8 : 15;
    const endPct = INITIAL_BANKS

    data.banks.forEach((bank: any, bankIdx: number) => {
      const aka = BANKING_ENTITIES.find((b) => b.bankingEntityId === bank.id)?.aka ?? bank.name;

      (bank.dateRangeSummaries ?? []).forEach((dr: any, idxInBank: number) => {
        /* -------- Categorías de los dos ejes -------- */
        categories.push(`${aka}__${dr.rangeMonths}`);          // eje #0
        bankAxis.push(idxInBank === middlePos ? aka : '');     // eje #1

        /* -------- Matriz de valores por capa -------- */
        LAYERS.forEach(({ name }) => {
          const layerObj =
            (dr.layers ?? []).find(
              (l: any) => (l.layer ?? l.description) === name,
            ) ?? {};

          layerMatrix[name].push({
            value: layerObj.amount ?? 0,
            counterValue: layerObj.counterValueBs ?? 0,
            transactions: layerObj.transactionCount ?? 0,
            percentage: layerObj.percentage ?? 0,
            clientCount: layerObj.clientCount ?? 0,
            bankName: aka,
            rangeLabel: dr.rangeLabel,
            monthLabel: dr.rangeMonths,
            dateRange: dr.range,
            layer: name,
          });
        });
      });

      /* -------- Categoría espaciadora -------- */
      const spacerKey = `____${bankIdx}`;

      categories.push(spacerKey);   // eje #0
      bankAxis.push('');            // eje #1 (mantiene longitudes iguales)

      /* rellenamos cada capa con un dato 0 invisible  */
      LAYERS.forEach(({ name }) => {
        layerMatrix[name].push({
          value: 0,
          itemStyle: { color: 'rgba(0,0,0,0)' }, // invisible
          tooltip: { show: false },
        });
      });
    });

    const countBanks = bankAxis.filter((b) => b).length;
    const rotateBanks = countBanks > 15 ? 0 : 0;
    const distanceBanks = countBanks > 15 ? 15 : 4;

    /* ============ 2. Series de barras apiladas ============ */
    const series: BarSeriesOption[] = LAYERS.map(({ name, color }) => ({
      name,
      type: 'bar',
      stack: 'total',
      itemStyle: { color },
      data: layerMatrix[name],
      xAxisIndex: 0,                       // todas ancladas al eje #0 (meses)
      emphasis: { focus: 'series' },
    }));

    /* Serie invisible para la etiqueta del mes (permanece aunque ocultes capas) */
    series.push({
      name: '__labels',
      type: 'bar',
      stack: 'total',
      barGap: '-100%',
      xAxisIndex: 0,
      data: categories.map((c) => ({
        value: 0,
        monthLabel: c.split('__')[1],      // “Ene 2025”, etc.
      })),
      itemStyle: { color: 'rgba(0,0,0,0)' },
      tooltip: { show: false },
      emphasis: { disabled: true },
      label: {
        show: true,
        position: 'top',
        distance: distanceBanks,
        verticalAlign: 'middle',
        formatter: (p: any) => formatMonthYear(p.data.monthLabel),
        fontSize: 9,
        fontWeight: "bold",
        color: '#54595F',
        rotate: rotateBanks,
        overflow: 'truncate',
      },
      labelLayout: { hideOverlap: true },
    });

    /* ============ 3. Opciones ECharts ============ */
    const options = {
      tooltip: {
        trigger: 'item',
        axisPointer: { type: 'shadow' },
        formatter: (p: any) => {
          const d = p.data;
          return `
            <div style="padding:8px;line-height:22px">
              <div style="font-weight:700;color:#1A202C;margin-bottom:4px">
                ${d.bankName}
              </div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
              <div style="width:12px;height:12px;border-radius:50%;background-color:${p.color};display:inline-block"></div>
              <b>${d.layer}</b>
              </div>
              <div style="margin-bottom:4px"><b>Fecha:</b> ${d.rangeLabel}</div>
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
        data: LAYERS.map((l) => l.name), // ocultamos la serie '__labels'
        textStyle: { fontSize: 14, fontWeight: 700, color: '#54595F' },
        itemGap: 12,
      },
      grid: {
        top: '6%',
        left: '3%',
        right: '3%',
        bottom: '22%',
        containLabel: true,
      },
      xAxis: [
        /* -------- Eje #0  →  meses -------- */
        {
          type: 'category',
          data: categories,
          axisTick: { show: false },
          axisLine: { show: false },
          axisLabel: {
            interval: 0,
            rotate: 0,
            fontSize: 11,
            formatter: () => "",
          },
          splitLine: {
            show: true,
            lineStyle: { color: '#E0E0E0', type: 'dashed' },
          },
          formatter: (v: string) => (v.startsWith('__spacer__') ? '' : v.split('__')[1])
        },
        /* -------- Eje #1  →  bancos (centrados) -------- */
        {
          type: 'category',
          data: bankAxis,            // mismo tamaño que categories
          axisTick: { show: false, alignWithLabel: true },
          axisLine: { show: false },
          position: 'bottom',
          offset: 12,
          axisLabel: {
            interval: 0,
            rotate: rotateBanks,
            fontWeight: 600,
            fontSize: 11,
            formatter: (val: string) => truncate12(val),
          },
          formatter: (_: string, i: number) => (bankAxis[i] ? bankAxis[i] : '')
        },
      ],
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: {
          show: true,
          lineStyle: { color: '#E0E0E0', type: 'dashed' },
        },
        axisLabel: {
          fontSize: 11,
          formatter: (v: number) => {
            if (v >= 1_000_000_000) return `${(v / 1e9).toFixed(1)}B`;
            if (v >= 1_000_000) return `${(v / 1e6).toFixed(1)}M`;
            if (v >= 1_000) return `${(v / 1e3).toFixed(1)}K`;
            return v.toFixed(0);
          },
        },
      },
      dataZoom: [
        {
          type: 'slider',
          xAxisIndex: [0, 1],
          left: '8%',
          right: '8%',
          bottom: '8%',
          start: 0,
          end: endPct,
          handleSize: 20,
          textStyle: { fontSize: 10 },
          zoomLock: true,
        },
        { type: 'inside', xAxisIndex: [0, 1], zoomLock: true, start: 0, end: endPct }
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

export default CurrencyLayerInterventionComparisonBCVChart;
