import { jwtDecode } from "jwt-decode";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../hooks";
import { LoadingPage } from "../shared/components/LoadingPage";
import { setToastInfo } from "../store";
import { useAppDispatch } from "../store/slices/hooks/hookStore";
import { Privates } from "./Privates/Privates";
import { Publics } from "./Publics/Publics";
import { isExpired } from "react-jwt";
// import ChatBot from "../pages/intelligence/components/Commons/ChatBot/ChatBot";

export const AppRouter = () => {
  const token = localStorage.getItem("token");
  const { status, startLogout } = useAuthStore();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  function logoutSession() {
    window.location.reload();

    startLogout();
    navigate('auth/login')
    dispatch(setToastInfo({
      showToast: true,
      messageToast: {
        title: 'Sesión expirada',
        description: 'Su sesión ha expirado, por favor ingrese nuevamente.',
        status: 'error'
      }
    }));
  }

  // funcion para detectar el tiempo de expiracion del token de cada usaurio y luego ejecutar una funcion para cerrar la sesion en el tiempo preciso en el que se acabe la sesion.
  useEffect(() => {
    if (token) {
      const { exp } = jwtDecode(token);
      if (exp) {
        const expirationTime = (exp * 1000) - Date.now();
        const expirationDate = Date.now() + expirationTime;
        const tiempoParaCerrarSesion = expirationDate - Date.now() + 5000;

        // Verificar si el token ha expirado cada minuto
        const intervalId = setTimeout(() => {
          logoutSession();
        }, tiempoParaCerrarSesion); // Verificar 5 segundos despues que el token expire

        // Limpieza del intervalo si el componente se desmonta
        return () => clearTimeout(intervalId);
      }
    }
  }, []);

  useEffect(() => {
    if (token) {
      const isMyTokenExpired = isExpired(token);
      if (isMyTokenExpired === true) {
        logoutSession();
      }
    }
  }, [pathname])


  if (status === "checking") {
    return <LoadingPage />
  }

  return <>{status === "authenticated" ? <>
    {/* <ChatBot /> */}
    <Privates />
  </> : <Publics />}</>;
};
