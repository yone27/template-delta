import { liquidatedCreditsSlice } from '../liquidatedCreditsSlice';

// Exportar solo las acciones relacionadas con Volume By Cards
export const {
  setLiquidatedCreditsVolumeByCardsFilter,
  clearLiquidatedCreditsVolumeByCardsData,
  setLiquidatedCreditsVolumeByCardsData,
} = liquidatedCreditsSlice.actions;

// También podemos exportar los thunks si existen
export * from './thunks'; 