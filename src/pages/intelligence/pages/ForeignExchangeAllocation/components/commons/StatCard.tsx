import { SpinnerLoading } from '@/pages/intelligence/components';
import { Box, Flex, Icon, Text } from '@chakra-ui/react';
import { IconType } from 'react-icons';


interface StatCardProps {
    icon?: IconType;
    label: string;
    amount: string | number;
    counter?: string | number;
    currency?: string;
    counterCurrency?: string;
    isLoading?: boolean;
    isEmpty?: boolean;
    textAlignAmount?: "left" | "center" | "right";
    alignCurrencyAmount?: "left" | "center" | "right";
}

const StatCard: React.FC<StatCardProps> = ({
    icon,
    label,
    amount,
    counter,
    currency,
    counterCurrency,
    isLoading = false,
    isEmpty = false,
    textAlignAmount = "left",
    alignCurrencyAmount = "left",
}) => {
    return (
        <Box
            bg="#F1F9FF"
            boxShadow="md"
            borderRadius="md"
            p={4}
            textAlign="center"
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
        >

            {isLoading ? (
                <SpinnerLoading minHeight={"auto"} text="Obteniendo información..." />
            ) : (
                <>
                    {isEmpty ? (
                        <Flex align="baseline" gap={1} mt={1}>
                            <Text fontSize="16px" fontWeight="700" lineHeight={"24px"} fontFamily={"Roboto"} fontStyle={"normal"} color="#A0AEC0">
                                No hay información disponible.
                            </Text>
                        </Flex>
                    ) : (
                        <Flex direction="column" gap={1.5}>
                            <Flex align="center" justifyContent={"center"}>
                                {icon && <Icon as={icon} boxSize={6} color="blue.500" />}
                            </Flex>
                            <Text fontSize="md" fontWeight={700} color="#54595F" flex={1}>
                                {label}
                            </Text>

                            <Text
                                fontSize="xl"
                                fontWeight="bold"
                                textAlign={textAlignAmount}
                                flex={1}
                                alignSelf={alignCurrencyAmount}
                                display={"flex"}
                                alignItems={"center"}
                                justifyContent={"center"}
                                flexWrap={"wrap"}
                                textOverflow={"ellipsis"}
                                overflow={"hidden"}
                                whiteSpace={"nowrap"}
                            >
                                {
                                    currency &&
                                    <b style={{ fontWeight: "bold", color: "#48BB78", paddingRight: "4px" }}>{currency}</b>
                                }
                                {amount}
                            </Text>

                            {counter && (
                                <Box textAlign="left" borderTop={"0.5px solid #A0AEC0"} pt={2} flex={1}>
                                    <Text fontSize="sm" fontWeight={600} color="#54595F" mb={1}>
                                        Contravalor
                                    </Text>
                                    <Text fontSize="lg" fontWeight="bold" color="#54595F">
                                        {
                                            counterCurrency &&
                                            <b style={{ fontWeight: "bold", color: "#2B73A3", paddingRight: "4px" }}>{counterCurrency}</b>
                                        }
                                        {counter}
                                    </Text>
                                </Box>
                            )}
                        </Flex>
                    )}
                </>
            )}
        </Box >
    );
};

export default StatCard;
