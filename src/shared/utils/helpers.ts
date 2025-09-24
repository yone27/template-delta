import { TYPE_SECTOR_COLORS } from "@/helpers/Constants";
import { GoBook } from "react-icons/go";
import { MdOutlineManageSearch } from "react-icons/md";


export const currentDate = new Date().toISOString().split("T")[0]; // Obtener la fecha actual en formato "YYYY-MM-DD"
const twoYearsAgo = new Date();
twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);
export const twoYearsAgoFormatted = twoYearsAgo.toISOString().split("T")[0];


export const currencyColors = [
  {
    currency: 'VES',
    currencyId:'928',
    color: '#00568E'
  },
  {
    currency: 'USD',
    currencyId: '840',
    color: '#68D391'
  },
  {
    currency: 'EUR',
    currencyId: '978',
    color: '#4299E1',
  },
  {
    currency: 'COP',
    currencyId: '170',
    color: '#8ED1F6'
  },
  {
    currency: 'RUB',
    currencyId: '643',
    color: '#B794F4'
  }
]

export const cardReportsTemp = [
  {
    'id': 0,
    'iconPrimary': GoBook,
    'iconSecondary': '',
    'title': 'Informe de Coyuntura',
    'description': 'Generar y adjuntar reportes para el informe de coyuntura.',
    'link': '/reportes/informe-de-coyuntura',
    'status': false,
  },
  {
    'id': 2,
    'iconPrimary': MdOutlineManageSearch,
    'iconSecondary': '',
    'title': 'Detalle Mesa de Cambio',
    'description': 'Generar reporte para el detalle de las operaciones de compra y venta de moneda extranjeras pactadas y ejecutadas a través de las mesas de cambio.',
    'link': '/reportes/reporte-detallado-de-mesa-de-cambio',
    'status': true,
  }
]

export const months = [
  { name: 'enero', value: '01' },
  { name: 'febrero', value: '02' },
  { name: 'marzo', value: '03' },
  { name: 'abril', value: '04' },
  { name: 'mayo', value: '05' },
  { name: 'junio', value: '06' },
  { name: 'julio', value: '07' },
  { name: 'agosto', value: '08' },
  { name: 'septiembre', value: '09' },
  { name: 'octubre', value: '10' },
  { name: 'noviembre', value: '11' },
  { name: 'diciembre', value: '12' }
]


export function capitalizeFirstLetter(stringText: string) {
  // Buscar la primera letra después de caracteres no alfabéticos
  const match = stringText.match(/[a-zA-Z]/);
  
  // Si no se encuentra una letra, retornar la cadena original
  if (!match) {
      return stringText;
  }

  // Obtener el índice de la primera letra encontrada
  const firstLetterIndex = match.index!;
  
  // Separar la cadena en dos partes: antes de la primera letra y después
  const beforeFirstLetter = stringText.slice(0, firstLetterIndex);
  const firstLetter = match[0].toUpperCase();
  const afterFirstLetter = stringText.slice(firstLetterIndex + 1).toLowerCase();

  // Retornar la nueva cadena
  return `${beforeFirstLetter}${firstLetter}${afterFirstLetter}`;
}

export function capitalizeAllFirstLetters(stringText: string) {
  return stringText
      .split(' ') // Dividir la cadena en palabras
      .map(word => {
          // Capitalizar la primera letra de cada palabra y convertir el resto a minúsculas
          return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join(' '); // Volver a unir las palabras en una cadena
}


export const legendRightIndicators = {
  show: true,
  showForZeroSeries: true,
  position: "right",
  horizontalAlign: "center",
  customLegendItems: [],
  fontSize: "16px",
  fontWeight: "700",
  showForSingleSeries: true,
  offsetY: 0,
  markers: {
    width: 20,
    height: 20,
    radius: 9999,
    offsetY: 5
  },
  itemMargin: {
    vertical: 20
  }
};

export const legendBottomIndicators : any = {
  show: true,
  showForZeroSeries: true,
  position: "bottom",
  horizontalAlign: "center",
  customLegendItems: [],
  fontSize: "16px",
  fontWeight: "700",
  showForSingleSeries: true,
  //offsetY: 10,
  height: 60,
  markers: {
    width: 20,
    height: 20,
    radius: 9999
  },
  itemMargin: {
    horizontal: 5
  },
  formatter: function (value: string) {
    return value === "Banca Pública" ||
      value === "Banca Privada" ||
      value === "Cartera CREDIMUJER" ||
      value === "Sector Bancario"
      ? capitalizeAllFirstLetters(value) 
      : TYPE_SECTOR_COLORS.find( x => x.name.toLocaleLowerCase() === value.toLocaleLowerCase() )?.text || value;
  }
};
