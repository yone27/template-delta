import { useDispatch } from "react-redux";
import { Api } from "../api";
import { IUser } from "../shared";
import { onClearUserErrorMessage, onGetUsers, onviewUser } from "../store/slices/users/userSlice";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../store/slices/hooks/hookStore";
import { UsersEntities } from "../Entities/Users/UsersEntities";
import { setToastInfo } from "../store/slices/commons/commonsSlice";

export interface ParamsUsersProps {
  limit?: number,
  offset?: number,
  username?: string,
  profileId?: string,
  bankingEntityId?: string,
  email?: string,
  document?: string,
  documentType?: string
}
export const useUserStore = () => {
  const dispatch = useDispatch();
  const { data, viewUser, count } = useAppSelector((state) => state.users);
  const navigate = useNavigate();
  const startUser = async (values: UsersEntities) => {
    try {
      const { data: result } = await Api.post("/users", {
        ...values
      });
      return result.message
    } catch ({ response }: any) {
      setTimeout(() => {
        dispatch(onClearUserErrorMessage());
      }, 10);
      return response.data;
    }
  };

  const startGetUsers = async ( params: ParamsUsersProps) => {
    try {
      const { limit, offset, username, profileId, bankingEntityId, email, document, documentType} = params;
      const { data: result } = await Api.get("/users", {
        params: {
          limit,
          offset,
          username,
          profileId,
          bankingEntityId,
          email,
          document,
          documentType
        },
      });
      dispatch(onGetUsers(result));
      if( !result.data.length ) {
        dispatch( setToastInfo({
          showToast: true,
          messageToast: {
            title: 'Error',
            description: 'No hay información de usuario. Cambie los parámetros de búsqueda.',
            status: 'error'
          }
        }));
      }
    } catch (error) {
      dispatch( setToastInfo({
        showToast: true,
        messageToast: {
          title: 'Operación cancelada',
          description: 'Ocurrió un error al consultar los usuarios.',
          status: 'error'
        }
      }));
    }
  };

  const startChangeStatus = async (id?: string, status?: string) => {
    try {
      await Api.patch(
        `/users/${id}/status?status=${status}`
      );
      let message = ""
      status === 'A' ? message = "Usuario activado de forma exitosa." : message = "Usuario desactivado de forma exitosa."
     return message
    } catch (error) {
      dispatch( setToastInfo({
        showToast: true,
        messageToast: {
          title: 'Operación cancelada',
          description: 'Ocurrió un error al cambiar el estatus del usuario.',
          status: 'error'
        }
      }));
    }
  };

  const startGetOneUser = async (id?: string, modal?: number) => {
    try {      
      const { data: result } = await Api.get(`/users/${id}`);
      const {data} = result 
      dispatch(onviewUser(data));
      modal === undefined && navigate(`/usuario/editar-usuario/${data.id}`)
    } catch (error) {
      dispatch( setToastInfo({
        showToast: true,
        messageToast: {
          title: 'Operación cancelada',
          description: 'Ocurrió un error al consultar el usuarios.',
          status: 'error'
        }
      }));
    }
  };

  const startEditUser = async (id: string | undefined, user: IUser) => {
    try {
      const edit = await Api.patch(`/users/${id}`, user);
      return edit.data
    } catch ({ response }: any) {
      return response.data;
    }
  };

  const startResetPassword = async (id?: string) => {
    try {
      await Api.patch(
        `/users/${id}/resetpassword`
      );
      return "Restablecimiento de contraseña exitoso.";
    } catch (error) {
      dispatch( setToastInfo({
        showToast: true,
        messageToast: {
          title: 'Operación cancelada',
          description: 'Ocurrió un error al restablecer la contraseña del usuario.',
          status: 'error'
        }
      }));
    }
  };

  return {
    //propiedades
    data,
    viewUser,
    count,
    //metodos
    startUser,
    startGetUsers,
    startChangeStatus,
    startGetOneUser,
    startEditUser,
    startResetPassword
  };
};
