import { useAppSelector } from "@/store/slices/hooks/hookStore";
import { SimpleGrid } from "@chakra-ui/react";
import { FaDollarSign, FaUniversity, FaUser } from "react-icons/fa";
import { GoPerson } from "react-icons/go";
import { HiOfficeBuilding } from "react-icons/hi";
import StatCard from "../commons/StatCard";
import { numberFormat } from "../utils/helpers";

const ComplianceDetailStatCards = () => {
    const {
        complianceDetailByLayerExchangeDesk,
        loadingComplianceDetailByLayerExchangeDesk,
        loadingCurrencyAllocationBanks,
    } = useAppSelector((state) => state.currencyAllocation);

    const loading = loadingComplianceDetailByLayerExchangeDesk || loadingCurrencyAllocationBanks;

    const layers = complianceDetailByLayerExchangeDesk.layers.filter(layer => layer.layer !== "Capa 4") || [];
    const bankingEntities = complianceDetailByLayerExchangeDesk.bankingEntities
        .filter(entity => entity.id)
        .map(entity => entity.id) || [];

    const isEmptyData = layers.every(
        (layer) => layer.clientCount === 0 && layer.amount === 0
    );

    const statData = [
        {
            icon: FaUser,
            label: "Cantidad total de clientes",
            amount: numberFormat(0, 0)(complianceDetailByLayerExchangeDesk?.summary?.totalClients),
            textAlignAmount: "center" as const,
        },
        {
            icon: FaUniversity,
            label: "Entidades bancarias que participan",
            amount: numberFormat(0, 0)(bankingEntities.length),
            textAlignAmount: "center" as const,
        },
        {
            icon: GoPerson,
            label: "Total asignado naturales",
            amount: numberFormat(2, 2)(complianceDetailByLayerExchangeDesk.summary.totalNaturalAmount),
            counter: numberFormat(2, 2)(complianceDetailByLayerExchangeDesk.summary.totalNaturalCounterValueBs),
            currency: "USD",
            counterCurrency: "VES",
        },
        {
            icon: HiOfficeBuilding,
            label: "Total asignado jurídicos",
            amount: numberFormat(2, 2)(complianceDetailByLayerExchangeDesk.summary.totalBusinessAmount),
            counter: numberFormat(2, 2)(complianceDetailByLayerExchangeDesk.summary.totalBusinessCounterValueBs),
            currency: "USD",
            counterCurrency: "VES",
        },
        {
            icon: FaDollarSign,
            label: "Monto total asignado",
            amount: numberFormat(2, 2)(complianceDetailByLayerExchangeDesk?.summary?.totalAmount),
            counter: numberFormat(2, 2)(complianceDetailByLayerExchangeDesk?.summary?.totalCounterValueBs),
            currency: "USD",
            counterCurrency: "VES"
        },
    ];

    return (
        <SimpleGrid 
            columns={[1, 2, 3, 4, 5]} 
            spacing={4} 
            mb="24px"
        >
            {statData.map((item, index) => (
                <StatCard key={index} {...item} isLoading={loading} isEmpty={isEmptyData} />
            ))}
        </SimpleGrid>
    );
};

export default ComplianceDetailStatCards;
