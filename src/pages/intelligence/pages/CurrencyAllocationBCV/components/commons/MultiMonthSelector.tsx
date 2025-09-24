import { Box, Button, Checkbox, HStack, IconButton, Input, Popover, PopoverBody, PopoverContent, PopoverTrigger, Text, VStack } from "@chakra-ui/react";
import moment from "moment";
import "moment/locale/es";
import { useEffect, useMemo, useRef, useState } from "react";
import { AiOutlineSearch, AiOutlineSync } from "react-icons/ai";
import { IoIosArrowDown } from "react-icons/io";

moment.locale("es");
moment.updateLocale("es", {
    months: "Enero_Febrero_Marzo_Abril_Mayo_Junio_Julio_Agosto_Septiembre_Octubre_Noviembre_Diciembre".split("_"),
    monthsShort: "Ene_Feb_Mar_Abr_May_Jun_Jul_Ago_Sep_Oct_Nov_Dic".split("_"),
    weekdays: "Domingo_Lunes_Martes_Miércoles_Jueves_Viernes_Sábado".split("_"),
    weekdaysShort: "Dom._Lun._Mar._Mié._Jue._Vie._Sáb.".split("_"),
    weekdaysMin: "Do_Lu_Ma_Mi_Ju_Vi_Sá".split("_"),
});

interface MonthRange { from: string; to: string; }

interface Props {
    minDate?: Date;
    maxDate?: Date;
    selectedRanges: MonthRange[];
    onSelectionChange: (ranges: MonthRange[]) => void;
    allowedRanges?: MonthRange[];
    placeholder?: string;
    isDisabled?: boolean;
    onRefresh?: () => void;
    variant?: string;
    isOnRefresh?: boolean;
    maxHeight?: string;
    classContent?: string;
    width?: string;
    singleRange?: boolean;

    /** MODO COMPARACIÓN */
    comparisonEnabled?: boolean;                      // limita a 2, usa slots pegajosos
    comparisonLabels?: [string, string];              // ["Gráfico 1", "Gráfico 2"]
    onComparisonChange?: (slot1: MonthRange | null, slot2: MonthRange | null) => void;
}

// 1) Helper para decorar un rango con metadatos de slot
const decorate = (r: MonthRange | null, slot: 1 | 2) =>
    r
        ? {
            ...r,
            graphSlot: slot as 1 | 2,
            graphKey: slot === 1 ? "graph1" : "graph2",
            rangeKey: `${moment(r.from).format("YYYY-MM")}-${slot}`,
        }
        : null;


export const MultiMonthSelector: React.FC<Props> = ({
    minDate,
    maxDate,
    selectedRanges,
    onSelectionChange,
    placeholder = "Seleccionar meses",
    isDisabled = false,
    onRefresh,
    variant = "multiMonth-a",
    isOnRefresh = false,
    maxHeight = "400px",
    classContent = "",
    width = "300px",
    singleRange = false,
    allowedRanges = [],
    comparisonEnabled = false,
    comparisonLabels = ["Gráfico 1", "Gráfico 2"],
    onComparisonChange,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const popoverRef = useRef<HTMLDivElement>(null);
    const didMount = useRef(false);

    const safeSelectedRanges = Array.isArray(selectedRanges) ? selectedRanges : [];

    /* ------------------ NUEVO: SLOTS PEGAJOSOS ------------------ */
    const [slot1, setSlot1] = useState<MonthRange | null>(() => safeSelectedRanges[0] ?? null);
    const [slot2, setSlot2] = useState<MonthRange | null>(() => safeSelectedRanges[1] ?? null);

    // 3) Al sincronizar desde fuera, si vienen metadatos, respétalos (no reordenes por índice)
    useEffect(() => {
        if (!comparisonEnabled) return;

        // Busca explícitamente por graphSlot
        const s1 =
            (safeSelectedRanges as any[]).find((r) => r?.graphSlot === 1) ??
            null;
        const s2 =
            (safeSelectedRanges as any[]).find((r) => r?.graphSlot === 2) ??
            null;

        // Si el padre ya manda marcados, se respetan
        if (s1 || s2) {
            if (JSON.stringify(s1) !== JSON.stringify(slot1)) setSlot1(s1);
            if (JSON.stringify(s2) !== JSON.stringify(slot2)) setSlot2(s2);
            return;
        }

        // Fallback solo si el padre NO envía graphSlot:
        // (asigna inicial sin reordenar después)
        if (!slot1 && safeSelectedRanges[0]) setSlot1(safeSelectedRanges[0]);
        if (!slot2 && safeSelectedRanges[1]) setSlot2(safeSelectedRanges[1]);
    }, [comparisonEnabled, JSON.stringify(safeSelectedRanges)]);

    useEffect(() => {
        if (!comparisonEnabled) return;

        // ⛔ No dispares onSelectionChange al montar
        if (!didMount.current) {
            didMount.current = true;
            return;
        }

        const out = [decorate(slot1, 1), decorate(slot2, 2)]
            .filter((x): x is NonNullable<typeof x> => !!x);

        onSelectionChange(out as any);            // ahora cada item trae graphSlot/graphKey/rangeKey
        onComparisonChange?.(slot1, slot2);
    }, [comparisonEnabled, slot1, slot2]);

    const monthValueFromRange = (r: MonthRange | null) => (r ? moment(r.from).format("YYYY-MM") : "");

    const monthToRange = (value: string): MonthRange => ({
        from: moment(value).startOf("month").format("YYYY-MM-DD"),
        to: moment(value).endOf("month").format("YYYY-MM-DD"),
    });

    /* ------------------------------------------------------------ */

    const reachedLimit = comparisonEnabled && !!slot1 && !!slot2;

    // Genera meses disponibles
    const availableMonths = useMemo(() => {
        const months: any[] = [];
        const pushBetween = (start: moment.Moment, end: moment.Moment) => {
            const cur = start.clone().startOf("month");
            const lim = end.clone().endOf("month");
            while (cur.isSameOrBefore(lim)) {
                months.push({
                    value: cur.format("YYYY-MM"),
                    label: cur.format("MMMM YYYY"),
                    year: cur.year(),
                    month: cur.month(),
                });
                cur.add(1, "month");
            }
        };

        if (allowedRanges.length) {
            allowedRanges.forEach((r) => pushBetween(moment(r.from), moment(r.to)));
        } else {
            pushBetween(moment(minDate), moment(maxDate));
        }

        const uniq = new Map(months.map((m) => [m.value, m]));
        return Array.from(uniq.values()).sort((a, b) => (a.value > b.value ? -1 : 1));
    }, [minDate, maxDate, allowedRanges]);

    const filteredMonths = useMemo(() => {
        if (!searchTerm) return availableMonths;
        const f = searchTerm.toLowerCase();
        return availableMonths.filter((m) => m.label.toLowerCase().includes(f));
    }, [availableMonths, searchTerm]);

    // Está seleccionado
    const isMonthSelected = (value: string) => {
        if (!comparisonEnabled) {
            return safeSelectedRanges.some((r) => moment(r.from).format("YYYY-MM") === value);
        }
        return monthValueFromRange(slot1) === value || monthValueFromRange(slot2) === value;
    };

    // Slot que ocupa ese mes
    const getSlotForMonth = (value: string) => {
        if (!comparisonEnabled) {
            const idx = safeSelectedRanges.findIndex((r) => moment(r.from).format("YYYY-MM") === value);
            return idx >= 0 ? ((idx + 1) as 1 | 2) : undefined;
        }
        if (monthValueFromRange(slot1) === value) return 1;
        if (monthValueFromRange(slot2) === value) return 2;
        return undefined;
    };

    // Toggle con slots pegajosos
    const handleMonthToggle = (value: string, e?: React.MouseEvent) => {
        //if (isDisabled) return;
        if (e) e.stopPropagation();

        // ===== MODO COMPARACIÓN (slots pegajosos) =====
        if (comparisonEnabled) {
            if (monthValueFromRange(slot1) === value) {
                setSlot1(null); // ¡NO mueve slot2!
                return;
            }
            if (monthValueFromRange(slot2) === value) {
                setSlot2(null);
                return;
            }
            // Selección
            const r = monthToRange(value);
            if (singleRange) {
                // singleRange activo junto con comparación → un solo slot (G1)
                setSlot1(r);
                setSlot2(null);
                return;
            }
            if (!slot1) { setSlot1(r); return; }
            if (!slot2) { setSlot2(r); return; }
            // Ambos ocupados → ignorar
            return;
        }

        // ===== MODO NORMAL (sin comparación) =====
        const exists = safeSelectedRanges.some(
            (r) => moment(r.from).format("YYYY-MM") === value
        );

        if (singleRange) {
            // --- NUEVO: singleRange independiente ---
            if (exists) {
                // toggle off si vuelves a hacer clic
                onSelectionChange([]);
            } else {
                onSelectionChange([
                    {
                        from: moment(value).startOf("month").format("YYYY-MM-DD"),
                        to: moment(value).endOf("month").format("YYYY-MM-DD"),
                    },
                ]);
            }
            return;
        }

        // Multiselección legacy (sin singleRange)
        if (exists) {
            const next = safeSelectedRanges.filter(
                (r) => moment(r.from).format("YYYY-MM") !== value
            );
            onSelectionChange(next);
        } else {
            const next = [
                ...safeSelectedRanges,
                {
                    from: moment(value).startOf("month").format("YYYY-MM-DD"),
                    to: moment(value).endOf("month").format("YYYY-MM-DD"),
                },
            ];
            onSelectionChange(next);
        }
    };


    const getDisplayText = () => {
        if (!comparisonEnabled) {
            // --- NUEVO: singleRange independiente (sin comparación) ---
            if (singleRange) {
                if (safeSelectedRanges.length === 0) return placeholder;
                return moment(safeSelectedRanges[0].from).format("MMMM YYYY");
            }
            // Comportamiento múltiple normal
            if (safeSelectedRanges.length === 0) return placeholder;
            if (safeSelectedRanges.length === 1)
                return moment(safeSelectedRanges[0].from).format("MMMM YYYY");
            return `${safeSelectedRanges.length} Meses Seleccionados`;
        }

        // Modo comparación (se mantiene igual)
        const s1 = slot1 ? moment(slot1.from).format("MMM YYYY") : "—";
        const s2 = slot2 ? moment(slot2.from).format("MMM YYYY") : "—";
        if (slot1 && !slot2) return `${moment(slot1.from).format("MMMM YYYY")} — ${comparisonLabels[0]}`;
        if (!slot1 && slot2) return `${moment(slot2.from).format("MMMM YYYY")} — ${comparisonLabels[1]}`;
        return `${s1} vs ${s2}`;
    };


    // Cierre al hacer clic fuera
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        if (isOpen) document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen]);

    return (
        <Box ref={popoverRef}>
            <Popover isOpen={isOpen} onClose={() => setIsOpen(false)} placement="bottom-start">
                <PopoverTrigger>
                    <Box display="flex">
                        <Button
                            variant={variant}
                            width="100%"
                            justifyContent="space-between"
                            isDisabled={isDisabled}
                            onClick={() => setIsOpen(!isOpen)}
                            {...(variant === "filter-table" && {
                                height: "24px",
                                fontSize: "12px",
                                background: "#e2e8f0",
                                border: "1px solid var(--gray-400, #A0AEC0)",
                                borderRadius: "8px",
                                color: "#333",
                                padding: "0 10px",
                                _hover: { background: "#d2d8e0" },
                            })}
                        >
                            <Text fontSize={variant === "filter-table" || variant === "multiMonth-b" ? "12px" : "16px"}>
                                {getDisplayText()}
                            </Text>
                            <HStack spacing={2}>
                                {isOnRefresh && (
                                    <IconButton
                                        size="sm"
                                        icon={<AiOutlineSync />}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onRefresh && onRefresh();
                                        }}
                                        aria-label="Refresh"
                                        variant="ghost"
                                        color="#00568E"
                                    />
                                )}
                                <Box transform={isOpen ? "rotate(180deg)" : "rotate(0deg)"} transition="transform 0.2s">
                                    <IoIosArrowDown />
                                </Box>
                            </HStack>
                        </Button>
                    </Box>
                </PopoverTrigger>

                <PopoverContent width={width} className={classContent}>
                    <PopoverBody p={0}>
                        <VStack spacing={0} maxHeight={maxHeight} overflow="hidden">
                            <Box p={3} borderBottom="1px solid" borderColor="gray.200" className="filter-by-month-table-content-input-container">
                                <HStack>
                                    <AiOutlineSearch color="#666" />
                                    <Input
                                        placeholder="Buscar meses..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        variant="unstyled"
                                        size="sm"
                                        className="filter-by-month-table-content-input"
                                    />
                                </HStack>
                            </Box>

                            <Box maxHeight="300px" overflowY="auto" width="100%">
                                <VStack spacing={0} align="stretch">
                                    {filteredMonths.map((month) => {
                                        const isSelected = isMonthSelected(month.value);
                                        const slot = comparisonEnabled ? getSlotForMonth(month.value) : undefined;
                                        const isDisabledExtra = reachedLimit && !isSelected;

                                        return (
                                            <Box
                                                key={month.value}
                                                p={3}
                                                cursor={isDisabledExtra ? "not-allowed" : "pointer"}
                                                opacity={isDisabledExtra ? 0.5 : 1}
                                                _hover={{ bg: isDisabledExtra ? "transparent" : "gray.50" }}
                                                onClick={isDisabled ? undefined : (e) => !isDisabledExtra && handleMonthToggle(month.value, e)}
                                                borderBottom="1px solid"
                                                borderColor="gray.100"
                                                bg={isSelected ? "blue.50" : "transparent"}
                                                className="filter-by-month-table-content-item"
                                            >
                                                <HStack justify="space-between">
                                                    <Checkbox
                                                        isChecked={isSelected}
                                                        onChange={() => !isDisabledExtra && handleMonthToggle(month.value)}
                                                        colorScheme="blue"
                                                        onClick={(e) => e.stopPropagation()}
                                                        pointerEvents="none"
                                                        size="sm"
                                                        isDisabled={isDisabled}
                                                    >
                                                        <Text fontSize="14px" fontWeight={isSelected ? "600" : "400"}>
                                                            {month.label}
                                                        </Text>
                                                    </Checkbox>

                                                    {comparisonEnabled && slot && (
                                                        <Box fontSize="11px" px={2} py={0.5} borderRadius="6px" border="1px solid" borderColor="blue.300">
                                                            {slot === 1 ? comparisonLabels[0] : comparisonLabels[1]}
                                                        </Box>
                                                    )}
                                                </HStack>
                                            </Box>
                                        );
                                    })}

                                    {filteredMonths.length === 0 && (
                                        <Box p={3} textAlign="center">
                                            <Text color="gray.500">No se encontraron meses</Text>
                                        </Box>
                                    )}
                                </VStack>
                            </Box>
                        </VStack>
                    </PopoverBody>
                </PopoverContent>
            </Popover>
        </Box>
    );
};

export default MultiMonthSelector;
