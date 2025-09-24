// utils/buildBankRateParams.ts
type Range = { min?: number; max?: number };
type MaybeNum = number | string | undefined | null;

const isDefined = <T>(v: T | undefined): v is T => v !== undefined;

const parseMaybe = (v: MaybeNum): number | undefined => {
  if (v === null || v === undefined || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

const addRange = (
  target: Record<string, any>,
  key: string,
  min?: MaybeNum,
  max?: MaybeNum
) => {
  const minP = parseMaybe(min);
  const maxP = parseMaybe(max);
  if (isDefined(minP) || isDefined(maxP)) {
    const r: Range = {};
    if (isDefined(minP)) r.min = minP;
    if (isDefined(maxP)) r.max = maxP;
    target[key] = r;
  }
};
export type BankRateTableParams = {
  monthRanges: string[];
  bankingEntityIds?: number[];
  transactionType?: string;
  limit?: number;
  offset?: number;
  isBanks?: boolean;

  // opcionales (vienen como string/num)
  minOperationsCountFilter?: MaybeNum;
  maxOperationsCountFilter?: MaybeNum;
  minClientsCountFilter?: MaybeNum;
  maxClientsCountFilter?: MaybeNum;
  minClientsCountSustitutionFilter?: MaybeNum;
  maxClientsCountSustitutionFilter?: MaybeNum;
  minAmountFilter?: MaybeNum;
  maxAmountFilter?: MaybeNum;
  minCounterValueBsFilter?: MaybeNum;
  maxCounterValueBsFilter?: MaybeNum;
  minPercentageFilter?: MaybeNum;
  maxPercentageFilter?: MaybeNum;
  layerFilter?: number[] | undefined;
};

export type BuiltBankRateParams = {
  dateRanges: string[];
  bankingEntities?: number[];
  transactionType?: string;
  limit?: number;
  offset?: number;
  operationsCountFilter?: Range;
  clientsCountFilter?: Range;
  amountFilter?: Range;
  counterValueBsFilter?: Range;
  allocationPercentageFilter?: Range;
  personType?: any;
  layerFilter?: number[] | undefined;
  substitutedClientCountFilter?: Range;
};

export function buildBankRateParams(
  table: BankRateTableParams,
  fallback: any,
  isBanks: boolean = true
): BuiltBankRateParams {
  const params: BuiltBankRateParams = {
    dateRanges:
      table.monthRanges?.length > 0 ? table.monthRanges : fallback.monthRanges,
    bankingEntities:
      table.bankingEntityIds && table.bankingEntityIds.length > 0
        ? table.bankingEntityIds
        : fallback.bankingEntities,
    transactionType: table.transactionType,
    limit: table.limit,
    offset: table.offset,
    layerFilter: table.layerFilter ? [Number(table.layerFilter)] : undefined,
  };

  if (!isBanks) {
    delete params.bankingEntities;
  }

  // rangos min/max
  addRange(
    params,
    "operationsCountFilter",
    table.minOperationsCountFilter,
    table.maxOperationsCountFilter
  );
  addRange(
    params,
    "clientsCountFilter",
    table.minClientsCountFilter,
    table.maxClientsCountFilter
  );
  addRange(
    params,
    "amountFilter",
    table.minAmountFilter,
    table.maxAmountFilter
  );
  addRange(
    params,
    "counterValueBsFilter",
    table.minCounterValueBsFilter,
    table.maxCounterValueBsFilter
  );
  addRange(
    params,
    "allocationPercentageFilter",
    table.minPercentageFilter,
    table.maxPercentageFilter
  );
  addRange(
    params,
    "substitutedClientsCountFilter",
    table.minClientsCountSustitutionFilter,
    table.maxClientsCountSustitutionFilter
  );

  if (fallback.personType) {
    params.personType = fallback.personType;
  }

  return params;
}
