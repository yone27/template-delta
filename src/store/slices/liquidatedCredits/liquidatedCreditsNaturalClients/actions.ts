import { liquidatedCreditsSlice } from '../liquidatedCreditsSlice';

// Exportar solo las acciones relacionadas con Natural Clients
export const {
  setLiquidatedCreditsNaturalClients,
  setLiquidatedCreditsNaturalClientsFilter,
  setLoadingButtonLiquidatedCreditsNaturalClients,
} = liquidatedCreditsSlice.actions;

// También podemos exportar los thunks si existen
export * from './thunks'; 