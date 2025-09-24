import { CopyIcon } from "@chakra-ui/icons";
import {
    Box,
    Button,
    Flex,
    IconButton,
    Popover,
    PopoverBody,
    PopoverContent,
    PopoverTrigger,
    Text,
    useDisclosure,
    useToast
} from "@chakra-ui/react";
import { MdOutlineRepeatOn } from "react-icons/md";

export const PopoverSustitution = ({
    demandaNombre,
    demandaDoc,
    sustitutoNombre,
    sustitutoDoc
}: {
    demandaNombre: string;
    demandaDoc: string;
    sustitutoNombre: string;
    sustitutoDoc: string;
}) => {
    const toast = useToast();
    const { onClose, ...disclosure } = useDisclosure();

    const copy = async (text?: string) => {
        try {
            if (!text) return;
            await navigator.clipboard.writeText(text);
            toast({ title: "Copiado", description: text, status: "success", duration: 1500 });
        } catch {
            toast({ title: "No se pudo copiar", status: "error", duration: 1500 });
        }
    };

    return (
        <Popover placement="right-start" isLazy {...disclosure}>
            <PopoverTrigger>
                <IconButton
                    aria-label="Ver sustitución"
                    icon={<MdOutlineRepeatOn />}
                    color="#FDCF2C"
                    fontSize="18px"
                    variant="ghost"
                    size="xs"
                />
            </PopoverTrigger>

            <PopoverContent w="340px" bg="#EDF2F7" _focus={{ boxShadow: "lg" }}>
                <PopoverBody>
                    <Box p={3} gap={3} display={"flex"} flexDirection={"column"} alignItems={"left"} >
                        <Text fontWeight={700} bg="#F2B50F" color="white" fontSize={"16px"} p={1} rounded={"md"}>
                            Cliente Demanda
                        </Text>

                        <Text textAlign={"left"} fontSize="sm" mb={1}>{demandaNombre}</Text>

                        <Flex align="center" gap={2}>
                            <Text fontSize="sm" color="#333" fontWeight={700}>Documento:</Text>
                            <Text fontSize="sm" fontFamily="mono">{demandaDoc?.replace(/^([A-Z])/, '$1-')}</Text>
                            <IconButton
                                aria-label="Copiar documento demanda"
                                icon={<CopyIcon color="#00568E" fontSize="18px"/>}
                                size="xs"
                                variant="ghost"
                                onClick={() => copy(demandaDoc)}
                            />
                        </Flex>
                    </Box>

                    <Box p={3} gap={2} display={"flex"} flexDirection={"column"} alignItems={"left"} >
                        <Text fontWeight={700} bg="#A0AEC0" color="white" fontSize={"16px"} p={1} rounded={"md"}>
                            Cliente Sustituido
                        </Text>
                        <Text textAlign={"left"} fontSize="sm" mb={1}>{sustitutoNombre}</Text>

                        <Flex align="center" gap={2}>
                            <Text fontSize="sm" color="#333" fontWeight={700}>Documento:</Text>
                            <Text fontSize="sm" fontFamily="mono">{sustitutoDoc?.replace(/^([A-Z])/, '$1-')}</Text>
                            <IconButton
                                aria-label="Copiar documento sustituido"
                                icon={<CopyIcon color="#00568E" fontSize="18px"/>}
                                size="xs"
                                variant="ghost"
                                onClick={() => copy(sustitutoDoc)}
                            />
                        </Flex>
                    </Box>

                    <Flex justifyContent={"center"} mt={3}>
                        <Button
                            bg="#00568E"
                            color="white"
                            _hover={{ bg: "#004B7A" }}
                            size="sm" onClick={onClose}>
                            Aceptar
                        </Button>
                    </Flex>
                </PopoverBody>
            </PopoverContent>
        </Popover>
    )
}