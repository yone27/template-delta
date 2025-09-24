import { useFormik } from "formik";
import { useState } from "react";
import * as yup from "yup";
import { useAuthStore } from "../../hooks";
import { ILogin, validationMessages } from "../../shared";
import { useAppSelector } from "../../store/slices/hooks/hookStore";
import { BackgroundLogin } from "./BackgroundLogin";
import { FormPage } from "./FormPage";
import "./LoginPage.css";

export const LoginPage = () => {
  const password = "contraseña";
  const { isHasOtp, emailTemp, passTemp } = useAppSelector((state) => state.auth);
  const { errorMessage, startLogin, getOtpLogin } = useAuthStore();
  const [requestOtp, setRequestOtp] = useState(false);

  const validationSchema = yup.object({
    username: yup
      .string()
      .required(validationMessages.required("usuario")),
    password: yup
      .string()
      .required(validationMessages.required(password))
  });

  const formik = useFormik({
    initialValues: {
      username: emailTemp,
      password: passTemp,
      otp: ""
    },
    validationSchema: validationSchema,
    onSubmit: async (values: ILogin) => {
      const { username, password, otp } = values;
      if (!isHasOtp || otp) {
        await startLogin({ username, password, otp });
        return
      }
      getOtpLogin({ username, password })
    },
  });

  return (
    <>
      <BackgroundLogin />
      <FormPage formik={formik} errorMessage={errorMessage} requestOtp={requestOtp} setRequestOtp={setRequestOtp} />
    </>
  );
};
