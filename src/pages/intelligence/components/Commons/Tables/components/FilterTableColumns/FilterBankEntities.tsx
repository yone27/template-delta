import { BanksEntities } from "@/Entities";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { Box, Button, Checkbox, CheckboxGroup, Input, Spinner, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { getFilteredBanks } from "../Filter/helpers";

interface Props {
    column: any;
    setIsActiveFilter?: (active: boolean) => void;
}

const FilterBankEntities: React.FC<Props> = ({ column, setIsActiveFilter }) => {
    const { funcRedux, loading, isReset, mainState, initialBanks, isButtonReset = true }: any = column.columnDef.meta ?? {};
    const dispatch = useAppDispatch();
    const [selectedValues, setSelectedValues] = useState<string[]>([]);
    const [searchTerm, setSearchTerm] = useState<string>("");
    const { banks } = useAppSelector(state => state.commons);

    // Extraer el estado de Redux dinámicamente
    const stateSelector = useAppSelector(state => state[mainState as keyof typeof state]);
    const loadingComponent = typeof loading === "string" ? stateSelector[loading as keyof typeof stateSelector] : false;
    const isResetColumnFilter = typeof isReset === "string" ? stateSelector[isReset as keyof typeof stateSelector] : false;
    const bankingEntities = stateSelector[initialBanks as keyof typeof stateSelector] as { bankingEntityIds: (string | number)[] };

    const [banksFilter, setBanksFilter] = useState<BanksEntities[] | undefined>(
        getFilteredBanks(banks)?.filter(
            (b) => !bankingEntities?.bankingEntityIds || bankingEntities?.bankingEntityIds.length === 0 || (b.bankingEntityId && bankingEntities?.bankingEntityIds.includes(Number(b.bankingEntityId)))
        )
    );

    useEffect(() => {
        setBanksFilter(
            getFilteredBanks(banks)?.filter(
                (b) => !bankingEntities?.bankingEntityIds || bankingEntities?.bankingEntityIds.length === 0 || (b.bankingEntityId && bankingEntities?.bankingEntityIds.includes(Number(b.bankingEntityId)))
            )
        );
    }, [banks, bankingEntities?.bankingEntityIds]);

    // Filtrar bancos basado en el término de búsqueda
    const filteredBanks = banksFilter?.filter(bank =>
        bank.bankingEntity?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    // Inicializar selectedValues con los valores iniciales si existen
    useEffect(() => {
        if (bankingEntities?.bankingEntityIds && Array.isArray(bankingEntities?.bankingEntityIds) && bankingEntities?.bankingEntityIds.length > 0) {
            const initialBankIds = bankingEntities?.bankingEntityIds.map((id: any) => id.toString());
            setSelectedValues(initialBankIds);
            if (setIsActiveFilter) setIsActiveFilter(true);
        }
    }, [bankingEntities?.bankingEntityIds, setIsActiveFilter]);


    // Manejo del cambio de selección múltiple
    const handleChangeCheckbox = (values: string[]) => {
        setSelectedValues(values);
        if (setIsActiveFilter) setIsActiveFilter(values.length > 0)

        // Enviar los IDs de los bancos seleccionados
        const bankIds = values.map(value => parseInt(value));

        dispatch(funcRedux({
            bankingEntityIds: bankIds.length > 0 ? bankIds : [],
            limit: 10,
            offset: 0,
            indexPage: 0,
        }));
    };

    // Resetear filtro
    const handleReset = () => {
        setSelectedValues([]);
        if (setIsActiveFilter) setIsActiveFilter(false)
        dispatch(funcRedux({ bankingEntityIds: [] }));
    };

    useEffect(() => {
        if (isResetColumnFilter && typeof isResetColumnFilter === 'object' && 'flag' in isResetColumnFilter) {
            setSelectedValues([]);
            if (setIsActiveFilter) setIsActiveFilter(false)
        }
    }, [isResetColumnFilter])

    return (
        <Box position={"relative"}
            maxHeight={"210px"}
            w={"250px"}
            overflowY={"scroll"}
            css={{
                "&::-webkit-scrollbar": {
                    width: "6px",
                    height: "6px",
                },
                "&::-webkit-scrollbar-thumb": {
                    backgroundColor: "#8b96a2",
                    borderRadius: "8px",
                },
            }}>
            {/* Buscador */}
            <Box p={"8px"} borderBottom={"1px solid #E2E8F0"}>
                <Input
                    placeholder="Buscar banco..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    size="sm"
                    borderRadius="4px"
                    border="1px solid #A0AEC0"
                    _focus={{
                        borderColor: "#00568E",
                        boxShadow: "0 0 0 1px #00568E",
                    }}
                    fontSize="12px"
                />
            </Box>

            <CheckboxGroup value={selectedValues} onChange={handleChangeCheckbox} isDisabled={loadingComponent}>
                {filteredBanks.map((bank) => (
                    <Box
                        py={"5px"}
                        px={"16px"}
                        textAlign={"left"}
                        key={bank.bankingEntityId}
                        sx={{
                            "& .chakra-checkbox__control": {
                                width: "15px",
                                height: "15px",
                                borderRadius: "0px",
                                borderColor: "gray.400",
                                _checked: {
                                    backgroundColor: "blue.500",
                                    borderColor: "blue.500",
                                },
                            },
                            "& .chakra-checkbox__label": { margin: 0 },
                        }}
                        pl={"2px"}
                    >
                        <Checkbox value={bank.bankingEntityId || ""} gap={"8px"}>
                            <Text textTransform={"initial"} fontSize={"12px"} fontFamily={"Roboto"} color={"#54595F"} fontWeight={"normal"}>
                                {bank.bankingEntity}
                            </Text>
                        </Checkbox>
                    </Box>
                ))}
            </CheckboxGroup>
            {
                isButtonReset &&
                <Box
                    display={"flex"}
                    gap={"8px"}
                    justifyContent={"space-between"}
                    position={"sticky"}
                    bottom={0}
                    left={0}
                    right={0}
                    bg={"white"}
                    py={"4px"}
                    borderTop={"1px solid #E2E8F0"}
                >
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
            }
        </Box>
    );
};

export default FilterBankEntities;
