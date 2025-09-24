import useBreadcrumbTitle from "@/hooks/useBreadcrumbTitle";
import useDevice from "@/hooks/useDevice";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Search2Icon } from "@chakra-ui/icons";
import { Box, Button, FormControl, FormLabel, Grid, GridItem, Input, Spinner } from "@chakra-ui/react";
import { useRef, useState } from "react";
import Breadcrumbs from "../../components/Commons/Breadcrumbs/Breadcrumbs";
import { ChartCard } from "@/shared/components/ChartCard";
import ComplianceDetailByLayerExchangeDesk from "./components/ComplianceDetailByLayerExchangeDesk/ComplianceDetailByLayerExchangeDesk";
import ComplianceDetailStatCards from "./components/ComplianceDetailByLayerExchangeDesk/ComplianceDetailStatCards";
import { ComplianceStatsByAllocation } from "./components/ComplianceStatsByAllocation/ComplianceStatsByAllocation";
import { EconomicActivity } from "./components/EconomicActivity/EconomicActivity";
import { FilterForeignExchangeAllocation } from "./components/FilterForeignExchangeAllocation";
import { MarketRulesStats } from "./components/MarketRulesStats/MarketRulesStats";
import { TopBankAllocations } from "./components/TopBankAllocations/TopBankAllocations";
import { MdDownload } from "react-icons/md";
import { getLayerExcel } from "@/store/slices/currencyAllocation/currencyAllocationThunks";
import { setLoadingComplianceDetailByLayerExchangeDeskExcel } from "@/store/slices/currencyAllocation/layerDetail/actions";
import ExchangeRateCurrencies from "../../components/Commons/ExchangeRateCurrencies/ExchangeRateCurrencies";

export const ForeignExchangeAllocation = () => {
    const dispatch = useAppDispatch();
    useBreadcrumbTitle("Resumen Seniat");
    const { isMobile } = useDevice();
    const refCard1 = useRef<HTMLDivElement>(null);
    const { selectedTransactionLayer, complianceByLayerFxDeskFilter, currencyAllocationBanks, loadingComplianceDetailByLayerExchangeDesk, loadingCurrencyAllocationBanks, loadingComplianceDetailByLayerExchangeDeskExcel } = useAppSelector(state => state.currencyAllocation);
    const loadingExcel = loadingComplianceDetailByLayerExchangeDesk || loadingCurrencyAllocationBanks || loadingComplianceDetailByLayerExchangeDeskExcel;
    
    const [showComponent, setShowComponent] = useState({
        ComplianceDetailByLayerExchangeDesk: true,
        ComplianceStatsByAllocation: true,
        TopBankAllocations: true,
        MarketRulesStats: true,
        EconomicActivity: true
    });

    const TITLE_COMPLIANCE_DETAIL = `Detalle de cumplimiento para asignación de divisas por capas - ${selectedTransactionLayer.description}.`;
    const TITLE_COMPLIANCE_STATS = `Gráfica de cumplimiento - Asignación por ${selectedTransactionLayer.description.toLocaleLowerCase()}.`;
    const TITLE_MARKET_RULES = `Gráfica de cumplimiento de criterios - Asignación por ${selectedTransactionLayer.description.toLocaleLowerCase()}.`;
    const TITLE_TOP_BANKS = `Entidades bancarias con mayor asignación por ${selectedTransactionLayer.description.toLocaleLowerCase()}.`;
    const TITLE_ECONOMIC_ACTIVITY = `Asignaciones de divisas por actividad económica para ${selectedTransactionLayer.description.toLocaleLowerCase()}.`;

    const filterComponents = (filterSearch: string) => {
        const filtros = [
            { component: 'ComplianceDetailByLayerExchangeDesk', title: TITLE_COMPLIANCE_DETAIL },
            { component: 'ComplianceStatsByAllocation', title: TITLE_COMPLIANCE_STATS },
            { component: 'MarketRulesStats', title: TITLE_MARKET_RULES },
            { component: 'TopBankAllocations', title: TITLE_TOP_BANKS },
            { component: 'EconomicActivity', title: TITLE_ECONOMIC_ACTIVITY }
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

    const generateNewExcel = () => {
        dispatch(
            getLayerExcel({
                ...complianceByLayerFxDeskFilter,
                bankingEntities: currencyAllocationBanks.map(e => Number(e.bankingEntityId)),
                title: TITLE_COMPLIANCE_DETAIL,
                setLoadingButton: setLoadingComplianceDetailByLayerExchangeDeskExcel
            })
        )
    }

    return (
        <Grid
            className="animate__animated animate__fadeIn animate__normal"
            px={isMobile ? 2 : 6}
            gap={"24px"}
            mb={"24px"}
        >
            <Breadcrumbs url={"/dashboard"} titleLink={"Gráficos"} titleHeader={"Resumen Seniat"} className="mt8 ml0" mb={"0px"} />
            <GridItem>
                <ExchangeRateCurrencies />
            </GridItem>
            <GridItem borderY={"1px solid #CBD5E0"} py={"24px"}>
                <FilterForeignExchangeAllocation />
            </GridItem>
            <GridItem>
                {/* Filtro */}
                <GridItem display={'flex'} justifyContent={'space-between'} alignItems={'flex-end'} flexWrap={"wrap"} gap={'16px'}>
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
                    <Box> 
                        <Button
                            borderRadius={6}
                            bg={"#3CAC78"}
                            color={"white"}
                            padding={"0px 34px"}
                            css={{
                                ':hover': {
                                    background: '#35b87b',
                                    cursor: 'pointer'
                                },
                                ':disabled': {
                                    ':hover': {
                                        background: '#35b87b'
                                    }
                                }
                            }}
                            isDisabled={loadingExcel || currencyAllocationBanks.length === 0}
                            rightIcon={loadingExcel ? <Spinner size='sm' /> : <MdDownload fontSize={"20px"} />}
                            onClick={() => {
                                generateNewExcel()
                            }}
                        >
                            Generar archivo de capas
                        </Button>
                    </Box>
                </GridItem>
            </GridItem>

            <GridItem
                ref={refCard1}
            >
                {
                    showComponent.ComplianceDetailByLayerExchangeDesk &&
                    <Box>
                        <ComplianceDetailStatCards />
                        <ChartCard
                            bg="linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"
                            height="100%"
                            paddingBody={isMobile ? "0px 12px 12px 12px" : "0px 32px 32px 32px"}
                            marginBody="0px"
                            chartPage={
                                <ComplianceDetailByLayerExchangeDesk refCard={refCard1} title={TITLE_COMPLIANCE_DETAIL} />
                            }
                        />
                    </Box>
                }
            </GridItem>
            <GridItem>
                {
                    showComponent.ComplianceStatsByAllocation &&
                    <ChartCard
                        bg="linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"
                        height="100%"
                        width="100%"
                        paddingBody="0px 32px 32px 32px"
                        marginBody="0px"
                        chartPage={
                            <ComplianceStatsByAllocation title={TITLE_COMPLIANCE_STATS} />
                        }
                    />
                }
            </GridItem>
            <GridItem>
                {
                    showComponent.MarketRulesStats &&
                    <ChartCard
                        bg="linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"
                        height="100%"
                        width="100%"
                        paddingBody="0px 32px 32px 32px"
                        marginBody="0px"
                        chartPage={
                            <MarketRulesStats title={TITLE_MARKET_RULES} />
                        }
                    />
                }
            </GridItem>
            <GridItem>
                {
                    showComponent.TopBankAllocations &&
                    <ChartCard
                        bg="linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"
                        height="100%"
                        width="100%"
                        paddingBody="0px 32px 32px 32px"
                        marginBody="0px"
                        chartPage={
                            <TopBankAllocations title={TITLE_TOP_BANKS} />
                        }
                    />
                }
            </GridItem>
            <GridItem>
                {
                    showComponent.EconomicActivity &&
                    <ChartCard
                        bg="linear-gradient(180deg, #FFF 0%, #EEF9FF 98.96%)"
                        height="100%"
                        width="100%"
                        paddingBody="0px 32px 32px 32px"
                        marginBody="0px"
                        chartPage={
                            <EconomicActivity title={TITLE_ECONOMIC_ACTIVITY} />
                        }
                    />
                }
            </GridItem>
        </Grid>
    )
}