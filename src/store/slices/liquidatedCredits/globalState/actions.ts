import { liquidatedCreditsSlice } from "../liquidatedCreditsSlice";

// Exportar solo las acciones principales (globales)
export const {
  setLoadingLiquidatedCredits,
  setLiquidatedCreditsFilterGlobal,
  setSelectedLiquidatedCredits,
} = liquidatedCreditsSlice.actions;
