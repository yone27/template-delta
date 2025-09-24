import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useCallback, useMemo } from 'react';

interface MonthRange {
    from: string;
    to: string;
}

// Hook personalizado para manejar parámetros de URL de manera sencilla
export function useURLParams<T extends Record<string, string>>(defaultParams: T) {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams] = useSearchParams();

    // Función para parsear monthRanges desde string
    const parseMonthRanges = (monthRangesStr: string): MonthRange[] => {
        if (!monthRangesStr) return [];
        
        try {
            // Formato esperado: "2024-01-01,2024-01-31;2024-02-01,2024-02-29"
            return monthRangesStr.split(';').map(range => {
                const [from, to] = range.split(',');
                return { from, to };
            }).filter(range => range.from && range.to);
        } catch (error) {
            console.error('Error parsing monthRanges:', error);
            return [];
        }
    };

    // Función para convertir monthRanges a string
    const stringifyMonthRanges = (ranges: MonthRange[]): string => {
        if (!ranges || ranges.length === 0) return '';
        
        return ranges.map(range => `${range.from},${range.to}`).join(';');
    };

    // Obtener todos los parámetros de la URL con valores por defecto (memoizado para evitar recreación)
    const urlParams = useMemo(() => {
        const params = Object.keys(defaultParams).reduce((acc, key) => {
            acc[key as keyof T] = (searchParams.get(key) || defaultParams[key as keyof T]) as T[keyof T];
            return acc;
        }, {} as T);

        // Agregar monthRanges si existe en la URL
        const monthRangesStr = searchParams.get('monthRanges');
        if (monthRangesStr) {
            (params as any).monthRanges = parseMonthRanges(monthRangesStr);
        }

        return params;
    }, [searchParams, defaultParams]);

    // Función genérica para actualizar múltiples parámetros en la URL
    const updateParams = useCallback((newParams: Partial<T> & { monthRanges?: MonthRange[] }) => {
        const newSearchParams = new URLSearchParams(searchParams);
        
        Object.entries(newParams).forEach(([key, value]) => {
            if (key === 'monthRanges') {
                // Manejar monthRanges como caso especial
                const ranges = value as MonthRange[];
                const rangesStr = stringifyMonthRanges(ranges);
                if (rangesStr) {
                    newSearchParams.set('monthRanges', rangesStr);
                } else {
                    newSearchParams.delete('monthRanges');
                }
            } else if (value && value.toString().trim() !== '') {
                newSearchParams.set(key, value.toString());
            } else {
                newSearchParams.delete(key);
            }
        });
        
        navigate(`${location.pathname}?${newSearchParams.toString()}`, { replace: true });
    }, [navigate, location.pathname, searchParams]);

    // Función para actualizar un solo parámetro (conveniente para casos simples)
    const updateParam = useCallback((key: keyof T | 'monthRanges', value: string | MonthRange[]) => {
        if (key === 'monthRanges') {
            updateParams({ monthRanges: value as MonthRange[] } as any);
        } else {
            updateParams({ [key]: value as string } as Partial<T>);
        }
    }, [updateParams]);

    return {
        urlParams,
        updateParams,
        updateParam,
        parseMonthRanges,
        stringifyMonthRanges
    };
} 