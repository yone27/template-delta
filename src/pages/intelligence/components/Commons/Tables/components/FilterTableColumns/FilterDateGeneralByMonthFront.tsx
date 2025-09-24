import { Box, Button } from "@chakra-ui/react";
import React, { memo, useEffect, useState } from "react";
import moment from "moment";
import MultiMonthSelector from "@/pages/intelligence/pages/CurrencyAllocationBCV/components/commons/MultiMonthSelector";
import { useAppSelector } from "@/store/slices/hooks/hookStore";

interface Props {
    column: any;
    setDisplayCalendar: any;
    setIsActiveFilter?: (active: boolean) => void;
}

interface MonthRange {
    from: string;
    to: string;
}

const FilterDateGeneralByMonthFront: React.FC<Props> = memo(({ column, setIsActiveFilter }) => {
    const [selectedRanges, setSelectedRanges] = useState<MonthRange[]>([]);
    const { rangeMonths, mainState }: any = column.columnDef.meta ?? {};

    const stateSelector = mainState;

    const currentState : any = useAppSelector(state => state[stateSelector as keyof typeof state]);
    const currentMonths =
    typeof rangeMonths === "string" ? currentState[rangeMonths as keyof typeof currentState] : false;

    // Obtener las fechas mínimas y máximas desde monthRanges.monthRanges en el meta
    let minDate: Date;
    let maxDate: Date;
    
    if (currentMonths?.monthRanges && Array.isArray(currentMonths?.monthRanges) && currentMonths?.monthRanges?.length > 0) {
        // Usar el monthRanges.monthRanges del meta de la columna
        const firstRange = currentMonths?.monthRanges[0];
        const lastRange = currentMonths?.monthRanges[currentMonths?.monthRanges?.length - 1];
        
        minDate = moment(firstRange.from).startOf('month').toDate();
        maxDate = moment(lastRange.to).endOf('month').toDate();
    } else {
        // Fallback: usar valores por defecto si no hay currentMonths.monthRanges
        minDate = moment().subtract(1, 'year').startOf('month').toDate();
        maxDate = moment().endOf('month').toDate();
    }

    const handleSelectionChange = (ranges: MonthRange[]) => {
        setSelectedRanges(ranges);
        
        if (ranges.length === 0) {
            // Si no hay rangos seleccionados, quitar el filtro
            column.setFilterValue(undefined);
            if (setIsActiveFilter) setIsActiveFilter(false);
        } else {
            // Aplicar el filtro con los rangos seleccionados
            column.setFilterValue(ranges);
            if (setIsActiveFilter) setIsActiveFilter(true);
        }
    };

    const handleReset = () => {
        setSelectedRanges([]);
        column.setFilterValue(undefined);
        if (setIsActiveFilter) setIsActiveFilter(false);
    };

    // Resetear cuando cambien los datos de monthRanges.monthRanges
    useEffect(() => {
        handleReset()
    }, [currentMonths?.monthRanges]);

    // Función de filtrado personalizada para la columna
    useEffect(() => {
        // Definir la función de filtrado personalizada
        const customFilterFn = (row: any, columnId: string, filterValue: MonthRange[]) => {
            if (!filterValue || filterValue.length === 0) return true;
            
            // Si es una fila padre (banco), siempre mostrarla si tiene subRows que coinciden
            // Esto se maneja automáticamente por React Table cuando las subRows pasan el filtro
            
            // Para cualquier fila, obtener el valor de la celda
            const cellValue = row.getValue(columnId);
            
            // Si no hay valor o es el placeholder de fila padre, no filtrar
            if (!cellValue || cellValue === '—') {
                // Para filas padre, React Table las mostrará si alguna subRow pasa el filtro
                return row.subRows && row.subRows.length > 0;
            }
            
            const rowDate = moment(cellValue);
            
            // Verificar si la fecha está dentro de alguno de los rangos seleccionados
            return filterValue.some(range => {
                const rangeStart = moment(range.from);
                const rangeEnd = moment(range.to);
                
                // Verificar que las fechas sean válidas
                if (!rowDate.isValid() || !rangeStart.isValid() || !rangeEnd.isValid()) {
                    return false;
                }
                
                return rowDate.isSameOrAfter(rangeStart, 'day') && 
                       rowDate.isSameOrBefore(rangeEnd, 'day');
            });
        };
        
        // Asignar la función de filtrado a la definición de la columna
        if (column.columnDef) {
            column.columnDef.filterFn = customFilterFn;
        }
    }, [column]);

    return (
        <Box>
            <MultiMonthSelector
                minDate={minDate}
                maxDate={maxDate}
                selectedRanges={selectedRanges}
                onSelectionChange={handleSelectionChange}
                placeholder="Seleccionar meses"
                variant="filter-table"
                maxHeight="200px"
                classContent="filter-by-month-table-content"
                width="200px"
            />

            {selectedRanges.length > 0 && (
                <Box display="flex" justifyContent="center" mt="8px">
                    <Button
                        width="100%"
                        height="24px"
                        size="sm"
                        background="#00568E"
                        borderRadius="4px"
                        color="white"
                        onClick={handleReset}
                    >
                        Limpiar filtro
                    </Button>
                </Box>
            )}
        </Box>
    );
});

export default FilterDateGeneralByMonthFront; 