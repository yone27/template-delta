import { Box, Flex, FormLabel, Input, SimpleGrid } from "@chakra-ui/react";
import useDevice from "@/hooks/useDevice";
import { ParamsBanksProps, useBankStore } from "@/hooks";
import { useFormik } from "formik";
import { AiOutlineSync } from "react-icons/ai";
import { useEffect } from 'react';
import { BanksEntities } from "./BanksEntities";
import * as yup from "yup";
import { regex, validationMessages } from "@/shared";
import { replaceCharactersAndSpecialCharacters } from "@/shared/utils/validationSchemas";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { clearState } from "@/store";
import { FilterProps } from "@/pages/intelligence/components/Commons/Tables/components/FilterSearch";
import { SelectCommons } from "@/pages/intelligence/components";
import { SearchButton } from "@/pages/intelligence/components/Commons/Button/SearchButton";

export const BanksFilter = (props: FilterProps) => {
    const dispatch = useAppDispatch();
    const { inputStyle, selectStyle, documentTypes, setLoading, setFilterSearchUser, filterLimit, filterOffset, setInit } = props;
    const { isMobile, isPc, isTablet, isXl } = useDevice();
    const { bankingEntityType, data, startGetBanks, getBakingEntityType } = useBankStore();
    const { bankingSector } = useAppSelector(state => state.commons);

    console.log(bankingEntityType)

    const validationSchema = yup.object(
        {
            rif: yup
                .string()
                .matches(
                    regex.number,
                    validationMessages.onlyNumber("El rif solo debe contener numeros")
                ),
            codeEntity: yup
                .string()
                .matches(
                    regex.number,
                    validationMessages.onlyNumber("Código de la entidad bancaria solo debe contener numeros")
                )
        })

    const initialValues: any = {
        bankingEntityId: "",
        documentType: "",
        rif: "",
        codeEntity: "",
        bankingEntityTypeId: "",
        bankingSectorId: ""
    }
    const formik = useFormik({
        initialValues,
        enableReinitialize: true,
        validationSchema,
        onSubmit: async (values) => {
            if (setLoading)
                setLoading(true);
            findBanksFilter(values);
        }
    });
    useEffect(() => {
        if (setLoading && setInit) {
            setLoading(true);
            findBanksFilter(formik.values);
        }
    }, [filterLimit, filterOffset])

    useEffect(() => {
        getBakingEntityType()
    }, [])

    const findBanksFilter = (values: BanksEntities) => {
        const paramsFilter: ParamsBanksProps = {
            bankingEntityId: values.bankingEntityId || '',
            documentType: values.documentType || '',
            rif: values.rif || '',
            codeEntity: values.codeEntity || '',
            bankingEntityTypeId: values.bankingEntityTypeId || '',
            bankingSectorId: values.bankingSectorId || '',
            limit: filterLimit,
            offset: filterOffset,
        }
        if (setFilterSearchUser) {
            setFilterSearchUser(paramsFilter)
        }

        // Si existen parametros entonces vamos a filtrar
        const {
            bankingEntityId,
            bankingEntityTypeId,
            codeEntity,
            documentType,
            rif,
        } = paramsFilter;
        if (bankingEntityId || bankingEntityTypeId || codeEntity || rif || documentType) {
            if (!data.length) {
                startGetBanks();
                if (setFilterSearchUser) {
                    setFilterSearchUser(paramsFilter)
                }
            }
            if (setLoading)
                setLoading(false);
        } else {
            startGetBanks();
        }
    }

    return (
        <Flex
            justifyContent={isMobile ? "center" : "space-between"}
            flexDirection={isMobile ? "column" : "row"}
            gap="8px"
            alignItems={isPc || isTablet ? "end" : "normal"}
        >
            <Box
                w={isPc || isTablet || isXl ? "30%" : "auto"}
            >
                <FormLabel variant="subTitleCreate" className="title-filters">
                    Entidad Bancaria
                </FormLabel>
                <Input id="bankingEntityId" {...formik.getFieldProps("bankingEntityId")} onChange={(event: any) => {
                    formik.handleChange(event);
                    formik.setFieldValue(
                        "bankingEntityId",
                        event.target.value
                    );
                }} placeholder="Entidad" borderRadius="8px" style={inputStyle} />
            </Box>
            <Box w={isPc || isTablet || isXl ? "30%" : "auto"}>
                <FormLabel variant="subTitleCreate" className="title-filters">
                    Rif
                </FormLabel>
                <SimpleGrid columns={2} gap={'8px'} display={'flex'}>
                    <Box w={!isMobile ? '45%' : '100%'}>
                        <SelectCommons
                            id="documentType"
                            variant="filled"
                            style={{
                                ...selectStyle,
                                borderRadius: '8px'
                            }}
                            {...formik.getFieldProps("documentType")}
                            options={documentTypes?.filter(
                                x => x.identityDocumentTypeId === '5'
                                    || x.identityDocumentTypeId === '6'
                            ).map(document => {
                                return {
                                    value: document.documentType,
                                    description: document.documentType
                                }
                            })}
                            onChangeMethod={(event: any) => {
                                formik.handleChange(event);
                                formik.setFieldValue(
                                    "documentType",
                                    event.target.value
                                );
                            }}
                            placeholder="J o G"
                        />
                    </Box>
                    <Box w={!isMobile ? '80%' : '100%'}>
                        <Input id="rif" {...formik.getFieldProps("rif")} placeholder="Rif" borderRadius="8px" maxLength={12} style={inputStyle} onChange={(event: any) => {
                            formik.setFieldValue('rif', replaceCharactersAndSpecialCharacters(event.target.value));
                        }} />
                    </Box>
                </SimpleGrid>
            </Box>
            <Box w={isPc || isTablet || isXl ? "20%" : "auto"}>
                <FormLabel variant="subTitleCreate" className="title-filters">
                    Código de la entidad
                </FormLabel>
                <Input id="codeEntity" {...formik.getFieldProps("codeEntity")} onChange={(event: any) => {
                    formik.setFieldValue('codeEntity', replaceCharactersAndSpecialCharacters(event.target.value));
                }} placeholder="Código de entidad bancaria" maxLength={4} borderRadius="8px" style={inputStyle} />
            </Box>
            <Box
                w={isPc || isTablet || isXl ? "30%" : "auto"}
            >
                <FormLabel variant="subTitleCreate" className="title-filters">
                    Tipo de entidad bancaria
                </FormLabel>
                <SelectCommons
                    id="bankingEntityTypeId"
                    placeholder="Tipo de entidad bancaria"
                    style={{
                        ...selectStyle,
                        borderRadius: '8px'
                    }}
                    {...formik.getFieldProps("bankingEntityTypeId")}
                    onChangeMethod={(event: any) => {
                        formik.handleChange(event);
                        formik.setFieldValue(
                            "bankingEntityTypeId",
                            event.target.value
                        );
                    }}
                    options={bankingEntityType.map((bankType: any) => {
                        return {
                            value: bankType.idBankEntityType,
                            description: bankType.description
                        }
                    })}
                />
            </Box>
            <Box
                w={isPc || isTablet || isXl ? "30%" : "auto"}
            >
                <FormLabel variant="subTitleCreate" className="title-filters">
                    Sector bancario
                </FormLabel>
                <SelectCommons
                    id="bankingSectorId"
                    placeholder="Sector bancario"
                    style={{
                        ...selectStyle,
                        borderRadius: '8px'
                    }}
                    {...formik.getFieldProps("bankingSectorId")}
                    onChangeMethod={(event: any) => {
                        formik.handleChange(event);
                        formik.setFieldValue(
                            "bankingSectorId",
                            event.target.value
                        );
                    }}
                    options={bankingSector.map((bankType: any) => {
                        return {
                            value: bankType.bankingSectorId,
                            description: bankType.bankingSector
                        }
                    })}
                />
            </Box>
            <Box display={'flex'} alignItems={'end'} mt={isMobile ? '4px' : ''}>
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
                            formik.resetForm();
                            dispatch(clearState())
                        }}
                    />
                </Box>
            </Box>
        </Flex>
    )
}
