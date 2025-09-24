import { Api } from "@/api";
import {
  useAppDispatch,
  useAppSelector
} from "@/store/slices/hooks/hookStore";
import { setToastInfo } from "@/store/slices/commons/commonsSlice";
import { BanksEntities } from "./BanksEntities";
import {
  onClearErrorMessageBank,
  onGetBanks,
  onviewBank,
  setBankingEntityType
} from "@/store/slices/banks/banksSlice";
import { useNavigate } from "react-router-dom";

export interface ParamsBanksProps {
  limit?: number;
  offset?: number;
  username?: string;
  bankingEntityTypeId?: string;
  profileId?: string;
  bankingEntityId?: string;
  email?: string;
  document?: string;
  codeEntity?: string | undefined;
  documentType?: string;
  rif?: string;
  bankingSectorId?: string;
}
export const useBankStore = () => {
  const dispatch = useAppDispatch();
  const { data, viewBank, count, bankingEntityType } = useAppSelector(
    (state) => state.banks
  );
  const navigate = useNavigate();

  const startBank = async (values: BanksEntities) => {
    try {
      const { data: result } = await Api.post("/financial-entity/banking-entity", {
        ...values
      });
      return result.message;
    } catch ({ response }: any) {
      setTimeout(() => {
        dispatch(onClearErrorMessageBank());
      }, 10);
      return response.data;
    }
  };

  const startGetBanks = async () => {
    try {
      const { data: result } = await Api.get(
        "/financial-entity/banking-entity?limit=100&offset=0"
      );
      dispatch(onGetBanks(result));
      if (!result.data.length) {
        dispatch(
          setToastInfo({
            showToast: true,
            messageToast: {
              title: "Error",
              description:
                "No hay información de la entidad bancaria. Cambie los parámetros de búsqueda.",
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
            description: "Ocurrió un error al consultar las entidades bancarias.",
            status: "error"
          }
        })
      );
    }
  };

  const startChangeStatus = async (id?: string, status?: string) => {
    try {
      //TODO revisar este metodo
      /* const { data: result } = await Api.patch(
        `/users/${id}/status?status=${status}`
      ); */
      await Api.patch(`/financial-entity/banking-entity/${id}/status?status=${status}`);
      let message = "";
      status === "A"
        ? (message = "Entidad bancaria activado de forma exitosa.")
        : (message = "Entidad bancaria desactivado de forma exitosa.");
      return message;
      // startGetUsers(5);
    } catch (error) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Operación cancelada",
            description:
              "Ocurrió un error al cambiar el estatus de la entidad bancaria.",
            status: "error"
          }
        })
      );
    }
  };

  const startGetOneBank = async (id?: string, modal?: number) => {
    try {
      const { data: result } = await Api.get(`/financial-entity/banking-entity/${id}`);
      const { data } = result;
      dispatch(onviewBank(data));
      modal === undefined && navigate(`/entidades-bancarias/gestion-de-entidades-bancarias/editar-entidad-bancaria/${data.bankingEntityId}`);
    } catch (error) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Operación cancelada",
            description: "Ocurrió un error al consultar las entidades bancarias.",
            status: "error"
          }
        })
      );
    }
  };

  const getBakingEntityType = async () => {
    try {
      const { data } = await Api.get("/financial-entity/banking-entity/type?limit=100&offset=0");
      dispatch(setBankingEntityType(data.data));
    } catch (error) {
      dispatch(
        setToastInfo({
          showToast: true,
          messageToast: {
            title: "Operación cancelada",
            description: "Ocurrió un error al consultar las entidades bancarias.",
            status: "error"
          }
        })
      );
    }
  };

  const startEditBank = async (id: string | undefined, bank: BanksEntities) => {
    try {
      const edit = await Api.patch(`/financial-entity/banking-entity/${id}`, bank);
      return edit.data;
    } catch ({ response }: any) {
      return response.data;
    }
  };

  return {
    //propiedades
    data,
    viewBank,
    count,
    bankingEntityType,
    //metodos
    startBank,
    startGetBanks,
    startChangeStatus,
    startGetOneBank,
    getBakingEntityType,
    startEditBank
  };
};
