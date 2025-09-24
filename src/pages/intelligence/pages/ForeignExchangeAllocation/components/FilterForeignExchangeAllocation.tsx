import { CURRENT_DATE, TWO_YEARS_AGO } from "@/helpers/Constants";
import DateRangePickerIF from "@/pages/intelligence/components/Commons/RangeDatePicker/DateRangePickerIF";
import { initialCurrencyAllocationFilterGlobal, setCurrencyAllocationFilterGlobal, setSelectedTransactionLayer } from "@/store/slices/currencyAllocation/currencyAllocationSlice";
import { Box, Divider, FormControl, FormLabel, IconButton, SimpleGrid } from "@chakra-ui/react";
import { Form, Formik } from "formik";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { AiOutlineSync } from "react-icons/ai";
import useDevice from "@/hooks/useDevice";
import { useAppDispatch, useAppSelector } from "../../../../../store/slices/hooks/hookStore";
import { SelectCommons } from "../../../components";
import { useGlobalFilterLayers } from "./hooks/useGlobalFilterLayers";
import { getComplianceStats } from "@/store/slices/currencyAllocation/complianceStats";
import { getMarketRulesStats } from "@/store/slices/currencyAllocation/marketRulesStats";
import { getTopBankAllocation } from "@/store/slices/currencyAllocation/topBankAllocations/thunks";
import { getEconomicActivity } from "@/store/slices/currencyAllocation/economicActivity/thunks";
import { getComplianceDetailByLayerExchangeDesk } from "@/store/slices/currencyAllocation/layerDetail/thunks";
import { capitalizeFirstLetter } from "@/shared/utils/helpers";
import FilterBaseGeneral from "../../CurrencyAllocationBCV/components/commons/FilterBaseGeneral";

interface Props {
}

const personTypeSelector = [
    { value: "", description: "Tipo de persona" },
    { value: "1", description: "Naturales" },
    { value: "2", description: "Jurídicos" }
]

export const FilterForeignExchangeAllocation: React.FC<Props> = () => {
    const dispatch = useAppDispatch();
    const { transactionTypes, loadingCommons } = useAppSelector(state => state.commons);
    const { loadingComplianceDetailByLayerExchangeDesk, loadingComplianceStats, loadingMarketRulesStats, loadingTopBankAllocation, loadingEconomicActivity, currencyAllocationFilterGlobal } = useAppSelector(state => state.currencyAllocation);
    const { isMobile } = useDevice();
    const [mostrarPicker, setMostrarPicker] = useState(false);

    const methodCalls = useMemo(
        () => [
            {
                callMethod: getComplianceDetailByLayerExchangeDesk,
                chartComponent: 'getComplianceDetailByLayerExchangeDesk',
                loadingComponent: loadingComplianceDetailByLayerExchangeDesk,
            },
            {
                callMethod: getComplianceStats,
                chartComponent: 'getComplianceStatsByAllocation',
                loadingComponent: loadingComplianceStats,
            },
            {
                callMethod: getMarketRulesStats,
                chartComponent: 'getMarketRulesStatsByAllocation',
                loadingComponent: loadingMarketRulesStats,
            },
            {
                callMethod: getTopBankAllocation,
                chartComponent: 'getTopBankAllocations',
                loadingComponent: loadingTopBankAllocation,
            },
            {
                callMethod: getEconomicActivity,
                chartComponent: 'getEconomicActivity',
                loadingComponent: loadingEconomicActivity,
            },
        ],
        []
    );

    const { loadingFilter, refresh, executeGeneralCharts, executeEconomicActivityChart, fetchBanks, fetchEconomicActivityList } = useGlobalFilterLayers(methodCalls);
    const loading = loadingFilter || loadingCommons;

    const transactionTypesSelector = useMemo(() =>
        transactionTypes
            .filter(tx => tx.transactionTypeId === '1' || tx.transactionTypeId === '2')
            .map(tx => ({ value: tx.transactionTypeId, description: tx.description }))
            .sort((a: any, b: any) => b.value - a.value),
        [transactionTypes]);


    const toggleMostrarPicker = () => {
        setMostrarPicker(!mostrarPicker);
    };

    useEffect(() => {
        dispatch(setSelectedTransactionLayer({ value: '2', description: 'Intervención cambiaria' }));

        return () => {
            dispatch(setSelectedTransactionLayer({ value: '2', description: 'Intervención cambiaria' }));
            dispatch(setCurrencyAllocationFilterGlobal(initialCurrencyAllocationFilterGlobal));
        }
    }, []);

    return (
        <Formik
            initialValues={{
                typeTransaction: currencyAllocationFilterGlobal.transactionType.toString(),
                dateRange: [{
                    startDate: new Date(currencyAllocationFilterGlobal.from + "T12:00:00"),
                    endDate: new Date(currencyAllocationFilterGlobal.to + "T12:00:00"),
                    key: 'selection'
                }],
                personType: currencyAllocationFilterGlobal.personType
            }}
            onSubmit={async ({ typeTransaction, dateRange, personType }) => {
                const from = moment(dateRange[0].startDate).format("YYYY-MM-DD");
                const to = moment(dateRange[0].endDate).format("YYYY-MM-DD");
                const tt = Number(typeTransaction);

                const filters = {
                    from,
                    to,
                    transactionType: tt,
                    personType
                };

                setMostrarPicker(false);
                dispatch(setCurrencyAllocationFilterGlobal(filters));

                try {
                    // Paso 1: Cargar banks primero (el bloqueador principal)
                    const banks = await fetchBanks(filters);

                    // Paso 2: Ejecutar inmediatamente todos los gráficos generales
                    executeGeneralCharts(filters, banks);

                    // Paso 3: En paralelo, cargar economicActivityList y ejecutar getEconomicActivity
                    fetchEconomicActivityList(filters).then((economicActivityList) => {
                        executeEconomicActivityChart(filters, economicActivityList);
                    }).catch((error) => {
                        console.error("Error loading economic activity chart:", error);
                    });
                } catch (error) {
                    console.error("Error loading data:", error);
                }
            }}
        >
            {({ values, setFieldValue, submitForm }) => (
                <Form>
                    <Box display={isMobile ? 'block' : 'flex'} gap={isMobile ? '9px' : '8px'} justifyContent={isMobile ? 'center' : 'space-between'}>
                        <SimpleGrid columns={isMobile ? 1 : 2} display={isMobile ? 'block' : 'flex'} justifyContent="space-between">
                            <SimpleGrid alignItems={"end"} display={'flex'} gap={isMobile ? '9px' : '8px'} mt={isMobile ? '20px' : '0px'}>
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
                                            css={{
                                                ':hover': {
                                                    cursor: 'pointer',
                                                    background: 'transparent'
                                                }
                                            }}
                                            bg="transparent"
                                            value={values.typeTransaction}
                                            onChangeMethod={async (e: any) => {
                                                setFieldValue('typeTransaction', e.target.value);
                                                dispatch(setSelectedTransactionLayer({
                                                    value: e.target.value,
                                                    description: capitalizeFirstLetter(transactionTypesSelector.find(tx => tx.value === e.target.value)?.description.toLocaleLowerCase() || '')
                                                }));
                                                await submitForm();
                                            }}
                                            options={transactionTypesSelector}
                                            isDisabled={loading}
                                        />
                                    </FormControl>
                                </Box>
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
                                <Box>
                                    <FormControl>
                                        <FormLabel variant="subTitleCreate" display={'flex'} color={"#54595F"} fontSize={"14px"}>
                                            Fecha
                                        </FormLabel>
                                        <DateRangePickerIF
                                            onchange={(e: any) => setFieldValue('dateRange', [e.selection])}
                                            state={values.dateRange}
                                            mostrarPicker={mostrarPicker}
                                            toggleMostrarPicker={toggleMostrarPicker}
                                            setMostrarPicker={setMostrarPicker}
                                            maxDate={CURRENT_DATE}
                                            minDate={TWO_YEARS_AGO}
                                            isDisabled={loading}
                                            customDashboardButton
                                            className="outline-date-input"
                                            handleSubmit={submitForm}
                                            buttonSubmit
                                        />
                                    </FormControl>
                                </Box>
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
                                            }}
                                            css={{
                                                ':hover': {
                                                    cursor: 'pointer',
                                                    background: 'transparent'
                                                }
                                            }}
                                            bg="transparent"
                                            value={values.personType}
                                            onChangeMethod={async (e: any) => {
                                                setFieldValue('personType', e.target.value);
                                                await submitForm();
                                            }}
                                            options={personTypeSelector}
                                            isDisabled={loading}
                                        />
                                    </FormControl>
                                </Box>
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
    )
}