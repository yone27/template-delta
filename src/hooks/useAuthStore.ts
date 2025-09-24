import { useDispatch } from "react-redux";
import { Api } from "../api";
import { ILogin, IRegister } from "../shared";
import {
  onCheking,
  onClearErrorMessage,
  onLogin,
  onLogout,
  setIsHasOtp,
  setTemporalInputs
} from "../store/slices/auth/authSlice";
import { onLogoutUsers } from "../store/slices/users/userSlice";
import { useAppDispatch, useAppSelector } from "../store/slices/hooks/hookStore";
import { setModules, setToastInfo } from "../store";
export const useAuthStore = () => {
  const { status, user, errorMessage, isHasOtp } = useAppSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();
  const dispatchStore = useAppDispatch();

  const getOtpLogin = async ({ username, password }: ILogin) => {
    try {
      const { data } = await Api.post("/auth/login", {
        username,
        password
      });
      if (data.message) {
        dispatch(
          setToastInfo({
            showToast: true,
            messageToast: {
              title: "Otp enviado",
              description: data.message,
              status: "success"
            }
          })
        );
      }
    } catch ({ response }: any) {
      dispatch(onLogout(response.data.message));
      dispatch(setIsHasOtp(true));
      setTimeout(() => {
        dispatch(onClearErrorMessage());
      }, 10);
    }
  };

  const startLogin = async ({ username, password, otp }: ILogin) => {
    dispatch(onCheking());
    try {
      const { data } = await Api.post("/auth/check-otp", {
        username,
        password,
        otp
      });

      const setUser = { fullName: "nombre" + " " + "apellido" };

      localStorage.setItem("token", data.access_token);

      const profiles = JSON.stringify(data.profile);
      localStorage.setItem("profiles", profiles);

      const modulesJSON = JSON.stringify(data.modules);
      localStorage.setItem("modules", modulesJSON);
      
      dispatchStore(setModules(data.modules)) 

      localStorage.setItem("user", JSON.stringify(setUser));
      delete data.access_token;

      setTimeout(() => {
        dispatch(onLogin(setUser));
      }, 3000);

      dispatch(setTemporalInputs({ email: "", pass: "" }));

      dispatch(setIsHasOtp(false));
    } catch ({ response }: any) {
      let messageErr = response.data.message;
      if (
        messageErr !==
        "Usuario o contraseña incorrecta por favor contacte al administrador."
      ) {
        if (isHasOtp === false) {
          messageErr = "Este usuario debe de verificarse mediante un código OTP.";
        }
        dispatch(setTemporalInputs({ email: username, pass: password }));
        dispatch(setIsHasOtp(true));
      }

      dispatch(onLogout(messageErr));
      setTimeout(() => {
        dispatch(onClearErrorMessage());
      }, 10);
    }
  };

  const startRegister = async ({ name, email, password }: IRegister) => {
    dispatch(onCheking());
    try {
      const { data: result } = await Api.post("/usuario", {
        name,
        email,
        password
      });
      const { data } = result;
      delete data.token;
      dispatch(onLogin(data));
    } catch ({ response }: any) {
      dispatch(onLogout(response.data.message));
      setTimeout(() => {
        dispatch(onClearErrorMessage());
      }, 10);
    }
  };

  const checkAuthToken = async () => {
    const token = localStorage.getItem("token");
    if (!token) dispatch(onLogout());
  };

  const startLogout = () => {
    localStorage.clear();
    dispatch(onLogoutUsers());
    dispatch(onLogout());
  };

  return {
    //propiedades
    status,
    user,
    errorMessage,

    //metodos
    startLogin,
    startRegister,
    checkAuthToken,
    startLogout,
    getOtpLogin
  };
};
