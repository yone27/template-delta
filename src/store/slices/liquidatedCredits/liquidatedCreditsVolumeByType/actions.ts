import { liquidatedCreditsSlice } from '../liquidatedCreditsSlice';

// Exportar solo las acciones relacionadas con Natural Clients
export const {
  setLiquidatedCreditsVolumeByTypeFilter,
  setLoadingButtonLiquidatedCreditsVolumeByType,
  clearLiquidatedCreditsVolumeByTypeData,
  setLiquidatedCreditsVolumeByTypeData,
} = liquidatedCreditsSlice.actions;

// También podemos exportar los thunks si existen
export * from './thunks'; 