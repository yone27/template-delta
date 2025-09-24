import { liquidatedCreditsSlice } from '../liquidatedCreditsSlice';

// Exportar solo las acciones relacionadas con BankAndType
export const {
  setLiquidatedCreditsByBankAndTypeFilter,
  setLoadingButtonLiquidatedCreditsByBankAndType,
  setLiquidatedCreditsByBankAndTypeData,
} = liquidatedCreditsSlice.actions;

// También podemos exportar los thunks si existen
export * from './thunks'; 