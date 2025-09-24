import { setParamsModalDetailLayer, setParamsModalTotalsLayer } from '@/store/slices/currencyAllocation/layerDetail/actions';
import { useAppDispatch, useAppSelector } from '@/store/slices/hooks/hookStore';
import { Box, Flex, useDisclosure } from '@chakra-ui/react';
import { LayerCardNew } from '../commons/LayerCardNew';
import { layerConfigs } from '../utils/helpers';
import { LayerDetailModal } from './LayerDetailModal';
import { LayerTotalsModal } from './LayerTotalsModal';
import { initialParamsModalDetailLayer, initialParamsModalTotalsLayer } from '@/store/slices/currencyAllocation/layerDetail/initialState';

const ComplianceCardsLayers = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const { isOpen: isOpenTotals, onOpen: onOpenTotals, onClose: onCloseTotals } = useDisclosure();
    const { complianceDetailByLayerExchangeDesk, complianceByLayerFxDeskFilter, selectedTransactionLayer } = useAppSelector(state => state.currencyAllocation);
    const dispatch = useAppDispatch();

    const viewClientModalLayers = (id: string, subtitle: string, bg: string) => {
        onCloseTotals()

        const formatParams = {
            ...initialParamsModalDetailLayer,
            ...complianceByLayerFxDeskFilter,
            layer: id
        }

        dispatch(setParamsModalDetailLayer({
            ...formatParams,
            subtitle,
            title: `Detalle de cumplimiento para la asignación de divisas - ${selectedTransactionLayer.description}.`,
            bg
        }))

        onOpen();
    }

    // @ts-expect-error: el id lo quitare en otro momento
    const viewClientModalTotalLayers = (id: string, subtitle: string, bg: string, compliance: boolean) => {
        onClose()

        const formatParams = {
            ...initialParamsModalTotalsLayer,
            ...complianceByLayerFxDeskFilter,
            compliance
        }

        dispatch(setParamsModalTotalsLayer({
            ...formatParams,
            indexPage: 0,
            title: `Detalle de cumplimiento para la asignación de divisas - ${selectedTransactionLayer.description}.`,
            subtitle,
            bg
        }))

        onOpenTotals();
    }

    const layerCompliantTotals = {
        ...complianceDetailByLayerExchangeDesk.summary.compliant,
        layer: "Total cumplen",
        bg: "#48BB78"
    };

    const layerNonCompliantTotals = {
        ...complianceDetailByLayerExchangeDesk.summary.nonCompliant,
        layer: "Total no cumplen SENIAT",
        bg: "#F56565"
    };

    return (
        <Box>
            <Flex gap={"20px"} mb={"20px"} flexWrap={"wrap"}>
                {layerConfigs.map(({ name, bg }) => {
                    const matchedLayer = complianceDetailByLayerExchangeDesk.layers.find(layer => layer.layer === name);

                    if (!matchedLayer) return null;

                    return (
                        <LayerCardNew key={name} layer={{ ...matchedLayer, bg }} modalClick={viewClientModalLayers} />
                    );
                })}
            </Flex>

            <Flex gap={"20px"} flexWrap={"wrap"}>
                <LayerCardNew
                    layer={layerCompliantTotals}
                    isTotals={true}
                    modalClick={(id, title, bg) => viewClientModalTotalLayers(id, title, bg, true)}
                />
                <LayerCardNew
                    layer={layerNonCompliantTotals}
                    isTotals={true}
                    modalClick={(id, title, bg) => viewClientModalTotalLayers(id, title, bg, false)}
                />
            </Flex>
            <LayerDetailModal isOpen={isOpen} onClose={() => {
                onClose()
                dispatch(setParamsModalDetailLayer(initialParamsModalDetailLayer))
            }} />
            <LayerTotalsModal isOpen={isOpenTotals} onClose={() => {
                onCloseTotals()
                dispatch(setParamsModalTotalsLayer(initialParamsModalTotalsLayer))
            }} />
        </Box>
    )
}

export default ComplianceCardsLayers
