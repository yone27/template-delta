import { Box, Flex, FormLabel, Input, SimpleGrid } from "@chakra-ui/react";
import { SelectCommons } from "../../..";
import { FilterProps } from "../FilterSearch";
import useDevice from "@/hooks/useDevice";
import { ParamsUsersProps, useUserStore } from "../../../../../../../hooks";
import { useFormik } from "formik";
import { UsersEntities } from "../../../../../../../Entities/Users/UsersEntities";
import { SearchButton } from "../../../Button/SearchButton";
import { AiOutlineSync } from "react-icons/ai";
import { useAppDispatch } from "../../../../../../../store/slices/hooks/hookStore";
import { onLogoutUsers } from "../../../../../../../store/slices/users/userSlice";
import { useEffect, useState } from 'react';
import SelectIF from "../../../SelctIF";
import { customInputsFilterUser, customSelectsFilterUser } from "../../../../../pages/Users/components/helpers";
import InputIF from "../../../InputIF";
import { removeProps } from "../../../helpers";

export const UsersFilter = (props: FilterProps) => {
    const { inputStyle, selectStyle, banks, profiles, documentTypes, setLoading, setFilterSearchUser, filterLimit, filterOffset, setInit, setIndexPage, setFilterOffset } = props;
    const { isMobile, isPc, isTablet, isXl } = useDevice();
    const [previousFilters, setPreviousFilters] = useState<UsersEntities>()
    const [isReset, setIsReset] = useState(false)

    const { startGetUsers } = useUserStore();
    const dispatch = useAppDispatch();
    const initialValues: UsersEntities = {
        bankingEntityId: "",
        profileId: "",
        documentType: "1",
        document: "",
        username: ""
    }
    const formik = useFormik({
        initialValues,
        enableReinitialize: true,
        onSubmit: async (values) => {
            if (setLoading)
                setLoading(true);
            findUsersFilter(values);
        }
    });
    useEffect(() => {
        if (setLoading && setInit) {
            setLoading(true);
            findUsersFilter(formik.values);
        }
    }, [filterLimit, filterOffset])


    const findUsersFilter = (values: UsersEntities) => {
        const paramsFilter: ParamsUsersProps = {
            bankingEntityId: values.bankingEntityId || undefined,
            document: values.document || undefined,
            documentType: values.documentType || "1",
            limit: filterLimit,
            offset: filterOffset,
            username: values.username || undefined,
            profileId: values.profileId || undefined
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

        startGetUsers(paramsFilter);
    }

    return (
        <Flex
            justifyContent={isMobile ? "center" : "space-between"}
            flexDirection={isMobile ? "column" : "row"}
            gap="8px"
            alignItems={isPc || isTablet ? "end" : "normal"}
        >
            <Box
                w={isPc || isTablet || isXl ? "35%" : "auto"}
            >
                <SelectIF
                    formik={formik}
                    {...customSelectsFilterUser.bankingEntityId}
                    options={banks?.filter(x => x.bankingEntityId === '2').map(bank => {
                        return {
                            value: bank.bankingEntityId,
                            description: bank.bankingEntity
                        }
                    })}
                />
            </Box>
            <Box w={isPc || isTablet || isXl ? "20%" : "auto"}>
                <SelectIF
                    formik={formik}
                    {...customSelectsFilterUser.profileId}
                    options={profiles?.map(profile => {
                        return {
                            value: profile.profileId,
                            description: profile.profile
                        }
                    })}
                />
            </Box>
            <Box w={isPc || isTablet || isXl ? "25%" : "auto"}>
                <FormLabel variant="subTitleCreate" className="title-filters">
                    Cédula o rif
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
                                x => x.identityDocumentTypeId === '1'
                                    || x.identityDocumentTypeId === '2'
                                    || x.identityDocumentTypeId === '3'
                            ).map(document => {
                                return {
                                    value: document.identityDocumentTypeId,
                                    description: document.documentType
                                }
                            })}
                        />
                    </Box>
                    <Box w={!isMobile ? '80%' : '100%'}>
                        <Input id="document" {...formik.getFieldProps("document")} placeholder="Cédula o rif" borderRadius="8px" style={inputStyle} />
                    </Box>
                </SimpleGrid>
            </Box>
            <Box w={isPc || isTablet || isXl ? "20%" : "auto"}>
                <InputIF formik={formik} {...customInputsFilterUser.username} />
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
                            dispatch(onLogoutUsers());

                            // reset paginacion
                            setIsReset(true)
                        }}
                    />
                </Box>
            </Box>
        </Flex>
    )
}