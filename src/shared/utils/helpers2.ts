import { Row } from "@tanstack/react-table";
import moment from "moment";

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

// Helper para construir URLs con parámetros
export const buildURLWithParams = (basePath: string, urlParams: any, additionalParams: Record<string, string> = {}) => {
  const params = new URLSearchParams({
    from: urlParams.from,
    to: urlParams.to,
    ...additionalParams
  });
  return `${basePath}?${params.toString()}`;
};


export const MULTI_MONTH_MIN_DATE = new Date(new Date().getFullYear(), 3, 1); // Abril es el mes 3 (los meses empiezan en 0)
export const MULTI_MONTH_MAX_DATE = new Date();

// 2) parser que acepta 0, rechaza '', null, undefined y NaN
export const parseMaybe = (v: any) => {
  if (v === '' || v === null || v === undefined) return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

/** Formateo rápido (0 ó 2 decimales) */
export const fmt = (n: number, dec = 0) =>
  n === 0
    ? '0'
    : n.toLocaleString('es-VE', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec,
    });

/** Suma la propiedad `key` de todos los sub-filas visibles de `row`. */
export const sumSubRows = (row: Row<any>, key: keyof any) =>
  row.subRows?.reduce((acc, r) => acc + (r.original?.[key] ?? 0), 0) ?? 0;


/** suma de todas las hojas que siguen visibles (filtros, paginación, etc.) */
export const sumVisibleLeafs = (
  row: Row<any>,
  key: keyof any,
) =>
  row
    .getLeafRows()
    .filter((leaf) => leaf.depth === 2)   // ← solo Capa 1/2/3
    .reduce((acc, leaf) => {
      const value = leaf.original?.[key];
      return acc + (typeof value === 'number' ? value : 0);
    }, 0);



export const getCurrentTop = (rowIndex: number, params: any) => {
  const offset = params.offset || 0;
  return offset + rowIndex + 1;
};

// Mes abreviado (para las cards): "01 may 2025"
const fmtShort = (d: string) =>
  moment(d, 'YYYY-MM-DD').locale('es').format('DD MMM YYYY');

// Mes completo (para el header): "01 mayo 2025"
const fmtLong = (d: string) =>
  moment(d, 'YYYY-MM-DD').locale('es').format('DD MMMM YYYY');

export const rangeLabelFunc = (from?: string, to?: string, variant: 'short' | 'long' = 'short') => {
  if (!from || !to) return '';
  const f = variant === 'long' ? fmtLong : fmtShort;
  return `${f(from)} al ${f(to)}`;
};

export const rangeLabelOnlyMonth = (d?: string, variant: 'short' | 'long' = 'long') => {
  if (!d) return '';
  return moment(d, 'YYYY-MM-DD')
    .locale('es')
    .format(variant === 'long' ? 'MMMM YYYY' : 'MMM YYYY'); // ej: "mayo 2025" | "may 2025"
};