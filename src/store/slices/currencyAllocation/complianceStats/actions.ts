import { createAction } from '@reduxjs/toolkit';
import { ComplianceStatsState } from './initialState';

// Definir las acciones como createAction
export const setComplianceStats = createAction<ComplianceStatsState>('currencyAllocation/setComplianceStats');
export const setComplianceByStatsFilter = createAction<any>('currencyAllocation/setComplianceByStatsFilter');
export const setComplianceDetailDailyStats = createAction<any>('currencyAllocation/setComplianceDetailDailyStats');
export const setParamsModalDetailStats = createAction<any>('currencyAllocation/setParamsModalDetailStats');
export const setLoadingComplianceStats = createAction<boolean>('currencyAllocation/setLoadingComplianceStats');
export const setLoadingComplianceDetailDailyStats = createAction<boolean>('currencyAllocation/setLoadingComplianceDetailDailyStats');
export const setLoadingModalDetailStats = createAction<boolean>('currencyAllocation/setLoadingModalDetailStats');

// Exportar los thunks si existen
export * from './thunks'; 