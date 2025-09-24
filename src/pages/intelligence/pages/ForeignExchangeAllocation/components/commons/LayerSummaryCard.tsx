import { TooltipFormatNames } from "@/pages/intelligence/components/Commons/Tootltip/TooltipFormatNames";
import { Box, Text } from "@chakra-ui/react";

type ValLegend = {
    count?: number,
    amount: number,
    countervalue: number,
    countOperations?: number,
    percentage: number,
    percentageFormat?: string,
}

interface Props {
    summary: ValLegend,
    color: string,
    name: string,
    subColor?: string,
    subtitle?: string,
    amountCurrency?: string;
    countervalueCurrency?: string,
    backgroundColor?: string,
    minH?: string,
    isPercentage?: boolean,
    height?: string,
    fontSizeSubtitle?: string,
    paddingTitle?: string,
    fontSizeTitle?: string
    dateRange?: string
    dateRangeColor?: string
    isBankSubtitle?: boolean
    minHTitle?: string
}

const LayerSummaryCard: React.FC<Props> = ({
    summary,
    color,
    subColor,
    subtitle,
    name,
    amountCurrency = "USD",
    countervalueCurrency = "VES",
    backgroundColor = "#F5F7FA",
    minH = "300px",
    isPercentage = true,
    height = "auto",    
    fontSizeSubtitle = "16px",
    paddingTitle = "10px",
    fontSizeTitle = "16px",
    dateRange,
    dateRangeColor = "#A0AEC0",
    isBankSubtitle = false,
    minHTitle = "auto",
}) => {
    return (
        <Box
            backgroundColor={backgroundColor}
            borderRadius="8px"
            overflow="hidden"
            width="100%"
            boxShadow="0 2px 8px rgba(0, 0, 0, 0.1)"
            border={"1px solid var(--gray-300, #CBD5E0)"}
            flex={1}
            display={"flex"}
            flexDirection={"column"}
            height={height}
        >
            <Box
                backgroundColor={color}
                padding={paddingTitle}
                color="white"
                fontWeight="bold"
                textAlign="center"
                fontSize={fontSizeTitle}
                minHeight={minHTitle}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
            >
                {name}
            </Box>

            {
                subtitle &&
                <Box
                    backgroundColor={subColor}
                    padding="5px"
                    color="white"
                    fontWeight="bold"
                    textAlign="center"
                >
                    {
                        isBankSubtitle && 
                        <Text>Entidad con mayor asignación: </Text>
                    }
                    {
                        TooltipFormatNames(
                            subtitle,
                            '#fff',
                            '',
                            1,
                            '14px',
                            0,
                            '',
                            '4px',
                            '',
                            '',
                            '',
                            'center',
                            '',
                            '',
                        )
                    }
                </Box>
            }

{
                dateRange &&
                <Box
                    backgroundColor={dateRangeColor}
                    padding="5px"
                    color="white"
                    fontWeight="bold"
                    textAlign="center"
                >
                    <Text>{dateRange}</Text>
                </Box>
            }

            <Box
                textAlign="center"
                fontSize="14px"
                minHeight={minH}
                display="flex"
                flexDirection="column"
                flex={1}
            >
                {
                    (summary?.countOperations !== undefined && summary?.countOperations !== null) && summary?.countOperations !== undefined && summary?.countOperations !== null ? (
                        <Box
                            borderTop="1px solid var(--gray-300, #CBD5E0)"
                            borderBottom="1px solid var(--gray-300, #CBD5E0)"
                            flex="1"
                            display="flex"
                            justifyContent="center"
                            flexDirection={["column", "row"]}
                        >
                            <Box
                                p="20px"
                                borderRight={["none", "1px solid var(--gray-300, #CBD5E0)"]}
                                borderBottom={["1px solid var(--gray-300, #CBD5E0)", "none"]}
                            >
                                <Text fontWeight="bold" color="#54595F">Cantidad total clientes</Text>
                                <Text color="#333" fontSize="20px" fontWeight="bold">
                                    {summary.count?.toLocaleString("es-VE", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 0
                                    })}
                                </Text>
                            </Box>
                            <Box p="20px">
                                <Text fontWeight="bold" color="#54595F">Cantidad operaciones</Text>
                                <Text color="#333" fontSize="20px" fontWeight="bold">
                                    {summary.countOperations?.toLocaleString("es-VE", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 0
                                    })}
                                </Text>
                            </Box>
                        </Box>
                    ) : summary?.count !== undefined && summary?.count !== null && (
                        <Box
                            borderTop={"1px solid var(--gray-300, #CBD5E0)"}
                            borderBottom={"1px solid var(--gray-300, #CBD5E0)"}
                            p={"20px"}
                            flex="1"
                            display="flex"
                            flexDirection="column"
                            justifyContent="center"
                        >
                            <Text fontWeight={"bold"} color={"#54595F"}>Cantidad total clientes</Text>
                            <Text color="#333" fontSize="20px" fontWeight="bold">{summary.count?.toLocaleString("es-VE", {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 0
                            })}</Text>
                        </Box>
                    )
                }
                <Box
                    borderBottom={"1px solid var(--gray-300, #CBD5E0)"}
                    p={"20px"}
                    flex="1"
                    display="flex"
                    flexDirection="column"
                    justifyContent="center"
                >
                    <Text fontWeight={"bold"} color={"#54595F"}>Monto total</Text>
                    <Text gap={"5px"} color="#333" fontSize="20px" fontWeight="bold" display={"flex"} justifyContent={"center"} alignItems={"center"} flexWrap={"wrap"}>
                        <span style={{ color: "#48BB78" }}>{amountCurrency}</span>
                        {
                            summary.amount === 0
                                ? "0"
                                : summary.amount?.toLocaleString("es-VE", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })
                        }
                        {
                            isPercentage &&
                            <span style={{ fontSize: "16px", background: color, color: "white", display: "inline-block", fontWeight: 700, padding: "0px 5px", borderRadius: "8px" }}>
                                {
                                    summary?.percentageFormat ?
                                        summary.percentageFormat
                                        : summary.percentage === 0
                                            ? "0"
                                            : summary.percentage >= 100
                                                ? "100"
                                                : summary.percentage?.toLocaleString("es-VE", {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                })
                                } %</span>
                        }
                    </Text>
                </Box>

                <Box
                    p={"20px"}
                    flex="1"
                    display="flex"
                    flexDirection="column"
                    justifyContent="center"
                >
                    <Text fontWeight={"bold"} color={"#54595F"} fontSize={fontSizeSubtitle}>Contravalor monto total</Text>
                    <Text color="#333" fontSize="20px" fontWeight="bold">
                        <span style={{ color: "#2B73A3" }}>{countervalueCurrency}</span>{" "}
                        {
                            summary.countervalue === 0
                                ? "0"
                                : summary.countervalue?.toLocaleString("es-VE", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })
                        }
                    </Text>
                </Box>
            </Box>
        </Box >
    )
}

export default LayerSummaryCard
