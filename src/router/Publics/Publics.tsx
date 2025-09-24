import { Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "../../pages/auth";

export const Publics = () => {
  
  return (
    <Routes>
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/*" element={<Navigate to="/auth/login" />} />
    </Routes>
  );
};
