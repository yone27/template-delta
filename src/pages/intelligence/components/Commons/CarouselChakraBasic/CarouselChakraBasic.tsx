import React, { useRef } from 'react';
import {
    Box,
    Button,
    HStack,
    IconButton,
    Text,
    useBreakpointValue,
    Wrap,
    WrapItem,
} from '@chakra-ui/react';
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons';

export interface CarouselChakraBasicProps {
    /** Índice actual (página/mes activo) */
    index: number;
    /** Total de páginas/meses */
    total?: number;
    /** Cambia el índice (página/mes) */
    onChange: (next: number) => void;
    /** Cantidad de cards visibles por vista (sólo layout) */
    page?: number; // default 3
    /** Título o label que se muestra centrado en el header del carrusel */
    label?: React.ReactNode;
    /** Si true, apila en columna en mobile */
    stackOnMobile?: boolean;
    /** Contenido de la página actual (normalmente 3 LayerSummaryCard) */
    children: React.ReactNode;
    topLabels?: React.ReactNode[];
    isDisplayTopButtons?: boolean;
}

const CarouselChakraBasic: React.FC<CarouselChakraBasicProps> = ({
    index,
    total,
    onChange,
    page = 3,
    label,
    stackOnMobile = true,
    children,
    topLabels,
    isDisplayTopButtons = true,
}) => {
    const isStacked = useBreakpointValue({ base: stackOnMobile, md: false });
    const touchStartX = useRef<number | null>(null);

    // --- Paging strategy ---
    const all = React.Children.toArray(children);
    const externalPaging = typeof total === 'number';          // padre controla páginas
    const totalPages = externalPaging ? total! : Math.max(1, Math.ceil(all.length / page));
    const start = externalPaging ? 0 : index * page;
    const end = externalPaging ? all.length : start + page;
    const pageItems = all.slice(start, end);

    const goPrev = () => onChange((index - 1 + totalPages) % totalPages);
    const goNext = () => onChange((index + 1) % totalPages);

    const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.changedTouches[0].clientX; };
    const onTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        const threshold = 40;
        if (dx > threshold) goPrev();
        if (dx < -threshold) goNext();
        touchStartX.current = null;
    };

    return (
        <Box onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            {/* ⬇️ NUEVO: botones superiores tipo “pills” con mes/año */}
            {topLabels?.length ? (
                <Wrap justify="center" spacing="20px" mb="20px">
                    {Array.from({ length: totalPages }).map((_, i) => (
                        <WrapItem key={`topbtn-${i}`}>
                            <Button
                                size="md"
                                variant={i === index ? 'solid' : 'outline'}
                                color={i === index ? '#54595F' : '#A0AEC0'}
                                borderWidth={'1px'}
                                borderColor={i === index ? '#A0AEC0' : '#CBD5E0'}
                                bg={i === index ? '#CBD5E0' : '#E2E8F0'}
                                colorScheme="gray"
                                fontFamily={"Roboto"}
                                fontWeight={700}
                                fontSize={"16px"}
                                lineHeight={"24px"}
                                onClick={() => onChange(i)}
                            >
                                {topLabels[i] ?? i + 1}
                            </Button>
                        </WrapItem>
                    ))}
                </Wrap>
            ) : null}

            {/* Header con flechas y label */}
            {
                isDisplayTopButtons && (
                    <Box display="flex" alignItems="center" justifyContent="space-between" mb="12px">
                        <IconButton
                            aria-label="Anterior"
                            icon={<ChevronLeftIcon />}
                            onClick={goPrev}
                            variant="ghost"
                        />
                        <Text fontWeight={600}>{label}</Text>
                        <IconButton
                            aria-label="Siguiente"
                            icon={<ChevronRightIcon />}
                            onClick={goNext}
                            variant="ghost"
                        />
                    </Box>
                )
            }

            {/* Viewport: muestra los hijos tal cual (3 por convención) */}
            <Box
                display="flex"
                flexDirection={isStacked ? 'column' : 'row'}
                gap="20px"
            >
                {pageItems}
            </Box>

            {/* Dots */}
            <HStack spacing="6px" justify="center" mt="14px">
                {Array.from({ length: totalPages }).map((_, i) => (
                    <Box
                        key={`dot-${i}`}
                        as="button"
                        onClick={() => onChange(i)}
                        w="8px"
                        h="8px"
                        borderRadius="full"
                        bg={i === index ? '#4E6DD1' : '#CBD5E0'}
                    />
                ))}
            </HStack>
        </Box>
    );
};

export default CarouselChakraBasic;
