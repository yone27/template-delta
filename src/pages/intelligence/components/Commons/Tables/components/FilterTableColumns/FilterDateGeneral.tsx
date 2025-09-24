import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Box, Button, Spinner, Text } from "@chakra-ui/react";
import { useFormik } from "formik";
import React, { memo, useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import * as Yup from "yup";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import { BsTable } from "react-icons/bs";

interface Props {
    column: any;
    setDisplayCalendar: any;
    setIsActiveFilter?: (active: boolean) => void;
}

const FilterDateGeneral: React.FC<Props> = memo(({ column, setDisplayCalendar, setIsActiveFilter }) => {
    const dispatch = useAppDispatch();
    const { funcRedux, loading, isReset, keys = ["from", "to"], mainState, minMax }: any = column.columnDef.meta ?? {};
    
    const stateSelector = mainState;
    const currentState : any = useAppSelector(state => state[stateSelector as keyof typeof state]);
    
    // Determinar la estructura de fechas basado en el selector
    const dateSource =  currentState[isReset];
    
    // Nueva constante para obtener min y max
    const minMaxSource = minMax ? currentState[minMax] : dateSource;
    
    const [key1, key2] = keys;

    const loadingComponent =
        typeof loading === "string" ? currentState[loading as keyof typeof currentState] : false;
    const isResetColumnFilter =
        typeof isReset === "string" ? currentState[isReset as keyof typeof currentState] : false;

    const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
    const [startDate, endDate] = dateRange;
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);

    const onSubmit = async (values: any) => {
        if (funcRedux) {
            const params = {
                [key1]: values.dateRange[0] ? moment(values.dateRange[0]).format("YYYY-MM-DD") : null,
                [key2]: values.dateRange[1] ? moment(values.dateRange[1]).format("YYYY-MM-DD") : null,
                limit: 10,
                offset: 0,
                indexPage: 0
            };

            if (setIsActiveFilter) setIsActiveFilter(true)

            dispatch(funcRedux(params));
        }
    };

    const validationSchema = Yup.object({
        dateRange: Yup.array()
            .of(Yup.date().nullable())
            .test(
                "valid-range",
                "La fecha 'Hasta' debe ser mayor o igual a 'Desde'",
                (value) => {
                    if (!value || !value[0] || !value[1]) return true; // Si una de las dos está vacía, es válido
                    return value[1] >= value[0]; // Verifica que to >= from
                }
            ),
    });

    const formik = useFormik({
        initialValues: {
            dateRange: [null, null],
        },
        validationSchema,
        onSubmit,
    });

    const handleResetComponent = () => {
        if (setIsActiveFilter) setIsActiveFilter(false)
        setDateRange([null, null]);
        formik.resetForm();
        dispatch(funcRedux({ [key1]: minMaxSource.from, [key2]: minMaxSource.to, limit: 10, offset: 0, indexPage: 0 }));
    }

    useEffect(() => {
        if (isResetColumnFilter.from) {
            console.log("isResetColumnFilter.from")
            setDateRange([null, null]);
            if (setIsActiveFilter) setIsActiveFilter(false)
            formik.resetForm();
        }
    }, [isResetColumnFilter.flag, minMaxSource])

    useEffect(() => {
        setDateRange([null, null]);
        if (setIsActiveFilter) setIsActiveFilter(false)
        formik.resetForm();
    }, [minMaxSource])

    return (
        <Box>
            <form onSubmit={formik.handleSubmit}>
                {/* DatePicker con selección de rango */}
                <DatePicker
                    selected={startDate}
                    onChange={(update: [Date | null, Date | null]) => {
                        setDateRange(update);
                        formik.setFieldValue("dateRange", update);
                        // Cerrar el calendario solo si ambas fechas han sido seleccionadas
                        if (update[0] && update[1]) {
                            setIsCalendarOpen(false);
                            setDisplayCalendar(false);
                        }
                    }}
                    openToDate={moment(minMaxSource.from).toDate()}
                    startDate={startDate}
                    endDate={endDate}
                    showIcon
                    selectsRange
                    minDate={moment(minMaxSource.from).toDate()}
                    maxDate={moment(minMaxSource.to).toDate()}
                    icon={<BsTable fontSize={"12px"} color="#333" />}
                    dateFormat="dd-MM-yyyy"
                    locale="es"
                    placeholderText="Fecha"
                    className="custom-datepicker-clients"
                    shouldCloseOnSelect={false} // No cerrar automáticamente al seleccionar la primera fecha
                    open={isCalendarOpen} // Controlar apertura del calendario
                    onClickOutside={() => setIsCalendarOpen(false)} // Cierra si se hace clic fuera del calendario
                    onFocus={() => {
                        setDisplayCalendar(true);
                        setIsCalendarOpen(true)
                    }}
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
                />

                {/* Mensaje de error */}
                {formik.touched.dateRange && formik.errors.dateRange && (
                    <Text color="red.500" fontSize="12px">{formik.errors.dateRange}</Text>
                )}

                <Box display="flex" gap="8px" justifyContent="space-between" mt="8px">
                    <Button
                        flex={1}
                        height="24px"
                        size="sm"
                        background="#00568E"
                        borderRadius="4px"
                        color="white"
                        onClick={handleResetComponent}
                        isDisabled={loadingComponent}
                    >
                        Cancelar
                    </Button>
                    <Button
                        flex={1}
                        height="24px"
                        size="sm"
                        background="#00568E"
                        color="white"
                        borderRadius="4px"
                        type="submit"
                        isDisabled={!formik.isValid ||
                            formik.isSubmitting ||
                            loadingComponent ||
                            !formik.values.dateRange[0] ||
                            !formik.values.dateRange[1]}
                    >
                        {loadingComponent ? <Spinner size="sm" color="#3182CE" my="16px" /> : "Aceptar"}
                    </Button>
                </Box>
            </form>
        </Box>
    );
});

export default FilterDateGeneral;
