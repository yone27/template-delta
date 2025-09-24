import { CURRENT_DATE, TWO_YEARS_AGO } from "@/helpers/Constants";
import useDevice from "@/hooks/useDevice";
import { SelectCommons } from "@/pages/intelligence/components";
import CustomCheckbox from "@/pages/intelligence/components/Commons/ButtonDownloadFiles/CustomButtons";
import DateRangePickerIF from "@/pages/intelligence/components/Commons/RangeDatePicker/DateRangePickerIF";
import { initialParamsBCVTable } from "@/store/slices/currencyAllocationBCV/currencyAllocationBCV.interface";
import { setCurrencyAllocationComparisonBCVSustitution, setParamsCurrencyAllocationComparisonBCVTable } from "@/store/slices/currencyAllocationBCV/currencyAllocationComparisonBCV";
import { setCurrencyAllocationBCVSustitution } from "@/store/slices/currencyAllocationBCV/globalState";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Box, Divider, FormControl, FormLabel, IconButton, SimpleGrid } from "@chakra-ui/react";
import { Form, Formik, FormikHelpers } from "formik";
import moment from "moment";
import { useMemo } from "react";
import { AiOutlineSync } from "react-icons/ai";
import FilterBaseGeneral from "./FilterBaseGeneral";
import MultiMonthSelector from "./MultiMonthSelector";
import { setBankRateComparisonBCVSustitution, setParamsBankRateComparisonBCVTable } from "@/store/slices/currencyAllocationBCV/bankRateComparisonBCVSlice/actions";
import { setCurrencyLayerInterventionComparisonBCVSustitution, setParamsCurrencyLayerInterventionComparisonBCVTable } from "@/store/slices/currencyAllocationBCV/currencyLayerInterventionComparisonBCV";
import { setCurrencyLayerAllocationSustitution, setParamsCurrencyLayerAllocationTable } from "@/store/slices/currencyAllocationBCV/currencyLayerAllocation";

interface MonthRange {
    from: string;
    to: string;
}

interface FormValues {
    transactionType: string;
    personType: string;
    monthRanges?: MonthRange[];
    dateRange?: any;
    from?: string;
    to?: string;
    isSustitution?: boolean;
}

interface FilterBaseProps {
    initialValues: FormValues;
    loading: boolean;
    mostrarPicker: boolean;
    setMostrarPicker: (val: boolean) => void;
    onSubmit: (values: FormValues, formikHelpers: FormikHelpers<FormValues>) => Promise<void>;
    refresh: () => void;
    updateParams: (params: Partial<FormValues>) => void;
    updateParam: (param: string, value: string) => void;
    // Props para controlar la visibilidad de filtros
    showTransactionType?: boolean;
    showDateRange?: boolean;
    showPersonType?: boolean;
    showRefreshButton?: boolean;
    showMultiMonthSelector?: boolean;
    showSustitution?: boolean;
    // Props para el selector de meses múltiples
    multiMonthMinDate?: Date;
    multiMonthMaxDate?: Date;
    // Props para funciones específicas de dispatch
    onTransactionTypeDispatch?: (value: string, description: string) => void;
}

const personTypeSelector = [
    { value: "", description: "Ambos" },
    { value: "1", description: "Naturales" },
    { value: "2", description: "Jurídicos" }
]

export const FilterBase: React.FC<FilterBaseProps> = ({
    initialValues,
    loading,
    mostrarPicker,
    setMostrarPicker,
    onSubmit,
    refresh,
    updateParams,
    updateParam,
    // Props para controlar la visibilidad de filtros
    showTransactionType = true,
    showDateRange = true,
    showPersonType = true,
    showRefreshButton = true,
    showMultiMonthSelector = false,
    showSustitution = false,
    // Props para el selector de meses múltiples
    multiMonthMinDate = TWO_YEARS_AGO,
    multiMonthMaxDate = CURRENT_DATE,
    // Props para funciones específicas de dispatch
    onTransactionTypeDispatch
}) => {
    const { isMobile } = useDevice();
    const dispatch = useAppDispatch();
    const { transactionTypes } = useAppSelector(state => state.commons);

    const transactionTypesSelector = useMemo(() =>
        transactionTypes
            //.filter(tx => tx.transactionTypeId === '2')
            .filter(tx => tx.transactionTypeId === '1' || tx.transactionTypeId === '2')
            .map(tx => ({ value: tx.transactionTypeId, description: tx.description }))
            .sort((a: any, b: any) => b.value - a.value),
        [transactionTypes]);

    const onDateChange = (e: any, setFieldValue: (field: string, value: any) => void) => {
        setFieldValue('dateRange', [e.selection]);
    };

    const onDateSubmit = (values: any, submitForm: any) => {
        submitForm();
        updateParams({
            from: moment(values.dateRange[0].startDate).format("YYYY-MM-DD"),
            to: moment(values.dateRange[0].endDate).format("YYYY-MM-DD")
        });
    };

    const onPersonTypeChange = async (e: React.ChangeEvent<HTMLSelectElement>, setFieldValue: (field: string, value: any) => void, submitForm: () => Promise<void>) => {
        setFieldValue('personType', e.target.value);
        updateParam('personType', e.target.value);
        await submitForm();
    };

    const onTransactionTypeChange = async (e: React.ChangeEvent<HTMLSelectElement>, setFieldValue: (field: string, value: any) => void, submitForm: () => Promise<void>) => {
        const selectedOption = transactionTypesSelector.find(tx => tx.value === e.target.value);

        updateParam('transactionType', e.target.value);
        setFieldValue('transactionType', e.target.value);

        if (onTransactionTypeDispatch && selectedOption) {
            onTransactionTypeDispatch(e.target.value, selectedOption.description || '');
        }

        await submitForm();
    };

    const onMultiMonthChange = async (ranges: MonthRange[], setFieldValue: (field: string, value: any) => void, submitForm: () => Promise<void>) => {
        setFieldValue('monthRanges', ranges);
        updateParams({ monthRanges: ranges });

        await submitForm();
    };

    const handleCheckboxChange = (e: any) => {
        const isSustitution: boolean = e.target.checked;
        dispatch(setCurrencyAllocationBCVSustitution(isSustitution));
        dispatch(setCurrencyAllocationComparisonBCVSustitution(isSustitution));
        dispatch(setBankRateComparisonBCVSustitution(isSustitution));
        dispatch(setCurrencyLayerInterventionComparisonBCVSustitution(isSustitution));
        dispatch(setCurrencyLayerAllocationSustitution(isSustitution));

        // reset params tabla
        dispatch(setParamsCurrencyAllocationComparisonBCVTable({
            ...initialParamsBCVTable,
            transactionType: "",
        }));
        dispatch(setParamsBankRateComparisonBCVTable({
            ...initialParamsBCVTable,
        }));
        dispatch(setParamsCurrencyLayerInterventionComparisonBCVTable({
            ...initialParamsBCVTable,
        }));
        dispatch(setParamsCurrencyLayerAllocationTable({
            ...initialParamsBCVTable,
        }));
    }

    return (
        <Formik initialValues={initialValues} onSubmit={onSubmit}>
            {({ values, setFieldValue, submitForm }) => (
                <Form >
                    <Box display={isMobile ? 'block' : 'flex'} flexWrap={'wrap'} gap={isMobile ? '9px' : '8px'} justifyContent={isMobile ? 'center' : 'space-between'}>
                        <SimpleGrid columns={isMobile ? 1 : 2} display={isMobile ? 'block' : 'flex'} justifyContent="space-between">
                            <SimpleGrid alignItems={"end"} display={'flex'} gap={isMobile ? '9px' : '8px'} mt={isMobile ? '20px' : '0px'}>
                                {showTransactionType && (
                                    <Box>
                                        <FormControl>
                                            <FormLabel variant="subTitleCreate" display={'flex'} color={"#54595F"} fontSize={"14px"}>
                                                Tipo de transacciones
                                            </FormLabel>
                                            <SelectCommons
                                                variant="filled"
                                                style={{
                                                    borderRadius: '6',
                                                    color: '#00568E',
                                                    fontFamily: 'Roboto',
                                                    fontSize: '16px',
                                                    border: '1px #3182CE solid',
                                                    fontWeight: '700',
                                                    marginRight: '5px',
                                                }}
                                                bg="transparent"
                                                css={{
                                                    ':hover': {
                                                        cursor: 'pointer',
                                                        background: 'transparent'
                                                    }
                                                }}
                                                value={values.transactionType}
                                                onChangeMethod={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                                    onTransactionTypeChange(e, setFieldValue, submitForm)
                                                    const isSustitution = {
                                                        target: {
                                                            checked: false
                                                        }
                                                    }
                                                    handleCheckboxChange(isSustitution)
                                                }}
                                                options={transactionTypesSelector}
                                                isDisabled={loading}
                                            />
                                        </FormControl>
                                    </Box>
                                )}
                                {showRefreshButton && (
                                    <Box>
                                        <IconButton
                                            bg={"#00568E"}
                                            borderRadius={6}
                                            color={"white"}
                                            border={"1px #3182CE solid"}
                                            onClick={refresh}
                                            css={{
                                                ':hover': {
                                                    background: '#1A73AD',
                                                    color: 'white',
                                                    cursor: 'pointer'
                                                },
                                            }}
                                            icon={<AiOutlineSync />}
                                            isLoading={loading}
                                            aria-label="iconButtonRefresh"
                                        />
                                    </Box>
                                )}
                                {showDateRange && (
                                    <Box>
                                        <FormControl>
                                            <FormLabel variant="subTitleCreate" display={'flex'} color={"#54595F"} fontSize={"14px"}>
                                                Fecha
                                            </FormLabel>
                                            <DateRangePickerIF
                                                onchange={(e: any) => onDateChange(e, setFieldValue)}
                                                state={values.dateRange}
                                                mostrarPicker={mostrarPicker}
                                                toggleMostrarPicker={() => setMostrarPicker(!mostrarPicker)}
                                                setMostrarPicker={setMostrarPicker}
                                                maxDate={CURRENT_DATE}
                                                minDate={TWO_YEARS_AGO}
                                                isDisabled={loading}
                                                customDashboardButton
                                                className="outline-date-input"
                                                handleSubmit={() => onDateSubmit(values, submitForm)}
                                                buttonSubmit
                                            />
                                        </FormControl>
                                    </Box>
                                )}
                                {showMultiMonthSelector && (
                                    <Box>
                                        <FormControl>
                                            <FormLabel variant="subTitleCreate" display={'flex'} color={"#54595F"} fontSize={"14px"}>
                                                Fecha
                                            </FormLabel>
                                            <MultiMonthSelector
                                                minDate={multiMonthMinDate}
                                                maxDate={multiMonthMaxDate}
                                                selectedRanges={values.monthRanges || []}
                                                onSelectionChange={(ranges) => onMultiMonthChange(ranges, setFieldValue, submitForm)}
                                                placeholder="Fecha"
                                                isDisabled={loading}
                                                onRefresh={refresh}
                                            />
                                        </FormControl>
                                    </Box>
                                )}
                                {showPersonType && (
                                    <Box>
                                        <FormControl>
                                            <FormLabel variant="subTitleCreate" display={'flex'} color={"#54595F"} fontSize={"14px"}>
                                                Tipo de persona
                                            </FormLabel>
                                            <SelectCommons
                                                variant="filled"
                                                style={{
                                                    borderRadius: '6',
                                                    color: '#00568E',
                                                    fontFamily: 'Roboto',
                                                    fontSize: '16px',
                                                    border: '1px #3182CE solid',
                                                    fontWeight: '700',
                                                    marginRight: '5px',
                                                    background: 'transparent',
                                                }}
                                                css={{
                                                    ':hover': {
                                                        cursor: 'pointer',
                                                        background: 'transparent'
                                                    }
                                                }}
                                                value={values.personType}
                                                onChangeMethod={(e: React.ChangeEvent<HTMLSelectElement>) => onPersonTypeChange(e, setFieldValue, submitForm)}
                                                options={personTypeSelector}
                                                isDisabled={loading}
                                            />
                                        </FormControl>
                                    </Box>
                                )}

                                {showSustitution && values.transactionType === '2' && (
                                    <CustomCheckbox
                                        name="Sustitución"
                                        isDisabled={loading}
                                        onChange={(e: any) => {
                                            handleCheckboxChange(e);
                                        }} className="custom-checkbox-sustitution" />
                                )}
                            </SimpleGrid>
                            {
                                isMobile &&
                                <Divider
                                    width="100%"
                                    border="1px #A0AEC0 solid"
                                    boxSizing="border-box"
                                    m={'20px 0px 20px 0px'}
                                />
                            }
                        </SimpleGrid>
                        <FilterBaseGeneral isLoading={loading} />
                    </Box>
                </Form>
            )}
        </Formik>
    );
};

export default FilterBase;