import { replaceCharactersAndSpecialCharacters } from "@/shared/utils/validationSchemas";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Box, Button, Flex, Input, Spinner } from "@chakra-ui/react";
import { useFormik } from "formik";

import React, { useEffect } from "react";
import * as Yup from "yup";

interface Props {
    column: any,
    setIsActiveFilter?: (active: boolean) => void;
}

const inputStyle = {
    borderRadius: '4px',
    border: "1px solid var(--gray-400, #A0AEC0)",
    background: '#E2E8F0',
    height: '24px',
    fontSize: '12px',
}

const FilterAmountGeneral: React.FC<Props> = ({ column, setIsActiveFilter }) => {
    const dispatch = useAppDispatch();
    const { funcRedux, loading, keys, isReset, mainState }: any = column.columnDef.meta ?? {}
    const stateSelector = useAppSelector(state => state[mainState as keyof typeof state]);
    const loadingComponent = stateSelector[loading as keyof typeof stateSelector] || false;
    const isResetColumnFilter: any = stateSelector[isReset as keyof typeof stateSelector];
    const [key1, key2] = keys;

    const onSubmit = async (values: any) => {
        if (funcRedux) {
            const params = {
                [key1]: values.minAmount !== "" && values.minAmount !== null ? Number(values.minAmount) : null,
                [key2]: values.maxAmount !== "" && values.maxAmount !== null ? Number(values.maxAmount) : null,
                limit: 10,
                offset: 0,
                indexPage: 0

            };
            if (setIsActiveFilter) setIsActiveFilter(true)

            dispatch(funcRedux(params))
        }
    };

    const validationSchema = Yup.object({
        minAmount: Yup.number()
            .typeError("Debe ser un número")
            .notRequired()
            .min(0, "Debe ser mayor o igual a 0"),

        maxAmount: Yup.number()
            .typeError("Debe ser un número")
            .notRequired()
            .when("minAmount", (minAmount: any, schema) =>
                minAmount !== null ? schema.min(minAmount, "Debe ser mayor o igual al mínimo") : schema
            )
    });

    const formik = useFormik({
        initialValues: {
            minAmount: null,
            maxAmount: null,
        },
        validationSchema,
        onSubmit: async (values) => {
            onSubmit(values)
        },
    });

    const handleRestComponent = () => {
        formik.resetForm()
        if (setIsActiveFilter) setIsActiveFilter(false)
        dispatch(funcRedux({
            [key1]: null,
            [key2]: null
        }));
    }

    useEffect(() => {
        if (isResetColumnFilter.from || isResetColumnFilter.to) {
            formik.resetForm()
            if (setIsActiveFilter) setIsActiveFilter(false)
        }
    }, [isResetColumnFilter.flag])

    return (
        <Box minWidth={"300px"}>
            <form onSubmit={formik.handleSubmit}>
                <Flex gap={'8px'} my={"5px"} mb={"8px"}>
                    <Input
                        type="number"
                        value={formik.values.minAmount ?? ""}
                        isDisabled={loadingComponent}
                        onChange={(event: any) => {
                            formik.setFieldValue('minAmount', replaceCharactersAndSpecialCharacters(event.target.value));
                        }}
                        style={inputStyle}
                        onKeyDown={(event) => {
                            if (event.keyCode === 13 && formik.isValid && !loadingComponent)
                                formik.handleSubmit()
                        }}
                        placeholder={'Min'}
                    />
                    <Input
                        type="number"
                        value={formik.values.maxAmount ?? ""}
                        isDisabled={loadingComponent}
                        style={inputStyle}
                        onChange={(event: any) => {
                            formik.setFieldValue('maxAmount', replaceCharactersAndSpecialCharacters(event.target.value));
                        }}
                        onKeyDown={(event) => {
                            if (event.keyCode === 13 && formik.isValid && !loadingComponent)
                                formik.handleSubmit()
                        }}
                        placeholder={'Max'}
                    />
                </Flex>
                <Box display={"flex"} gap={"8px"} justifyContent={"space-between"}>
                    <Button flex={1}
                        height={"24px"}
                        size={"sm"}
                        background={"#00568E"}
                        borderRadius={"4px"}
                        color={"white"}
                        onClick={handleRestComponent}
                        isDisabled={loadingComponent}>
                        Cancelar
                    </Button>
                    <Button
                        flex={1}
                        height={"24px"}
                        size={"sm"}
                        background={"#00568E"}
                        color={"white"}
                        borderRadius={"4px"}
                        type="submit"
                        isDisabled={!formik.isValid || formik.isSubmitting || loadingComponent}
                    >
                        {loadingComponent ? <Spinner size="sm" color="#3182CE" my={"16px"} /> : "Aceptar"}
                    </Button>
                </Box>
            </form>
        </Box>
    )
}

export default FilterAmountGeneral