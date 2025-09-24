import { useEffect, useState } from "react";
import ReactEcharts from "echarts-for-react";

interface BankingRankingItem {
  bankingEntityName: string;
  totalAmount: number;
  totalCounterValueBs: number;
  percentage: number;
}

interface BarChartWithSliderSingleProps {
  ranking: BankingRankingItem[];
  colorsBar: string[];
  barWidth?: string;
}

export const BarChartWithSliderSingle = ({
  ranking,
  colorsBar,
  barWidth = "10%",
}: BarChartWithSliderSingleProps) => {
  const [optionsEchart, setOptionsEchart] = useState<echarts.EChartsOption>({});

  useEffect(() => {
    const categories = ranking.map((item) => item.bankingEntityName);

    const barData = ranking.map((item, index) => ({
      value: item.totalAmount,
      counterValue: item.totalCounterValueBs,
      percentage: item.percentage,
      name: item.bankingEntityName,
      itemStyle: {
        color: colorsBar[index],
      },
    }));

    // Crear una lista de nombres para el eje X
const xAxisData = ranking.map(item => item.bankingEntityName);

    console.log({ barData })

    setOptionsEchart({
      xAxis: [
        {
          type: "category",
          data: xAxisData,
          axisLine: { show: false },
          axisTick: { show: false },
          splitLine: {
            show: true,
            lineStyle: {
              color: "#e0e0e0",
              width: 1,
              type: "dashed",
            },
          },
        },
      ],
      yAxis: [
        {
          type: "value",
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: {
            formatter: (value: number) => value.toLocaleString("es-VE"),
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: "#e0e0e0",
              width: 1,
              type: "dashed",
            },
          },
        },
      ],
      series: ranking.map((item, index) => ({
        name: item.bankingEntityName,
        type: 'bar',
        data: [{
          value: item.totalAmount,
          counterValue: item.totalCounterValueBs,
          percentage: item.percentage,
        }],
        itemStyle: {
          color: colorsBar[index], // O usa tu color personalizado
        },
        xAxisIndex: 0,
      })),


      legend: {
        type: "scroll",
        orient: "horizontal",
        bottom: "0%",
        data: ranking.map(item => item.bankingEntityName),
        textStyle: {
          fontSize: 12,
        },
        itemWidth: 16,
        itemHeight: 10,
      },


      tooltip: {
        trigger: "item",
        formatter: (params: any) => {
          const { value, data } = params;
          return `
            <div style="padding: 3px 0; line-height: 24px;">
              <div><strong>Monto:</strong> <span style="color: #48BB78">USD</span> ${value.toLocaleString("es-VE")}</div>
              <div><strong>Contravalor:</strong> <span style="color: #2B73A3">VES</span> ${data.counterValue.toLocaleString("es-VE")}</div>
              <div><strong>Porcentaje de asignación:</strong> ${data.percentage}%</div>
            </div>
          `;
        },
      },
      dataZoom: [
        {
          type: "slider",
          xAxisIndex: 0,
          zoomLock: true,
          left: "10%",
          right: "10%",
          bottom: "5%",
          start: 0,
          end: Math.min(100, Math.max((9 / categories.length) * 100, 50)),
          handleSize: 25,
        },
      ],
      grid: {
        bottom: "25%",
        top: "5%",
        left: "2%",
        right: "2%",
        containLabel: true,
        height: "70%",
      },
    });
  }, [ranking, colorsBar, barWidth]);

  return (
    <ReactEcharts
      option={optionsEchart}
      style={{ width: "100%", height: "100%", minHeight: "800px" }}
    />
  );
};
