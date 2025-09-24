import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Box, Button, Radio, RadioGroup, Spinner, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

interface Props {
    column: any;
    setIsActiveFilter?: (active: boolean) => void;
}

const FilterBooleanType: React.FC<Props> = ({ column, setIsActiveFilter }) => {
    const { funcRedux, loading, isReset, mainState, sortedValue, key  }: any = column.columnDef.meta ?? {};
    const dispatch = useAppDispatch();
    const [selectedValue, setSelectedValue] = useState("");

    // Extraer el estado de Redux dinámicamente
    const stateSelector = useAppSelector(state => state[mainState as keyof typeof state]);
    const loadingComponent = typeof loading === "string" ? stateSelector[loading as keyof typeof stateSelector] : false;
    const isResetColumnFilter = typeof isReset === "string" ? stateSelector[isReset as keyof typeof stateSelector] : false;

    // Manejo del cambio de selección
    const handleChangeRadio = (value: string) => {
        setSelectedValue(value);
        if (setIsActiveFilter) setIsActiveFilter(true)
        const val = value === "1" ? true : value === "2" ? false : undefined;
    
        dispatch(funcRedux({
            [key]: val,
            limit: 10,
            offset: 0,
            indexPage: 0,
        }));
    };

    // Resetear filtro
    const handleReset = () => {
        setSelectedValue("");
        if (setIsActiveFilter) setIsActiveFilter(false)
        dispatch(funcRedux({ [key]: undefined }));
    };

    useEffect(() => {
        if (isResetColumnFilter && typeof isResetColumnFilter === 'object' && 'flag' in isResetColumnFilter) {
            setSelectedValue("");
            if (setIsActiveFilter) setIsActiveFilter(false)
        }
    }, [isResetColumnFilter])

    return (
        <Box>
            <RadioGroup value={selectedValue} onChange={handleChangeRadio} isDisabled={loadingComponent}>
                {sortedValue.map((value: any) => (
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

export default FilterBooleanType;
