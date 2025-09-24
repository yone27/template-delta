import { ChevronDownIcon } from '@chakra-ui/icons';
import { Box, Button, Menu, MenuButton, MenuItem, MenuList, SimpleGrid } from '@chakra-ui/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TransactionTypeEntities } from '@/Entities';
import useDevice from '@/hooks/useDevice';
import { setTransactionType, setTransactionTypeSelect } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/slices/hooks/hookStore';

interface FilterBaseGeneralProps {
    isLoading: boolean;
}

// Definimos los nuevos tipos de transacción para sector bancario (igual que en FilterHomePage)
const newTransactionsTypes: TransactionTypeEntities[] = [
    {
        transactionTypeId: '10',
        description: 'Estructura del Sector'
    },
    {
        transactionTypeId: '11',
        description: 'Ranking Bancarios'
    },
    {
        transactionTypeId: '12',
        description: 'Balance General'
    },
    {
        transactionTypeId: '13',
        description: 'Principales Indicadores'
    },
    {
        transactionTypeId: '14',
        description: 'Carteras Productivas'
    },
];

const FilterBaseGeneral = ({ isLoading }: FilterBaseGeneralProps) => {
    const dispatch = useAppDispatch();
    const { transactionTypes } = useAppSelector(state => state.commons);
    const getProfiles = localStorage.getItem("profiles");
    let profiles: any;
    if (getProfiles) {
        profiles = JSON.parse(getProfiles);
    }
    const location = useLocation();

    const navigate = useNavigate();
    const { isMobile, isPc } = useDevice();

    const configureSectorBancario = async () => {
        if (transactionTypes.length) {
            dispatch(setTransactionTypeSelect("10"));

            if (!transactionTypes.find(tt => tt.transactionTypeId === '10')) {
                dispatch(setTransactionType([...newTransactionsTypes, ...transactionTypes]));
            }
        }
    };

    const handleNavigation = (show: number, transactionType?: string) => {
        navigate('/dashboard', {
            state: {
                show,
                transactionType
            }
        });
    };

    const handleSectorBancarioNavigation = async () => {
        await configureSectorBancario();

        handleNavigation(3, "10");
    };

    const isForeignExchange = location.pathname === "/dashboard/foreign-exchange-allocation";
    const isForeignExchangeBCV = location.pathname === "/dashboard/foreign-exchange-allocation/bcv";

    return (
        <SimpleGrid alignItems={"end"} display={'flex'} flexWrap={'wrap'} gap={isMobile || isPc ? '9px' : '16px'}>

            {
                profiles.profileId != '6' &&
                <Box>
                    <Menu>
                        <MenuButton
                            variant={'outline'}
                            borderRadius={6}
                            color={"#00568E"}
                            border={"1px #3182CE solid"}
                            as={Button}
                            rightIcon={<ChevronDownIcon />}
                            isDisabled={isLoading}
                            padding={"0px 24px"}
                            fontWeight={700}
                            _active={{
                                ':hover': {
                                    background: '#1A73AD',
                                    color: 'white',
                                    cursor: 'pointer'
                                },
                            }}
                            css={{
                                ':hover': {
                                    background: '#1A73AD',
                                    color: 'white',
                                    cursor: 'pointer'
                                },
                            }}
                        >
                            Transmisiones
                        </MenuButton>
                        <MenuList minWidth={"175px"} borderRadius={"0px"} border={"1px solid #4299E1"} padding={0}>
                            <MenuItem
                                background={"#EDF2F7"}
                                onClick={() => handleNavigation(1)}
                                borderBottom={"1px solid #4299E1"}
                                fontSize={"16px"}
                                fontWeight={700}
                                color={"#4299E1"}
                                justifyContent={"center"}
                                css={{
                                    ':hover': {
                                        background: '#1A73AD',
                                        color: 'white',
                                        cursor: 'pointer'
                                    },
                                }}
                            >Gráficos</MenuItem>
                            <MenuItem
                                background={"#EDF2F7"}
                                fontSize={"16px"}
                                fontWeight={700}
                                color={"#4299E1"}
                                justifyContent={"center"}
                                css={{
                                    ':hover': {
                                        background: '#1A73AD',
                                        color: 'white',
                                        cursor: 'pointer'
                                    },
                                }}
                                onClick={() => handleNavigation(5)}
                            >Top Cruces</MenuItem>
                        </MenuList>
                    </Menu>
                </Box>
            }
            <Box>
                <Button
                    w={isMobile || isPc ? '100%' : 'auto'}
                    borderRadius={6}
                    bg={"transparent"}
                    color={"#00568E"}
                    border={"1px #3182CE solid"}
                    padding={"0px 34px"}
                    fontWeight={700}
                    css={{
                        ':hover': {
                            background: '#1A73AD',
                            color: 'white',
                            cursor: 'pointer'
                        },
                    }}
                    onClick={handleSectorBancarioNavigation}
                    isDisabled={isLoading}
                >
                    Sector Bancario
                </Button>
            </Box>
            <Box>
                <Menu>
                    <MenuButton
                        variant={'outline'}
                        bg={isForeignExchange || isForeignExchangeBCV ? "#00568E" : ""}
                        borderRadius={6}
                        color={isForeignExchange || isForeignExchangeBCV ? "white" : "#00568E"}
                        border={"1px #3182CE solid"}
                        as={Button}
                        rightIcon={<ChevronDownIcon />}
                        isDisabled={isLoading}
                        padding={"0px 24px"}
                        _active={{
                            ':hover': {
                                background: '#1A73AD',
                                color: 'white',
                                cursor: 'pointer'
                            },
                        }}
                        css={{
                            ':hover': {
                                background: '#1A73AD',
                                color: 'white',
                                cursor: 'pointer'
                            },
                        }}
                    >
                        Asignación de Divisas
                    </MenuButton>
                    <MenuList minWidth={"175px"} borderRadius={"0px"} border={"1px solid #4299E1"} padding={0}>
                        {['1', '2', '7'].includes(profiles.profileId) && (
                            <MenuItem
                                background={"#EDF2F7"}
                                onClick={() => {
                                    navigate('/dashboard/foreign-exchange-allocation');
                                }}
                                borderBottom={['1', '2'].includes(profiles.profileId) ? "1px solid #4299E1" : "none"}
                                fontSize={"16px"}
                                fontWeight={700}
                                color={"#4299E1"}
                                justifyContent={"center"}
                                css={{
                                    ':hover': {
                                        background: '#1A73AD',
                                        color: 'white',
                                        cursor: 'pointer'
                                    },
                                }}
                            >Resumen Seniat</MenuItem>
                        )}
                        {['1', '2'].includes(profiles.profileId) && (
                            <MenuItem
                                background={"#EDF2F7"}
                                fontSize={"16px"}
                                fontWeight={700}
                                color={"#4299E1"}
                                justifyContent={"center"}
                                css={{
                                    ':hover': {
                                        background: '#1A73AD',
                                        color: 'white',
                                        cursor: 'pointer'
                                    },
                                }}
                                onClick={() => {
                                    navigate('/dashboard/foreign-exchange-allocation/bcv');
                                }}
                            >Resumen BCV</MenuItem>
                        )}
                    </MenuList>
                </Menu>
            </Box>
        </SimpleGrid>
    )
}

export default FilterBaseGeneral
