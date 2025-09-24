import { Api } from "../api";
import {
  useAppDispatch,
  useAppSelector
} from "../store/slices/hooks/hookStore";
import {
  setMunicipalities,
  setParishes,
  setStates,
  setToastInfo
} from "../store/slices/commons/commonsSlice";

export interface ParamsBanksProps {
  limit?: number;
  offset?: number;
  username?: string;
  profileId?: string;
  bankingEntityId?: string;
  email?: string;
  document?: string;
  codeEntity?: string;
  documentType?: string;
  rif?: string;
}
export const useCommonStore = () => {
  const dispatch = useAppDispatch();
  const { states, municipalities, parishes, titleHeader, banks, currencies, transactionTypes } = useAppSelector(
    (state) => state.commons
  );
  const { transactionTypeSelect } = useAppSelector((state) => state.commonsSelect);

  const getStates = async () => {
    try {
      const {
        data: { data }
      } = await Api.get("/common-features/states");
      dispatch(setStates(data));
      if (!data.length) {
        dispatch(
          setToastInfo({
            showToast: true,
            messageToast: {
              title: "Error",
              description: "No hay información de los estados.",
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
            description: "Ocurrió un error al consultar los estados.",
            status: "error"
          }
        })
      );
    }
  };

  const getMunicipalities = async (id: string) => {
    try {
      const {
        data: { data }
      } = await Api.get(`/common-features/municipalities/${id}`);
      dispatch(setMunicipalities(data));
      if (!data.length) {
        dispatch(
          setToastInfo({
            showToast: true,
            messageToast: {
              title: "Error",
              description: "No hay información de los municipios.",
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
            description: "Ocurrió un error al consultar los municipios.",
            status: "error"
          }
        })
      );
    }
  };

  const getParishes = async (id: string) => {
    try {
      const {
        data: { data }
      } = await Api.get(`/common-features/parishes/${id}`);
      dispatch(setParishes(data));
      if (!data.length) {
        dispatch(
          setToastInfo({
            showToast: true,
            messageToast: {
              title: "Error",
              description: "No hay información de los parroquias.",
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
            description: "Ocurrió un error al consultar los parroquias.",
            status: "error"
          }
        })
      );
    }
  };

  return {
    //propiedades
    states,
    municipalities,
    parishes,
    titleHeader,
    banks,
    currencies,
    transactionTypes,
    transactionTypeSelect,
    //metodos
    getStates,
    getMunicipalities,
    getParishes
  };
};
