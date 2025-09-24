import { useAuthStore } from "../../hooks";
import { useEffect, useRef } from "react";
import { LoadingPage } from "../components/LoadingPage";
import { Menu } from "../../pages/intelligence";
import './style.css';
import { loadCommons } from "../../store/slices/commons/commonsThunks";
import { useAppDispatch } from "../../store/slices/hooks/hookStore";
import { ToastLayout } from "../../pages/intelligence/components/Commons/Toast/ToastLayout";
import { setModules, setToastInfo } from "../../store/slices/commons/commonsSlice";

export const BusinessIntelligenceLayout = (props: {
  children: React.ReactNode;
}) => {
  const { status, checkAuthToken, startLogout } = useAuthStore();
  const timeoutRef = useRef<number | null>(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    checkAuthToken();
  }, []);

  useEffect(() => {
    const handleTimeout = () => {
      startLogout();
      dispatch(setToastInfo({
        showToast: true,
        messageToast: {
          title: 'Error',
          description: 'Se ha producido un error iniciando sesión, intente nuevamente.',
          status: 'error'
        }
      }));
    };

    if (status === "checking") {
      timeoutRef.current = window.setTimeout(() => {
        handleTimeout();
        // Abre el modal después de la ejecución de handleTimeout
      }, 15000);
    }

    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [status]);

  useEffect(() => {
    if (status === 'authenticated') {
      /* load commons info */
      dispatch(loadCommons({ typeCommons: 'all' }));

      const modules = JSON.parse(localStorage.getItem("modules") || "[]");
      dispatch(setModules(modules))
    }
  }, [status]);

  return (
    <>
      {status === "checking" ? (
        <>
          <LoadingPage />
        </>
      ) : (
        <>
          <Menu children={props.children} />
        </>
      )}

      <ToastLayout />
    </>
  );
};
