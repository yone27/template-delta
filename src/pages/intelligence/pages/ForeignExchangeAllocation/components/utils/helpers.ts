export const layerConfigs = [
  { name: "Capa 1", label: "Capa 1", bg: "#4E6DD1" },
  { name: "Capa 2", label: "Capa 2", bg: "#9BD771" },
  { name: "Capa 3", label: "Capa 3", bg: "#EAB949" }
];

export const calculateLayersTotals = (
  layers: any[],
  configs: typeof layerConfigs,
  type: "compliant" | "nonCompliant"
) => {
  const matched = configs
    .map(({ name }) => layers.find((layer) => layer.layer === name))
    .filter(Boolean);

  return matched.reduce(
    (acc, layer) => {
      const data = layer[type];
      const amount = data?.amount || 0;
      const clientCount = data?.clientCount || 0;
      const counterValueBs = data?.counterValueBs || 0;
      const percentage = data?.percentage || 0;

      acc.amount += amount;
      acc.clientCount += clientCount;
      acc.counterValueBs += counterValueBs;
      acc.percentage += percentage;

      return acc;
    },
    {
      amount: 0,
      clientCount: 0,
      counterValueBs: 0,
      percentage: 0
    }
  );
};

export const numberFormat = (min: number, max: number) =>
  (amount: number) =>
    amount === 0
      ? '0'
      : amount.toLocaleString('es-VE', {
        minimumFractionDigits: min,
        maximumFractionDigits: max,
      });

export const percentageFormat = (amount: number) => {
  if (amount < 1) {
    return amount.toLocaleString('es-VE', {
      minimumFractionDigits: 6,
      maximumFractionDigits: 6,
    });
  } else {
    return amount?.toLocaleString('es-VE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
};