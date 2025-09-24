import React from 'react';
import { Box, Text, Flex, Grid, Button } from '@chakra-ui/react';
import DetailsMoreIcon from './DetailsMoreIcon';
import IconCardLayer from '../../assets/IconCardLayer';

// Nuevos tipos basados en tu estructura de datos
type ComplianceData = {
    clientCount: number;
    percentage: number;
    amount: number;
    counterValueBs: number;
};

type LayerData = {
    layer: string;
    description?: string;
    clientCount: number;
    amount: number;
    compliant?: ComplianceData;
    nonCompliant?: ComplianceData;
    percentage: number;
    counterValueBs: number;
    bg: string;
};

type StatBoxProps = {
    label: string;
    value: string | number;
    currency?: string;
    currencyColor?: string;
    percentage?: string | number;
    percentageColor?: string;
};

type GroupSectionProps = {
    label: string;
    color: string;
    data: ComplianceData;
};

export type LayerCardProps = {
    layer: LayerData;
    isTotals?: boolean;
    modalClick?: (id: string, title: string, bg: string) => void;
};

// Componente para mostrar valor estadístico
export const StatBox: React.FC<StatBoxProps> = ({ label, value, currency, currencyColor, percentage, percentageColor }) => (
    <Flex direction="column" align="center" p={2} fontSize="sm" border="1px solid #A7B0BC">
        <Text fontWeight="bold" color="#54595F" fontSize={"xs"}>
            {label}
        </Text>
        <Text fontWeight="bold" fontSize={"md"} color="#333">
            {currency && <Text as="span" mr={"5px"} color={currencyColor}>{currency}</Text>}
            {value}
            {percentage && <Text as="span" ml={"5px"} p={"2px 5px"} fontSize={"xs"} borderRadius={"5px"} bg={percentageColor} color={"white"}>{percentage}</Text>}
        </Text>
    </Flex>
);

// Componente para mostrar sección "cumplen" o "no cumplen"
export const GroupSection: React.FC<GroupSectionProps> = ({ label, color, data }) => {
    return (
        <Box rounded="md">
            <Text
                p={1}
                bg={"#CBD5E0"}
                border={"1px solid var(--gray-400, #A0AEC0);"}
                textTransform={"initial"}
                color="#54595F"
                textAlign="center" fontSize="md" fontWeight="700"
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
                gap={"10px"}
            >
                <IconCardLayer fill={color} />
                {label}
            </Text>
            <Grid templateColumns="repeat(2, 1fr)" textAlign="center">
                <StatBox
                    label="Cantidad total clientes"
                    value={data.clientCount.toLocaleString("es-VE", {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0
                    })}
                />
                <StatBox
                    label="% Asignación"
                    value={
                        `${data.percentage === 0
                            ? "0"
                            : data.percentage.toLocaleString("es-VE", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            })
                        } %`}
                />
            </Grid>

            <Grid templateColumns="repeat(2, 1fr)" textAlign="center">
                <StatBox label="Monto" currency='USD' currencyColor='#48BB78' value={
                    data.amount === 0
                        ? "0"
                        : data.amount.toLocaleString("es-VE", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })
                } />
                <StatBox label="Contravalor VES" currency='VES' currencyColor='#2B73A3' value={
                    data.counterValueBs === 0
                        ? "0"
                        : data.counterValueBs.toLocaleString("es-VE", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })
                } />
            </Grid>
        </Box>
    );
};

// Componente principal de la tarjeta
export const LayerCardNew: React.FC<LayerCardProps> = ({ layer, isTotals = false, modalClick }) => (
    <Box flex={1} bg="white" shadow="md" rounded="md" background={"#EDF4FB"} border={"1px solid var(--gray-300, #CBD5E0)"}>
        <Button
            width={"100%"}
            textAlign="center"
            fontWeight="bold"
            color="white"
            bg={layer.bg}
            p={2}
            borderRadius="md"
            borderBottomRadius={"none"}
            onClick={() => modalClick?.(layer.layer.split(" ")[1], layer.layer, layer.bg)}
            _hover={{ bg: "#91a5c0" }}
        >
            {layer.layer}
            <DetailsMoreIcon />
        </Button>


        {
            (layer?.nonCompliant && layer?.compliant) && !isTotals ? (
                <>
                    <GroupSection label="Cumplen" color="#48BB78" data={layer.compliant} />
                    <GroupSection label="No cumplen" color="#F56565" data={layer.nonCompliant} />

                    <Text
                        bg={"#CBD5E0"}
                        border={"1px solid var(--gray-400, #A0AEC0);"}
                        color="#54595F"
                        textAlign="center"
                        fontWeight="700"
                        p={1}
                        fontSize={"md"}>
                        Total
                    </Text>
                    <Grid templateColumns="repeat(2, 1fr)" textAlign="center" borderBottom="1px solid var(--gray-400, #A0AEC0)" borderRadius={"md"}>
                        <StatBox
                            label="Cantidad total clientes"
                            value={layer.clientCount.toLocaleString("es-VE", {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 0,
                            })}
                        />

                        <StatBox
                            label="Total porcentaje"
                            value={
                                layer.percentage === 0
                                    ? "0%"
                                    : layer.percentage === 100
                                        ? "100%"
                                        : `${layer.percentage.toLocaleString("es-VE", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}%`
                            }
                        />

                        <StatBox
                            label="Monto"
                            currency="USD"
                            currencyColor="#48BB78"
                            value={
                                layer.amount === 0
                                    ? "0"
                                    : layer.amount.toLocaleString("es-VE", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })
                            }
                        />

                        <StatBox
                            label="Contravalor"
                            currency="VES"
                            currencyColor="#2B73A3"
                            value={
                                layer.counterValueBs === 0
                                    ? "0"
                                    : layer.counterValueBs.toLocaleString("es-VE", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })
                            }
                        />
                    </Grid>
                </>
            ) : (
                <Grid templateColumns="repeat(3, 1fr)" textAlign="center"
                    borderBottom={"1px solid var(--gray-400, #A0AEC0);"}
                    borderLeft={"1px solid var(--gray-400, #A0AEC0);"}
                    borderTop={"1px solid var(--gray-400, #A0AEC0);"}>
                    <StatBox
                        label="Cantidad total clientes"
                        value={layer.clientCount.toLocaleString("es-VE", {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0,
                        })}  
                    />

                    <StatBox
                        label="Monto"
                        currency="USD"
                        currencyColor="#48BB78"
                        value={
                            layer.amount === 0
                                ? "0"
                                : layer.amount.toLocaleString("es-VE", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })
                        }
                        percentage={
                            layer.percentage === 0
                                ? "0%"
                                : layer.percentage >= 100
                                    ? "100%"
                                    : `${layer.percentage.toLocaleString("es-VE", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}%`
                        }
                        percentageColor={layer.bg}
                    />

                    <StatBox
                        label="Contravalor"
                        currency="VES"
                        currencyColor="#2B73A3"
                        value={
                            layer.counterValueBs === 0
                                ? "0"
                                : layer.counterValueBs.toLocaleString("es-VE", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })
                        }
                    />
                </Grid>
            )
        }
    </Box>
);