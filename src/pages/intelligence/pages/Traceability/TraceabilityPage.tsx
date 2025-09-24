import { Grid, GridItem } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import useBreadcrumbTitle from "@/hooks/useBreadcrumbTitle";
import useDevice from "@/hooks/useDevice";
import { useTraceabilityStore } from "./components/useTraceabilityStore";
import { clearTraceabilities } from "@/store";
import { useAppDispatch } from "@/store/slices/hooks/hookStore";
import BreadcrumbIF from "@/pages/intelligence/components/Commons/Breadcrumbs/BreadcrumbIF";
import { columnsTraceability } from "./components/TraceabilityColumns";
import { CardWhiteTable } from "@/pages/intelligence/components/Commons/Tables/components/CardWhiteTable";
import { getEntitiesMapped } from "./components/helpers";

export const TraceabilityPage = () => {
    useBreadcrumbTitle("Trazabilidad del Sistema");
    const [entityTable, setEntityTable] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const { isMobile } = useDevice();
    const flexDir = isMobile ? 'column' : 'row'
    const dispatch = useAppDispatch();
    const {
        data,
        count,
    } = useTraceabilityStore();

    // CONFIGURACION
    const configData = {
        fields: ['date', 'user.username', 'profile.profile', 'parentModule', 'childModule', 'actionDetail', 'ipAddress'],
    }

    // FILTRO GENERAL Y DE TABLA 
    const [, setFilterSearch] = useState<any>({});
    const [filterLimit, setFilterLimit] = useState<number>(10);
    const [filterOffset, setFilterOffset] = useState<number>(0);
    const [indexPage, setIndexPage] = useState(0);

    useEffect(() => {
        dispatch(clearTraceabilities())
    }, []);

    useEffect(() => {
        if (data) {
            const mappedEntity = getEntitiesMapped({ data, ...configData });
            setEntityTable(mappedEntity);
            setLoading(false);
        } else {
            setEntityTable([]);
            setLoading(false);
        }
    }, [data])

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
                            { url: '/configuracion/', name: 'Configuración' },
                            { url: '/configuracion/trazabilidad-del-sistema', name: 'Trazabilidad del Sistema' },
                        ]}
                    />
                </GridItem>
                <GridItem colSpan={5}>
                    <CardWhiteTable
                        data={entityTable}
                        columns={columnsTraceability}
                        minHeight="300px"
                        isBordered={true}
                        isShadow={true}
                        border="16px"
                        typeFilter="traceability"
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
            </Grid>
        </>
    );
}