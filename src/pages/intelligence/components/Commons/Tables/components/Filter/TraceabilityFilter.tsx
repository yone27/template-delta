import { Box, Button, Flex, FormControl, FormLabel, Input, InputGroup, InputRightElement, SimpleGrid } from "@chakra-ui/react";
import { useFormik } from "formik";
import moment from "moment";
import { useEffect, useState } from 'react';
import { AiOutlineSync } from "react-icons/ai";
import { FaRegCalendarAlt } from "react-icons/fa";
import { ModulesEntities } from "@/Entities/Commons/ModulesEntities";
import { CURRENT_DATE, TWO_YEARS_AGO } from "@/helpers/Constants";
import useDevice from "@/hooks/useDevice";
import { useTraceabilityStore } from "@/pages/intelligence/pages/Traceability/components/useTraceabilityStore";
import { clearTraceabilities } from "@/store";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { customInputsTraceability, customSelectsTraceability } from "@/pages/intelligence/pages/Traceability/components/helpers";
import { SearchButton } from "../../../Button/SearchButton";
import { removeProps } from "../../../helpers";
import InputIF from "@/pages/intelligence/components/Commons/InputIF";
import DateRangePickerIF from "../../../RangeDatePicker/DateRangePickerIF";
import SelectIF from "@/pages/intelligence/components/Commons/SelctIF";
import { FilterProps } from "../FilterSearch";

interface CurrentForm {
    username?: string,
    parent?: string,
    profileId?: number | string,
    moduleId?: number | string,
    subModuleId?: number | string,
    from?: string,
    to?: string,
    limit?: number | undefined,
    offset?: number | undefined,
}

export const TraceabilityFilter = (props: FilterProps) => {
    const dispatch = useAppDispatch();
    const { setLoading, setFilterSearchUser, filterLimit, filterOffset, setInit, setIndexPage, setFilterOffset, profiles } = props;
    const { modules } = useAppSelector((state) => state.commons);
    const { isMobile, isPc, isTablet, isXl } = useDevice();
    const { getTraceabilities } = useTraceabilityStore();
    const [previousFilters, setPreviousFilters] = useState<CurrentForm>()
    const [isReset, setIsReset] = useState(false)
    const [parentModules, setParentModules] = useState<ModulesEntities[]>(modules.filter(item => item.parent === 0))
    const [childModules, setChildModules] = useState<ModulesEntities[]>()

    useEffect(() => {
        if (modules.length) {
            setParentModules(modules.filter(item => item.parent === 0))
        }
    }, [modules])

    // config new date picker range
    const [stateDate, setStateDate] = useState([{
        startDate: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(),
        key: 'selection'
    }])
    const [mostrarPicker, setMostrarPicker] = useState(false);

    const initialValues: CurrentForm = {
        username: "",
        profileId: "",
        moduleId: "",
        parent: "",
        subModuleId: "",
        from: moment(stateDate[0].startDate).format('YYYY-MM-DD'),
        to: moment(stateDate[0].endDate).format('YYYY-MM-DD'),
    }

    const formik = useFormik({
        initialValues,
        onSubmit: async (values) => {
            if (setLoading) {
                setLoading(true);
            }
            findFilter(values);
        }
    });

    useEffect(() => {
        if (setLoading && setInit) {
            setLoading(true);
            findFilter(formik.values);
        }
    }, [filterLimit, filterOffset])

    const findFilter = (values: CurrentForm) => {
        const paramsFilter: CurrentForm = {
            username: values.username,
            profileId: values.profileId,
            parent: values.subModuleId ? "" : values.parent,
            moduleId: values.subModuleId,
            from: values.from,
            to: values.to,
            limit: filterLimit,
            offset: filterOffset,
        };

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
            setFilterSearchUser(paramsFilter as any)
        }
        getTraceabilities(paramsFilter);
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
        <Flex
            justifyContent={isMobile ? "center" : "space-between"}
            flexDirection={isMobile ? "column" : "row"}
            gap="8px"
            alignItems={isPc || isTablet ? "end" : "normal"}
        >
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
            <Box w={isPc || isTablet || isXl ? "20%" : "auto"}>
                <InputIF formik={formik} {...customInputsTraceability.username} />
            </Box>
            <Box w={isPc || isTablet || isXl ? "20%" : "auto"}>
                <SelectIF
                    formik={formik}
                    {...customSelectsTraceability.profileId}
                    options={profiles?.map(profile => {
                        return {
                            value: profile.profileId,
                            description: profile.profile
                        }
                    })}
                />
            </Box>
            <Box w={isPc || isTablet || isXl ? "20%" : "auto"}>
                <SelectIF
                    formik={formik}
                    {...customSelectsTraceability.moduleId}
                    onChangeMethod={(event: any) => {
                        formik.handleChange(event);
                        formik.setFieldValue("parent",event.target.value);
                        setChildModules(modules.filter(item => item.parent == event.target.value))
                        formik.setFieldValue("subModuleId","");
                    }}
                    options={parentModules?.map(module => {
                        return {
                            value: module.moduleId,
                            description: module.description
                        }
                    })}
                />
            </Box>
            <Box w={isPc || isTablet || isXl ? "20%" : "auto"}>
                <SelectIF
                    formik={formik}
                    {...customSelectsTraceability.subModuleId}
                    options={childModules?.map(subModule => {
                        return {
                            value: subModule.moduleId,
                            description: subModule.description
                        }
                    })}
                />
            </Box>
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
                        icon={AiOutlineSync}
                        onClick={() => {
                            dispatch(clearTraceabilities())

                            formik.resetForm();

                            // clear datepicker
                            setStateDate([{
                                startDate: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
                                endDate: new Date(),
                                key: 'selection'
                            }])
                            setChildModules([])

                            // reset paginacion
                            setIsReset(true)
                        }}
                    />
                </Box>
            </Box>
        </Flex>
    )
}
