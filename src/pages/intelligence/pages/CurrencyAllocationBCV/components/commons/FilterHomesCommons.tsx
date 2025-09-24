import { ChevronDownIcon } from '@chakra-ui/icons';
import { Box, Button, Menu, MenuButton, MenuItem, MenuList, SimpleGrid } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { TransactionTypeEntities } from '@/Entities';
import useDevice from '@/hooks/useDevice';
import { setTransactionType, setTransactionTypeSelect } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/slices/hooks/hookStore';

interface FilterHomesCommonsProps {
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

const FilterHomesCommons = ({ isLoading }: FilterHomesCommonsProps) => {
    const dispatch = useAppDispatch();
    const { transactionTypes } = useAppSelector(state => state.commons);
    const getProfiles = localStorage.getItem("profiles");
    let profiles: any;
    if (getProfiles) {
        profiles = JSON.parse(getProfiles);
    }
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

    return (
        <SimpleGrid alignItems={"end"} display={'flex'} gap={isMobile || isPc ? '9px' : '16px'}>

            {
                profiles.profileId != '6' &&
                <Box>
                    <Menu>
                        <MenuButton
                            variant={'outline'}
                            bg={"#00568E"}
                            borderRadius={6}
                            color={"white"}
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
                            Créditos Liquidados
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
                    color={"#3182CE"}
                    border={"1px #3182CE solid"}
                    padding={"0px 34px"}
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
            {
                (profiles.profileId === '1' || profiles.profileId === '2' || profiles.profileId === '7') &&
                <Box>
                    <Button
                        w={isMobile || isPc ? '100%' : 'auto'}
                        borderRadius={6}
                        bg={""}
                        color={"#3182CE"}
                        border={"1px #3182CE solid"}
                        padding={"0px 34px"}
                        css={{
                            ':hover': {
                                background: '#1A73AD',
                                color: 'white',
                                cursor: 'pointer'
                            },
                        }}
                        onClick={() => {
                            navigate('/dashboard/foreign-exchange-allocation');
                        }}
                        isDisabled={isLoading}
                    >
                        Asignación de Divisas
                    </Button>
                </Box>
            }
        </SimpleGrid>
    )
}

export default FilterHomesCommons
