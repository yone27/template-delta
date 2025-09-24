import { Flex } from "@chakra-ui/react"
import ChartCard from "../commons/ChartCard"
import { useAppSelector } from "@/store/slices/hooks/hookStore";

const ForeignCurrencyComplianceCharts = () => {
    const { complianceDetailByLayerExchangeDesk, selectedTransactionLayer } = useAppSelector(state => state.currencyAllocation);

    // Grafico 1
    const layeredComplianceAllocationPercentage = complianceDetailByLayerExchangeDesk.layers
        .filter((layer) => layer.layer !== "Capa 4")
        .flatMap((layer) => {
            const { layer: layerName, compliant, nonCompliant } = layer;

            return [
                {
                    value: compliant.amount,
                    percentage: compliant.percentage,
                    counterValueBs: compliant.counterValueBs,
                    name: `${layerName}/Cumplen`
                },
                {
                    value: nonCompliant.amount,
                    percentage: nonCompliant.percentage,
                    counterValueBs: nonCompliant.counterValueBs,
                    name: `${layerName}/No Cumplen`
                }
            ];
        });

    // Grafico 2
    const exchangeDeskLayerAllocation = complianceDetailByLayerExchangeDesk.layers
        .filter((layer) => layer.layer !== "Capa 4")
        .map((layer) => {
            return {
                value: layer.amount,
                percentage: layer.percentage,
                counterValueBs: layer.counterValueBs,
                name: layer.layer
            }
        });

    // Grafico 3
    const bankAllocationPercentage = complianceDetailByLayerExchangeDesk.bankingEntities
        .map((bank) => {
            return {
                value: bank.amount,
                percentage: bank.percentage,
                counterValueBs: bank.counterValueBs,
                name: bank.name
            }
        });

    return (
        <Flex gap={"20px"} flexWrap={"wrap"}>
            <ChartCard
                summary={layeredComplianceAllocationPercentage}
                idTransaction={1}
                currencyId={"840"}
                loading={false}
                title={`Porcentaje de asignación por ${selectedTransactionLayer.description.toLocaleLowerCase()}\n con detalle de cumplimiento\n por capas.`}
            />
            <ChartCard
                summary={exchangeDeskLayerAllocation}
                idTransaction={1}
                currencyId={"840"}
                loading={false}
                title={`Porcentaje de asignación por ${selectedTransactionLayer.description.toLocaleLowerCase()} según capas.`}
            />
            <ChartCard
                summary={bankAllocationPercentage}
                idTransaction={1}
                currencyId={"840"}
                loading={false}
                title={"Porcentaje de asignación por entidad bancaria."}
            />
        </Flex>
    )
}

export default ForeignCurrencyComplianceCharts