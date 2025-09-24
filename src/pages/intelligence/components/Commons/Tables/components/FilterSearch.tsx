import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Text } from "@chakra-ui/react"
import { useAppSelector } from "../../../../../../store/slices/hooks/hookStore";
import useDevice from "@/hooks/useDevice";
import { BanksEntities, CurrencyEntities, DocumentTypeEntities, ProfilesEntities } from "../../../../../../Entities";
import { UsersFilter } from "./Filter/UsersFilter";
import { Dispatch, SetStateAction } from "react";
import { ParamsUsersProps } from "@/hooks";
import { TypeFilter } from "./types";
import { TraceabilityFilter } from "./Filter/TraceabilityFilter";
import { CurrencyAssignmentFilter } from "./Filter/CurrencyAssignmentFilter";
import { BanksFilter } from "@/pages/intelligence/pages/Banks/components/BanksFilter";

type FilterSearchProps = {
    isDisplayFilter: boolean,
    typeFilter?: TypeFilter
    bgColor?: string,
    border?: string,
    borderRadius?: string,
    width?: string,
    setLoading?: Dispatch<SetStateAction<boolean>>,
    setFilterSearchUser?: Dispatch<SetStateAction<ParamsUsersProps>>
    filterLimit?: number
    filterOffset?: number,
    setInit?: boolean,
    indexPage?: number,
    setIndexPage?: Dispatch<SetStateAction<number>>,
    setFilterOffset?: Dispatch<SetStateAction<number>>
}

export interface FilterProps {
    inputStyle?: any
    selectStyle?: any,
    banks?: BanksEntities[],
    documentTypes?: DocumentTypeEntities[],
    currencies?: CurrencyEntities[],
    profiles?: ProfilesEntities[],
    setLoading?: Dispatch<SetStateAction<boolean>>
    setFilterSearchUser?: Dispatch<SetStateAction<ParamsUsersProps>>
    filterLimit?: number
    filterOffset?: number
    setInit?: boolean
    setIndexPage?: Dispatch<SetStateAction<number>>,
    indexPage?: number
    setFilterOffset?: Dispatch<SetStateAction<number>>,
}

export const FilterSearch = (props: FilterSearchProps) => {
    const {
        isDisplayFilter,
        typeFilter,
        bgColor,
        setLoading,
        setFilterSearchUser,
        width,
        border,
        borderRadius,
        filterLimit,
        filterOffset,
        setInit,
        setIndexPage,
        setFilterOffset
    } = props;
    const { isMobile, isTablet } = useDevice();
    const { banks, documentTypes, currencies, profiles } = useAppSelector(state => state.commons);

    const inputStyle = {
        borderRadius: "8px",
        border: "1px solid var(--gray-400, #A0AEC0)"
    }

    const selectStyle = {
        borderRadius: '8px',
        border: '1px solid var(--gray-400, #A0AEC0)',
        background: 'var(--gray-200, #E2E8F0)'
    }
    return (
        <Accordion defaultIndex={[0]}
            w={width ? width : '100%'}
            allowMultiple={isMobile || isDisplayFilter ? true : false}
            mr={(typeFilter == 'toptable') && (isTablet || isMobile) ? 4 : 0}
            ml={(typeFilter == 'toptable') && (isTablet || isMobile) ? 4 : 0}
        >
            <AccordionItem
                border={border ? border : "1px #CBD5E0 solid"}
                borderRadius={borderRadius ? borderRadius : "16px"}
                bgColor={bgColor ? bgColor : 'white'}
            >
                <AccordionButton padding={isMobile ? '16px 20px 8px 20px' : '16px 40px 16px 40px'}>
                    <Box as="span" flex="1" textAlign="left">
                        <Text variant={'grayTextSubtitleCard'}>
                            Filtros de Búsqueda
                        </Text>
                    </Box>
                    {
                        isMobile || isDisplayFilter && <AccordionIcon />
                    }
                </AccordionButton>
                <AccordionPanel padding={isMobile ? '8px 20px 24px 20px' : '8px 40px 24px 40px'}>
                    {
                        typeFilter == 'users' &&
                        <UsersFilter
                            banks={banks}
                            currencies={currencies}
                            documentTypes={documentTypes}
                            profiles={profiles}
                            inputStyle={inputStyle}
                            selectStyle={selectStyle}
                            setLoading={setLoading}
                            setFilterSearchUser={setFilterSearchUser}
                            filterLimit={filterLimit}
                            filterOffset={filterOffset}
                            setInit={setInit}
                            setIndexPage={setIndexPage}
                            setFilterOffset={setFilterOffset}
                        />
                    }
                    {
                        typeFilter === 'banks' &&
                        <>
                            <BanksFilter
                                banks={banks}
                                currencies={currencies}
                                documentTypes={documentTypes}
                                profiles={profiles}
                                inputStyle={inputStyle}
                                selectStyle={selectStyle}
                                setLoading={setLoading}
                                setFilterSearchUser={setFilterSearchUser}
                                filterLimit={filterLimit}
                                filterOffset={filterOffset}
                                setInit={setInit}
                            />
                        </>
                    }
                    {
                        typeFilter === 'traceability' &&
                        <>
                            <TraceabilityFilter
                                inputStyle={inputStyle}
                                selectStyle={selectStyle}
                                documentTypes={documentTypes}
                                setLoading={setLoading}
                                setFilterSearchUser={setFilterSearchUser}
                                filterLimit={filterLimit}
                                filterOffset={filterOffset}
                                setInit={setInit}
                                setIndexPage={setIndexPage}
                                setFilterOffset={setFilterOffset}
                                profiles={profiles}
                            />
                        </>
                    }
                    {
                        typeFilter === 'currencyAssignment' &&
                        <>
                            <CurrencyAssignmentFilter
                                inputStyle={inputStyle}
                                selectStyle={selectStyle}
                                documentTypes={documentTypes}
                                setLoading={setLoading}
                                setFilterSearchUser={setFilterSearchUser}
                                filterLimit={filterLimit}
                                filterOffset={filterOffset}
                                setInit={setInit}
                                setIndexPage={setIndexPage}
                                setFilterOffset={setFilterOffset}
                            />
                        </>
                    }
                </AccordionPanel>
            </AccordionItem>
        </Accordion>
    )
}
