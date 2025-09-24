import { initialCurrencyAllocationBCVFilterGlobal, setCurrencyAllocationBCVFilterGlobal, setSelectedCurrencyAllocationBCV } from "@/store/slices/currencyAllocationBCV/globalState";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../../../../store/slices/hooks/hookStore";
import FilterBase from "./commons/FilterBase";
import { useGlobalFilterLayers } from "./hooks/useGlobalFilterLayers";
import { useURLParams } from "./hooks/useURLParams";
import { MULTI_MONTH_MAX_DATE, MULTI_MONTH_MIN_DATE } from "./utils/helpers";

interface Props {
    methodCalls: any[];
}

export const FilterCurrencyAllocationBCV: React.FC<Props> = ({ methodCalls }) => {
    const dispatch = useAppDispatch();
    const { loadingCommons, transactionTypes } = useAppSelector(state => state.commons);
    const [mostrarPicker, setMostrarPicker] = useState(false);

    const urlParamsDefaults: any = initialCurrencyAllocationBCVFilterGlobal
    const { urlParams, updateParams, updateParam } = useURLParams(urlParamsDefaults);
    const { loadingFilter, refresh, executeMethodCalls } = useGlobalFilterLayers(methodCalls, urlParams);
    const loading = loadingFilter || loadingCommons;

    const transactionDescription = useMemo(() => {
        return transactionTypes.find(tx => tx.transactionTypeId === urlParams.transactionType)?.description || '';
    }, [transactionTypes, urlParams.transactionType]);

    useEffect(() => {
        dispatch(setSelectedCurrencyAllocationBCV({
            value: urlParams.transactionType,
            description: transactionDescription
        }));
        dispatch(setCurrencyAllocationBCVFilterGlobal(urlParams));
    }, [transactionDescription]);

    const onSubmit = useCallback(async ({ transactionType, personType, monthRanges }: any) => {
        try {
            const dateRanges = monthRanges && monthRanges.length > 0
                ? monthRanges
                : [];

            const baseFilters = {
                transactionType: transactionType,
                personType: personType,
                monthRanges: dateRanges
            };

            dispatch(setCurrencyAllocationBCVFilterGlobal(baseFilters));
            setMostrarPicker(false);

            await executeMethodCalls(baseFilters);
        } catch (error) {
            console.error('Error al procesar filtros:', error);
        }
    }, [dispatch, methodCalls]);

    // Función específica para el dispatch de transactionType con useCallback
    const handleTransactionTypeDispatch = useCallback((value: string, description: string) => {
        dispatch(setSelectedCurrencyAllocationBCV({
            value: value,
            description: description
        }));
    }, [dispatch]);

    return (
        <FilterBase
            initialValues={{
                transactionType: urlParams.transactionType,
                personType: urlParams.personType,
                monthRanges: urlParams.monthRanges
            }}
            loading={loading}
            mostrarPicker={mostrarPicker}
            setMostrarPicker={setMostrarPicker}
            onSubmit={onSubmit}
            refresh={refresh}
            updateParams={updateParams}
            updateParam={updateParam}
            // Control de visibilidad de filtros
            showTransactionType={true}
            showDateRange={false}
            showPersonType={true}
            showRefreshButton={true}
            showMultiMonthSelector={true}
            // Props para el selector de meses múltiples
            multiMonthMinDate={MULTI_MONTH_MIN_DATE}
            multiMonthMaxDate={MULTI_MONTH_MAX_DATE}
            // Props para funciones específicas de dispatch
            onTransactionTypeDispatch={handleTransactionTypeDispatch}
            showSustitution={true}
        />
    )
}