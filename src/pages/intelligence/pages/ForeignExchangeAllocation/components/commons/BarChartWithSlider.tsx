import { useEffect, useState } from "react";
import ReactEcharts from 'echarts-for-react';
import { capitalizeFirstLetter } from "@/shared/utils/helpers";

interface BarChartWithSliderProps {
  barChartDataDailyTraffic: any[];
  categories: string[];
  colorsBar: string[];
  legendsNames?: { label: string, name: string, color: string }[];
  isSingleBar?: boolean;
  labelRotate?: boolean;
  isLegend?: boolean;
  minHeight?: string;
  height?: string;
  barHeight?: string;
  dataZoomBottom?: string;
  customTooltipFields?: {
    key: string;
    label: string;
    formatter?: (value: any) => string;
  }[];
  isPercentage?: boolean;
  nameAmount?: string;
  nameAmountCurrency?: string;
  nameCounterValueCurrency?: string;
  orientation?: 'vertical' | 'horizontal';
}

export const BarChartWithSlider = ({ barChartDataDailyTraffic, categories, nameAmount = 'Monto', nameAmountCurrency = 'USD', nameCounterValueCurrency = 'VES', colorsBar, legendsNames, isSingleBar = false, labelRotate = false, isLegend = true, minHeight = '700px', height = '100%', barHeight = '70%', dataZoomBottom = '', customTooltipFields = [], isPercentage = true, orientation = 'horizontal' }: BarChartWithSliderProps) => {
  const [optionsEchart, setOptionsEchart] = useState<echarts.EChartsOption>({});
  useEffect(() => {
    const seriesData: any[] = [];
    barChartDataDailyTraffic.map((data: any, index: number) => {
      seriesData.push({
        name: legendsNames?.[index]?.name || '',
        type: 'bar',
        data: data.data.map((item: any) => ({
          value: item.amount,
          counterValue: item.counterValue,
          percentage: item.percentage,
          ...item
        })),
        label: {
          show: false
        },
        barGap: 0.1,
        barWidth: '10%', // Ancho de barra ajustado según cantidad
        emphasis: {
          focus: 'series'
        },
        itemStyle: {
          color: colorsBar[index]
        }
      });
    });
    let singleBarSeries: any[] = [];
    if (isSingleBar && seriesData.length > 0) {
      const firstDataPoints = seriesData.map(series => series.data[0]);
      singleBarSeries = firstDataPoints.map((item: any) => (
        item.value
      ));
    }

    const isHorizontal = orientation === 'horizontal';

    setOptionsEchart({
      series: isSingleBar ? [{
        data: singleBarSeries.map((value, index) => ({
          value,
          itemStyle: {
            color: seriesData[index].itemStyle.color
          }
        })),
        type: 'bar'
      }] : seriesData,
      xAxis: isHorizontal ? [
        {
          show: true,
          axisLine: {
            show: false
          },
          axisTick: { show: false },
          data: categories,
          axisLabel: {
            rotate: labelRotate ? 30 : 0
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: '#e0e0e0',
              width: 1,
              type: 'dashed',
              dashOffset: 2
            }
          }
        }
      ] : [{                 // barras verticales => categorías en X (lo que ya tienes)
        show: true,
        axisLine: { show: false },
        axisTick: { show: false },
        data: categories,
        axisLabel: {
          interval: 0,               // <- muestra todos
          rotate: labelRotate ? 30 : 0
        },
        splitLine: { show: true, lineStyle: { color: '#e0e0e0', width: 1, type: 'dashed', dashOffset: 2 } }
      }],
      yAxis: [
        {
          show: true,
          axisLine: {
            show: false
          },
          axisTick: { show: false },
          type: 'value',
          axisLabel: {
            formatter: (value: number) => value.toLocaleString('es-VE')
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: '#e0e0e0',
              width: 1,
              type: 'dashed',
              dashOffset: 2
            }
          }
        }
      ],
      dataZoom: isHorizontal ? [
        {
          type: 'slider',
          xAxisIndex: 0,
          zoomLock: true,
          left: '10%',
          right: '10%',
          bottom: dataZoomBottom ? dataZoomBottom : isSingleBar ? '15%' : '5%', // Ajustado según si es singleBar o no
          start: 0,
          end: Math.min(100, Math.max((9 / categories.length) * 100, 50)), // Asegura mostrar mínimo 9 barras
          handleSize: 25,
        }
      ] : [ {
        type: 'slider',
        xAxisIndex: 0,
        zoomLock: true,
        left: '10%',
        right: '10%',
        bottom: isSingleBar ? '15%' : '10%', // Ajustado según si es singleBar o no
        start: 0,
        end: Math.min(100, Math.max((9 / categories.length) * 100, 50)), // Asegura mostrar mínimo 9 barras
        handleSize: 25,
      }],
      tooltip: {
        trigger: 'item',
        axisPointer: {
          type: 'shadow',
        },
        formatter: function (params: any) {
          let value, counterValue, percentage;
          let customFields: Record<string, any> = {};

          if (isSingleBar) {
            const seriesDataFilter = seriesData.filter(s => s.name === params.name)[0]?.data[0] ||
              seriesData.filter((_, index) => index === Number(params.name) - 1)[0]?.data[0];

            value = seriesDataFilter.value;
            counterValue = seriesDataFilter.counterValue;
            percentage = seriesDataFilter.percentageFormat || seriesDataFilter.percentage;
            customFields = Object.fromEntries(
              customTooltipFields.map(field => [field.key, seriesDataFilter[field.key]])
            );
          } else {
            value = params.data.value;
            counterValue = params.data.counterValue;
            percentage = params.data.percentageFormat || params.data.percentage;
            customFields = Object.fromEntries(
              customTooltipFields.map(field => [field.key, params.data[field.key]])
            );
          }

          const usdColor = '#48BB78';
          const vesColor = '#2B73A3';

          return `
            <div style="padding: 3px 0; border: none; line-height: 30px">
              ${customTooltipFields.map(field => `
                <div style="color: #54595F">
                  <span style="font-weight: bold">${field.label}:</span>
                  <span style="color: #7A7A7A; font-weight: bold">
                    ${field.formatter ? field.formatter(customFields[field.key]) : customFields[field.key]}
                  </span>
                </div>
              `).join('')}

              <div style="color: #54595F">
                <span style="font-weight: bold">${nameAmount}:</span> 
                <span style="color: ${usdColor}; font-weight: bold">${nameAmountCurrency}</span>
                <span style="font-weight: 700; color: #7A7A7A;">${value.toLocaleString('es-VE')}</span>
              </div>
              <div style="color: #54595F">
                <span style="font-weight: bold">Contravalor:</span> 
                <span style="color: ${vesColor}; font-weight: bold">${nameCounterValueCurrency}</span>
                <span style="font-weight: 700; color: #7A7A7A;">${counterValue.toLocaleString('es-VE')}</span>
              </div>
              ${isPercentage ? `
              <div style="color: #54595F">
                <span style="font-weight: bold">Porcentaje de asignación:</span>
                <span style="font-weight: 700; color: #7A7A7A;">${percentage}</span>
                <span style="font-weight: 700; color: #7A7A7A;">%</span>
              </div>
              ` : ''}
            </div>
          `;
        }
      },
      legend: {
        show: isLegend,
        bottom: isHorizontal ? '15%' : '20%', // Reducido para acercar al dataZoom
        formatter: function (name: string) {
          return capitalizeFirstLetter(legendsNames?.find(y => y.name === name)?.label || '') || '';
        },
        icon: 'circle',
        textStyle: {
          fontSize: '14px',
          fontWeight: 700,
          color: '#54595F',
        },
      },
      color: colorsBar,
      grid: {
        bottom: isSingleBar ? '35%' : '25%', // Ajustado según si es singleBar o no
        top: '5%',
        left: '2%',
        right: '2%',
        containLabel: true,
        height: barHeight // Ajustado para mantener proporciones
      }
    });
  }, [barChartDataDailyTraffic, categories, colorsBar])

  return (
    <ReactEcharts
      option={optionsEchart}
      style={{ width: '100%', height: height || '100%', minHeight: minHeight || '700px' }}
      notMerge={true}
    />
  )
}