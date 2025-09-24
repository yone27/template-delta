// hooks/useGlobalFilterLayers.ts
import { getBankingEntitiesComparisonBCV } from "@/store/slices/currencyAllocationBCV/thunks";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { useCallback, useEffect } from "react";

export function useGlobalFilterLayers(
  methodCalls: Array<{
    callMethod: (p: any) => any;
    loadingComponent: boolean;
    chartComponent: string;
    additionalParams?: Record<string, any>;
  }>,
  paramsByUrl: any
) {
  const dispatch = useAppDispatch();
  const { currencyAllocationBCVFilterGlobal } = useAppSelector(
    (state) => state.currencyAllocationBCV
  );

  // Obtener solo banks (el bloqueador principal)
  const fetchBanks = useCallback(async (filters: any) => {
    try {
      let bankingEntities: any = [];

      const banksResult = await dispatch(getBankingEntitiesComparisonBCV(filters));
      if (banksResult.meta.requestStatus === 'fulfilled' && banksResult.payload) {
        bankingEntities = banksResult.payload as any;

        return bankingEntities.map((item: any) => Number(item.bankingEntityId));
      }
      return bankingEntities;
    } catch (error) {
      console.error("Error fetching banks:", error);
      throw error;
    }
  }, []);

  const loadingFilter = methodCalls.some((mc) => mc.loadingComponent);

  // ⬇️ aceptar filtros de override
  const executeMethodCalls = useCallback(async (overrideFilters?: any) => {
    try {
      // merge con prioridad al override del onSubmit
      const base = {
        ...currencyAllocationBCVFilterGlobal,
        ...paramsByUrl,
        ...(overrideFilters ?? {}),
      };

      const banks = await fetchBanks(base);

      // Asegura que TODOS reciban bankingEntities y respeta additionalParams
      await Promise.all(
        methodCalls.map(({ callMethod, additionalParams, chartComponent }) => {
          const methodParams = additionalParams ? { ...base, ...additionalParams } : base;

          // si tienes un caso especial para getBankRateComparisonBCV
          if (chartComponent === "getBankRateComparisonBCV") {
            return dispatch(callMethod({ ...base, bankingEntities: banks }));
          }
          return dispatch(callMethod({ ...methodParams, bankingEntities: banks }));
        })
      );
    } catch (error) {
      console.error("Error in executeMethodCalls:", error);
    }
  }, [dispatch, currencyAllocationBCVFilterGlobal, paramsByUrl, methodCalls, fetchBanks]);

  // Primera carga
  useEffect(() => { executeMethodCalls() }, []);

  // Refresco manual
  const refresh = useCallback(() => executeMethodCalls(), [executeMethodCalls]);

  return {
    loadingFilter,
    refresh,
    executeMethodCalls
  };
}
