import { CurrencyAssignmentEntities, ParamsCurrencyAssignmentProps } from "@/Entities/Commons/CurrencyAssignmentEntities";
import { useCurrencyAssignmentCsvStore } from "@/hooks/useCurrencyAssignmentCsvStore";
import { clearCurrencyAssignment } from "@/store/slices/currencyAssignmentCsv/currencyAssignmentCsvSlice";
import { Box, Button, Flex, FormControl, FormLabel, GridItem, Input, InputGroup, InputRightElement, SimpleGrid, Text } from "@chakra-ui/react";
import { useFormik } from "formik";
import moment from "moment";
import { useEffect, useState } from 'react';
import { FaRegCalendarAlt } from "react-icons/fa";
import { CURRENT_DATE, TWO_YEARS_AGO } from "../../../../../../../helpers/Constants";
import { useCommonStore } from "../../../../../../../hooks/useCommonStore";
import useDevice from "@/hooks/useDevice";
import { useAppDispatch } from "../../../../../../../store/slices/hooks/hookStore";
import { SearchButton } from "../../../Button/SearchButton";
import { removeProps } from "../../../helpers";
import InputIF from "../../../InputIF";
import DateRangePickerIF from "../../../RangeDatePicker/DateRangePickerIF";
import SelectIF from "../../../SelctIF";
import { FilterProps } from "../FilterSearch";

const inputStyle = {
    borderRadius: "8px",
    border: "1px solid var(--gray-400, #A0AEC0)"
}

const inputName = {
    input: {
        id: 'fileName',
        inputName: 'Nombre del archivo',
        placeholder: 'Nombre del archivo',
        style: inputStyle,
        maxLength: 100
    },
    formControl: {
        isRequired: false,
        className: 'nomargin'
    },
    classLabel: "title-filters"
}

const selectStyle = {
    borderRadius: "8px",
    border: "1px solid var(--gray-400, #A0AEC0)",
    background: "var(--gray-200, #E2E8F0)"
};

const transactionType = {
    select: {
        id: "transactionType",
        inputName: "Tipo de transacción",
        style: selectStyle
    },
    formControl: {
        isRequired: false,
        className: "nomargin"
    },
}

const interventionMedium = {
    select: {
        id: "interventionMedium",
        inputName: "Medio de intervención",
        style: selectStyle
    },
    formControl: {
        isRequired: false,
        className: "nomargin"
    },
}

export const CurrencyAssignmentFilter = (props: FilterProps) => {
    const dispatch = useAppDispatch();
    const { setLoading, setFilterSearchUser, filterLimit, filterOffset, setInit, setIndexPage, setFilterOffset } = props;
    const { isMobile, isPc, isTablet, isXl } = useDevice();
    const { getCurrencyAssignment } = useCurrencyAssignmentCsvStore();
    const { transactionTypes } = useCommonStore();
    const [previousFilters, setPreviousFilters] = useState<CurrencyAssignmentEntities>()
    const [isReset, setIsReset] = useState(false)

    // config new date picker range
    const [stateDate, setStateDate] = useState([{
        startDate: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(),
        key: 'selection'
    }])
    const [mostrarPicker, setMostrarPicker] = useState(false);

    const initialValues: any = {
        fileName: "",
        bankingEntityId: [],
        indicatorId: [],
        from: moment(stateDate[0].startDate).format('YYYY-MM-DD'),
        to: moment(stateDate[0].endDate).format('YYYY-MM-DD'),
        transactionType: "",
        interventionMedium: ""
    }

    const formik = useFormik({
        initialValues,
        onSubmit: async (values) => {
            if (setLoading) {
                setLoading(true);
            }
            findReportTemplateFilter(values);
        }
    });

    useEffect(() => {
        if (setLoading && setInit) {
            setLoading(true);
            findReportTemplateFilter(formik.values);
        }
    }, [filterLimit, filterOffset])

    const findReportTemplateFilter = (values: CurrencyAssignmentEntities) => {
        const paramsFilter: ParamsCurrencyAssignmentProps = {
            from: moment(values.from).format("YYYY-MM-DD"),
            to: moment(values.to).format("YYYY-MM-DD"),
            limit: filterLimit || 10,
            offset: filterOffset || 0,
            transactionTypeId: values.transactionType,
            fileName: values.fileName,
            interventionMedium: values.interventionMedium
        }

        // Crear un objeto temporal para la comparación sin 'limit' y 'offset'
        const paramsFilterTemporal = removeProps(paramsFilter, ['limit', 'offset']);

        // Verificar si los filtros han cambiado
        const filtersChanged = JSON.stringify(paramsFilterTemporal) !== JSON.stringify(previousFilters);

        if ((filtersChanged && filterOffset !== 0) || isReset) {
            paramsFilter.offset = 0;
            if (setIndexPage && setFilterOffset) {
                setFilterOffset(0)
                setIndexPage(0)
            }
            setIsReset(false)
        }

        // Actualizar los filtros anteriores para futuras comparaciones
        setPreviousFilters(paramsFilterTemporal);

        if (setFilterSearchUser) {
            setFilterSearchUser(paramsFilter)
        }
        getCurrencyAssignment(paramsFilter);
    }

    const toggleMostrarPicker = () => {
        setMostrarPicker(!mostrarPicker);
    };

    const handleDatePickerRange = (e: any) => {
        setStateDate([e.selection] as any);
        formik.setFieldValue("from", moment(e.selection.startDate).format('YYYY-MM-DD'))
        formik.setFieldValue("to", moment(e.selection.endDate).format('YYYY-MM-DD'))
    };

    const handleSubmitDateRange = () => {
        setMostrarPicker(false);
    };

    return (
        <>
            <Flex
                justifyContent={isMobile ? "center" : "space-between"}
                flexDirection={isMobile ? "column" : "row"}
                gap="8px"
                alignItems={isPc || isTablet ? "end" : "normal"}
            >
                <Box
                    w={isPc || isTablet || isXl ? "40%" : "auto"}
                >
                    <Box w={isPc || isTablet || isXl ? "100%" : "auto"}>
                        <InputIF formik={formik} {...inputName} />
                    </Box>
                </Box>
                <Box
                    w={isPc || isTablet || isXl ? "20%" : "auto"}
                >
                    <FormControl
                        isRequired={true}
                    >
                        <FormLabel variant="subTitleCreate" className="title-filters">
                            Fecha
                        </FormLabel>
                        <SimpleGrid columns={2} gap={'8px'} display={'flex'}>
                            <DateRangePickerIF
                                onchange={handleDatePickerRange}
                                id={"periodpicker"}
                                state={stateDate}
                                mostrarPicker={mostrarPicker}
                                toggleMostrarPicker={toggleMostrarPicker}
                                setMostrarPicker={setMostrarPicker}
                                maxDate={CURRENT_DATE}
                                minDate={TWO_YEARS_AGO}
                                buttonSubmit={true}
                                handleSubmit={handleSubmitDateRange}
                            >
                                <Box w={isMobile ? "50%" : "auto"} flex={1}>
                                    <InputGroup onClick={toggleMostrarPicker} className="bordered-date">
                                        <Input className="custom-input-datepicker" readOnly name="startDate" rounded="0" placeholder="Fecha entrada" value={`${moment(stateDate[0].startDate).format('YYYY-MM-DD')} | ${moment(stateDate[0].endDate).format('YYYY-MM-DD')}`} borderRadius={'4px'} boxShadow={'inset 0 1px 1px rgba(0, 0, 0, 0.075)'} />
                                        <InputRightElement width="2.5rem">
                                            <Button h="100%" w="100%" borderRadius={'0 4px 4px 0'} size="xl" background={'transparent'} border={'1px solid #ccc'}>
                                                <FaRegCalendarAlt />
                                            </Button>
                                        </InputRightElement>
                                    </InputGroup>
                                </Box>
                            </DateRangePickerIF>
                        </SimpleGrid>
                    </FormControl>
                </Box>

                <Box
                    mb={isMobile ? 2 : 0}
                    w={isPc || isTablet || isXl ? "40%" : "auto"}
                >
                    <SelectIF
                        formik={formik}
                        onChangeMethod={(e: any) => {
                            formik.setFieldValue("interventionMedium", "");
                            formik.setFieldValue("transactionType", e.target.value);
                        }}
                        {...transactionType}
                        options={
                            transactionTypes.map((item: any) => {
                                return {
                                    value: parseInt(item.transactionTypeId),
                                    description: item.description
                                }
                            }).filter((item: any) => item.value === 1 || item.value === 2)
                        }
                    />
                </Box>
                {
                    formik.values.transactionType === "2" && (
                        <Box
                        mb={isMobile ? 2 : 0}
                        w={isPc || isTablet || isXl ? "40%" : "auto"}
                    >
                        <SelectIF
                            formik={formik}
                            {...interventionMedium}
                            options={
                                [
                                    {
                                        value: "EFECTIVO",
                                        description: 'Efectivo'
                                    },
                                    {
                                        value: "TDC",
                                        description: 'TDC'
                                    },
                                    {
                                        value: "EFECTIVO SUSTITUCION",
                                        description: 'Efectivo - Sustituto'
                                    },
                                    {
                                        value: "TDC SUSTITUCION",
                                        description: 'TDC - Sustituto'
                                    }
                                ]
                            }
                        />
                    </Box>   
                    )
                }
                <Box w={'20%'} display={'flex'} alignItems={'end'} mt={isMobile ? '4px' : ''}>
                    <Box flex={'1'} pr={'8px'}>
                        <SearchButton
                            onClick={(event: any) => {
                                formik.handleSubmit(event);
                            }}
                            css={{
                                ':hover': {
                                    background: '#1A73AD'
                                }
                            }}
                            isText={true}
                        />
                    </Box>
                    <Box>
                        <SearchButton
                            css={{
                                ':hover': {
                                    background: '#1A73AD'
                                }
                            }}
                            onClick={() => {
                                dispatch(clearCurrencyAssignment());
                                formik.resetForm();
                                setStateDate([{
                                    startDate: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
                                    endDate: new Date(),
                                    key: 'selection'
                                }]);
                                setIsReset(true);
                            }}
                            isReset={true}
                        />
                    </Box>
                </Box>
            </Flex>
            <GridItem colSpan={2} display={"flex"}>
                <Text w={"100%"} textAlign={"center"} mb={'-8px'} mt={"10px"}>
                    Los campos con {" "}
                    <Text as="span" color="red.500">
                        *
                    </Text>{" "}
                    son obligatorios
                </Text>
            </GridItem>
        </>
    );
}; 