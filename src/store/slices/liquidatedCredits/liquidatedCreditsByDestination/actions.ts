import { liquidatedCreditsSlice } from '../liquidatedCreditsSlice';

// Exportar solo las acciones relacionadas con Natural Clients
export const {
  setLiquidatedCreditsByDestinationFilter,
  setLoadingButtonLiquidatedCreditsByDestination,
  setLiquidatedCreditsByDestinationData,
} = liquidatedCreditsSlice.actions;

// También podemos exportar los thunks si existen
export * from './thunks'; 