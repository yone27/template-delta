import { Box, Button } from '@chakra-ui/react';
import { useEffect, useState } from 'react';

interface Props {
    column: any,
    setIsActiveFilter?: (active: boolean) => void;
}

interface PropsDebounceInput {
    value: string | number
    onChange: (value: string | number) => void
    debounce?: number
    setIsActiveFilter?: (value: boolean) => void,
    isResetColumnFilter?: any
    type?: string
    min: number
    max: number
    placeholder?: string
}

const DebouncedInput: React.FC<PropsDebounceInput> = ({ value: initialValue, onChange, debounce = 500, isResetColumnFilter, setIsActiveFilter, type, min, max, placeholder }) => {
    const [value, setValue] = useState(initialValue)

    const handleInputChange = (event: any) => {
        const value = event.target.value;
        setValue(value);
        if (setIsActiveFilter) setIsActiveFilter(!!value);
    };

    const clearInput = () => {
        setValue("");
        onChange("");
        if (setIsActiveFilter) setIsActiveFilter(false)
    };

    useEffect(() => {
        const timeout = setTimeout(() => {
            onChange(value)
        }, debounce)

        return () => clearTimeout(timeout)
    }, [value])

    // reseteando paginacion por cada vez que la persona recargue o pagine.
    useEffect(() => {
        clearInput()
    }, [isResetColumnFilter?.flag])
    const showClearButton = value !== "";

    return (
        <Box position="relative" flex={1}>
            <input
                style={{
                    padding: "10px", width: "100%", minWidth: "160px",
                    background: "#e2e8f0",
                    height: "24px",
                    border: "1px solid var(--gray-400, #A0AEC0)",
                    borderRadius: "8px",
                    color: "#333"
                }}
                className="custom-input-color-colums-table"
                type={type}
                min={min}
                max={max}
                placeholder={placeholder}
                value={value}
                onChange={handleInputChange}
            />
            {showClearButton && (
                <Button
                    type="button"
                    onClick={clearInput}
                    padding={"5px"}
                    margin={"0px"}
                    height={"100%"}
                    width={"auto"}
                    position={"absolute"}
                    background={"transparent"}
                    className="button-reset-filter-table"
                    _hover={{
                        background: "transparent",
                    }}
                    top={"0px"}
                    right={"0px"}
                    style={{
                        opacity: showClearButton ? 1 : 0,
                        zIndex: showClearButton ? 5 : -10,
                    }}>
                    <span style={{ fontSize: "12px", }}>&times;</span>
                </Button>
            )}
        </Box>
    )
}

const FilterRangeFront: React.FC<Props> = ({ column, setIsActiveFilter }) => {
    const [localMin, setLocalMin] = useState<string | number>('');
    const [localMax, setLocalMax] = useState<string | number>('');

    const isResetColumnFilter = false;

    const updateFilterValue = (index: 0 | 1, newValue: string | number) => {
        if (index === 0) setLocalMin(newValue);
        if (index === 1) setLocalMax(newValue);

        const minRaw = index === 0 ? newValue : localMin;
        const maxRaw = index === 1 ? newValue : localMax;

        const isValidNumber = (val: unknown): val is number =>
            typeof val === "number" ||
            (typeof val === "string" && val.trim() !== "" && !isNaN(Number(val)));

        const min = isValidNumber(minRaw) ? Number(minRaw) : undefined;
        const max = isValidNumber(maxRaw) ? Number(maxRaw) : undefined;

        const isInvalidRange = typeof min === "number" && typeof max === "number" && min > max;
        const shouldApplyFilter = typeof min !== "undefined" || typeof max !== "undefined";

        if (isInvalidRange) {
            column.setFilterValue([-1, -1]); // ❌ Fuerza filtro sin resultados
        } else if (shouldApplyFilter) {
            column.setFilterValue([minRaw, maxRaw]);
        } else {
            column.setFilterValue(undefined);
        }
    };

    useEffect(() => {
        setLocalMin('')
        setLocalMax('')
    }, [])

    return (
        <Box display={"flex"} gap={"8px"}>
            <DebouncedInput
                type="number"
                min={Number(column.getFacetedMinMaxValues()?.[0] ?? '')}
                max={Number(column.getFacetedMinMaxValues()?.[1] ?? '')}
                value={localMin}
                setIsActiveFilter={setIsActiveFilter}
                isResetColumnFilter={isResetColumnFilter}
                onChange={(value) => updateFilterValue(0, value)}
                placeholder={`Min ${column.getFacetedMinMaxValues()?.[0] !== undefined
                    ? `(${column.getFacetedMinMaxValues()?.[0].toLocaleString('es-VE', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                    })})`
                    : ''
                    }`}
            />
            <DebouncedInput
                type="number"
                min={Number(column.getFacetedMinMaxValues()?.[0] ?? '')}
                max={Number(column.getFacetedMinMaxValues()?.[1] ?? '')}
                value={localMax}
                setIsActiveFilter={setIsActiveFilter}
                isResetColumnFilter={setIsActiveFilter}
                onChange={(value) => updateFilterValue(1, value)}
                placeholder={`Max ${column.getFacetedMinMaxValues()?.[1]
                    ? `(${column.getFacetedMinMaxValues()?.[1].toLocaleString('es-VE', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                    })})`
                    : ''
                    }`}
            />
        </Box>
    )
}

export default FilterRangeFront