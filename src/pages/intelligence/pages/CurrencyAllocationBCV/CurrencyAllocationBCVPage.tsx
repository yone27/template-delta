import useBreadcrumbTitle from "@/hooks/useBreadcrumbTitle";
import useDevice from "@/hooks/useDevice";
import { getBankRateComparisonBCV } from "@/store/slices/currencyAllocationBCV/bankRateComparisonBCVSlice/thunks";
import { getCurrencyAllocationComparisonBCV } from "@/store/slices/currencyAllocationBCV/currencyAllocationComparisonBCV/thunks";
import { getCurrencyLayerAllocation } from "@/store/slices/currencyAllocationBCV/currencyLayerAllocation/thunks";
import { getCurrencyLayerInterventionComparisonBCV } from "@/store/slices/currencyAllocationBCV/currencyLayerInterventionComparisonBCV/thunks";
import { useAppSelector } from "@/store/slices/hooks/hookStore";
import { Search2Icon } from "@chakra-ui/icons";
import { Box, Button, Divider, FormControl, FormLabel, Grid, GridItem, Input } from "@chakra-ui/react";
import { useRef, useState } from "react";
import Breadcrumbs from "../../components/Commons/Breadcrumbs/Breadcrumbs";
import ExchangeRateCurrencies from "../../components/Commons/ExchangeRateCurrencies/ExchangeRateCurrencies";
import { capitalizeFirstLetter } from "@/shared/utils/helpers";
import { ChartCard } from "@/shared/components/ChartCard";
import { BankRateComparisonBCV } from "./components/BankRateComparisonBCV/BankRateComparisonBCV";
import { CurrencyAllocationComparisonBCV } from "./components/CurrencyAllocationComparisonBCV/CurrencyAllocationComparisonBCV";
import { CurrencyLayerAllocation } from "./components/CurrencyLayerAllocation/CurrencyLayerAllocation";
import { CurrencyLayerInterventionComparisonBCV } from "./components/CurrencyLayerInterventionComparisonBCV/CurrencyLayerInterventionComparisonBCV";
import { FilterCurrencyAllocationBCV } from "./components/FilterCurrencyAllocationBCV";

export const CurrencyAllocationBCVPage = () => {
    useBreadcrumbTitle("Resumen BCV");
    const { loadingCurrencyAllocationComparisonBCV,
        loadingBankRateComparisonBCV,
        loadingCurrencyLayerInterventionComparisonBCV,
        loadingCurrencyLayerAllocation,
        selectedCurrencyAllocationBCV } = useAppSelector(state => state.currencyAllocationBCV);
    const { isMobile } = useDevice();
    const refCard1 = useRef<HTMLDivElement>(null);
    const refCard2 = useRef<HTMLDivElement>(null);
    const refCard3 = useRef<HTMLDivElement>(null);
    const refCard4 = useRef<HTMLDivElement>(null);
    const [showComponent, setShowComponent] = useState({
        CurrencyAllocationComparisonBCV: true,
        BankRateComparisonBCV: true,
        BankLayerInterventionComparisonBCV: true,
        CurrencyLayerAllocation: true,
    });

    const CURRENCY_ALLOCATION_COMPARISON_BCV = `Comparación de asignaciones de divisas por mesa de cambio e intervención cambiaria.`;
    const BANK_RATE_COMPARISON_BCV = `Comparación de ${selectedCurrencyAllocationBCV.description.toLocaleLowerCase()} por institución bancaria.`;
    const BANK_LAYER_INTERVENTION_COMPARISON = `${capitalizeFirstLetter(selectedCurrencyAllocationBCV.description)} por capas y principales bancos.`;
    const CURRENCY_LAYER_ALLOCATION = `Asignaciones de divisas por capas en ${selectedCurrencyAllocationBCV.description.toLocaleLowerCase()}.`;

    const filterComponents = (filterSearch: string) => {
        const filtros = [
            { component: 'CurrencyAllocationComparisonBCV', title: CURRENCY_ALLOCATION_COMPARISON_BCV },
            { component: 'BankRateComparisonBCV', title: BANK_RATE_COMPARISON_BCV },
            { component: 'BankLayerInterventionComparisonBCV', title: BANK_LAYER_INTERVENTION_COMPARISON },
            { component: 'CurrencyLayerAllocation', title: CURRENCY_LAYER_ALLOCATION },
        ];
        const resultadosFiltro = filtros.filter(filtro =>
            filtro.title.toLocaleLowerCase().includes(filterSearch.toLocaleLowerCase()) ||
            filtro.component.toLocaleLowerCase().includes(filterSearch.toLocaleLowerCase())
        );

        const newShow: any = {};
        Object.keys(showComponent).forEach(compKey => {
            newShow[compKey] = resultadosFiltro.some(resultado => resultado.component === compKey);
        });

        setShowComponent(newShow);
    };

    const methodCalls = [
        {
            callMethod: getCurrencyAllocationComparisonBCV,
            chartComponent: 'getCurrencyAllocationComparisonBCV',
            loadingComponent: loadingCurrencyAllocationComparisonBCV,
        },
        {
            callMethod: getBankRateComparisonBCV,
            chartComponent: 'getBankRateComparisonBCV',
            loadingComponent: loadingBankRateComparisonBCV,
        },
        {
            callMethod: getCurrencyLayerInterventionComparisonBCV,
            chartComponent: 'getCurrencyLayerInterventionComparisonBCV',
            loadingComponent: loadingCurrencyLayerInterventionComparisonBCV,
        },
        {
            callMethod: getCurrencyLayerAllocation,
            chartComponent: 'getCurrencyLayerAllocation',
            loadingComponent: loadingCurrencyLayerAllocation,
        },
    ]

    return (
        <Grid
            px={isMobile ? 2 : 6}
            gap={"24px"}
            mb={"24px"}
        >
            <Breadcrumbs url={"/dashboard"} titleLink={"Gráficos"} titleHeader={"Resumen BCV"} className="mt8 ml0 position-relative" mb={"0px"} />

            <GridItem>
                <ExchangeRateCurrencies />
            </GridItem>

            <GridItem>
                <FilterCurrencyAllocationBCV methodCalls={methodCalls} />
            </GridItem>

            <GridItem>
                <Divider
                    width="100%"
                    border="1px #CBD5E0 solid"
                    boxSizing="border-box"
                    display={"block"}
                    mb={"24px"}
                />
                {/* Filtro */}
                <GridItem display={'flex'}>
                    <Box mr={"16px"} display={'flex'} alignItems={'flex-end'} gap={'16px'}>
                        <FormControl>
                            <FormLabel variant="subTitleCreate">
                                Buscar
                            </FormLabel>
                            <Input
                                bg={"white"}
                                placeholder="Buscar"
                                variant="readonly"
                                mr={'15px'}
                                onChange={(e) => {
                                    filterComponents(e.target.value);
                                }}
                            />
                        </FormControl>
                        <Button
                            className='commons-btn primary mr0'
                            leftIcon={<Search2Icon />}
                        >
                        </Button>
                    </Box>
                </GridItem>
            </GridItem>
            {
                showComponent.CurrencyAllocationComparisonBCV &&
                <GridItem ref={refCard1} background={"linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"}>
                    <Box>
                        <ChartCard
                            bg="linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"
                            height="100%"
                            paddingBody={isMobile ? "0px 12px 12px 12px" : "0px 32px 32px 32px"}
                            marginBody="0px"
                            chartPage={
                                <CurrencyAllocationComparisonBCV title={CURRENCY_ALLOCATION_COMPARISON_BCV} refCard={refCard1} />
                            }
                        />
                    </Box>
                </GridItem>
            }
            {
                showComponent.BankRateComparisonBCV &&
                <GridItem ref={refCard2} background={"linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"}>
                    <Box>
                        <ChartCard
                            bg="linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"
                            height="100%"
                            paddingBody={isMobile ? "0px 12px 12px 12px" : "0px 32px 32px 32px"}
                            marginBody="0px"
                            chartPage={
                                <BankRateComparisonBCV title={BANK_RATE_COMPARISON_BCV} refCard={refCard2} />
                            }
                        />
                    </Box>
                </GridItem>
            }
            {
                showComponent.BankLayerInterventionComparisonBCV &&
                <GridItem ref={refCard3} background={"linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"}>
                    <Box>
                        <ChartCard
                            bg="linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"
                            height="100%"
                            paddingBody={isMobile ? "0px 12px 12px 12px" : "0px 32px 32px 32px"}
                            marginBody="0px"
                            chartPage={
                                <CurrencyLayerInterventionComparisonBCV title={BANK_LAYER_INTERVENTION_COMPARISON} refCard={refCard3} />
                            }
                        />
                    </Box>
                </GridItem>
            }

            {
                showComponent.CurrencyLayerAllocation &&
                <GridItem ref={refCard4} background={"linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"}>
                    <Box>
                        <ChartCard
                            bg="linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"
                            height="100%"
                            paddingBody={isMobile ? "0px 12px 12px 12px" : "0px 32px 32px 32px"}
                            marginBody="0px"
                            chartPage={
                                <CurrencyLayerAllocation title={CURRENCY_LAYER_ALLOCATION} refCard={refCard4} />
                            }
                        />
                    </Box>
                </GridItem>
            }
        </Grid>
    )
}
