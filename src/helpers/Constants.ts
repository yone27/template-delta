import moment from "moment";

export const CURRENT_DATE = new Date();
export const TWO_YEARS_AGO = new Date(
  CURRENT_DATE.getFullYear() - 2,
  CURRENT_DATE.getMonth(),
  CURRENT_DATE.getDate()
);
export const TWO_WEEKS_AGO = new Date(
  CURRENT_DATE.getTime() - 14 * 24 * 60 * 60 * 1000
);

export const NEW_CURRENT_DATE = moment(new Date()).format("YYYY-MM-DD");
export const ONE_WEEK_AGO = moment(
  new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
).format("YYYY-MM-DD");

export const BANKING_ENTITIES = [
  {
    bankingEntityId: "1",
    bankingEntity: "BANCO CENTRAL DE VENEZUELA",
    name: "BANCO CENTRAL DE VENEZUELA",
    aka: "BCV",
    color: "#415F9D"
  },
  {
    bankingEntityId: "99999",
    bankingEntity: "Resto de Entidades Bancarias",
    name: "Resto de Entidades Bancarias",
    aka: "RDE",
    color: "#333"
  },
  {
    bankingEntityId: "3",
    bankingEntity: "BANCO DE VENEZUELA",
    name: "BANCO DE VENEZUELA",
    aka: "BDV",
    color: "#415F9D"
  },
  {
    bankingEntityId: "4",
    bankingEntity: "VENEZOLANO DE CRÉDITO, S.A. BANCO UNIVERSAL",
    name: "VENEZOLANO DE CRÉDITO, S.A. BANCO UNIVERSAL",
    aka: "VENEZOLANO DE CRÉDITO",
    color: "#3D4662"
  },
  {
    bankingEntityId: "5",
    bankingEntity: "MERCANTIL C.A. BANCO UNIVERSAL",
    name: "MERCANTIL C.A. BANCO UNIVERSAL",
    aka: "MERCANTIL",
    color: "#327EB4"
  },
  {
    bankingEntityId: "6",
    bankingEntity: "BANCO PROVINCIAL, S.A BANCO UNIVERSAL",
    name: "BANCO PROVINCIAL, S.A BANCO UNIVERSAL",
    aka: "PROVINCIAL",
    color: "#3290FF"
  },
  {
    bankingEntityId: "7",
    bankingEntity: "BANCO DEL CARIBE, C.A BANCO UNIVERSAL",
    name: "BANCO DEL CARIBE, C.A BANCO UNIVERSAL",
    aka: "BANCARIBE",
    color: "#00C0C0"
  },
  {
    bankingEntityId: "8",
    bankingEntity: "BANCO EXTERIOR, C.A. BANCO UNIVERSAL",
    name: "BANCO EXTERIOR, C.A. BANCO UNIVERSAL",
    aka: "EXTERIOR",
    color: "#FF62A5"
  },
  {
    bankingEntityId: "9",
    bankingEntity: "BANCO CARONÍ",
    name: "BANCO CARONÍ",
    aka: "CARONÍ",
    color: "#73846B"
  },
  {
    bankingEntityId: "10",
    bankingEntity: "BANESCO BANCO UNIVERSAL",
    name: "BANESCO BANCO UNIVERSAL",
    aka: "BANESCO",
    color: "#18B255"
  },
  {
    bankingEntityId: "11",
    bankingEntity: "BANCO SOFITASA, BANCO UNIVERSAL C.A.",
    name: "BANCO SOFITASA, BANCO UNIVERSAL C.A.",
    aka: "SOFITASA",
    color: "#C1224F"
  },
  {
    bankingEntityId: "12",
    bankingEntity: "BANCO PLAZA C.A.",
    name: "BANCO PLAZA C.A.",
    aka: "PLAZA",
    color: "#2093A7"
  },
  {
    bankingEntityId: "13",
    bankingEntity: "BANGENTE",
    name: "BANGENTE",
    aka: "BANGENTE",
    color: "#BE8314"
  },
  {
    bankingEntityId: "14",
    bankingEntity: "BFC BANCO FONDO COMÚN, C.A, BANCO UNIVERSAL",
    name: "BFC BANCO FONDO COMÚN, C.A, BANCO UNIVERSAL",
    aka: "FONDO COMÚN",
    color: "#AEA26F"
  },
  {
    bankingEntityId: "15",
    bankingEntity: "100% BANCO, BANCO UNIVERSAL",
    name: "100% BANCO, BANCO UNIVERSAL",
    aka: "100% BANCO",
    color: "#F4722B"
  },
  {
    bankingEntityId: "16",
    bankingEntity: "DEL SUR BANCO UNIVERSAL",
    name: "DEL SUR BANCO UNIVERSAL",
    aka: "DEL SUR",
    color: "#8F5D99"
  },
  {
    bankingEntityId: "17",
    bankingEntity: "BANCO DEL TESORO",
    name: "BANCO DEL TESORO",
    aka: "TESORO",
    color: "#665C84"
  },
  {
    bankingEntityId: "18",
    bankingEntity: "BANCO AGRÍCOLA DE VENEZUELA",
    name: "BANCO AGRÍCOLA DE VENEZUELA",
    aka: "BANCO AGRÍCOLA",
    color: "#9EA900"
  },
  {
    bankingEntityId: "19",
    bankingEntity: "BANCRECER",
    name: "BANCRECER",
    aka: "BANCRECER",
    color: "#7B5B17"
  },
  {
    bankingEntityId: "20",
    bankingEntity: "R4 BANCO MICROFINANCIERO, C.A.",
    name: "R4 BANCO MICROFINANCIERO, C.A.",
    aka: "R4 BANCO MICROFINANCIERO",
    color: "#28FC8A"
  },
  {
    bankingEntityId: "21",
    bankingEntity: "BANCO ACTIVO C.A.",
    name: "BANCO ACTIVO C.A.",
    aka: "ACTIVO",
    color: "#E2AF36"
  },
  {
    bankingEntityId: "22",
    bankingEntity: "BANCAMIGA BANCO UNIVERSAL",
    name: "BANCAMIGA BANCO UNIVERSAL",
    aka: "BANCAMIGA",
    color: "#949BDC"
  },
  {
    bankingEntityId: "23",
    bankingEntity: "BANPLUS BANCO UNIVERSAL",
    name: "BANPLUS BANCO UNIVERSAL",
    aka: "BANPLUS",
    color: "#805AD5"
  },
  {
    bankingEntityId: "24",
    bankingEntity: "BANCO BICENTENARIO",
    name: "BANCO BICENTENARIO",
    aka: "BDT",
    color: "#FB7476"
  },
  {
    bankingEntityId: "24",
    bankingEntity: "BANCO DIGITAL DE LOS TRABAJADORES",
    name: "BANCO DIGITAL DE LOS TRABAJADORES, BANCO UNIVERSAL, C.A.",
    aka: "BDT",
    color: "#312783"
  },
  {
    bankingEntityId: "25",
    bankingEntity: "BANFANB",
    name: "BANFANB",
    aka: "BANFANB",
    color: "#379956"
  },
  {
    bankingEntityId: "26",
    bankingEntity: "BANCO NACIONAL DE CRÉDITO",
    name: "BANCO NACIONAL DE CRÉDITO",
    aka: "BNC",
    color: "#0B9898"
  },
  {
    bankingEntityId: "121",
    bankingEntity: "BANCO INTERNACIONAL DE DESARROLLO, C.A BANCO UNIVERSAL",
    name: "BANCO INTERNACIONAL DE DESARROLLO, C.A BANCO UNIVERSAL",
    aka: "INTERNACIONAL DE DESARROLLO",
    color: "#7991B1"
  },
  {
    bankingEntityId: "137",
    bankingEntity: "N58 BANCO DIGITAL, BANCO MICROFINANCIERO, S.A.",
    name: "N58 BANCO DIGITAL, BANCO MICROFINANCIERO, S.A.",
    aka: "N58 BANCO DIGITAL",
    color: "#A33BFE"
  },
  {
    bankingEntityId: "80",
    bankingEntity: "INSTITUTO MUNICIPAL DE CRÉDITO POPULAR (IMCP)",
    name: "INSTITUTO MUNICIPAL DE CRÉDITO POPULAR (IMCP)",
    aka: "IMCP",
    color: "#8B1224"
  }
];

export const TYPE_SECTOR_COLORS = [
  {
    name: "Clientes que han importado",
    text: "Clientes que han importado",
    color: "#77387D",
    group: "importers"
  },
  {
    name: "Mesa de Cambio",
    text: "Mesa de Cambio",
    color: "#2C578E",
    group: "exchangeDesk"
  },
  {
    name: "Intervención Cambiaria",
    text: "Intervención Cambiaria",
    color: "#D76868",
    group: "D76868"
  },
  {
    name: "CAPA 1",
    text: "CAPA 1",
    color: "#4E6DD1",
    group: "layer1"
  },
  {
    name: "CAPA 2",
    text: "CAPA 2",
    color: "#9BD771",
    group: "layer2"
  },
  {
    name: "CAPA 3",
    text: "CAPA 3",
    color: "#EAB949",
    group: "layer3"
  },
  {
    name: "CAPA 4",
    text: "CAPA 4",
    color: "#000",
    group: "layer4"
  },
  {
    name: 'Pago a Proveedores Enviados',
    color: '#f2c87d',
    group: 'paymentsSuppliersSent'
  },
  {
    name: 'Pago a Proveedores Recibidos',
    color: '#e08b4e',
    group: 'paymentsSuppliersReceived'
  },
  {
    name: 'Recibidos',
    color: '#48BB78',
    group: 'received',
  },
  {
    name: "CAPA 1/CUMPLEN",
    text: "CAPA 1/CUMPLEN",
    color: "#4E6DD1",
    group: "layer1Complaint"
  },
  {
    name: "CAPA 2/CUMPLEN",
    text: "CAPA 2/CUMPLEN",
    color: "#9BD771",
    group: "layer2Complaint"
  },
  {
    name: "CAPA 3/CUMPLEN",
    text: "CAPA 3/CUMPLEN",
    color: "#EAB949",
    group: "layer3Complaint"
  },
  {
    name: "CAPA 4/CUMPLEN",
    text: "CAPA 4/CUMPLEN",
    color: "#000",
    group: "layer4Complaint"
  },
  {
    name: "CAPA 1/NO CUMPLEN",
    text: "CAPA 1/NO CUMPLEN",
    color: "#80CBEE",
    group: "layer1NonComplaint"
  },
  {
    name: "CAPA 2/NO CUMPLEN",
    text: "CAPA 2/NO CUMPLEN",
    color: "#3DA769",
    group: "layer2NonComplaint"
  },
  {
    name: "CAPA 3/NO CUMPLEN",
    text: "CAPA 3/NO CUMPLEN",
    color: "#F56E69",
    group: "layer3NonComplaint"
  },
  {
    name: "CAPA 4/NO CUMPLEN",
    text: "CAPA 4/NO CUMPLEN",
    color: "#000",
    group: "layer4NonComplaint"
  },
  {
    name: "Cumplen",
    text: "Cumplen",
    color: "#48BB78",
    group: "layerstats"
  },
  {
    name: "No cumplen",
    text: "No cumplen",
    color: "#F56565",
    group: "layerstats"
  },
  {
    name: "Cumplen con las reglas del mercado",
    text: "Cumplen con las reglas del mercado", 
    color: "#239F95",
    group: "marketRules"
  },
  {
    name: "Clientes que no han importado",
    text: "Clientes que no han importado",
    color: "#29668B", 
    group: "marketRules"
  },
  {
    name: "En deuda con el SENIAT",
    text: "En deuda con el SENIAT",
    color: "#C73F65",
    group: "marketRules"
  },
  {
    name: "Enviado",
    text: "Enviado",
    color: "#2B73A3",
    group: "sent"
  },
  {
    name: "Canje",
    text: "Canje",
    color: "#ECA83B",
    group: "canje"
  },
  {
    name: "Recibido",
    text: "Recibido",
    color: "#48BB78",
    group: "received"
  },
  {
    name: "Enviados",
    text: "Enviados",
    color: "#2B73A3",
    group: "sent"
  },
  {
    name: "Recibidos",
    text: "Recibidos",
    color: "#48BB78",
    group: "received"
  },
  {
    name: "Ventas",
    text: "Ventas",
    color: "#2B73A3",
    group: "sent"
  },
  {
    name: "Compras",
    text: "Compras",
    color: "#48BB78",
    group: "received"
  },
  {
    name: "Sector bancario",
    text: "Sector Bancario",
    color: "#00568E",
    group: "sector"
  },
  {
    name: "Banca pública",
    text: "Banca Pública",
    color: "#839BBE",
    group: "public"
  },
  {
    name: "Banca privada",
    text: "Banca Privada",
    color: "#48BB78",
    group: "private"
  },
  {
    name: "Sector agrícola",
    text: "Sector Agrícola",
    color: "#17A875",
    group: "public"
  },
  {
    name: "Pasivo",
    text: "Pasivo",
    color: "#F56565",
    group: "passive"
  },
  {
    name: "Activo",
    text: "Activo",
    color: "#4DB0DB",
    group: "active"
  },
  {
    name: "Patrimonio",
    text: "Patrimonio",
    color: "#718096",
    group: "assets"
  },
  {
    name: "Títulos valores del sector privado y no avalados por la nación",
    text: "Títulos Valores del Sector Privado y no Avalados por la Nación",
    color: "#4DB0DB"
  },
  {
    name: "Títulos valores emitidos y avalados por la nación",
    text: "Títulos Valores Emitidos y Avalados por la Nación",
    color: "#38A3B2"
  },
  {
    name: "TOTAL INVERSIONES EN TÍTULOS VALORES BRUTA",
    text: "Total Inversiones en Títulos Valores (Bruta)",
    color: ""
  },
  {
    name: "TOTAL INVERSIONES EN TÍTULOS VALORES",
    text: "Total Inversiones en Títulos Valores",
    color: ""
  },
  {
    name: "MENOS PROVISIÓN PARA INVERSIONES EN TÍTULOS VALORES",
    text: "Menos Provisión para Inversiones en Títulos Valores",
    color: ""
  },
  {
    name: "CRÉDITOS AL SECTOR COMERCIAL Y CONSUMO",
    text: "Créditos al Sector Comercial y Consumo",
    color: "#7692BB",
    typeSector: "Banca pública"
  },
  {
    name: "CRÉDITOS AL SECTOR PRODUCTIVO Y MICROCRÉDITOS",
    text: "Créditos al Sector Productivo y Microcréditos",
    color: "#54647E",
    typeSector: "Banca pública"
  },
  {
    name: "CRÉDITOS AL SECTOR COMERCIAL Y CONSUMO",
    text: "Créditos al Sector Comercial y Consumo",
    color: "#48BB78",
    typeSector: "Banca privada"
  },
  {
    name: "CRÉDITOS AL SECTOR PRODUCTIVO Y MICROCRÉDITOS",
    text: "Créditos al Sector Productivo y Microcréditos",
    color: "#25855A",
    typeSector: "Banca privada"
  },
  {
    name: "CRÉDITOS AL SECTOR COMERCIAL Y CONSUMO",
    text: "Créditos al Sector Comercial y Consumo",
    color: "#2267A7",
    typeSector: "Sector bancario"
  },
  {
    name: "CRÉDITOS AL SECTOR PRODUCTIVO Y MICROCRÉDITOS",
    text: "Créditos al Sector Productivo y Microcréditos",
    color: "#3182CE",
    typeSector: "Sector bancario"
  },
  {
    name: "CARTERA DE CRÉDITOS BRUTA",
    text: "Cartera de Créditos Bruta",
    color: "#3182CE"
  },
  {
    name: "Créditos comerciales",
    text: "Créditos Comerciales",
    color: "#0E89D9"
  },
  {
    name: "Créditos agrícolas",
    text: "Créditos Agrícolas",
    color: "#17A875",
    group: "farm"
  },
  {
    name: "Créditos otorgados a microempresarios (brutos)",
    text: "Créditos Otorgados a Microempresarios (Brutos)",
    color: "#3762B1"
  },
  {
    name: "Tarjetas de créditos",
    text: "Tarjetas de Créditos",
    color: "#60BAEA"
  },
  {
    name: "Créditos hipotecarios",
    text: "Créditos Hipotecarios",
    color: "#767995",
    group: "mortgage"
  },
  {
    name: "Créditos al consumo en cuotas",
    text: "Créditos al Consumo en Cuotas",
    color: "#23C6EA"
  },
  {
    name: "Créditos otorgados al sector desarrollado por la mujer",
    text: "Créditos Otorgados al Sector Desarrollado por la Mujer",
    color: "#949BDC"
  },
  {
    name: "Vehículos",
    text: "Vehículos",
    color: "#A0AEC0"
  },
  {
    name: "Créditos otorgados a la actividad manufacturera",
    text: "Créditos Otorgados a la Actividad Manufacturera",
    color: "#60BAEA"
  },
  {
    name: "Créditos otorgados al sector turismo",
    text: "Créditos Otorgados al Sector Turismo",
    color: "#23C6EA"
  },
  {
    name: "Créditos otorgados al sector salud",
    text: "Créditos Otorgados al Sector Salud",
    color: "#4FD1C5"
  },
  {
    name: "Inversiones en títulos valores",
    text: "Inversiones en Títulos Valores",
    color: "#00568E"
  },
  {
    name: "Disponibilidades",
    text: "Disponibilidades",
    color: "#48BB78"
  },
  {
    name: "Cartera de créditos",
    text: "Cartera de Créditos",
    color: "#3182CE"
  },
  {
    name: "Otros activos",
    text: "Otros Activos",
    color: "#8ED1F6"
  },
  {
    name: "Otras cuentas del activo",
    text: "Otras Cuentas del Activo",
    color: "#23C6EA"
  },
  {
    name: "Bienes de uso",
    text: "Bienes de Uso",
    color: "#949BDC"
  },
  {
    name: "Créditos microempresarial",
    text: "Créditos Microempresarial",
    color: "#3762B1",
    group: "microenterprises"
  },
  {
    name: "Créditos manufacturera",
    text: "Créditos Manufacturera",
    color: "#60BAEA",
    group: "manufacturing"
  },
  {
    name: "Credimujer",
    text: "Credimujer",
    color: "#949BDC",
    group: "credimujer"
  },
  {
    name: "Créditos al turismo",
    text: "Créditos al Turismo",
    color: "#23C6EA",
    group: "tourism"
  },
  {
    name: "Créditos al sector salud",
    text: "Créditos al Sector Salud",
    color: "#008484",
    group: "health"
  },
  {
    name: "CAPTACIONES DEL PUBLICO",
    text: "Captaciones del Público",
    color: "#00568E"
  },
  {
    name: "ACUMULACIONES Y OTROS PASIVOS",
    text: "Acumulaciones y Otros Pasivos",
    color: "#839BBE"
  },
  {
    name: "OTROS FINANCIAMIENTOS OBTENIDOS",
    text: "Otros Financiamientos Obtenidos",
    color: "#36A9E1"
  },
  {
    name: "OTRAS CUENTAS DEL PASIVO",
    text: "Otras Cuentas del Pasivo",
    color: "#95C11F"
  },
  {
    name: "RESERVAS BANCARIAS EXCEDENTES",
    text: "Reservas Bancarias Excedentes",
    color: "#48BB78"
  },
  {
    name: "ENCAJE LEGAL",
    text: "Encaje Legal",
    color: "#00568E"
  },
  {
    name: "TASA DE INTERÉS INTERBANCARIA PROMEDIO",
    text: "Tasa de Interés Interbancaria Promedio",
    color: "#00568E"
  },
  {
    name: "MOROSIDAD",
    text: "Morosidad",
    color: "#38B2AC"
  },
  {
    name: "MOROSIDAD AMPLIADA",
    text: "Morosidad Ampliada",
    color: "#2B6CB0"
  },
  {
    name: "Cartera y colocaciones agrícolas",
    text: "Cartera y Colocaciones Agrícolas",
    color: "#17A875"
  },
  {
    name: "Cartera y colocaciones manufacturera",
    text: "Cartera y Colocaciones Manufacturera",
    color: "#60BAEA"
  },
  {
    name: "Cartera y colocaciones microcrédito",
    text: "Cartera y Colocaciones Microcrédito",
    color: "#3182CE"
  },
  {
    name: "Sector Manufacturero",
    color: "#60BAEA"
  },
  {
    name: "Sector Microempresarial",
    text: "Sector Microempresarial",
    color: "#3762B1"
  },
  {
    name: "Sector Turismo",
    text: "Sector Turismo",
    color: "#23C6EA"
  },
  {
    name: "Crédimujer",
    text: "Crédimujer",
    color: "#949BDC"
  },
  {
    name: "Cartera credimujer",
    text: "Cartera Credimujer",
    color: "#949BDC"
  },
  {
    name: "Cartera sector salud",
    text: "Cartera Sector Salud",
    color: "#008484"
  },
  {
    name: "Cartera hipotecaria",
    text: "Cartera Hipotecaria",
    color: "#767995"
  },
  {
    name: "Cartera y colocaciones turismo",
    text: "Cartera y Colocaciones Turismo",
    color: "#23C6EA"
  },
  {
    name: "RESTO DE LAS CUENTAS DEL PASIVO",
    text: "Resto de las Cuentas del Pasivo",
    color: ""
  },
  {
    name: "RESTO DE LAS CUENTAS DEL ACTIVO",
    text: "Resto de las Cuentas del Activo",
    color: ""
  },
  {
    name: "CAPTACIONES Y OBLIGACIONES CON EL BANCO NACIONAL DE VIVIENDA Y HABITAT",
    text: "Captaciones y Obligaciones con el BANAVIH",
    color: ""
  },
  {
    name: "DESEMPEÑO CAMEL",
    text: "Desempeño Camel"
  },
  {
    name: "COBERTURA",
    text: "Cobertura",
    color: "#36A9E1"
  },
  {
    name: "INTERMEDIACIÓN CREDITICIA",
    text: "Intermediación Crediticia",
    color: ""
  },
  {
    name: "RENTABILIDAD SOBRE EL PATRIMONIO",
    text: "Rentabilidad Sobre el Patrimonio",
    color: ""
  },
  {
    name: "SOLVENCIA",
    text: "Solvencia",
    color: ""
  },
];
