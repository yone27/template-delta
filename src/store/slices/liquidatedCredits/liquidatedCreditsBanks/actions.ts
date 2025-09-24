import { liquidatedCreditsSlice } from '../liquidatedCreditsSlice';

// Exportar solo las acciones relacionadas con Banks
export const {
  setLiquidatedCreditsBanks,
  setLiquidatedCreditsBanksFilter,
  setLoadingButtonLiquidatedCreditsBanks,
} = liquidatedCreditsSlice.actions;

// También podemos exportar los thunks si existen
export * from './thunks'; 