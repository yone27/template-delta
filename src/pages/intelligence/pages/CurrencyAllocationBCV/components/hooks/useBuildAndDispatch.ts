// hooks/useBuildAndDispatch.ts
import { useEffect, useMemo } from "react";
import { BankRateTableParams, buildBankRateParams } from "./buildBankRateParams";
import { useAppDispatch } from "@/store/slices/hooks/hookStore";

/**
 * Hook reusable para este patrón:
 * - Construir params con buildBankRateParams
 * - Despachar una acción cuando cambien
 */

export function useBankRateLoader(
  tableParams: BankRateTableParams,
  fallbackFilter: any,
  action: any,
  isBanks: boolean = true,
  extraDeps: any[] = []
) {
  const dispatch = useAppDispatch();
  // Memoizamos el formato final para evitar renders/dispatch innecesarios
  const formatted = useMemo(
    () => buildBankRateParams(tableParams, fallbackFilter, isBanks),
    [
      // dependencias explícitas y estables:
      tableParams.monthRanges,
      tableParams.bankingEntityIds,
      tableParams.transactionType,
      tableParams.limit,
      tableParams.offset,
      tableParams.minOperationsCountFilter,
      tableParams.maxOperationsCountFilter,
      tableParams.minClientsCountFilter,
      tableParams.maxClientsCountFilter,
      tableParams.minAmountFilter,
      tableParams.maxAmountFilter,
      tableParams.minCounterValueBsFilter,
      tableParams.maxCounterValueBsFilter,
      tableParams.minPercentageFilter,
      tableParams.maxPercentageFilter,
      tableParams.minClientsCountSustitutionFilter,
      tableParams.maxClientsCountSustitutionFilter,
      tableParams.layerFilter,
      fallbackFilter.monthRanges,
      fallbackFilter.bankingEntities,
      fallbackFilter.personType,
      // en caso de que quieras forzar recalculo desde afuera:
      ...extraDeps,
    ]
  );

  useEffect(() => {
    dispatch(action(formatted));
  }, [dispatch, action, formatted]);
}
