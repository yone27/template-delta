import { Navigate, Route, Routes } from "react-router-dom";
import {
  // base
  AddUserPage,
  HomePage,
  UsersPage,
  BanksPage,
  AddBankPage,
  ConfigurationPage,
  TraceabilityPage,

  
  // templates
  CurrencyAllocationBCVPage, 
  ForeignExchangeAllocation,
  CurrencyAssignmentCsvPage,
} from "@/pages/intelligence";

export const Privates = () => {
  return (
    <Routes>
      <>
        <Route path="/dashboard" element={<HomePage />} />

        <Route path="/dashboard/foreign-exchange-allocation" element={<ForeignExchangeAllocation />} />
        <Route path="/dashboard/foreign-exchange-allocation/bcv" element={<CurrencyAllocationBCVPage />} />
        <Route path="/reportes/asignacion-de-divisas" element={<CurrencyAssignmentCsvPage />} />

        {/* Users Routes */}
        <Route path="/usuario" element={<UsersPage />} />
        <Route path="/usuario/crear-usuario" element={<AddUserPage />} />
        <Route path="/usuario/editar-usuario/:id?" element={<AddUserPage />} />

        {/* Banks Routes */}
        <Route path="/entidades-bancarias/gestion-de-entidades-bancarias" element={<BanksPage />} />
        <Route path="/entidades-bancarias/gestion-de-entidades-bancarias/registro-de-entidad-bancaria" element={<AddBankPage />} />
        <Route path="/entidades-bancarias/gestion-de-entidades-bancarias/editar-entidad-bancaria/:id" element={<AddBankPage />} />

        {/* Configuration - Trazabilidad */}
        <Route path="/configuracion" element={<ConfigurationPage />} />
        <Route path="/configuracion/trazabilidad-del-sistema" element={<TraceabilityPage />} />

        <Route path="/*" element={<Navigate to="/dashboard" />} />
      </>
    </Routes>
  );
};
