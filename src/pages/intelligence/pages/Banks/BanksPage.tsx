import { Box, Button, Grid, GridItem, Switch, Text, useDisclosure } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { BiSolidUserPlus } from "react-icons/bi";
import { BsFillPencilFill, BsPersonSquare } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { BanksEntities } from "./components/BanksEntities";
import { ParamsBanksProps, useBankStore } from "../../../../hooks";
import useBreadcrumbTitle from "../../../../hooks/useBreadcrumbTitle";
import useDevice from "@/hooks/useDevice";
import { StatusModal } from "@/shared/components/StatusModal";
import { clearState, setToastInfo } from "@/store";
import { useAppDispatch } from "@/store/slices/hooks/hookStore";
import { columnsBankTable } from "./components/BanksTableColumns";
import { CrudButton } from "@/pages/intelligence/components/Commons/Tables/components/Buttons/CrudButton";
import { CardWhiteTable } from "@/pages/intelligence/components/Commons/Tables/components/CardWhiteTable";
import { ViewBankPage } from "./components/ViewBankPage";
import { CREATE_ROUTE_BANK } from "./components/helpers";
import BreadcrumbIF from "@/pages/intelligence/components/Commons/Breadcrumbs/BreadcrumbIF";

export const BanksPage = () => {
    useBreadcrumbTitle("Gestión de entidades bancarias");
    const [banksTable, setBanksTable] = useState<BanksEntities[]>([]);
    const [loading, setLoading] = useState(false);
    const [bankSelectedSwitch, setBankSelectedSwitch] = useState<BanksEntities>();
    const [typeActionStatus, setTypeActionStatus] = useState('');
    const [status, setStatus] = useState("");
    const { isMobile, isTablet } = useDevice();
    const flexDir = isMobile ? 'column' : 'row'

    const {
        data,
        count,
        viewBank,
        startChangeStatus,
        startGetBanks,
        startGetOneBank
    } = useBankStore();

    const { isOpen, onOpen, onClose } = useDisclosure();
    const {
        isOpen: isOpenConfirmModal,
        onOpen: onOpenConfirmModal,
        onClose: onCloseConfirmModal,
    } = useDisclosure();

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    //filter on state from BankFilter.tsx
    const [filterSearchUser, setFilterSearchUser] = useState<ParamsBanksProps>({});
    const [filterLimit, setFilterLimit] = useState<number>(50);
    const [filterOffset, setFilterOffset] = useState<number>(0);
    const [indexPage, setIndexPage] = useState(0);

    const updateStatus = async () => {
        onCloseConfirmModal();
        setLoading(true);
        if (bankSelectedSwitch) {
            const res = await startChangeStatus(bankSelectedSwitch.bankingEntityId, status);
            if (res) {
                dispatch(setToastInfo({
                    showToast: true,
                    messageToast: {
                        title: 'Operación exitosa',
                        description: res,
                        status: 'success'
                    }
                }));
                setTimeout(() => {
                    setBanksTable([]);
                    startGetBanks();
                }, 300);
            }
        }
    }

    const changeStatus = async (checked: boolean) => {
        let status = "";
        status = checked ? (status = "A") : (status = "I");
        setTypeActionStatus(
            !checked
                ?
                'desactivar'
                :
                'activar'
        );
        setStatus(status);
        onOpenConfirmModal();
    };

    const handleModalClose = () => {
        onCloseConfirmModal();
        dispatch(setToastInfo({
            showToast: true,
            messageToast: {
                title: 'Operación cancelada',
                description: 'Operación cancelada',
                status: 'error'
            }
        }));
    };

    const getOneBank = (id: string, modal?: number) => {
        startGetOneBank(id, modal);
        modal && onOpen();
    };

    const getBanksMapped = (data: any) => {
        return data.map((bank: any) => {
            return {
                rif: bank.rif,
                bankingEntity: bank.bankingEntity,
                president: bank.president,
                bankingSectorId: bank.bankingSector?.bankingSector,
                bankEntityType: bank.bankEntityType.description,
                status: (
                    <>
                        <Switch
                            id={bank.bankingEntityId}
                            isChecked={bank.statusId === '12'}
                            onChange={e => {
                                setBankSelectedSwitch(bank);
                                changeStatus(e.target.checked)
                            }}
                        />
                    </>
                ),
                action: (
                    <Box
                        style={
                            isMobile || isTablet
                                ? { display: "flex", alignItems: "center" }
                                : { alignItems: "center" }
                        }
                    >
                        <Button
                            variant="link"
                            color="#00568E"
                            marginRight="5px"
                            _hover={{
                                background: "none",
                                color: "teal.500",
                            }}
                            onClick={() => getOneBank(bank.bankingEntityId, 1)}
                        >
                            <BsPersonSquare />
                            <Text variant="actionTextBtn">
                                Ver
                            </Text>
                        </Button>

                        <Button
                            variant="link"
                            color="#00568E"
                            marginLeft="8px"
                            _hover={{
                                background: "none",
                                color: "teal.500",
                            }}
                            onClick={() => getOneBank(bank.bankingEntityId)}
                        >
                            <BsFillPencilFill />
                            <Text variant="actionTextBtn">
                                Editar
                            </Text>
                        </Button>
                    </Box>
                )
            }
        });
    }

    const navigateTo = () => {
        navigate(CREATE_ROUTE_BANK);
    };

    useEffect(() => {
        dispatch(clearState())
    }, []);

    useEffect(() => {
        if (data) {
            const mappedBank = getBanksMapped(data);
            setBanksTable(mappedBank);
            setLoading(false);
        } else {
            setBanksTable([]);
            setLoading(false);
        }
    }, [data])

    useEffect(() => {
        const filtros = () => {
            let filteredData = data;

            if (filterSearchUser.bankingEntityId) {
                filteredData = filteredData.filter((d: any) => d.bankingEntity
                    .toLocaleLowerCase()
                    .includes(filterSearchUser.bankingEntityId?.toLocaleLowerCase()))
            }

            if (filterSearchUser.documentType) {
                filteredData = filteredData.filter(d => d.rif?.startsWith(filterSearchUser.documentType + '-'))
            }

            if (filterSearchUser.rif) {
                const tempDocument = filterSearchUser.rif?.slice(0, -1) + filterSearchUser.rif?.slice(-1)
                const fdocument = filterSearchUser.documentType + '-' + tempDocument
                filteredData = filteredData.filter(d => d.rif?.includes(fdocument as string))
            }
            if (filterSearchUser.codeEntity) {
                filteredData = filteredData.filter(d => d.codeEntity?.includes(filterSearchUser.codeEntity as string))
            }

            if (filterSearchUser.bankingEntityTypeId) {
                filteredData = filteredData.filter(d => d.bankingEntityTypeId === filterSearchUser.bankingEntityTypeId)
            }

            if (filterSearchUser.bankingSectorId) {
                filteredData = filteredData.filter(d => d.bankingSectorId === filterSearchUser.bankingSectorId)
            }
            setBanksTable(getBanksMapped(filteredData));
            setLoading(false);
        }

        if (filterSearchUser.bankingEntityId ||
            filterSearchUser.documentType ||
            filterSearchUser.rif ||
            filterSearchUser.codeEntity ||
            filterSearchUser.bankingEntityTypeId ||
            filterSearchUser.bankingSectorId) {
            filtros();
        }
    }, [data, filterSearchUser, setFilterSearchUser])

    return (
        <>
            <Grid
                templateColumns="repeat(5, 1fr)"
                className="animate__animated animate__fadeIn animate__normal"
                m={isMobile ? 2 : 6}
            >
                <GridItem colSpan={5} display={'flex'} justifyContent={'space-between'} flexDirection={flexDir} mb={'24px'}>
                    <BreadcrumbIF className={isMobile ? 'ml0' : 'ml0 mt-16'} urls={[{ url: '/entidades-bancarias', name: 'Entidades Bancarias' }, { url: '/gestion-de-entidades-bancarias', name: 'Gestión de entidades bancarias' }]} />
                    <CrudButton
                        navigateTo={navigateTo}
                        IconButton={BiSolidUserPlus}
                        buttonText='Registrar Entidad'
                    />
                </GridItem>
                <GridItem colSpan={5}>
                    <CardWhiteTable
                        data={banksTable}
                        columns={columnsBankTable}
                        minHeight="300px"
                        isBordered={true}
                        isShadow={true}
                        border="16px"
                        typeFilter="banks"
                        loading={loading}
                        setLoading={setLoading}
                        setFilterSearchUser={setFilterSearchUser}
                        isPaginate={false}
                        count={count}
                        setFilterLimit={setFilterLimit}
                        setFilterOffset={setFilterOffset}
                        filterLimit={filterLimit}
                        filterOffset={filterOffset}
                        indexPage={indexPage}
                        setIndexPage={setIndexPage}
                    />
                </GridItem>
                <GridItem colSpan={5}>
                    <ViewBankPage isOpen={isOpen} onClose={onClose} data={viewBank} />
                </GridItem>

                <GridItem colSpan={5}>
                    <StatusModal
                        isOpen={isOpenConfirmModal}
                        onClose={() => handleModalClose()}
                        updateStatus={updateStatus}
                        typeActionStatus={typeActionStatus}
                        nameActionStatus={'esta entidad bancaria'}
                    />
                </GridItem>
            </Grid>
        </>
    );
}