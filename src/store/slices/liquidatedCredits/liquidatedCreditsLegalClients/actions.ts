import { liquidatedCreditsSlice } from '../liquidatedCreditsSlice';

// Exportar solo las acciones relacionadas con Legal Clients
export const {
  setLiquidatedCreditsLegalClients,
  setLiquidatedCreditsLegalClientsFilter,
  setLoadingButtonLiquidatedCreditsLegalClients,
} = liquidatedCreditsSlice.actions;

// También podemos exportar los thunks si existen
export * from './thunks'; 