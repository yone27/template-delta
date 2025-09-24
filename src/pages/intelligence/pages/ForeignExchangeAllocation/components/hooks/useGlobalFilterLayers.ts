// hooks/useGlobalFilterLayers.ts
import { initialCurrencyAllocationFilterGlobal, setCurrencyAllocationFilterGlobal } from "@/store/slices/currencyAllocation/currencyAllocationSlice";
import {
  currencyAllocationBanksType,
  currencyAllocationFilterGlobalType
} from "@/store/slices/currencyAllocation/currencyAllocationSlice.interface";
import { getCurrencyAllocationBanks } from "@/store/slices/currencyAllocation/currencyAllocationThunks";
import { getEconomicActivity, getEconomicActivityList } from "@/store/slices/currencyAllocation/economicActivity/thunks";
import { getComplianceDetailByLayerExchangeDesk } from "@/store/slices/currencyAllocation/layerDetail/thunks";
import { getComplianceStats, setLoadingComplianceStats } from "@/store/slices/currencyAllocation/complianceStats";
import { setLoadingMarketRulesStats } from "@/store/slices/currencyAllocation/marketRulesStats";
import { setLoadingTopBankAllocation } from "@/store/slices/currencyAllocation/topBankAllocations";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { setLoadingEconomicActivity } from "@/store/slices/currencyAllocation/economicActivity";

interface MethodCall {
  callMethod: (p: any) => any;
  loadingComponent: boolean;
  chartComponent: string;
}

interface LoadDataOptions {
  useGlobalFilters?: boolean;
}

export function useGlobalFilterLayers(methodCalls: MethodCall[]) {
  const dispatch = useAppDispatch();
  const { currencyAllocationFilterGlobal, complianceByStatsFilter } = useAppSelector(
    (state) => state.currencyAllocation
  );

  // Ref estable para methodCalls para evitar loops infinitos
  const methodCallsRef = useRef(methodCalls);
  methodCallsRef.current = methodCalls;

  // Memoizar loading state
  const loadingFilter = useMemo(
    () => methodCalls.some(mc => mc.loadingComponent),
    [methodCalls]
  );

  // Obtener solo banks (el bloqueador principal)
  const fetchBanks = useCallback(async (filters: currencyAllocationFilterGlobalType) => {
    try {
      dispatch(setLoadingMarketRulesStats(true));
      dispatch(setLoadingComplianceStats(true));
      dispatch(setLoadingTopBankAllocation(true));
      dispatch(setLoadingEconomicActivity(true));

      const banksResult = await dispatch(getCurrencyAllocationBanks(filters));

      dispatch(setLoadingMarketRulesStats(false));
      dispatch(setLoadingComplianceStats(false));
      dispatch(setLoadingTopBankAllocation(false));
      dispatch(setLoadingEconomicActivity(false));
      return banksResult;
    } catch (error) {
      console.error("Error fetching banks:", error);
      throw error;
    }
  }, [dispatch]);

  // Obtener solo economicActivityList (para getEconomicActivity)
  const fetchEconomicActivityList = useCallback(async (filters: currencyAllocationFilterGlobalType) => {
    try {
      const economicActivityResult = await dispatch(getEconomicActivityList(filters));
      return economicActivityResult.payload;
    } catch (error) {
      console.error("Error fetching economic activity list:", error);
      throw error;
    }
  }, [dispatch]);

  // Ejecutar gráficos que NO necesitan economicActivityList (la mayoría)
  const executeGeneralCharts = useCallback((
    filters: currencyAllocationFilterGlobalType,
    banks: currencyAllocationBanksType
  ) => {
    const filtersWithBanks = {
      ...filters,
      bankingEntities: banks?.map(b => Number(b.bankingEntityId)) ?? []
    };

    methodCallsRef.current.forEach(({ callMethod, chartComponent }) => {
      // Ejecutar todos EXCEPTO getEconomicActivity
      if (chartComponent !== "getEconomicActivity") {
        switch (chartComponent) {
          case "getComplianceDetailByLayerExchangeDesk":
            dispatch(
              (callMethod as typeof getComplianceDetailByLayerExchangeDesk)(filtersWithBanks)
            );
            break;
          case "getComplianceStatsByAllocation":
            dispatch(
              (callMethod as typeof getComplianceStats)({
                ...complianceByStatsFilter,
                ...filters,
              })
            );
            break;
  
          default:
            dispatch(callMethod(filters));
            break;
        }
      }
    });
  }, [dispatch]);

  // Ejecutar solo getEconomicActivity cuando economicActivityList esté listo
  const executeEconomicActivityChart = useCallback((
    filters: currencyAllocationFilterGlobalType,
    economicActivityList: any
  ) => {
    const filtersWithEconomicActivity = {
      ...filters,
      economicActivityList: economicActivityList?.economicActivities ?? []
    };

    methodCallsRef.current.forEach(({ callMethod, chartComponent }) => {
      if (chartComponent === "getEconomicActivity") {
        dispatch(
          (callMethod as typeof getEconomicActivity)(filtersWithEconomicActivity)
        );
      }
    });
  }, [dispatch]);

  // Función principal optimizada
  const loadData = useCallback(async (options: LoadDataOptions = {}) => {
    const { useGlobalFilters = false } = options;

    try {
      const filters = useGlobalFilters ? currencyAllocationFilterGlobal : initialCurrencyAllocationFilterGlobal;

      // Paso 1: Cargar banks primero (el bloqueador principal)
      const banks = await fetchBanks(filters);
      
      // Paso 2: Ejecutar inmediatamente todos los gráficos generales
      executeGeneralCharts(filters, banks);
      
      // Paso 3: En paralelo, cargar economicActivityList y ejecutar getEconomicActivity
      fetchEconomicActivityList(filters).then((economicActivityList) => {
        executeEconomicActivityChart(filters, economicActivityList);
      }).catch((error) => {
        console.error("Error loading economic activity chart:", error);
      });

      dispatch(setCurrencyAllocationFilterGlobal(filters));
      
    } catch (error) {
      console.error("Error loading currency allocation data:", error);
    }
  }, [
    currencyAllocationFilterGlobal, 
    fetchBanks,
    fetchEconomicActivityList,
    executeGeneralCharts,
    executeEconomicActivityChart,
    dispatch
  ]);

  // Carga inicial - solo una vez al montar
  useEffect(() => {
    loadData({ useGlobalFilters: false });
  }, []); // Sin dependencias para evitar loops

  // Función de refresh usando filtros actuales
  const refresh = useCallback(() => {
    loadData({ useGlobalFilters: true });
  }, [loadData]);

  return {
    loadingFilter,
    refresh,
    executeGeneralCharts,
    executeEconomicActivityChart,
    fetchBanks,
    fetchEconomicActivityList,
    loadData // Exponemos loadData por si se necesita usar externamente
  };
}
