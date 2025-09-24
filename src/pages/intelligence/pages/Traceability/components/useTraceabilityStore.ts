import { useDispatch } from "react-redux";
import { Api } from "@/api";
import { setTraceabilities } from "@/store";
import { setToastInfo } from "@/store/slices/commons/commonsSlice";
import { useAppSelector } from "@/store/slices/hooks/hookStore";
import { TraceabilityEntities } from "@/Entities/Commons/TraceabilityEntities";
import moment from "moment";

export interface ParamsUsersProps {
  username?: string;
  profileId?: number | string;
  moduleId?: number | string;
  parent?: number | string;
  subModuleId?: number | string;
  from?: string;
  to?: string;
  limit?: number | undefined;
  offset?: number | undefined;
}

export const useTraceabilityStore = () => {
  const dispatch = useDispatch();
  const { data, count } = useAppSelector((state) => state.traceability);

  const getTraceabilities = async (params: ParamsUsersProps) => {
    try {
      const { data: result } = await Api.get("/traceability", {
        params
      });

      moment.updateLocale("es", {
        months:
          "Enero_Febrero_Marzo_Abril_Mayo_Junio_Julio_Agosto_Septiembre_Octubre_Noviembre_Diciembre".split(
            "_"
          ),
        monthsShort:
          "Ene._Feb._Mar._Abr._May._Jun._Jul._Ago._Sep._Oct._Nov._Dic.".split(
            "_"
          ),
        weekdays: "Domingo_Lunes_Martes_Miércoles_Jueves_Viernes_Sábado".split(
          "_"
        ),
        weekdaysShort: "Dom._Lun._Mar._Mié._Jue._Vie._Sáb.".split("_"),
        weekdaysMin: "Do_Lu_Ma_Mi_Ju_Vi_Sá".split("_")
      });

      dispatch(
        setTraceabilities({
          count: result.count,
          limit: result.limit,
          offset: result.offset,
          message: result.message,
          data: result.data.map((item: TraceabilityEntities) => ({
            ...item,
            parentModule: item.module.parentModule ? item.module.parentModule?.description : item.module.description,
            childModule: item.module.parentModule ? item.module.description : "" ,
            date: moment(item.date).format("DD/MM/YYYY HH:mm:ss")
          }))
        })
      );
      if (!result.data.length) {
        dispatch(
          setToastInfo({
            showToast: true,
            messageToast: {
              title: "Error",
              description:
                "No hay información de trazabilidad. Cambie los parámetros de búsqueda.",
              status: "error"
            }
          })
        );
      }
    } catch (error) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Operación cancelada",
            description: "Ocurrió un error al consultar trazabilidad.",
            status: "error"
          }
        })
      );
    }
  };

  return {
    data,
    count,
    getTraceabilities
  };
};
