import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Box, Button, Flex, Input } from "@chakra-ui/react";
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
    fontSize: '12px'
}

const FilterByTextGeneral: React.FC<Props> = ({ column, setIsActiveFilter }) => {
    const { funcRedux, loading, isReset, keys, mainState, placeholder, maxLength }: any = column.columnDef.meta ?? {}
    const dispatch = useAppDispatch();
    
    // Selector dinámico basado en mainState (similar a FilterDocumentGeneral)
    const stateSelector = useAppSelector(state => state[mainState as keyof typeof state]);
    
    const loadingComponent = stateSelector[loading as keyof typeof stateSelector] || false;
    const isResetColumnFilter: any = stateSelector[isReset as keyof typeof stateSelector];

    const [key1] = keys;

    const onSubmit = async (values: any) => {
        if (funcRedux && values.text) {
            const params = {
                [key1]: values.text,
                limit: 10,
                offset: 0,
                indexPage: 0
            };
            
            if (setIsActiveFilter) setIsActiveFilter(true)

            dispatch(funcRedux(params))
        }
    };

    const formik = useFormik({
        initialValues: {
            text: "",
        },
        validationSchema: Yup.object({
            text: Yup.string()
                .required("Este campo es obligatorio")
                .max(maxLength, `Máximo ${maxLength} caracteres`),
        }),
        onSubmit: async (values) => {
            onSubmit(values)
        },
    });

    const handleResetComponent = () => {
        formik.resetForm()
        if (setIsActiveFilter) setIsActiveFilter(false)
        dispatch(funcRedux({
            [key1]: null,
            limit: 10,
            offset: 0,
            indexPage: 0
        }));
    }

    useEffect(() => {
        const resetCondition = isResetColumnFilter?.from || isResetColumnFilter?.to

        if (resetCondition) {
            if (setIsActiveFilter) setIsActiveFilter(false)
            formik.resetForm()
        }
    }, [isResetColumnFilter?.flag])

    return (
        <>
            <Box>
                <form onSubmit={formik.handleSubmit}>
                    <Flex gap={'8px'} my={"5px"}>
                        <Box>
                            <Input
                                {...formik.getFieldProps("text")}
                                maxLength={maxLength}
                                size={"sm"}
                                placeholder={placeholder}
                                style={inputStyle}
                                isDisabled={loadingComponent}
                                onKeyDown={(event) => {
                                    if (event.keyCode === 13 && formik.isValid)
                                        formik.handleSubmit()
                                }}
                                onChange={(event: any) => {
                                    formik.setFieldValue('text', event.target.value);
                                }}
                            />
                        </Box>
                    </Flex>
                    <Box display={"flex"} gap={"8px"} justifyContent={"space-between"}>
                        <Button flex={1}
                            height={"24px"}
                            size={"sm"}
                            background={"#00568E"}
                            borderRadius={"4px"}
                            color={"white"}
                            onClick={handleResetComponent}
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
                            Aceptar
                        </Button>
                    </Box>
                </form>
            </Box>
        </>
    )
}

export default FilterByTextGeneral