import MultiMonthSelector from "@/pages/intelligence/pages/CurrencyAllocationBCV/components/commons/MultiMonthSelector";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Box } from "@chakra-ui/react";
import moment from "moment";
import React, { memo, useEffect, useState } from "react";

interface Props {
    column: any;
    setDisplayCalendar: any;
    setIsActiveFilter?: (active: boolean) => void;
}

const FilterDateGeneralByMonth: React.FC<Props> = memo(({ column, setIsActiveFilter }) => {
    const dispatch = useAppDispatch();
    const { funcRedux, loading, isReset, mainState, minMax, monthRangesPath }: any = column.columnDef.meta ?? {};

    const stateSelector = mainState;
    const currentState: any = useAppSelector(state => state[stateSelector as keyof typeof state]);

    const dateSource = currentState[isReset];

    const minMaxSource = minMax ? currentState[minMax] : dateSource;

    const getByPath = (obj: any, path?: string) =>
        path ? path.split(".").reduce((acc: any, k: string) => (acc ? acc[k] : undefined), obj) : undefined;

    const parentFilter = minMax ? currentState?.[minMax] : currentState?.[isReset];
    const whitelistRanges = (getByPath(currentState, monthRangesPath)
        ?? parentFilter?.monthRanges
        ?? []) as { from: string; to: string }[];

    // 2) Si quieres mantener min/max como envolvente, lo dejamos. (MultiMonthSelector prioriza allowedRanges)
    const [minDate, maxDate] = React.useMemo(() => {
        if (whitelistRanges.length) {
            const sorted = [...whitelistRanges].sort((a, b) => +moment(a.from) - +moment(b.from));
            return [moment(sorted[0].from).toDate(), moment(sorted[sorted.length - 1].to).toDate()];
        }
        return [moment(parentFilter?.from).toDate(), moment(parentFilter?.to).toDate()];
    }, [JSON.stringify(whitelistRanges), parentFilter?.from, parentFilter?.to]);

    // 3) Estado local del selector
    const [selectedRanges, setSelectedRanges] = useState<{ from: string; to: string }[]>([]);

    // 4) Preselecciona exactamente lo que venga del padre (enero y marzo)
    useEffect(() => {
        setSelectedRanges(whitelistRanges || []);
    }, [JSON.stringify(whitelistRanges)]);

    // 5) Tu apply (igual que antes)
    const applyRanges = (ranges: { from: string; to: string }[]) => {
        // params para la tabla
        funcRedux && dispatch(funcRedux({
            monthRanges: ranges,
            limit: 10, offset: 0, indexPage: 0
        }));

        // activar el filtro
        if (ranges.length > 0) {
            if (setIsActiveFilter) setIsActiveFilter(true)
        } else {
            if (setIsActiveFilter) setIsActiveFilter(false)
        }
    };

    const loadingComponent =
        typeof loading === "string" ? currentState[loading as keyof typeof currentState] : false;
    const isResetColumnFilter =
        typeof isReset === "string" ? currentState[isReset as keyof typeof currentState] : false;

    useEffect(() => {
        if (isResetColumnFilter.from) {
            setSelectedRanges([]);
            if (setIsActiveFilter) setIsActiveFilter(false);
        }
    }, [isResetColumnFilter.flag]);

    useEffect(() => {
        setSelectedRanges([]);
        if (setIsActiveFilter) setIsActiveFilter(false);
    }, [minMaxSource]);

    return (
        <Box>
            <MultiMonthSelector
                minDate={minDate}
                maxDate={maxDate}
                allowedRanges={whitelistRanges}             // 👈 CLAVE: SOLO mostrará esos meses

                selectedRanges={selectedRanges}
                onSelectionChange={(ranges) => {
                    setSelectedRanges(ranges);
                    applyRanges(ranges);
                }}
                placeholder="Seleccionar meses"
                isDisabled={loadingComponent}
                variant="filter-table"
                maxHeight="150px"
            />
        </Box>
    );
});

export default FilterDateGeneralByMonth;
