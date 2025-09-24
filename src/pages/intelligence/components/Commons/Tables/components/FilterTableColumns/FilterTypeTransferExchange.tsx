import { useAppDispatch } from "@/store/slices/hooks/hookStore";
import { Box, Button, Radio, RadioGroup, Spinner, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

interface Props {
    column: any;
    setIsActiveFilter?: (active: boolean) => void;
}

const FilterTypeTransferExchange: React.FC<Props> = ({ column, setIsActiveFilter }) => {
    const { funcRedux }: any = column.columnDef.meta ?? {};
    const dispatch = useAppDispatch();
    const [selectedValue, setSelectedValue] = useState("");

    // Extraer el estado de Redux
    const loadingComponent = false;

    // Opciones del filtro
    const sortedValue = [
        { id: "1", text: "Venta" },
        { id: "2", text: "Compra" },
        { id: "3", text: "Canje" },
    ];

    // Manejo del cambio de selección
    const handleChangeRadio = (value: string) => {
        setSelectedValue(value);
        dispatch(funcRedux({
            operationType: parseInt(value),
            limit: 10,
            offset: 0,
            indexPage: 0
        }));
        if (setIsActiveFilter) setIsActiveFilter(true)
    };

    // Resetear filtro
    const handleReset = () => {
        setSelectedValue("");
        dispatch(funcRedux({ operationType: undefined }));
        if (setIsActiveFilter) setIsActiveFilter(false)
    };

    useEffect(() => {
        setSelectedValue("");
        if (setIsActiveFilter) setIsActiveFilter(false)
    }, [])

    return (
        <Box>
            <RadioGroup value={selectedValue} onChange={handleChangeRadio} isDisabled={loadingComponent}>
                {sortedValue.map((value) => (
                    <Box
                        py={"5px"}
                        px={"16px"}
                        textAlign={"left"}
                        key={value.id}
                        sx={{
                            "& .chakra-radio__control": {
                                width: "15px",
                                height: "15px",
                                borderRadius: "0px",
                                borderColor: "gray.400",
                                _checked: {
                                    backgroundColor: "blue.500",
                                    borderColor: "blue.500",
                                    "&::before": { borderRadius: "0px" },
                                },
                            },
                            "& .chakra-radio__label": { margin: 0 },
                        }}
                        pl={"2px"}
                    >
                        <Radio value={value.id} gap={"8px"}>
                            <Text textTransform={"initial"} fontSize={"12px"} fontFamily={"Roboto"} color={"#54595F"} fontWeight={"normal"}>
                                {value.text}
                            </Text>
                        </Radio>
                    </Box>
                ))}
            </RadioGroup>
            <Box mt={"8px"} display={"flex"} gap={"8px"} justifyContent={"space-between"}>
                <Button
                    flex={1}
                    height={"24px"}
                    size={"sm"}
                    background={"#00568E"}
                    borderRadius={"4px"}
                    color={"white"}
                    onClick={handleReset}
                >
                    {
                        loadingComponent ? <Spinner size="sm" my={"16px"} /> : "Cancelar"
                    }
                </Button>
            </Box>
        </Box>
    );
};

export default FilterTypeTransferExchange;
