import { useCurrencyAssignmentCsvStore } from "@/hooks/useCurrencyAssignmentCsvStore";
import useDevice from "@/hooks/useDevice";
import { clearCurrencyAssignment } from "@/store/slices/currencyAssignmentCsv/currencyAssignmentCsvSlice";
import { Box, Button, Grid, GridItem, Text, useDisclosure } from "@chakra-ui/react";
import moment from "moment";
import { useEffect, useState } from "react";
import useBreadcrumbTitle from "@/hooks/useBreadcrumbTitle";
import { useAppDispatch } from "@/store/slices/hooks/hookStore";
import BreadcrumbIF from "@/pages/intelligence/components/Commons/Breadcrumbs/BreadcrumbIF";
import { columnsCurrencyAssignment } from "./components/CurrencyAssignmentColumns";
import { CardWhiteTable } from "@/pages/intelligence/components/Commons/Tables/components/CardWhiteTable";
import CkDownloadIcon from "./assets/CkDownloadIcon";
import { AddCurrencyAssignmentPage } from "./components/AddCurrencyAssignmentPage";


const DownloadButton = ({ id, fileName, onDownload }: { id: string; fileName: string; onDownload: (id: string, fileName: string) => Promise<void> }) => {
    const [isLoading, setIsLoading] = useState(false);

    const handleClick = async () => {
        try {
            setIsLoading(true);
            await onDownload(id, fileName);
        } catch (error) {
            console.error('Error al descargar el archivo:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            size="sm"
            color="#7A7A7A"
            onClick={handleClick}
            background={'none'}
            display={'flex'}
            alignItems={'center'}
            gap={'8px'}
            minWidth={'140px'}
            isLoading={isLoading}
            loadingText="Descargando"
            margin={'auto'}
        >
            <CkDownloadIcon />
            Descargar
        </Button>
    );
};

const intervencionMedium = (interventionMedium: string) => {
    if(interventionMedium === 'TDC SUSTITUCION') {
        return <Box display={'flex'} alignItems={'center'} justifyContent={'center'} gap={'8px'}>
            <Text fontSize={'14px'} fontWeight={'bold'} color={'white'} bg={"#4299E1"} padding={'4px 8px'} borderRadius={'4px'}>TDC</Text>
            <Text fontSize={'14px'} fontWeight={'bold'} color={'white'} bg={"#F2B50F"} padding={'4px 8px'} borderRadius={'4px'}>Sustituto</Text>
        </Box>;
    }
    if(interventionMedium === 'EFECTIVO SUSTITUCION') {
        return <Box display={'flex'} alignItems={'center'} justifyContent={'center'} gap={'8px'}>
            <Text fontSize={'14px'} fontWeight={'bold'} color={'white'} bg={"#48BB78"} padding={'4px 8px'} borderRadius={'4px'}>Efectivo</Text>
            <Text fontSize={'14px'} fontWeight={'bold'} color={'white'} bg={"#F2B50F"} padding={'4px 8px'} borderRadius={'4px'}>Sustituto</Text>
        </Box>;
    }
    if(interventionMedium === 'TDC') {
        return <Box display={'flex'} alignItems={'center'} justifyContent={'center'} gap={'8px'}>
            <Text fontSize={'14px'} fontWeight={'bold'} color={'white'} bg={"#4299E1"} padding={'4px 8px'} borderRadius={'4px'}>TDC</Text>
        </Box>;
    }
    if(interventionMedium === 'EFECTIVO') {
        return <Box display={'flex'} alignItems={'center'} justifyContent={'center'} gap={'8px'}>
            <Text fontSize={'14px'} fontWeight={'bold'} color={'white'} bg={"#48BB78"} padding={'4px 8px'} borderRadius={'4px'}>Efectivo</Text>
        </Box>;
    }

    if(interventionMedium === 'NO APLICA') {
        return <Box display={'flex'} alignItems={'center'} justifyContent={'center'} gap={'8px'}>
            <Text fontSize={'14px'} fontWeight={'bold'} color={'white'} bg={"#718096"} padding={'4px 8px'} borderRadius={'4px'}>No plica</Text>
        </Box>;
    }
    if (!interventionMedium) {
        return '-';
    }
    return interventionMedium;
}

const transactionType = (transactionType: string) => {
    return <>
        <Box display={'flex'} alignItems={'center'} gap={'8px'}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="8" fill={transactionType === 'Mesa de Cambio' ? "#2C578E" : "#D76868"} />
            </svg>
            <Text>{transactionType}</Text>
        </Box>
    </>;
}

export const CurrencyAssignmentCsvPage = () => {
    useBreadcrumbTitle("Asignación de Divisas");
    const [entityTable, setEntityTable] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const { isMobile } = useDevice();
    const flexDir = isMobile ? 'column' : 'row'

    const {
        data,
        count,
        downloadCurrencyAssignmentCSV,
    } = useCurrencyAssignmentCsvStore();

    const { isOpen, onOpen, onClose } = useDisclosure();
    const dispatch = useAppDispatch();

    // FILTRO GENERAL Y DE TABLA 
    const [, setFilterSearch] = useState<any>({});
    const [filterLimit, setFilterLimit] = useState<number>(10);
    const [filterOffset, setFilterOffset] = useState<number>(0);
    const [indexPage, setIndexPage] = useState(0);

    const handleDownload = async (id: string, fileName: string) => {
        try {
            await downloadCurrencyAssignmentCSV({ id, fileName });
        } catch (error) {
            console.error('Error al descargar el archivo:', error);
        }
    };

    useEffect(() => {
        dispatch(clearCurrencyAssignment())
    }, []);

    useEffect(() => {
        if (data) {
            const mappedData = data.map(item => ({
                fileUploadDate: moment(item.fileUploadDate).format("DD-MM-YYYY"),
                fileName: item.fileName,
                transactionType: transactionType(item.transactionType.descripcion),
                interventionMedium: intervencionMedium(item.interventionMedium),
                onDownload: <DownloadButton 
                    id={item.id} 
                    fileName={item.fileName} 
                    onDownload={handleDownload}
                />
            }));

            setEntityTable(mappedData);
            setLoading(false);
        } else {
            setEntityTable([]);
            setLoading(false);
        }
    }, [data]);

    return (
        <>
            <Grid
                templateColumns="repeat(5, 1fr)"
                className="animate__animated animate__fadeIn animate__normal"
                m={isMobile ? 2 : 6}
            >
                <GridItem colSpan={5} display={'flex'} justifyContent={'space-between'} alignContent={'center'} gap={'16px'} flexDirection={flexDir} mb={'24px'}>
                    <BreadcrumbIF
                        className={isMobile ? 'ml0' : 'ml0 mt-16'}
                        urls={[
                            { url: '/reportes/', name: 'Reportes' },
                            { url: '/reportes/asignacion-de-divisas', name: 'Asignación de Divisas' }
                        ]}
                    />
                    <Button
                        bgColor={"#00568E"}
                        color={'white'}
                        padding={'10px 30px'}
                        css={{
                            ':hover': {
                                background: '#1A73AD'
                            }
                        }}
                        onClick={onOpen}
                    >
                        Importar CSV
                    </Button>
                </GridItem>
                <GridItem colSpan={5}>
                    <CardWhiteTable
                        data={entityTable}
                        columns={columnsCurrencyAssignment}
                        minHeight="300px"
                        isBordered={true}
                        isShadow={true}
                        border="16px"
                        typeFilter="currencyAssignment"
                        loading={loading}
                        setLoading={setLoading}
                        setFilterSearchUser={setFilterSearch}
                        isPaginate={true}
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
                    <AddCurrencyAssignmentPage isOpen={isOpen} onClose={onClose} />
                </GridItem>
            </Grid>
        </>
    );
} 