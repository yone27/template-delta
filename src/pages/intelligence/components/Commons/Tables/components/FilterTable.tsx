import { Box, Button } from "@chakra-ui/react";
import { Column } from "@tanstack/react-table";
import es from 'date-fns/locale/es';
import moment from "moment";
import { InputHTMLAttributes, useEffect, useMemo, useState } from "react";
import DatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './filterTable.css';
import FilterTypeTransfer from "./FilterTableColumns/FilterTypeTransfer";
import FilterAmount from "./FilterTableColumns/FilterAmount";
import FilterAgreementType from "./FilterTableColumns/FilterAgreementType";
import FilterTypeTransferExchange from "./FilterTableColumns/FilterTypeTransferExchange";
import FilterByText from "./FilterTableColumns/FilterByText";
import FilterRangeFront from "./FilterTableColumns/FilterRangeFront";
import FilterTypeTransferList from "./FilterTableColumns/FilterTypeTransferList";
import FilterDateGeneral from "./FilterTableColumns/FilterDateGeneral";
import FilterByTextGeneral from "./FilterTableColumns/FilterByTextGeneral";
import FilterAmountGeneral from "./FilterTableColumns/FilterAmountGeneral";
import FilterBankEntities from "./FilterTableColumns/FilterBankEntities";
import FilterBooleanType from "./FilterTableColumns/FilterBooleanType";
import FilterBySelectGeneral from "./FilterTableColumns/FilterBySelectGeneral";
import FilterDateGeneralByMonth from "./FilterTableColumns/FilterDateGeneralByMonth";
import FilterDateGeneralByMonthFront from "./FilterTableColumns/FilterDateGeneralByMonthFront";
import FilterByLayersSelectGeneral from "./FilterTableColumns/FilterByLayersSelectGeneral";
registerLocale('es', es);

export function DebouncedInput({
    value: initialValue,
    onChange,
    debounce = 500,
    setDisplayCalendar,
    setIsActiveFilter,
    ...props
}: {
    value: string | number
    onChange: (value: string | number) => void
    debounce?: number
    setDisplayCalendar?: (value: boolean) => void,
    setIsActiveFilter?: (value: boolean) => void,
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'>) {
    const [value, setValue] = useState(initialValue)
    const [showClearButton, setShowClearButton] = useState(false);
    const [startDate, setStartDate] = useState<Date | null>(null);

    const handleInputChange = (event: any) => {
        if (props.type === 'date' && event === null) {
            clearInput();
            return;
        }
        const value = props.type === 'date' ? moment(event).format('DD-MM-YYYY') : event.target.value;
        setValue(value);
        if (setIsActiveFilter) setIsActiveFilter(true)
        if (!value) {
            if (setIsActiveFilter) setIsActiveFilter(false)
        }
        setShowClearButton(value !== "");
    };

    const clearInput = () => {
        setValue("");
        onChange("");
        setShowClearButton(false);
        setStartDate(null);
        if (setIsActiveFilter) setIsActiveFilter(false)
    };

    useEffect(() => {
        clearInput()
    }, [])

    useEffect(() => {
        setValue(initialValue);

        if (props.type === 'date') {
            if (typeof initialValue === 'string' && initialValue) {
                const momentDate = moment(initialValue, 'DD-MM-YYYY', true);
                if (momentDate.isValid()) {
                    setStartDate(momentDate.toDate());
                } else {
                    setStartDate(null);
                }
            } else {
                setStartDate(null);
            }
        }
    }, [initialValue, props.type]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            onChange(value)
        }, debounce)

        return () => clearTimeout(timeout)
    }, [value])

    return (
        <Box position="relative" flex={1}>
            {props.type === 'date'
                ?
                <Box>
                    <DatePicker
                        selected={startDate}
                        onChange={(date: any) => {
                            handleInputChange(date);
                            setStartDate(date);
                        }}
                        locale="es"
                        dateFormat="dd-MM-yyyy"
                        customInput={
                            <input
                                className="custom-input-color-colums-table"
                                style={{
                                    padding: "0 10px",
                                    background: "transparent",
                                    border: "1px solid var(--gray-400, #A0AEC0)",
                                    borderRadius: "8px"
                                }}
                            />
                        }
                        placeholderText="Seleccione una fecha"
                        minDate={props.min ? moment(props.min, 'DD-MM-YYYY', true).toDate() : undefined}
                        maxDate={props.max ? moment(props.max, 'DD-MM-YYYY', true).toDate() : undefined}
                        onCalendarOpen={() => {
                            if (setDisplayCalendar) {
                                setDisplayCalendar(true);
                            }
                        }}
                        onCalendarClose={() => {
                            if (setDisplayCalendar) {
                                setDisplayCalendar(false);
                            }
                        }}
                        calendarClassName="datepickerDashboard"
                    />
                </Box>
                :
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
                    {...props}
                    value={value}
                    onChange={handleInputChange}
                />
            }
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

const FilterTable = ({ column, setDisplayCalendar, setIsActiveFilter }: { column: Column<any, unknown>, setDisplayCalendar: (value: boolean) => void, setIsActiveFilter?: (active: boolean) => void }) => {
    const columnFilterValue = column.getFilterValue()
    const { filterVariant, type }: any = column.columnDef.meta ?? {}

    const sortedUniqueValues = useMemo(
        () =>
            filterVariant === 'range'
                ? []
                : Array.from(column.getFacetedUniqueValues().keys())
                    .sort()
                    .slice(0, 5000),
        [column.getFacetedUniqueValues(), filterVariant]
    )


    return filterVariant === 'range' ? (
        <FilterRangeFront
            setIsActiveFilter={setIsActiveFilter}
            column={column}
        />
    ) : filterVariant === 'select' ? (
        <select
            onChange={e => column.setFilterValue(e.target.value)}
            value={columnFilterValue?.toString()}
        >
            <option value="">All</option>
            {sortedUniqueValues.map(value => (
                <option value={value} key={value}>
                    {value}
                </option>
            ))}
        </select>
    ) : filterVariant === 'textGeneral' && type === "back" ? (
        <FilterByTextGeneral
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'text' && type === "back" ? (
        <FilterByText
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'typeTransfer' && type === "back" ? (
        <FilterTypeTransfer
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'typeTransferList' && type === "back" ? (
        <FilterTypeTransferList
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'typeTransferExchange' && type === "back" ? (
        <FilterTypeTransferExchange
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'amount' && type === "back" ? (
        <FilterAmount
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'type' && type === "back" ? (
        <FilterAgreementType
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'dateGeneral' && type === "back" ? (
        <FilterDateGeneral
            setDisplayCalendar={setDisplayCalendar}
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'dateGeneralByMonth' ? (
        <FilterDateGeneralByMonth
            setDisplayCalendar={setDisplayCalendar}
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'dateGeneralByMonthFront' ? (
        <FilterDateGeneralByMonthFront
            setDisplayCalendar={setDisplayCalendar}
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'amountGeneral' && type === "back" ? (
        <FilterAmountGeneral
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'bankEntities' && type === "back" ? (
        <FilterBankEntities
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'selectGeneral' && type === "back" ? (
        <FilterBySelectGeneral
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'selectGeneralByLayer' && type === "back" ? (
        <FilterByLayersSelectGeneral
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : filterVariant === 'booleanType' && type === "back" ? (
        <FilterBooleanType
            setIsActiveFilter={setIsActiveFilter}
            column={column} />
    ) : (
        <>
            <DebouncedInput
                onChange={value => column.setFilterValue(value)}
                placeholder={`Buscar... (${column.getFacetedUniqueValues().size})`}
                type={filterVariant === 'date' ? 'date' : 'text'}
                value={(columnFilterValue ?? '') as string}
                list={column.id + 'list'}
                min={column.getFacetedMinMaxValues()?.[0]}
                max={column.getFacetedMinMaxValues()?.[1]}
                setDisplayCalendar={setDisplayCalendar}
                setIsActiveFilter={setIsActiveFilter}
            />
        </>
    )
}

export default FilterTable