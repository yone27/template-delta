import { CURRENT_DATE, TWO_YEARS_AGO } from "@/helpers/Constants";
import useDevice from "@/hooks/useDevice";
import { SelectCommons } from "@/pages/intelligence/components";
import DownloadFilesChart from "@/pages/intelligence/components/Commons/DownloadFilesChart/DownloadFilesChart";
import MultiSelectMenu from "@/pages/intelligence/components/Commons/MultiSelectMordern/MultiSelectMordern";
import DateRangePickerIF from "@/pages/intelligence/components/Commons/RangeDatePicker/DateRangePickerIF";
import MultiMonthSelector from "@/pages/intelligence/pages/CurrencyAllocationBCV/components/commons/MultiMonthSelector";
import { useAppSelector } from "@/store/slices/hooks/hookStore";
import { DownloadIcon } from "@chakra-ui/icons";
import { Box, IconButton, SimpleGrid } from "@chakra-ui/react";
import { parseISO } from "date-fns";
import moment from "moment";
import { useEffect, useState } from 'react';
import { exportComponentAsPNG } from "react-component-export-image";
import { AiOutlineSync } from "react-icons/ai";
import { ChartFilterStandarProps } from "./chartFIlterStandart.interface";

interface MonthRange {
    from: string;
    to: string;
}

const participationsValues = [
    { value: "1-3", description: "1-3 Participaciones" },
    { value: "3-10", description: "3-10 Participaciones" },
    { value: "10", description: "10 o más" }
];

const typePersonValues = [
    { value: "natural", label: "Naturales" },
    { value: "business", label: "Jurídicos" }
];

const limitValues = [
    { value: "", description: "Top" },
    { value: "10", description: "10" },
    { value: "20", description: "20" },
    { value: "50", description: "50" },
    { value: "100", description: "100" },
    { value: "200", description: "200" },
]

// Nuevas opciones para los filtros adicionales
const importOptions = [
    { value: "yes", description: "Si" },
    { value: "no", description: "No" },
    { value: "all", description: "Todas" }
];

const seniatDebtOptions = [
    { value: "yes", description: "Si" },
    { value: "no", description: "No" },
    { value: "all", description: "Todas" }
];

const amountOptions = [
    { value: "greater", description: "> 1000" },
    { value: "less", description: "<= 1000" },
    { value: "all", description: "Todas" }
];

const personTypeOptions = [
    { value: "1", description: "Naturales" },
    { value: "2", description: "Jurídicos" }
];

const layerOptions = [
    { value: "1", description: "Capa 1" },
    { value: "2", description: "Capa 2" },
    { value: "3", description: "Capa 3" }
];

export const ChartFilterStandart: React.FC<ChartFilterStandarProps> = ({
    loadingButton = false,
    isLoading,
    isReset = false,
    itemsDownload = [],
    isDownloadFiles = false,
    payTypeValues,
    bankingEntities,
    isPayType,
    isCurrency,
    isCalendar = false,
    isBankEntities = false,
    isReload = true,
    isPersonType = false,
    isTypePerson,
    isParticipants,
    isDonwload,
    isImport,
    isSeniatDebt,
    isAmount,
    isMultiMonthSelector = false,
    multiMonthMinDate = TWO_YEARS_AGO,
    multiMonthMaxDate = CURRENT_DATE,
    multiMonthVariant = 'chart-filter',
    refCard,
    titleCard,
    formik,
    initialValues,
    onChangeBankingEntities,
    onChangeEconomicActivities,
    isEconomicActivity,
    economicActivities,
    onChangeCurrency,
    isLimit,
    widthGeneral = "100%",
    flexGeneral = 1,
    isOnRefreshMultiMonth = false,
    isLayerFilter = false,
}) => {
    const { isMobile, isTablet, isPc } = useDevice();
    const { transactionTypes, currencies } = useAppSelector(state => state.commons);
    const { transactionTypeSelect } = useAppSelector(state => state.commonsSelect);
    const [mostrarPicker, setMostrarPicker] = useState(false);
    const [stateDate, setStateDate] = useState([{}])

    const handleChangeCurrency = (event: any) => {
        formik.handleChange(event);
        onChangeCurrency?.(parseInt(event.target.value));
        formik.setFieldValue("currencyId", parseInt(event.target.value));
        formik.handleSubmit(event);
    };

    useEffect(() => {
        if (initialValues?.from && initialValues?.to) {
            setStateDate([{
                startDate: parseISO(initialValues?.from || ""),
                endDate: parseISO(initialValues?.to || ""),
                key: 'selection'
            }])
        }
    }, [initialValues])

    const onChangeBanks = (event: any) => {
        if (onChangeBankingEntities) {
            onChangeBankingEntities()
        }
        formik.setFieldValue("bankingEntities", event);
        formik.handleSubmit();
    }
    
    const onChangeEconomicActivitiesList = (event: any) => {
        if (onChangeEconomicActivities) {
            onChangeEconomicActivities()
        }
        formik.setFieldValue("economicActivityList", event);
        formik.handleSubmit();
    }
    
    const onMultiMonthChange = (ranges: MonthRange[]) => {
        formik.setFieldValue("monthRanges", ranges);
        formik.handleSubmit();
    };

    const toggleMostrarPicker = () => {
        setMostrarPicker(!mostrarPicker);
    };

    const handleDatePickerRange = (e: any) => {
        setStateDate([e.selection] as any);

        formik.setFieldValue("from", moment(e.selection.startDate).format('YYYY-MM-DD'))
        formik.setFieldValue("to", moment(e.selection.endDate).format('YYYY-MM-DD'));
    };

    const handleSubmitGlobalDate = () => {
        formik.handleSubmit();
        setMostrarPicker(false);
    }

    return (
        <SimpleGrid
            columns={3}
            gap={"8px"}
            flex={flexGeneral}
            w={widthGeneral}
            display={"flex"}
            justifyContent={isMobile || isTablet ? "center" : "flex-end"}
            flexWrap={isMobile || isTablet || isPc ? "wrap" : "nowrap"}
            alignItems={"flex-start"}
        >
            {isLimit && <Box className="color-sudeban-icon-select">
                <SelectCommons
                    {...formik.getFieldProps("limit")}
                    style={{
                        border: "0.50px #3182CE solid",
                        color: "#2B6CB0",
                        fontSize: "12px",
                        lineHeight: "22px",
                        height: '24px',
                        cursor: 'pointer',
                        display: "flex"
                    }}
                    value={formik.values.limit}
                    onChangeMethod={(event: any) => {
                        formik.handleChange(event);
                        formik.setFieldValue(
                            "limit",
                            event.target.value
                        );
                        formik.handleSubmit(event);
                    }}
                    options={limitValues.map(limit => {
                        return {
                            value: limit.value,
                            description: limit.description
                        }
                    })}
                    isDisabled={isLoading}
                />
            </Box>}
            {
                isCalendar &&
                <Box>
                    <DateRangePickerIF
                        onchange={handleDatePickerRange}
                        state={stateDate}
                        mostrarPicker={mostrarPicker}
                        toggleMostrarPicker={toggleMostrarPicker}
                        setMostrarPicker={setMostrarPicker}
                        maxDate={CURRENT_DATE}
                        minDate={TWO_YEARS_AGO}
                        handleSubmit={handleSubmitGlobalDate}
                        customDashboardButton={true}
                        isDisabled={isLoading}
                        buttonSubmit={true}
                        mt="0px !important"
                    />
                </Box>

            }
            {isMultiMonthSelector && (
                <Box>
                    {/* 
                    MultiMonthSelector permite seleccionar múltiples rangos de meses.
                    Props disponibles:
                    - minDate: Fecha mínima permitida (por defecto: 2 años atrás)
                    - maxDate: Fecha máxima permitida (por defecto: fecha actual)
                    - selectedRanges: Array de rangos seleccionados [{from: string, to: string}]
                    - onSelectionChange: Callback cuando cambia la selección
                    - placeholder: Texto del placeholder
                    - isDisabled: Estado de deshabilitado
                    - onRefresh: Función de refresco
                    - variant: Estilo del botón ('default', 'compact', 'chart-filter')
                    */}
                    <MultiMonthSelector
                        minDate={multiMonthMinDate}
                        maxDate={multiMonthMaxDate}
                        selectedRanges={formik.values.monthRanges || []}
                        onSelectionChange={onMultiMonthChange}
                        placeholder="Seleccionar meses"
                        isDisabled={isLoading}
                        onRefresh={() => formik.handleSubmit()}
                        isOnRefresh={isOnRefreshMultiMonth}
                        variant={multiMonthVariant}
                    />
                </Box>
            )}
            {isTypePerson && <Box>
                <MultiSelectMenu
                    label="Tipo de Persona"
                    options={typePersonValues}
                    value={formik.values.personTypeId}
                    buttonClassName={"button-style-chart-filter-container"}
                    onChange={(e) => {
                        formik.setFieldValue("personTypeId", e);
                        formik.handleSubmit(event);
                    }}
                />
            </Box>}
            {isParticipants && (
                <Box className="color-sudeban-icon-select" display={"flex"}>
                    <SelectCommons
                        {...formik.getFieldProps("participantsId")}
                        style={{
                            borderRadius: "6",
                            border: "0.50px #3182CE solid",
                            color: "#2B6CB0",
                            fontSize: "12px",
                            fontFamily: "Roboto",
                            lineHeight: "18px",
                            height: '24px',
                            cursor: 'pointer',
                            width: "auto",
                            display: "flex"
                        }}
                        css={{
                            ':hover': {
                                background: '#E2E8F0'
                            }
                        }}
                        placeholder="Participaciones"
                        value={formik.values.participantsId}
                        onChangeMethod={(e: any) => {
                            formik.setFieldValue("participantsId", e.target.value);
                            formik.handleSubmit(event);
                        }}
                        options={participationsValues.map(part => {
                            return {
                                value: part.value,
                                description: part.description
                            }
                        })}
                        isDisabled={isLoading}
                    />
                </Box>
            )}
            {isImport && (
                <Box className="color-sudeban-icon-select" display={"flex"}>
                    <SelectCommons
                        {...formik.getFieldProps("hasImports")}
                        value={formik.values.hasImports}
                        onChange={(event: any) => {
                            formik.setFieldValue("hasImports", event.target.value);
                            formik.handleSubmit();
                        }}
                        options={importOptions}
                        placeholder="Importa"
                        style={{
                            border: "0.50px #3182CE solid",
                            color: "#2B6CB0",
                            fontSize: "12px",
                            fontFamily: "Roboto",
                            display: "flex",
                            height: '24px',
                            cursor: 'pointer',
                            width: '150px',
                            backgroundColor: 'white'
                        }}
                        isDisabled={isLoading}
                    />
                </Box>
            )}
            {isPersonType && (
                <Box className="color-sudeban-icon-select" display={"flex"}>
                    <SelectCommons
                        {...formik.getFieldProps("personType")}
                        value={formik.values.personType}
                        onChange={(event: any) => {
                            formik.setFieldValue("personType", event.target.value);
                            formik.handleSubmit();
                        }}
                        options={personTypeOptions}
                        placeholder="Tipo de Persona"
                        style={{
                            border: "0.50px #3182CE solid",
                            color: "#2B6CB0",
                            fontSize: "12px",
                            fontFamily: "Roboto",
                            display: "flex",
                            height: '24px',
                            cursor: 'pointer',
                            width: '150px',
                            backgroundColor: 'white'
                        }}
                        isDisabled={isLoading}
                    />
                </Box>
            )}
             {isLayerFilter && (
                <Box className="color-sudeban-icon-select" display={"flex"}>
                    <SelectCommons
                        {...formik.getFieldProps("layerFilter")}
                        value={formik.values.layerFilter}
                        onChange={(event: any) => {
                            formik.setFieldValue("layerFilter", event.target.value);
                            formik.handleSubmit();
                        }}
                        options={layerOptions}
                        placeholder="Capa"
                        style={{
                            border: "0.50px #3182CE solid",
                            color: "#2B6CB0",
                            fontSize: "12px",
                            fontFamily: "Roboto",
                            display: "flex",
                            height: '24px',
                            cursor: 'pointer',
                            width: '150px',
                            backgroundColor: 'transparent'
                        }}
                        isDisabled={isLoading}
                    />
                </Box>
            )}
            {isSeniatDebt && (
                <Box className="color-sudeban-icon-select" display={"flex"}>
                    <SelectCommons
                        {...formik.getFieldProps("hasTaxDebt")}
                        value={formik.values.hasTaxDebt}
                        onChange={(event: any) => {
                            formik.setFieldValue("hasTaxDebt", event.target.value);
                            formik.handleSubmit();
                        }}
                        options={seniatDebtOptions}
                        placeholder="Deuda Seniat"
                        style={{
                            border: "0.50px #3182CE solid",
                            color: "#2B6CB0",
                            fontSize: "12px",
                            fontFamily: "Roboto",
                            display: "flex",
                            height: '24px',
                            width: '150px',
                            cursor: 'pointer',
                            backgroundColor: 'white'
                        }}
                        css={{
                            ':hover': {
                                background: '#E2E8F0'
                            }
                        }}
                        isDisabled={isLoading}
                    />
                </Box>
            )}
            {isAmount && (
                <Box className="color-sudeban-icon-select" display={"flex"}>
                    <SelectCommons
                        {...formik.getFieldProps("amountGreaterThan1000")}
                        value={formik.values.amountGreaterThan1000}
                        onChange={(event: any) => {
                            formik.setFieldValue("amountGreaterThan1000", event.target.value);
                            formik.handleSubmit();
                        }}
                        options={amountOptions}
                        placeholder="Monto"
                        style={{
                            border: "0.50px #3182CE solid",
                            color: "#2B6CB0",
                            fontSize: "12px",
                            fontFamily: "Roboto",
                            display: "flex",
                            height: '24px',
                            cursor: 'pointer',
                            backgroundColor: 'white',
                            width: '150px'
                        }}
                        css={{
                            ':hover': {
                                background: '#E2E8F0'
                            }
                        }}
                        isDisabled={isLoading}
                    />
                </Box>
            )}
            {isPayType && <Box display={"flex"}>
                <MultiSelectMenu
                    label="Tipo de pacto"
                    options={payTypeValues}
                    buttonClassName={"button-style-chart-filter-container"}
                    value={formik.values.agreementTypeId}
                    onChange={(event: any) => {
                        formik.setFieldValue("agreementTypeId", event);
                        formik.handleSubmit(event);
                    }}
                />
            </Box>}
            {isBankEntities && <Box display={"flex"}>
                <MultiSelectMenu
                    label="Entidades Bancarias"
                    options={bankingEntities}
                    buttonClassName={"button-style-chart-filter-container"}
                    value={formik.values.bankingEntities}
                    onChange={onChangeBanks}
                    isDisableButtonMenu={isLoading}
                    loading={isLoading}
                    isFilterAll={true}
                    maxH={"300px"}
                />
            </Box>}
            {isEconomicActivity && <Box display={"flex"}>
                <MultiSelectMenu
                    label="Actividades Económicas"
                    options={economicActivities}
                    buttonClassName={"button-style-chart-filter-container"}
                    value={formik.values.economicActivityList}
                    onChange={onChangeEconomicActivitiesList}
                    isDisableButtonMenu={isLoading}
                    loading={isLoading}
                    isFilterAll={true}
                    isFilterActive={true}
                    maxH={"400px"}
                    maxW={"500px"}
                />
            </Box>}
            {isCurrency && <Box display={"flex"} className="color-sudeban-icon-select">
                <SelectCommons
                    {...formik.getFieldProps("currencyId")}
                    style={{
                        border: "0.50px #3182CE solid",
                        color: "#2B6CB0",
                        fontSize: "12px",
                        lineHeight: "22px",
                        height: '24px',
                        cursor: 'pointer',
                        display: "flex"
                    }}
                    onChangeMethod={handleChangeCurrency}

                    options={currencies?.map(currency => {
                        return {
                            value: currency.currencyId,
                            description: currency.currency_code
                        }
                    })}
                    isDisabled={isLoading}
                />
            </Box>}
            {isReload && <Box display={"flex"}>
                <IconButton
                    icon={<AiOutlineSync />}
                    aria-label="Recargar información"
                    h="24px"
                    w="32px"
                    variant="outline"
                    borderRadius="6px"
                    border="0.50px #3182CE solid"
                    color="#3182CE"
                    onClick={(event: any) => formik.handleSubmit(event)}
                    isDisabled={isLoading}
                    className="hover-disabled"
                />
            </Box>}
            {isReset && <Box display={"flex"}>
                <IconButton
                    icon={<AiOutlineSync />}
                    aria-label="Recargar información"
                    h="24px"
                    w="32px"
                    variant="outline"
                    borderRadius="6px"
                    border="0.50px #3182CE solid"
                    color="#3182CE"
                    onClick={(event: any) => {
                        formik.resetForm()
                        setStateDate([{
                            startDate: parseISO(initialValues.from || ""),
                            endDate: parseISO(initialValues.to || ""),
                            key: 'selection'
                        }])
                        formik.handleSubmit(event)
                    }}
                    isDisabled={isLoading}
                    className="hover-disabled"
                />
            </Box>}
            {isDonwload && <Box display={"flex"}>
                <IconButton
                    icon={<DownloadIcon />}
                    aria-label="Reload Info"
                    h="24px"
                    w="32px"
                    variant="outline"
                    borderRadius="6px"
                    border="0.50px #3182CE solid"
                    color="#3182CE"
                    isDisabled={isLoading}
                    className="hover-disabled"
                    onClick={() => {
                        // remover estilos de animated para que descargue bien la imagen
                        const transaccionName = transactionTypes.find(x => x.transactionTypeId === transactionTypeSelect);

                        if (refCard.current?.children) {
                            for (let i = 0; i < refCard.current.children.length; i++) {
                                refCard.current.children[i].classList.remove('animate__animated', 'animate__fadeIn', 'animate__normal')
                            }
                            for (let i = 0; i < refCard.current.children[0].childNodes.length; i++) {
                                refCard.current.children[0].childNodes[i].classList.remove('animate__animated', 'animate__fadeIn', 'animate__normal')
                            }
                        }
                        exportComponentAsPNG(
                            refCard,
                            { fileName: `${titleCard?.replace(/[.\s]/g, '_')} ${transaccionName?.description.replace(/[.\s]/g, '_')}_${moment.utc().format('YYYY_MM_DD')}` }
                        )
                    }}
                />
            </Box>}
            {isDownloadFiles && <Box id={"chartFilterClient"} display={"flex"}>
                <DownloadFilesChart items={itemsDownload} loading={loadingButton} />
            </Box>}
        </SimpleGrid>
    )
}
