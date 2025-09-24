import { BiSolidUser, BiSolidReport, BiGroup } from "react-icons/bi";
import {
  BsFillPencilFill,
  BsFillShieldLockFill,
  BsGear,
  BsGearFill,
  BsPencilSquare
} from "react-icons/bs";
import { AiOutlineBank, AiFillSignal } from "react-icons/ai";
import { HiOfficeBuilding } from "react-icons/hi";

export const admin = [
  {
    moduleId: "1",
    icon: AiFillSignal,
    path: "/dashboard"
  },
  {
    moduleId: "2",
    icon: BiSolidUser,
    path: "/clientes"
  },
  {
    moduleId: "3",
    icon: BsFillPencilFill,
    path: "/usuario"
  },
  {
    moduleId: "4",
    icon: AiOutlineBank,
    path: "/entidades-bancarias"
  },
  {
    moduleId: "5",
    icon: BiSolidReport,
    path: "/reportes"
  },
  {
    moduleId: "6",
    icon: BsPencilSquare,
    path: "/entidades-bancarias/gestion-de-entidades-bancarias",
    description:
      "Gestión de entidades bancarias, Registrar, Consultar, Editar, Activar y Desactivar."
  },
  {
    moduleId: "7",
    icon: BsFillShieldLockFill,
    path: "/entidades-bancarias/gestionar-credenciales",
    description: "Generar el API key de las entidades bancarias."
  },
  {
    moduleId: "8",
    icon: HiOfficeBuilding,
    path: "/entidades-bancarias/oficinas-de-representacion-y-casas-de-cambio",
    description: "Gestión de oficinas y casas de cambio, Registrar, Consultar, Editar, Activar y Desactivar."
  },
  {
    moduleId: "10",
    icon: BsGearFill,
    path: "/configuracion",
  },
  {
    moduleId: "11",
    icon: BsGear,
    path: "/configuracion/parametrizacion-montos",
    description: "Configuración de montos para los distintos tipos de transacciones captados por el sistema."
  },
  {
    moduleId: "35",
    icon: BiGroup,
    path: "/configuracion/trazabilidad-del-sistema",
    description: "Trazabilidad del Sistema brinda una visión transparente de todas las interacciones con el sistema."
  },
];

export const institution = [
  {
    moduleId: "1",
    icon: AiFillSignal,
    path: "/dashboard"
  },
  {
    moduleId: "2",
    icon: BiSolidUser,
    path: "/clientes"
  }
];

export const reports = [
  {
    moduleId: "1",
    icon: AiFillSignal,
    path: "/dashboard"
  },
  {
    moduleId: "5",
    icon: BiSolidUser,
    path: "/reportes"
  }
];
