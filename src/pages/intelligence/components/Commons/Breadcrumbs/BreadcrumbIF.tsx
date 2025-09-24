import { GridItem, Text } from '@chakra-ui/layout';
import { Link, useLocation } from 'react-router-dom';
import React from 'react'
import './Breadcrumbs.css'
import useDevice from '@/hooks/useDevice';

interface Props {
    className?: string
    hideLastLink?: boolean
    path?: string,
    urls?: any
}

const BreadcrumbIF: React.FC<Props> = ({ path, className, hideLastLink = false, urls }) => {
    const { pathname } = useLocation();
    const { isMobile } = useDevice();
    path = path || pathname

    const translations: Record<string, string> = {
        'Gestion de entidades bancarias': 'Gestión de entidades bancarias',
        'Resumen intervencion cambiaria': 'Resumen intervención cambiaria',
        'Detalle intervencion cambiaria': 'Detalle intervención cambiaria',
        'Reporte detallado de intervencion cambiaria': 'Reporte detallado de intervención cambiaria',
        'Parametrizacion montos': 'Parametrización de montos',
        'Configuracion': 'Configuración',
        'Tipos de observacion': 'Tipos de observación', 
        'Oficinas de representacion y casas de cambio': 'Oficinas de representación y casas de cambio',
        'Registro de observacion': 'Registro de observación',
    };

    if (!urls) {
        // Divide la ruta en segmentos
        const segments = path.split('/').filter((segment: any) => segment !== '');

        // Función para quitar guiones y poner la primera letra en mayúscula
        const formatSegment = (segment: any) => {
            const withoutHyphen = segment.replace(/-/g, ' ');
            const formatted = withoutHyphen.charAt(0).toUpperCase() + withoutHyphen.slice(1);
            return translations[formatted] || formatted;
        };


        // Construye la ruta acumulativa
        let currentPath = '';
        const breadcrumbItems = segments.map((segment: any, index: any) => {
            currentPath += `/${segment}`;
            const isLast = index === segments.length - 1;
            const formattedSegment = formatSegment(segment);
            const isPenultimate = index === segments.length - 2;

            return (
                <span key={formattedSegment}>
                    {isLast ? (
                        <span>{formattedSegment}</span>
                    ) : (
                        <>
                            {isPenultimate && hideLastLink ? (
                                <span>{formattedSegment}</span>
                            ) : (
                                <Link to={currentPath}>{formattedSegment}</Link>
                            )}
                            {isPenultimate && hideLastLink ? null : <span> / </span>}
                        </>
                    )}
                </span>
            );
        });

        // Oculta el último enlace y elimina la barra final si la prop hideLastLink está presente y es true
        if (hideLastLink) {
            breadcrumbItems.pop();
        }

        return (
            <GridItem colSpan={1} ml={isMobile ? "8px" : "24px"} className={className ? className : ''}>
                <Text
                    color="#7A7A7A"
                    fontSize={16}
                    fontFamily="Roboto"
                    marginBottom="32px">
                    {breadcrumbItems}
                </Text>
            </GridItem>
        );
    } else {
        return (
            <GridItem colSpan={1} ml="24px" className={className ? className : ''}>
                <Text color="#7A7A7A" fontSize={16} fontFamily="Roboto" marginBottom="32px">
                    {urls.map((item: any, index: number) => (
                        <span key={index}>
                            {index < urls.length - 1 ? (
                                <Link to={item.url}>{item.name}</Link>
                            ) : (
                                <span>{item.name}</span>
                            )}
                            {index < urls.length - 1 && <span> / </span>}
                        </span>
                    ))}
                </Text>
            </GridItem>
        );
    }
};

export default BreadcrumbIF;
